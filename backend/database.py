import os
import json
import sqlite3
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.environ.get("DIMA_DB_PATH", os.path.join(BASE_DIR, "dimaenergy.db"))

PACKS = {
    "dimacare": {
        "id": "dimacare", "name": "DimaCare", "tag": "Déjà équipé",
        "monthly": 190, "annual": 165, "setup": 600, "battery_kwh": 0.0,
        "desc": "Pour sites déjà équipés voulant l'Assistant IA, alertes WhatsApp et maintenance Sfax."
    },
    "essentiel": {
        "id": "essentiel", "name": "Pack Essentiel", "tag": "5 kW / 5.12 kWh",
        "monthly": 590, "annual": 520, "setup": 1200, "battery_kwh": 5.12,
        "desc": "Cafés spécialisés, petites pâtisseries et commerces urbains (≤ 3,5 kW vital)."
    },
    "pro": {
        "id": "pro", "name": "Pack Pro", "tag": "8 kW / 10.24 kWh",
        "monthly": 950, "annual": 850, "setup": 1600, "battery_kwh": 10.24,
        "desc": "Pâtisseries (Dammak), restaurants avec chambres froides et salles de sport (Omega)."
    },
    "intense": {
        "id": "intense", "name": "Pack Intense", "tag": "12 kW 3-Ph / 15.36 kWh",
        "monthly": 1450, "annual": 1280, "setup": 2200, "battery_kwh": 15.36,
        "desc": "Hôtels urbains (Borj Dhiafa), grands restaurants et sites triphasés (SLA <2h)."
    }
}


def now_iso():
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()

    cur.executescript("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        role TEXT NOT NULL DEFAULT 'client',
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        full_name TEXT NOT NULL,
        business_name TEXT NOT NULL,
        business_type TEXT NOT NULL DEFAULT 'Pâtisserie / Restaurant',
        city TEXT NOT NULL DEFAULT 'Sfax',
        phone_whatsapp TEXT NOT NULL DEFAULT '+21622000000',
        pack_id TEXT NOT NULL DEFAULT 'pro',
        billing_cycle TEXT NOT NULL DEFAULT 'annual',
        battery_kwh REAL NOT NULL DEFAULT 10.24,
        battery_pct REAL NOT NULL DEFAULT 94.0,
        grid_status TEXT NOT NULL DEFAULT 'normal',
        surges_blocked INTEGER NOT NULL DEFAULT 7,
        outages_bridged INTEGER NOT NULL DEFAULT 12,
        ai_savings_dt REAL NOT NULL DEFAULT 240.0,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS equipments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'Froid',
        power_kw REAL NOT NULL DEFAULT 1.0,
        is_vital INTEGER NOT NULL DEFAULT 1,
        is_on INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS approval_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        token TEXT NOT NULL UNIQUE,
        trigger_type TEXT NOT NULL,
        title TEXT NOT NULL,
        message TEXT NOT NULL,
        target_equipment_ids TEXT NOT NULL,
        target_equipment_names TEXT NOT NULL,
        estimated_saving_dt REAL NOT NULL DEFAULT 0,
        estimated_autonomy_gain_min INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'pending',
        approved_via TEXT,
        created_at TEXT NOT NULL,
        resolved_at TEXT,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        channel TEXT NOT NULL,
        recipient TEXT NOT NULL,
        subject TEXT NOT NULL,
        body TEXT NOT NULL,
        action_url TEXT,
        wa_link TEXT,
        delivery_status TEXT NOT NULL DEFAULT 'logged',
        created_at TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS invoices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_number TEXT NOT NULL UNIQUE,
        user_id INTEGER NOT NULL,
        period_label TEXT NOT NULL,
        pack_name TEXT NOT NULL,
        amount_ht REAL NOT NULL,
        tva_19 REAL NOT NULL,
        amount_ttc REAL NOT NULL,
        outages_bridged INTEGER NOT NULL DEFAULT 0,
        surges_blocked INTEGER NOT NULL DEFAULT 0,
        ai_savings_dt REAL NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'Envoyée',
        sent_channels TEXT NOT NULL DEFAULT 'Email, WhatsApp',
        created_at TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS traceability_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        actor_email TEXT NOT NULL,
        actor_role TEXT NOT NULL,
        event_type TEXT NOT NULL,
        channel TEXT NOT NULL DEFAULT 'web',
        summary TEXT NOT NULL,
        details_json TEXT,
        created_at TEXT NOT NULL
    );
    """)

    # Check if already seeded
    cur.execute("SELECT COUNT(*) FROM users")
    if cur.fetchone()[0] == 0:
        seed_demo_data(conn)

    conn.commit()
    conn.close()


def log_trace(conn, user_id, actor_email, actor_role, event_type, channel, summary, details=None):
    conn.execute(
        """INSERT INTO traceability_logs
           (user_id, actor_email, actor_role, event_type, channel, summary, details_json, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (user_id, actor_email, actor_role, event_type, channel, summary,
         json.dumps(details or {}, ensure_ascii=False), now_iso())
    )


def seed_demo_data(conn):
    ts = now_iso()
    t_prev = (datetime.now() - timedelta(days=5)).strftime("%Y-%m-%d %H:%M:%S")
    t_old = (datetime.now() - timedelta(days=25)).strftime("%Y-%m-%d %H:%M:%S")

    # 1. Admin Account
    conn.execute(
        """INSERT INTO users (role, email, password_hash, full_name, business_name, business_type, city, phone_whatsapp, pack_id, battery_kwh, battery_pct, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        ("admin", "admin@dimaenergy.tn", generate_password_hash("admin123"),
         "Nour Abed & Med Salim", "DimaEnergy Opérations Sfax", "Opérateur BaaS", "Sfax",
         "+21622000111", "intense", 0, 100, t_old)
    )

    # 2. Seed the 3 Real Sfax Early Adopters
    demo_clients = [
        {
            "email": "dammak@sfax.tn", "pw": "client123", "full_name": "Gérant Pâtisserie Dammak",
            "business_name": "Pâtisserie Dammak", "business_type": "Pâtisserie / Restaurant",
            "phone": "+21622450890", "pack": "pro", "kwh": 10.24, "pct": 94.0,
            "surges": 7, "outages": 14, "ai_save": 245.0,
            "equipments": [
                ("Chambres froides (x2)", "Froid", 1.8, 1, 1),
                ("Vitrines réfrigérées", "Froid", 0.9, 1, 1),
                ("Caisses POS / TPE / Wi-Fi", "Caisse/IT", 0.5, 1, 1),
                ("Éclairage comptoir LED", "Éclairage", 0.3, 1, 1),
                ("Climatisation salle arrière", "Climatisation", 2.8, 0, 1),
                ("Chauffe-eau laboratoire", "Autre", 2.0, 0, 1),
            ]
        },
        {
            "email": "omega@sfax.tn", "pw": "client123", "full_name": "Directeur Salle Omega",
            "business_name": "Salle de sport Omega", "business_type": "Salle de sport",
            "phone": "+21623510420", "pack": "pro", "kwh": 10.24, "pct": 91.0,
            "surges": 9, "outages": 11, "ai_save": 210.0,
            "equipments": [
                ("Tapis de course & cardio", "Cardio", 2.4, 1, 1),
                ("Contrôle d'accès & réception", "Caisse/IT", 0.5, 1, 1),
                ("Éclairage LED & sono", "Éclairage", 0.8, 1, 1),
                ("Climatisation plateau muscu", "Climatisation", 3.4, 0, 1),
                ("Chauffe-eau vestiaires", "Autre", 2.2, 0, 1),
            ]
        },
        {
            "email": "borjdhiafa@sfax.tn", "pw": "client123", "full_name": "Responsable Tech Borj Dhiafa",
            "business_name": "Hôtel Borj Dhiafa", "business_type": "Hôtel urbain",
            "phone": "+21674274000", "pack": "intense", "kwh": 15.36, "pct": 97.0,
            "surges": 11, "outages": 16, "ai_save": 430.0,
            "equipments": [
                ("Réception, PMS IT & TPE", "Caisse/IT", 1.4, 1, 1),
                ("Chambres froides restaurant", "Froid", 3.2, 1, 1),
                ("Éclairage sécurité couloirs", "Éclairage", 1.5, 1, 1),
                ("Relais instantané avant groupe", "Autre", 1.0, 1, 1),
                ("Éclairage extérieur façade", "Éclairage", 2.5, 0, 1),
                ("Pompes spa secondaires", "Autre", 3.6, 0, 1),
            ]
        }
    ]

    for idx, c in enumerate(demo_clients, start=1):
        cur = conn.execute(
            """INSERT INTO users
               (role, email, password_hash, full_name, business_name, business_type, city, phone_whatsapp,
                pack_id, billing_cycle, battery_kwh, battery_pct, grid_status, surges_blocked, outages_bridged, ai_savings_dt, created_at)
               VALUES ('client', ?, ?, ?, ?, ?, 'Sfax', ?, ?, 'annual', ?, ?, 'normal', ?, ?, ?, ?)""",
            (c["email"], generate_password_hash(c["pw"]), c["full_name"], c["business_name"],
             c["business_type"], c["phone"], c["pack"], c["kwh"], c["pct"],
             c["surges"], c["outages"], c["ai_save"], t_old)
        )
        uid = cur.lastrowid

        for eq in c["equipments"]:
            conn.execute(
                """INSERT INTO equipments (user_id, name, category, power_kw, is_vital, is_on, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?)""",
                (uid, eq[0], eq[1], eq[2], eq[3], eq[4], t_old)
            )

        # Seed initial monthly invoice
        pinfo = PACKS[c["pack"]]
        ht = float(pinfo["annual"])
        tva = round(ht * 0.19, 2)
        ttc = round(ht + tva, 2)
        conn.execute(
            """INSERT INTO invoices
               (invoice_number, user_id, period_label, pack_name, amount_ht, tva_19, amount_ttc,
                outages_bridged, surges_blocked, ai_savings_dt, status, sent_channels, created_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Payée', 'Email, WhatsApp', ?)""",
            (f"FAC-2026-00{idx}", uid, "Novembre 2026", f"{pinfo['name']} ({pinfo['tag']})",
             ht, tva, ttc, 3, c["surges"], c["ai_save"], t_prev)
        )

        # Seed initial traceability entries
        log_trace(conn, uid, "admin@dimaenergy.tn", "admin", "SITE_COMMISSIONED", "admin_panel",
                  f"Mise en service armoire {pinfo['name']} chez {c['business_name']} (Sfax)",
                  {"pack": c["pack"], "battery_kwh": c["kwh"]})
        log_trace(conn, uid, "system@dimaenergy.tn", "system_ai", "SURGE_BLOCKED", "iot_cabinet",
                  f"Pic STEG 262V intercepté automatiquement — équipements protégés ({c['business_name']})",
                  {"voltage_peak": 262, "switchover_ms": 0})
