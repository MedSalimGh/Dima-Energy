import csv
import io
import json
import os
import secrets
from datetime import datetime
from functools import wraps
from flask import Flask, jsonify, request, render_template, session, Response, redirect
from werkzeug.security import generate_password_hash, check_password_hash

from database import get_db, init_db, log_trace, now_iso, PACKS
from notifications import dispatch_multichannel

# Optional: load simple .env file if present (no extra dependency needed!)
env_file = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
if os.path.exists(env_file):
    with open(env_file, "r", encoding="utf-8") as ef:
        for line in ef:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip())

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "dimaenergy-sfax-prototype-secret-2026")

# Initialize SQLite database & seed demo data on startup
init_db()


def row_to_dict(row):
    return dict(row) if row is not None else None


def safe_user(row):
    if not row:
        return None
    d = dict(row)
    d.pop("password_hash", None)
    return d


def login_required(role=None):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            uid = session.get("user_id")
            if not uid:
                return jsonify({"error": "Authentification requise."}), 401
            conn = get_db()
            user = conn.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
            conn.close()
            if not user:
                session.clear()
                return jsonify({"error": "Session invalide."}), 401
            if role and user["role"] != role:
                return jsonify({"error": "Accès réservé à un autre rôle."}), 403
            return fn(user, *args, **kwargs)
        return wrapper
    return decorator


def compute_metrics(user_row, eq_rows):
    vital_kw = 0.0
    non_vital_on_kw = 0.0
    total_kw = 0.0
    for e in eq_rows:
        if e["is_on"]:
            total_kw += float(e["power_kw"])
            if e["is_vital"]:
                vital_kw += float(e["power_kw"])
            else:
                non_vital_on_kw += float(e["power_kw"])

    bat_kwh = float(user_row["battery_kwh"] or 0.0)
    bat_pct = float(user_row["battery_pct"] or 0.0)
    usable_kwh = bat_kwh * (bat_pct / 100.0) * 0.90
    active_load = max(0.4, total_kw if total_kw > 0 else 0.5)
    vital_load = max(0.4, vital_kw if vital_kw > 0 else 0.5)

    autonomy_now_min = int(round((usable_kwh / active_load) * 60)) if bat_kwh > 0 else 0
    autonomy_vital_min = int(round((usable_kwh / vital_load) * 60)) if bat_kwh > 0 else 0

    return {
        "total_kw": round(total_kw, 2),
        "vital_kw": round(vital_kw, 2),
        "non_vital_on_kw": round(non_vital_on_kw, 2),
        "autonomy_now_min": autonomy_now_min,
        "autonomy_vital_min": autonomy_vital_min,
        "autonomy_gain_if_shed_min": max(0, autonomy_vital_min - autonomy_now_min)
    }


def trigger_outage_for_user(conn, target_user, actor_email, actor_role, channel):
    eqs = conn.execute("SELECT * FROM equipments WHERE user_id = ? ORDER BY is_vital DESC, id ASC", (target_user["id"],)).fetchall()
    sheddable = [e for e in eqs if (not e["is_vital"]) and e["is_on"]]
    metrics = compute_metrics(target_user, eqs)

    new_pct = max(35.0, float(target_user["battery_pct"]) - 2.0)
    conn.execute(
        "UPDATE users SET grid_status = 'outage', outages_bridged = outages_bridged + 1, battery_pct = ? WHERE id = ?",
        (new_pct, target_user["id"])
    )

    log_trace(conn, target_user["id"], actor_email, actor_role, "OUTAGE_DETECTED", channel,
              f"Coupure STEG détectée sur {target_user['business_name']} — Relais batterie en 14 ms",
              {"vital_kw": metrics["vital_kw"], "non_vital_on_kw": metrics["non_vital_on_kw"]})

    approval_info = None
    dispatch_info = None

    if sheddable:
        token = secrets.token_urlsafe(12)
        eq_ids = [e["id"] for e in sheddable]
        eq_names = [f"{e['name']} ({e['power_kw']} kW)" for e in sheddable]
        shed_kw = round(sum(float(e["power_kw"]) for e in sheddable), 2)
        gain_min = max(25, metrics["autonomy_gain_if_shed_min"])
        saving_dt = round(shed_kw * 2 * 0.475 * 15, 0)  # estimated monthly saving value
        action_url = f"{request.host_url.rstrip('/')}/approve/{token}"

        title = f"⚡ Coupure STEG — Confirmer l'arrêt de {len(sheddable)} équipement(s) non vitaux"
        msg = (
            f"Alerte DimaEnergy ({target_user['business_name']} — {target_user['city']}) :\n"
            f"Une coupure STEG vient d'être détectée. Votre batterie a pris le relais en 14 ms.\n"
            f"Pour économiser votre batterie (+{gain_min} min d'autonomie), approuvez l'arrêt des charges non prioritaires ({shed_kw} kW) :\n"
            + "\n".join(f"• {n}" for n in eq_names)
        )

        conn.execute(
            """INSERT INTO approval_requests
               (user_id, token, trigger_type, title, message, target_equipment_ids, target_equipment_names,
                estimated_saving_dt, estimated_autonomy_gain_min, status, created_at)
               VALUES (?, ?, 'steg_outage', ?, ?, ?, ?, ?, ?, 'pending', ?)""",
            (target_user["id"], token, title, msg, json.dumps(eq_ids), json.dumps(eq_names, ensure_ascii=False),
             saving_dt, gain_min, now_iso())
        )
        dispatch_info = dispatch_multichannel(conn, target_user, title, msg, action_url=action_url)
        log_trace(conn, target_user["id"], "system@dimaenergy.tn", "system_ai", "APPROVAL_SENT", "whatsapp+email",
                  f"Demande d'approbation d'arrêt envoyée (WhatsApp & Email) pour : {', '.join(eq_names)}",
                  {"token": token, "equipment_ids": eq_ids, "gain_min": gain_min})
        approval_info = {"token": token, "action_url": action_url, "targets": eq_names, "gain_min": gain_min}
    else:
        msg = (
            f"Alerte DimaEnergy ({target_user['business_name']}) :\n"
            f"Coupure STEG détectée — relais en 14 ms. Tous vos équipements non prioritaires sont déjà éteints : "
            f"vos circuits vitaux sont protégés à 100% !"
        )
        dispatch_info = dispatch_multichannel(conn, target_user, "⚡ Coupure STEG — Relais 14 ms actif", msg)

    return {"approval": approval_info, "dispatch": dispatch_info}


def trigger_ai_alert_for_user(conn, target_user, actor_email, actor_role, channel):
    eqs = conn.execute("SELECT * FROM equipments WHERE user_id = ? ORDER BY is_vital ASC, power_kw DESC", (target_user["id"],)).fetchall()
    candidates = [e for e in eqs if (not e["is_vital"]) and e["is_on"]]
    if not candidates:
        candidates = [e for e in eqs if e["is_on"]][:1]
    if not candidates:
        return None

    target = candidates[0]
    token = secrets.token_urlsafe(12)
    saving_dt = round(float(target["power_kw"]) * 3.0 * 0.475 * 30, 0)
    action_url = f"{request.host_url.rstrip('/')}/approve/{token}"
    title = f"🤖 Alerte DimaAI — Perte détectée sur {target['name']} ({target['power_kw']} kW)"
    msg = (
        f"Bonjour {target_user['full_name']},\n"
        f"DimaAI détecte une consommation anormale hors horaire sur « {target['name']} » ({target['power_kw']} kW).\n"
        f"Perte estimée : ~{int(saving_dt)} DT / mois.\n"
        f"Confirmez en 1 clic pour éteindre cet équipement à distance sans toucher vos circuits vitaux."
    )

    conn.execute(
        """INSERT INTO approval_requests
           (user_id, token, trigger_type, title, message, target_equipment_ids, target_equipment_names,
            estimated_saving_dt, estimated_autonomy_gain_min, status, created_at)
           VALUES (?, ?, 'ai_high_loss', ?, ?, ?, ?, ?, 40, 'pending', ?)""",
        (target_user["id"], token, title, msg, json.dumps([target["id"]]),
         json.dumps([f"{target['name']} ({target['power_kw']} kW)"], ensure_ascii=False),
         saving_dt, now_iso())
    )
    dispatch_info = dispatch_multichannel(conn, target_user, title, msg, action_url=action_url)
    log_trace(conn, target_user["id"], actor_email, actor_role, "AI_LOSS_ALERT_SENT", channel,
              f"Alerte IA envoyée pour {target['name']} (gain estimé +{int(saving_dt)} DT/mois)",
              {"token": token, "equipment_id": target["id"], "saving_dt": saving_dt})
    return {"token": token, "action_url": action_url, "saving_dt": saving_dt, "dispatch": dispatch_info}


def create_and_send_invoice(conn, target_user, actor_email, actor_role, channel):
    pinfo = PACKS.get(target_user["pack_id"], PACKS["pro"])
    ht = float(pinfo["annual"] if target_user["billing_cycle"] == "annual" else pinfo["monthly"])
    tva = round(ht * 0.19, 2)
    ttc = round(ht + tva, 2)
    count = conn.execute("SELECT COUNT(*) FROM invoices").fetchone()[0] + 1
    inv_num = f"FAC-{datetime.now().strftime('%Y')}-{count:04d}"
    period = datetime.now().strftime("%B %Y")

    cur = conn.execute(
        """INSERT INTO invoices
           (invoice_number, user_id, period_label, pack_name, amount_ht, tva_19, amount_ttc,
            outages_bridged, surges_blocked, ai_savings_dt, status, sent_channels, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Envoyée', 'Email, WhatsApp', ?)""",
        (inv_num, target_user["id"], period, f"{pinfo['name']} ({pinfo['tag']})",
         ht, tva, ttc, target_user["outages_bridged"], target_user["surges_blocked"],
         target_user["ai_savings_dt"], now_iso())
    )
    inv_id = cur.lastrowid
    inv_url = f"{request.host_url.rstrip('/')}/invoice/{inv_id}"

    subject = f"📄 Facture & Rapport d'Analyse DimaEnergy — {inv_num}"
    msg = (
        f"Bonjour {target_user['full_name']} ({target_user['business_name']}),\n\n"
        f"Votre facture mensuelle {inv_num} et votre rapport d'analyse énergétique sont prêts :\n"
        f"• Abonnement : {pinfo['name']} — {ht:.2f} DT HT ({ttc:.2f} DT TTC)\n"
        f"• Coupures STEG franchies : {target_user['outages_bridged']} (100% continuité)\n"
        f"• Surtensions bloquées : {target_user['surges_blocked']} pics (0 panne)\n"
        f"• Économies IA validées : +{int(target_user['ai_savings_dt'])} DT/mois\n\n"
        f"Consultez ou téléchargez votre facture officielle en PDF ci-dessous."
    )
    dispatch = dispatch_multichannel(conn, target_user, subject, msg, action_url=inv_url)
    log_trace(conn, target_user["id"], actor_email, actor_role, "INVOICE_AND_ANALYSIS_SENT", channel,
              f"Facture {inv_num} ({ttc:.2f} DT TTC) + Rapport d'analyse envoyés par Email & WhatsApp",
              {"invoice_id": inv_id, "invoice_number": inv_num, "amount_ttc": ttc})
    return {"invoice_id": inv_id, "invoice_number": inv_num, "invoice_url": inv_url, "dispatch": dispatch}


# ==============================================================================
# WEB PAGES
# ==============================================================================
@app.route("/")
def index():
    return render_template("index.html")


@app.route("/approve/<token>", methods=["GET", "POST"])
def approve_page(token):
    conn = get_db()
    req_row = conn.execute("SELECT * FROM approval_requests WHERE token = ?", (token,)).fetchone()
    if not req_row:
        conn.close()
        return "<h2 style='font-family:Segoe UI;padding:30px;'>Lien d'approbation introuvable ou expiré.</h2>", 404

    user_row = conn.execute("SELECT * FROM users WHERE id = ?", (req_row["user_id"],)).fetchone()

    if request.method == "POST":
        decision = request.form.get("decision", "approved")
        via = request.form.get("via", "whatsapp_email_link")
        if req_row["status"] == "pending":
            eq_ids = json.loads(req_row["target_equipment_ids"])
            if decision == "approved":
                for eid in eq_ids:
                    conn.execute("UPDATE equipments SET is_on = 0 WHERE id = ? AND user_id = ?", (eid, user_row["id"]))
                conn.execute(
                    "UPDATE users SET ai_savings_dt = ai_savings_dt + ? WHERE id = ?",
                    (req_row["estimated_saving_dt"], user_row["id"])
                )
                log_trace(conn, user_row["id"], user_row["email"], "client", "TURN_OFF_APPROVED", via,
                          f"Arrêt approuvé à distance ({via}) : {', '.join(json.loads(req_row['target_equipment_names']))}",
                          {"token": token, "equipment_ids": eq_ids})
            else:
                log_trace(conn, user_row["id"], user_row["email"], "client", "TURN_OFF_REJECTED", via,
                          f"Demande d'arrêt refusée ({via}) — équipements maintenus allumés",
                          {"token": token})

            conn.execute(
                "UPDATE approval_requests SET status = ?, approved_via = ?, resolved_at = ? WHERE id = ?",
                (decision, via, now_iso(), req_row["id"])
            )
            conn.commit()
            req_row = conn.execute("SELECT * FROM approval_requests WHERE token = ?", (token,)).fetchone()

    targets = json.loads(req_row["target_equipment_names"])
    conn.close()

    status = req_row["status"]
    badge_html = (
        "<div style='background:#ecfdf5;color:#065f46;border:1px solid #10b981;padding:12px;border-radius:10px;font-weight:700;'>✓ Arrêt confirmé et exécuté sur votre armoire DimaEnergy !</div>"
        if status == "approved" else
        "<div style='background:#f1f5f9;color:#475569;padding:12px;border-radius:10px;font-weight:700;'>✕ Demande refusée — Équipements laissés allumés.</div>"
        if status == "rejected" else
        f"""<form method="POST" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
              <input type="hidden" name="via" value="whatsapp_email_link" />
              <button name="decision" value="approved" style="flex:1;min-height:48px;background:#0d9488;color:#fff;border:none;border-radius:10px;font-size:15px;font-weight:700;cursor:pointer;">✓ Confirmer l'arrêt (Turn Off)</button>
              <button name="decision" value="rejected" style="min-height:48px;padding:0 18px;background:#e2e8f0;color:#0f172a;border:none;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;">Garder allumé</button>
            </form>"""
    )

    return f"""<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Approbation DimaEnergy</title></head>
    <body style="font-family:Segoe UI,Arial,sans-serif;background:#0b1120;color:#f8fafc;display:grid;place-items:center;min-height:100vh;padding:18px;margin:0;">
      <div style="background:#131c31;border:1px solid #2a3a5c;border-radius:18px;max-width:520px;width:100%;padding:26px;">
        <div style="color:#2dd4bf;font-weight:800;font-size:13px;letter-spacing:0.06em;">⚡ DIMAENERGY SFAX — VALIDATION SÉCURISÉE</div>
        <h2 style="margin:10px 0 6px 0;">{req_row['title']}</h2>
        <p style="color:#94a3b8;font-size:14px;margin-top:0;">Client : <strong style="color:#fff;">{user_row['business_name']}</strong> ({user_row['city']})</p>
        <div style="background:#1c2842;border-radius:12px;padding:14px;margin:14px 0;font-size:14px;line-height:1.55;">
          <strong>Équipements ciblés :</strong>
          <ul style="margin:8px 0 0 18px;padding:0;">{''.join(f'<li>{t}</li>' for t in targets)}</ul>
          <div style="margin-top:10px;color:#fbbf24;font-weight:700;">Gain estimé : +{req_row['estimated_autonomy_gain_min']} min d'autonomie / +{int(req_row['estimated_saving_dt'])} DT/mois</div>
        </div>
        {badge_html}
        <p style="margin-top:18px;text-align:center;"><a href="/" style="color:#2dd4bf;font-size:13px;">← Retour au Tableau de Bord DimaEnergy</a></p>
      </div>
    </body></html>"""


@app.route("/invoice/<int:inv_id>")
def view_invoice(inv_id):
    conn = get_db()
    inv = conn.execute("SELECT * FROM invoices WHERE id = ?", (inv_id,)).fetchone()
    if not inv:
        conn.close()
        return "Facture introuvable", 404
    user = conn.execute("SELECT * FROM users WHERE id = ?", (inv["user_id"],)).fetchone()
    eqs = conn.execute("SELECT * FROM equipments WHERE user_id = ?", (inv["user_id"],)).fetchall()
    conn.close()
    return render_template("invoice.html", inv=inv, user=user, equipments=eqs)


# ==============================================================================
# AUTHENTICATION API
# ==============================================================================
@app.route("/api/me")
def api_me():
    uid = session.get("user_id")
    user = None
    if uid:
        conn = get_db()
        row = conn.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
        conn.close()
        user = safe_user(row)
    smtp_ready = bool(os.environ.get("SMTP_HOST") and os.environ.get("SMTP_USER") and os.environ.get("SMTP_PASS"))
    return jsonify({"user": user, "packs": PACKS, "smtp_configured": smtp_ready})


@app.route("/api/auth/register", methods=["POST"])
def api_register():
    data = request.get_json(force=True)
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    full_name = (data.get("full_name") or "").strip() or "Gérant Client"
    business_name = (data.get("business_name") or "").strip()
    business_type = (data.get("business_type") or "Pâtisserie / Restaurant").strip()
    city = (data.get("city") or "Sfax").strip()
    phone = (data.get("phone_whatsapp") or "+21622000000").strip()
    pack_id = data.get("pack_id") if data.get("pack_id") in PACKS else "pro"
    billing_cycle = "monthly" if data.get("billing_cycle") == "monthly" else "annual"

    if not email or "@" not in email:
        return jsonify({"error": "Veuillez saisir une adresse email valide."}), 400
    if len(password) < 4:
        return jsonify({"error": "Le mot de passe doit contenir au moins 4 caractères."}), 400
    if not business_name:
        return jsonify({"error": "Veuillez indiquer le nom de votre établissement."}), 400

    pinfo = PACKS[pack_id]
    conn = get_db()
    existing = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
    if existing:
        conn.close()
        return jsonify({"error": "Un compte existe déjà avec cet email."}), 409

    cur = conn.execute(
        """INSERT INTO users
           (role, email, password_hash, full_name, business_name, business_type, city, phone_whatsapp,
            pack_id, billing_cycle, battery_kwh, battery_pct, grid_status, surges_blocked, outages_bridged, ai_savings_dt, created_at)
           VALUES ('client', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 96.0, 'normal', 0, 0, 0.0, ?)""",
        (email, generate_password_hash(password), full_name, business_name, business_type, city,
         phone, pack_id, billing_cycle, pinfo["battery_kwh"], now_iso())
    )
    uid = cur.lastrowid

    # Starter default equipment so the new account is immediately testable (user can add/delete freely!)
    starter_eqs = [
        ("Chambre froide / Équipement vital #1", "Froid", 1.6, 1, 1),
        ("Caisse POS / TPE / Wi-Fi", "Caisse/IT", 0.5, 1, 1),
        ("Climatisation principale", "Climatisation", 2.6, 0, 1),
    ]
    for eq in starter_eqs:
        conn.execute(
            "INSERT INTO equipments (user_id, name, category, power_kw, is_vital, is_on, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (uid, eq[0], eq[1], eq[2], eq[3], eq[4], now_iso())
        )

    new_user = conn.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
    log_trace(conn, uid, email, "client", "AUTH_SIGNUP", "web",
              f"Création du compte client « {business_name} » ({city}) — {pinfo['name']}",
              {"pack_id": pack_id, "phone": phone})
    dispatch_multichannel(
        conn, new_user,
        f"🎉 Bienvenue chez DimaEnergy — {business_name}",
        f"Bonjour {full_name},\nVotre compte DimaEnergy ({pinfo['name']}) est activé pour {business_name} ({city}).\nAjoutez vos équipements et testez les alertes coupure STEG dès maintenant."
    )
    conn.commit()
    conn.close()

    session["user_id"] = uid
    return jsonify({"user": safe_user(new_user)}), 201


@app.route("/api/auth/login", methods=["POST"])
def api_login():
    data = request.get_json(force=True)
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    expected_role = data.get("role")  # optional 'client' or 'admin'

    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    if not user or not check_password_hash(user["password_hash"], password):
        conn.close()
        return jsonify({"error": "Email ou mot de passe incorrect."}), 401
    if expected_role and user["role"] != expected_role:
        conn.close()
        return jsonify({"error": f"Ce compte est de type '{user['role']}'. Utilisez l'onglet de connexion correspondant."}), 403

    log_trace(conn, user["id"] if user["role"] == "client" else None, user["email"], user["role"],
              "AUTH_LOGIN", "web", f"Connexion au portail {user['role']} ({user['email']})")
    conn.commit()
    conn.close()

    session["user_id"] = user["id"]
    return jsonify({"user": safe_user(user)})


@app.route("/api/auth/logout", methods=["POST"])
def api_logout():
    session.clear()
    return jsonify({"ok": True})


# ==============================================================================
# CLIENT PORTAL API (EQUIPMENTS, LIVE DATA, SCENARIOS, INVOICES, TRACEABILITY)
# ==============================================================================
@app.route("/api/client/dashboard")
@login_required("client")
def api_client_dashboard(user):
    conn = get_db()
    eqs = conn.execute("SELECT * FROM equipments WHERE user_id = ? ORDER BY is_vital DESC, id ASC", (user["id"],)).fetchall()
    approvals = conn.execute("SELECT * FROM approval_requests WHERE user_id = ? ORDER BY id DESC LIMIT 20", (user["id"],)).fetchall()
    notifs = conn.execute("SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 30", (user["id"],)).fetchall()
    invoices = conn.execute("SELECT * FROM invoices WHERE user_id = ? ORDER BY id DESC LIMIT 20", (user["id"],)).fetchall()
    logs = conn.execute("SELECT * FROM traceability_logs WHERE user_id = ? ORDER BY id DESC LIMIT 50", (user["id"],)).fetchall()
    conn.close()

    approvals_list = []
    for a in approvals:
        d = dict(a)
        d["target_equipment_ids"] = json.loads(d["target_equipment_ids"])
        d["target_equipment_names"] = json.loads(d["target_equipment_names"])
        approvals_list.append(d)

    return jsonify({
        "user": safe_user(user),
        "metrics": compute_metrics(user, eqs),
        "equipments": [dict(e) for e in eqs],
        "approvals": approvals_list,
        "notifications": [dict(n) for n in notifs],
        "invoices": [dict(i) for i in invoices],
        "traceability": [dict(l) for l in logs]
    })


@app.route("/api/client/profile", methods=["POST"])
@login_required("client")
def api_update_profile(user):
    data = request.get_json(force=True)
    phone = (data.get("phone_whatsapp") or user["phone_whatsapp"]).strip()
    pack_id = data.get("pack_id") if data.get("pack_id") in PACKS else user["pack_id"]
    billing_cycle = data.get("billing_cycle") if data.get("billing_cycle") in ("monthly", "annual") else user["billing_cycle"]
    pinfo = PACKS[pack_id]

    conn = get_db()
    conn.execute(
        "UPDATE users SET phone_whatsapp = ?, pack_id = ?, billing_cycle = ?, battery_kwh = ? WHERE id = ?",
        (phone, pack_id, billing_cycle, pinfo["battery_kwh"], user["id"])
    )
    log_trace(conn, user["id"], user["email"], "client", "PROFILE_UPDATED", "web",
              f"Mise à jour profil : Pack {pinfo['name']} ({billing_cycle}), WhatsApp {phone}")
    conn.commit()
    updated = conn.execute("SELECT * FROM users WHERE id = ?", (user["id"],)).fetchone()
    conn.close()
    return jsonify({"user": safe_user(updated)})


@app.route("/api/client/equipments", methods=["POST"])
@login_required("client")
def api_add_equipment(user):
    data = request.get_json(force=True)
    name = (data.get("name") or "").strip()
    category = (data.get("category") or "Autre").strip()
    try:
        power_kw = max(0.1, min(50.0, float(data.get("power_kw", 1.0))))
    except Exception:
        power_kw = 1.0
    is_vital = 1 if data.get("is_vital") else 0

    if not name:
        return jsonify({"error": "Le nom de l'équipement est requis."}), 400

    conn = get_db()
    cur = conn.execute(
        "INSERT INTO equipments (user_id, name, category, power_kw, is_vital, is_on, created_at) VALUES (?, ?, ?, ?, ?, 1, ?)",
        (user["id"], name, category, power_kw, is_vital, now_iso())
    )
    log_trace(conn, user["id"], user["email"], "client", "EQUIPMENT_ADDED", "web",
              f"Ajout équipement « {name} » ({power_kw} kW, {'Vital' if is_vital else 'Non-prioritaire'})",
              {"equipment_id": cur.lastrowid, "category": category, "power_kw": power_kw, "is_vital": is_vital})
    conn.commit()
    conn.close()
    return jsonify({"ok": True, "id": cur.lastrowid}), 201


@app.route("/api/client/equipments/<int:eq_id>", methods=["PATCH", "DELETE"])
@login_required("client")
def api_manage_equipment(user, eq_id):
    conn = get_db()
    eq = conn.execute("SELECT * FROM equipments WHERE id = ? AND user_id = ?", (eq_id, user["id"])).fetchone()
    if not eq:
        conn.close()
        return jsonify({"error": "Équipement introuvable."}), 404

    if request.method == "DELETE":
        conn.execute("DELETE FROM equipments WHERE id = ?", (eq_id,))
        log_trace(conn, user["id"], user["email"], "client", "EQUIPMENT_DELETED", "web",
                  f"Suppression équipement « {eq['name']} » ({eq['power_kw']} kW)")
        conn.commit()
        conn.close()
        return jsonify({"ok": True})

    data = request.get_json(force=True)
    new_on = int(bool(data["is_on"])) if "is_on" in data else eq["is_on"]
    new_vital = int(bool(data["is_vital"])) if "is_vital" in data else eq["is_vital"]
    conn.execute("UPDATE equipments SET is_on = ?, is_vital = ? WHERE id = ?", (new_on, new_vital, eq_id))
    log_trace(conn, user["id"], user["email"], "client", "EQUIPMENT_UPDATED", "web",
              f"Modification « {eq['name']} » : {'ON' if new_on else 'OFF'} | {'Vital' if new_vital else 'Non-prioritaire'}",
              {"equipment_id": eq_id, "is_on": new_on, "is_vital": new_vital})
    conn.commit()
    conn.close()
    return jsonify({"ok": True})


# ==============================================================================
# REAL TEST SCENARIOS (OUTAGE, SURGE, RESTORE, AI LOSS ALERT, APPROVALS, INVOICES)
# ==============================================================================
@app.route("/api/scenarios/outage", methods=["POST"])
@login_required("client")
def api_scenario_outage(user):
    conn = get_db()
    res = trigger_outage_for_user(conn, user, user["email"], "client", "web_test_scenario")
    conn.commit()
    conn.close()
    return jsonify({"ok": True, **res})


@app.route("/api/scenarios/surge", methods=["POST"])
@login_required("client")
def api_scenario_surge(user):
    conn = get_db()
    conn.execute("UPDATE users SET grid_status = 'surge', surges_blocked = surges_blocked + 1 WHERE id = ?", (user["id"],))
    msg = (
        f"🛡️ Alerte Protection DimaEnergy ({user['business_name']}) :\n"
        f"Surtension STEG 265V détectée et bloquée instantanément. Tous vos équipements vitaux sont indemnes."
    )
    dispatch = dispatch_multichannel(conn, user, "🛡️ Surtension STEG 265V bloquée", msg)
    log_trace(conn, user["id"], user["email"], "client", "SURGE_BLOCKED", "iot_cabinet",
              f"Surtension 265V interceptée sur {user['business_name']} — 0 dommage matériel", {"peak_v": 265})
    conn.commit()
    conn.close()
    return jsonify({"ok": True, "dispatch": dispatch})


@app.route("/api/scenarios/restore", methods=["POST"])
@login_required("client")
def api_scenario_restore(user):
    conn = get_db()
    conn.execute("UPDATE users SET grid_status = 'normal', battery_pct = MIN(99.0, battery_pct + 4.0) WHERE id = ?", (user["id"],))
    log_trace(conn, user["id"], user["email"], "client", "GRID_RESTORED", "iot_cabinet",
              f"Réseau STEG 230V rétabli chez {user['business_name']} — Recharge batterie en cours")
    conn.commit()
    conn.close()
    return jsonify({"ok": True})


@app.route("/api/scenarios/ai-alert", methods=["POST"])
@login_required("client")
def api_scenario_ai_alert(user):
    conn = get_db()
    res = trigger_ai_alert_for_user(conn, user, "system@dimaenergy.tn", "system_ai", "whatsapp+email")
    conn.commit()
    conn.close()
    if not res:
        return jsonify({"error": "Aucun équipement allumé à analyser."}), 400
    return jsonify({"ok": True, **res})


@app.route("/api/approvals/<token>/resolve", methods=["POST"])
@login_required("client")
def api_resolve_approval(user, token):
    data = request.get_json(force=True)
    decision = "approved" if data.get("decision") == "approved" else "rejected"
    via = data.get("via", "web_portal")

    conn = get_db()
    req_row = conn.execute("SELECT * FROM approval_requests WHERE token = ? AND user_id = ?", (token, user["id"])).fetchone()
    if not req_row:
        conn.close()
        return jsonify({"error": "Demande d'approbation introuvable."}), 404
    if req_row["status"] != "pending":
        conn.close()
        return jsonify({"error": "Cette demande a déjà été traitée."}), 400

    eq_ids = json.loads(req_row["target_equipment_ids"])
    eq_names = json.loads(req_row["target_equipment_names"])

    if decision == "approved":
        for eid in eq_ids:
            conn.execute("UPDATE equipments SET is_on = 0 WHERE id = ? AND user_id = ?", (eid, user["id"]))
        conn.execute("UPDATE users SET ai_savings_dt = ai_savings_dt + ? WHERE id = ?",
                     (req_row["estimated_saving_dt"], user["id"]))
        log_trace(conn, user["id"], user["email"], "client", "TURN_OFF_APPROVED", via,
                  f"Arrêt confirmé ({via}) : {', '.join(eq_names)} — Gain +{int(req_row['estimated_saving_dt'])} DT/mois",
                  {"token": token, "equipment_ids": eq_ids})
        dispatch_multichannel(
            conn, user,
            "✓ Arrêt d'équipements exécuté — DimaEnergy",
            f"Confirmation enregistrée : {', '.join(eq_names)} ont été éteints à distance.\nÉconomie ajoutée : +{int(req_row['estimated_saving_dt'])} DT/mois."
        )
    else:
        log_trace(conn, user["id"], user["email"], "client", "TURN_OFF_REJECTED", via,
                  f"Demande d'arrêt refusée ({via}) : {', '.join(eq_names)}", {"token": token})

    conn.execute(
        "UPDATE approval_requests SET status = ?, approved_via = ?, resolved_at = ? WHERE id = ?",
        (decision, via, now_iso(), req_row["id"])
    )
    conn.commit()
    conn.close()
    return jsonify({"ok": True, "decision": decision})


@app.route("/api/invoices/generate", methods=["POST"])
@login_required("client")
def api_client_generate_invoice(user):
    conn = get_db()
    res = create_and_send_invoice(conn, user, user["email"], "client", "whatsapp+email")
    conn.commit()
    conn.close()
    return jsonify({"ok": True, **res})


@app.route("/api/traceability/export")
@login_required()
def api_export_traceability(user):
    conn = get_db()
    if user["role"] == "admin":
        rows = conn.execute("SELECT * FROM traceability_logs ORDER BY id DESC").fetchall()
    else:
        rows = conn.execute("SELECT * FROM traceability_logs WHERE user_id = ? ORDER BY id DESC", (user["id"],)).fetchall()
    conn.close()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["ID", "Date_Heure", "Client_ID", "Acteur", "Role", "Type_Evenement", "Canal", "Resume", "Details_JSON"])
    for r in rows:
        writer.writerow([r["id"], r["created_at"], r["user_id"], r["actor_email"], r["actor_role"],
                         r["event_type"], r["channel"], r["summary"], r["details_json"]])

    return Response(
        "\ufeff" + output.getvalue(),
        mimetype="text/csv; charset=utf-8",
        headers={"Content-Disposition": "attachment; filename=dimaenergy_traceability.csv"}
    )


# ==============================================================================
# ADMIN PORTAL API
# ==============================================================================
@app.route("/api/admin/overview")
@login_required("admin")
def api_admin_overview(admin_user):
    conn = get_db()
    clients = conn.execute("SELECT * FROM users WHERE role = 'client' ORDER BY id ASC").fetchall()
    all_eqs = conn.execute("SELECT * FROM equipments").fetchall()
    all_invoices = conn.execute(
        """SELECT i.*, u.business_name, u.email FROM invoices i
           JOIN users u ON u.id = i.user_id ORDER BY i.id DESC LIMIT 40"""
    ).fetchall()
    all_notifs = conn.execute(
        """SELECT n.*, u.business_name FROM notifications n
           JOIN users u ON u.id = n.user_id ORDER BY n.id DESC LIMIT 40"""
    ).fetchall()
    all_logs = conn.execute("SELECT * FROM traceability_logs ORDER BY id DESC LIMIT 80").fetchall()
    pending_approvals = conn.execute(
        """SELECT a.*, u.business_name FROM approval_requests a
           JOIN users u ON u.id = a.user_id WHERE a.status = 'pending' ORDER BY a.id DESC"""
    ).fetchall()
    conn.close()

    eq_by_uid = {}
    for e in all_eqs:
        eq_by_uid.setdefault(e["user_id"], []).append(e)

    client_list = []
    total_mrr = 0.0
    total_surges = 0
    total_outages = 0
    active_outages = 0

    for c in clients:
        pinfo = PACKS.get(c["pack_id"], PACKS["pro"])
        mrr = float(pinfo["annual"] if c["billing_cycle"] == "annual" else pinfo["monthly"])
        total_mrr += mrr
        total_surges += int(c["surges_blocked"])
        total_outages += int(c["outages_bridged"])
        if c["grid_status"] == "outage":
            active_outages += 1
        cd = safe_user(c)
        cd["mrr_dt"] = mrr
        cd["pack_label"] = pinfo["name"]
        cd["equipment_count"] = len(eq_by_uid.get(c["id"], []))
        cd["metrics"] = compute_metrics(c, eq_by_uid.get(c["id"], []))
        client_list.append(cd)

    return jsonify({
        "admin": safe_user(admin_user),
        "kpis": {
            "total_clients": len(client_list),
            "mrr_dt": round(total_mrr, 0),
            "active_outages": active_outages,
            "total_surges_blocked": total_surges,
            "total_outages_bridged": total_outages,
            "pending_approvals": len(pending_approvals)
        },
        "clients": client_list,
        "pending_approvals": [dict(p) for p in pending_approvals],
        "invoices": [dict(i) for i in all_invoices],
        "notifications": [dict(n) for n in all_notifs],
        "traceability": [dict(l) for l in all_logs]
    })


@app.route("/api/admin/clients/<int:client_id>/action", methods=["POST"])
@login_required("admin")
def api_admin_client_action(admin_user, client_id):
    data = request.get_json(force=True)
    action = data.get("action")
    conn = get_db()
    target = conn.execute("SELECT * FROM users WHERE id = ? AND role = 'client'", (client_id,)).fetchone()
    if not target:
        conn.close()
        return jsonify({"error": "Client introuvable."}), 404

    result = {"ok": True}
    if action == "outage":
        result.update(trigger_outage_for_user(conn, target, admin_user["email"], "admin", "admin_panel"))
    elif action == "ai_alert":
        res = trigger_ai_alert_for_user(conn, target, admin_user["email"], "admin", "admin_panel")
        if res:
            result.update(res)
    elif action == "restore":
        conn.execute("UPDATE users SET grid_status = 'normal', battery_pct = MIN(99.0, battery_pct + 4.0) WHERE id = ?", (client_id,))
        log_trace(conn, client_id, admin_user["email"], "admin", "GRID_RESTORED", "admin_panel",
                  f"Réseau STEG rétabli à distance par Admin sur {target['business_name']}")
    elif action == "send_invoice":
        result.update(create_and_send_invoice(conn, target, admin_user["email"], "admin", "admin_panel"))
    else:
        conn.close()
        return jsonify({"error": "Action inconnue."}), 400

    conn.commit()
    conn.close()
    return jsonify(result)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    print(f"⚡ DimaEnergy Prototype running at http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=False)
