/* ==========================================================================
   DimaEnergy Full-Stack Client & Admin Prototype Controller
   ========================================================================== */

let APP = {
  user: null,
  packs: {},
  smtpConfigured: false,
  clientData: null,
  adminData: null
};

async function api(url, method = "GET", body = null) {
  const opts = { method, headers: {} };
  if (body !== null) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(url, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Erreur serveur");
  return data;
}

/* ---------------- THEME & ACCESSIBILITY ---------------- */
function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("dima_theme", next);
  document.getElementById("themeIcon").textContent = next === "dark" ? "☀️" : "🌙";
  document.getElementById("themeLabel").textContent = next === "dark" ? "Clair" : "Sombre";
}

function toggleLargeText() {
  const html = document.documentElement;
  const active = html.getAttribute("data-large-text") === "true";
  html.setAttribute("data-large-text", active ? "false" : "true");
}

function showToast(title, htmlBody, style = "") {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = "toast" + (style ? " " + style : "");
  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">
      <strong>${title}</strong>
      <button style="background:none;border:none;color:#fff;cursor:pointer;font-weight:700;" onclick="this.parentElement.parentElement.remove()">✕</button>
    </div>
    <div>${htmlBody}</div>
  `;
  stack.appendChild(el);
  setTimeout(() => { if (el.parentElement) el.remove(); }, 8000);
}

/* ---------------- NAVIGATION ---------------- */
function showView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById("view-" + viewId);
  if (target) target.classList.add("active");
  document.querySelectorAll(".nav-tab").forEach(b => {
    b.classList.toggle("active", b.dataset.view === viewId);
  });
  window.scrollTo({ top: 0 });
}

function goHome() {
  if (!APP.user) showView("public-home");
  else if (APP.user.role === "admin") showView("admin-fleet");
  else showView("client-live");
}

function renderNav() {
  const nav = document.getElementById("navTabs");
  const logoutBtn = document.getElementById("logoutBtn");
  const pill = document.getElementById("rolePill");

  if (!APP.user) {
    pill.textContent = "SFAX";
    logoutBtn.style.display = "none";
    nav.innerHTML = `
      <button class="nav-tab" data-view="public-home" onclick="showView('public-home')">✨ Découvrir</button>
      <button class="nav-tab" data-view="auth" onclick="openAuth('client-login')">🔐 Connexion / Inscription</button>
    `;
  } else if (APP.user.role === "admin") {
    pill.textContent = "ADMIN";
    logoutBtn.style.display = "inline-flex";
    nav.innerHTML = `
      <button class="nav-tab" data-view="admin-fleet" onclick="showView('admin-fleet')">🏢 Flotte Clients</button>
      <button class="nav-tab" data-view="admin-billing" onclick="showView('admin-billing')">📄 Factures &amp; Envois</button>
      <button class="nav-tab" data-view="admin-trace" onclick="showView('admin-trace')">🔎 Traçabilité Globale</button>
    `;
  } else {
    pill.textContent = "CLIENT";
    logoutBtn.style.display = "inline-flex";
    const pending = APP.clientData ? APP.clientData.approvals.filter(a => a.status === "pending").length : 0;
    nav.innerHTML = `
      <button class="nav-tab" data-view="client-live" onclick="showView('client-live')">
        ⚡ Suivi &amp; Équipements ${pending > 0 ? `<span class="nav-badge">${pending}</span>` : ""}
      </button>
      <button class="nav-tab" data-view="client-notifs" onclick="showView('client-notifs')">📩 WhatsApp &amp; Email</button>
      <button class="nav-tab" data-view="client-invoices" onclick="showView('client-invoices')">📄 Factures &amp; Analyses</button>
      <button class="nav-tab" data-view="client-ai" onclick="showView('client-ai')">🤖 IA &amp; Abonnement</button>
      <button class="nav-tab" data-view="client-trace" onclick="showView('client-trace')">🔎 Traçabilité</button>
    `;
  }
}

/* ---------------- PUBLIC PLANS & AUTH ---------------- */
function renderPublicPlans() {
  const el = document.getElementById("publicPlansGrid");
  el.innerHTML = Object.values(APP.packs).map(p => `
    <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;${p.id === "pro" ? "border:2px solid var(--accent);" : ""}">
      <div>
        <span class="tag tag-teal">${p.tag}</span>
        <h3 style="margin:0.5rem 0 0.25rem 0;">${p.name}</h3>
        <div style="font-size:1.75rem;font-weight:800;">${p.annual} DT <span class="muted" style="font-size:0.82rem;font-weight:600;">/ mois annuel</span></div>
        <div class="muted" style="font-size:0.78rem;">ou ${p.monthly} DT mensuel • Setup ${p.setup} DT</div>
        <p class="muted" style="font-size:0.84rem;margin:0.7rem 0 1rem 0;">${p.desc}</p>
      </div>
      <button class="btn ${p.id === "pro" ? "btn-primary" : "btn-outline"} btn-sm" onclick="openAuth('client-signup', '${p.id}')">Créer compte avec ${p.name}</button>
    </div>
  `).join("");
}

function openAuth(mode = "client-login", packId = null) {
  showView("auth");
  if (mode === "client-signup") {
    toggleClientAuthMode("signup");
    if (packId) document.getElementById("suPack").value = packId;
  } else {
    toggleClientAuthMode("login");
  }
}

function toggleClientAuthMode(mode) {
  document.getElementById("swClientLogin").classList.toggle("active", mode === "login");
  document.getElementById("swClientSignup").classList.toggle("active", mode === "signup");
  document.getElementById("formClientLogin").style.display = mode === "login" ? "block" : "none";
  document.getElementById("formClientSignup").style.display = mode === "signup" ? "block" : "none";
  document.getElementById("clientAuthErr").style.display = "none";
}

function quickClient(email) {
  toggleClientAuthMode("login");
  document.getElementById("clEmail").value = email;
  document.getElementById("clPass").value = "client123";
  submitClientLogin(new Event("submit"));
}

function quickAdmin() {
  document.getElementById("adEmail").value = "admin@dimaenergy.tn";
  document.getElementById("adPass").value = "admin123";
  submitAdminLogin(new Event("submit"));
}

async function submitClientLogin(e) {
  e.preventDefault();
  const errEl = document.getElementById("clientAuthErr");
  errEl.style.display = "none";
  try {
    const res = await api("/api/auth/login", "POST", {
      email: document.getElementById("clEmail").value,
      password: document.getElementById("clPass").value,
      role: "client"
    });
    APP.user = res.user;
    await enterPortal();
  } catch (err) {
    errEl.textContent = err.message;
    errEl.style.display = "block";
  }
}

async function submitClientSignup(e) {
  e.preventDefault();
  const errEl = document.getElementById("clientAuthErr");
  errEl.style.display = "none";
  try {
    const res = await api("/api/auth/register", "POST", {
      full_name: document.getElementById("suName").value,
      business_name: document.getElementById("suBiz").value,
      business_type: document.getElementById("suType").value,
      city: document.getElementById("suCity").value,
      email: document.getElementById("suEmail").value,
      phone_whatsapp: document.getElementById("suPhone").value,
      pack_id: document.getElementById("suPack").value,
      password: document.getElementById("suPass").value
    });
    APP.user = res.user;
    showToast("🎉 Compte créé !", `Bienvenue ${res.user.business_name}. Vos équipements par défaut sont prêts — ajoutez les vôtres !`);
    await enterPortal();
  } catch (err) {
    errEl.textContent = err.message;
    errEl.style.display = "block";
  }
}

async function submitAdminLogin(e) {
  e.preventDefault();
  const errEl = document.getElementById("adminAuthErr");
  errEl.style.display = "none";
  try {
    const res = await api("/api/auth/login", "POST", {
      email: document.getElementById("adEmail").value,
      password: document.getElementById("adPass").value,
      role: "admin"
    });
    APP.user = res.user;
    await enterPortal();
  } catch (err) {
    errEl.textContent = err.message;
    errEl.style.display = "block";
  }
}

async function doLogout() {
  await api("/api/auth/logout", "POST");
  APP.user = null;
  APP.clientData = null;
  APP.adminData = null;
  renderNav();
  showView("public-home");
}

async function enterPortal() {
  renderNav();
  if (APP.user.role === "admin") {
    await loadAdminOverview();
    showView("admin-fleet");
  } else {
    await loadClientDashboard();
    showView("client-live");
  }
}

/* ---------------- CLIENT PORTAL ---------------- */
function fmtMins(m) {
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  return `${hh}h ${String(mm).padStart(2, "0")} min`;
}

async function loadClientDashboard() {
  const data = await api("/api/client/dashboard");
  APP.clientData = data;
  APP.user = data.user;
  const currentActive = document.querySelector(".view.active")?.id?.replace("view-", "") || "client-live";
  renderNav();
  document.querySelectorAll(".nav-tab").forEach(b => b.classList.toggle("active", b.dataset.view === currentActive));

  const u = data.user;
  const m = data.metrics;
  const p = APP.packs[u.pack_id] || { name: u.pack_id, tag: "" };

  document.getElementById("clPackBadge").textContent = `${p.name} (${p.tag}) • ${u.city}`;
  document.getElementById("clWelcomeTitle").textContent = u.business_name;
  document.getElementById("clWelcomeSub").textContent = `${u.full_name} • ${u.email} • WhatsApp : ${u.phone_whatsapp}`;
  document.getElementById("clSmtpTag").textContent = APP.smtpConfigured
    ? "✓ SMTP Réel + WhatsApp Actifs"
    : "✓ WhatsApp Réel (wa.me) + Boîte Email Test";

  // Status banner
  const banner = document.getElementById("clStatusBanner");
  const isOutage = u.grid_status === "outage";
  const isSurge = u.grid_status === "surge";
  banner.className = "status-banner" + (isOutage ? " outage" : isSurge ? " surge" : "");
  document.getElementById("btnClOutage").style.display = isOutage ? "none" : "inline-flex";
  document.getElementById("btnClRestore").style.display = (isOutage || isSurge) ? "inline-flex" : "none";

  if (isOutage) {
    document.getElementById("clBannerTitle").textContent = "⚡ MODE SECOURS ACTIF — Coupure STEG (Relais 14 ms)";
    document.getElementById("clBannerSub").textContent = m.non_vital_on_kw > 0
      ? `Attention : ${m.non_vital_on_kw} kW de charges non prioritaires sont encore allumées — approuvez leur arrêt ci-dessous pour gagner +${m.autonomy_gain_if_shed_min} min !`
      : "Optimal ! Seuls vos circuits vitaux tournent sur batterie.";
  } else if (isSurge) {
    document.getElementById("clBannerTitle").textContent = "🛡️ SURTENSION 265V BLOQUÉE — Équipements indemnes";
    document.getElementById("clBannerSub").textContent = "Le pic a été filtré avant vos compresseurs. Cliquez sur Rétablir STEG pour revenir au nominal.";
  } else {
    document.getElementById("clBannerTitle").textContent = "✓ Réseau STEG Normal (230V) — Armoire en veille active";
    document.getElementById("clBannerSub").textContent = "Protection surtensions 365 j/an active • Batterie prête à basculer en <20 ms.";
  }

  // KPIs
  document.getElementById("clKw").textContent = `${m.total_kw.toFixed(1)} kW`;
  document.getElementById("clKwDetail").textContent = `Vitaux : ${m.vital_kw.toFixed(1)} kW • Non-vitaux ON : ${m.non_vital_on_kw.toFixed(1)} kW`;
  document.getElementById("clBatPct").textContent = `${Math.round(u.battery_pct)}%`;
  document.getElementById("clAutonomy").textContent = `Autonomie actuelle : ${fmtMins(m.autonomy_now_min)}`;
  document.getElementById("clProtCount").textContent = `${u.outages_bridged} / ${u.surges_blocked}`;
  document.getElementById("clAiSave").textContent = `+${Math.round(u.ai_savings_dt)} DT`;

  // Pending Approvals
  const pending = data.approvals.filter(a => a.status === "pending");
  const pWrap = document.getElementById("clPendingApprovalsWrap");
  pWrap.style.display = pending.length ? "block" : "none";
  document.getElementById("clPendingApprovalsList").innerHTML = pending.map(a => {
    const waNotif = data.notifications.find(n => n.channel === "whatsapp" && n.action_url && n.action_url.includes(a.token));
    return `
      <div class="approval-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
          <strong>${a.title}</strong>
          <span class="tag tag-amber">+${a.estimated_autonomy_gain_min} min / +${Math.round(a.estimated_saving_dt)} DT/mois</span>
        </div>
        <div class="muted" style="font-size:0.86rem;margin-bottom:0.55rem;">
          Équipements à éteindre : <strong>${a.target_equipment_names.join(", ")}</strong>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="resolveApproval('${a.token}', 'approved', 'web_portal')">✓ Approuver l'arrêt (Turn Off)</button>
          <button class="btn btn-outline btn-sm" onclick="resolveApproval('${a.token}', 'rejected', 'web_portal')">Garder allumé</button>
          <a class="btn btn-outline btn-sm" href="/approve/${a.token}" target="_blank">🔗 Ouvrir lien Email/Mobile</a>
          ${waNotif ? `<a class="btn btn-outline btn-sm" href="${waNotif.wa_link}" target="_blank">📱 Ouvrir dans vrai WhatsApp</a>` : ""}
        </div>
      </div>
    `;
  }).join("");

  // Equipments list
  document.getElementById("clEquipmentsList").innerHTML = data.equipments.length
    ? data.equipments.map(eq => `
      <div class="eq-row">
        <div>
          <div style="font-weight:700;font-size:0.93rem;">${eq.name}</div>
          <div style="display:flex;align-items:center;gap:0.45rem;margin-top:0.2rem;flex-wrap:wrap;">
            <span class="muted" style="font-size:0.8rem;">${eq.category} • ${Number(eq.power_kw).toFixed(1)} kW</span>
            <span class="tag ${eq.is_vital ? "tag-teal" : "tag-amber"}" style="cursor:pointer;" title="Cliquer pour changer priorité" onclick="toggleVital(${eq.id}, ${eq.is_vital ? 0 : 1})">
              ${eq.is_vital ? "Vital protégé" : "Non-prioritaire"}
            </span>
            ${!eq.is_on ? `<span class="tag tag-muted">Éteint</span>` : ""}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <label class="toggle">
            <input type="checkbox" ${eq.is_on ? "checked" : ""} onchange="toggleEq(${eq.id}, this.checked)" />
            <span class="slider"></span>
          </label>
          <button class="icon-btn" style="height:30px;padding:0 0.55rem;color:var(--danger);" title="Supprimer" onclick="deleteEq(${eq.id})">🗑️</button>
        </div>
      </div>
    `).join("")
    : `<p class="muted">Aucun équipement ajouté. Utilisez le formulaire à droite.</p>`;

  // Notifications Inbox
  document.getElementById("clNotifsList").innerHTML = data.notifications.map(n => `
    <div class="notif-item">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
        <div>
          <span class="tag ${n.channel === "whatsapp" ? "tag-teal" : "tag-amber"}">${n.channel === "whatsapp" ? "📱 WhatsApp" : "📧 Email"}</span>
          <strong style="margin-left:0.45rem;">${n.subject}</strong>
        </div>
        <span class="muted" style="font-size:0.78rem;">${n.created_at} • Dest : ${n.recipient} (${n.delivery_status})</span>
      </div>
      <div style="white-space:pre-line;color:var(--text);margin:0.4rem 0;">${n.body}</div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.5rem;">
        ${n.action_url ? `<a class="btn btn-primary btn-sm" href="${n.action_url}" target="_blank">✓ Ouvrir le lien d'action / document</a>` : ""}
        ${n.wa_link ? `<a class="btn btn-outline btn-sm" href="${n.wa_link}" target="_blank">📱 Envoyer/Tester dans vrai WhatsApp</a>` : ""}
      </div>
    </div>
  `).join("") || `<p class="muted">Aucune notification encore envoyée.</p>`;

  // Invoices
  document.getElementById("clInvoicesTbody").innerHTML = data.invoices.map(i => `
    <tr>
      <td><strong>${i.invoice_number}</strong></td>
      <td>${i.period_label}</td>
      <td>${i.pack_name}</td>
      <td><strong>${Number(i.amount_ttc).toFixed(2)} DT</strong></td>
      <td>${i.outages_bridged} coup. / ${i.surges_blocked} surt.</td>
      <td style="color:var(--accent);font-weight:700;">+${Math.round(i.ai_savings_dt)} DT</td>
      <td><a class="btn btn-outline btn-sm" href="/invoice/${i.id}" target="_blank">🖨️ Voir / PDF</a></td>
    </tr>
  `).join("") || `<tr><td colspan="7" class="muted">Aucune facture encore générée. Cliquez sur le bouton ci-dessus !</td></tr>`;

  // Profile inputs
  document.getElementById("profPhone").value = u.phone_whatsapp;
  document.getElementById("profPack").value = u.pack_id;
  document.getElementById("profCycle").value = u.billing_cycle;

  // Traceability table
  document.getElementById("clTraceTbody").innerHTML = data.traceability.map(l => `
    <tr>
      <td style="white-space:nowrap;">${l.created_at}</td>
      <td><span class="tag tag-teal">${l.event_type}</span></td>
      <td>${l.actor_email} <span class="muted">(${l.actor_role})</span></td>
      <td><span class="tag tag-muted">${l.channel}</span></td>
      <td>${l.summary}</td>
    </tr>
  `).join("");
}

async function addEquipment(e) {
  e.preventDefault();
  await api("/api/client/equipments", "POST", {
    name: document.getElementById("eqName").value,
    category: document.getElementById("eqCat").value,
    power_kw: parseFloat(document.getElementById("eqKw").value),
    is_vital: document.getElementById("eqVital").value === "1"
  });
  document.getElementById("eqName").value = "";
  showToast("✓ Équipement ajouté", "Enregistré dans la base SQLite et journalisé dans la traçabilité.");
  await loadClientDashboard();
}

async function toggleEq(id, isOn) {
  await api(`/api/client/equipments/${id}`, "PATCH", { is_on: isOn });
  await loadClientDashboard();
}

async function toggleVital(id, isVital) {
  await api(`/api/client/equipments/${id}`, "PATCH", { is_vital: !!isVital });
  await loadClientDashboard();
}

async function deleteEq(id) {
  await api(`/api/client/equipments/${id}`, "DELETE");
  await loadClientDashboard();
}

async function runScenario(type) {
  const res = await api(`/api/scenarios/${type}`, "POST");
  if (type === "outage") {
    const wa = res.dispatch?.wa_link;
    showToast(
      "⚡ Coupure STEG simulée !",
      `Relais 14 ms actif. Notification d'approbation envoyée par Email & WhatsApp.` +
      (wa ? `<br><a href="${wa}" target="_blank">📱 Ouvrir dans mon vrai WhatsApp →</a>` : ""),
      "amber"
    );
  } else if (type === "surge") {
    showToast("🛡️ Surtension 265V bloquée !", "Alerte envoyée sur WhatsApp & Email + enregistrée en traçabilité.", "red");
  } else if (type === "ai-alert") {
    const wa = res.dispatch?.wa_link;
    showToast(
      "🤖 Alerte DimaAI envoyée !",
      `Perte détectée (+${Math.round(res.saving_dt || 0)} DT/mois). Confirmez l'arrêt ci-dessus.` +
      (wa ? `<br><a href="${wa}" target="_blank">📱 Ouvrir dans vrai WhatsApp →</a>` : ""),
      "amber"
    );
  } else if (type === "restore") {
    showToast("✓ Réseau STEG rétabli", "Recharge automatique batterie en cours.");
  }
  await loadClientDashboard();
}

async function resolveApproval(token, decision, via) {
  await api(`/api/approvals/${token}/resolve`, "POST", { decision, via });
  showToast(
    decision === "approved" ? "✓ Arrêt approuvé & exécuté !" : "Demande refusée",
    decision === "approved"
      ? "Les équipements non prioritaires ont été coupés en base de données et votre autonomie a augmenté."
      : "Les équipements ont été maintenus allumés."
  );
  await loadClientDashboard();
}

async function generateClientInvoice() {
  const res = await api("/api/invoices/generate", "POST");
  const wa = res.dispatch?.wa_link;
  showToast(
    `📄 Facture ${res.invoice_number} générée & envoyée !`,
    `<a href="${res.invoice_url}" target="_blank">🖨️ Ouvrir la Facture &amp; Analyse PDF</a>` +
    (wa ? ` • <a href="${wa}" target="_blank">📱 Envoyer sur WhatsApp</a>` : "")
  );
  await loadClientDashboard();
}

async function updateProfile(e) {
  e.preventDefault();
  await api("/api/client/profile", "POST", {
    phone_whatsapp: document.getElementById("profPhone").value,
    pack_id: document.getElementById("profPack").value,
    billing_cycle: document.getElementById("profCycle").value
  });
  showToast("✓ Profil mis à jour", "Votre numéro WhatsApp et abonnement ont été enregistrés.");
  await loadClientDashboard();
}

function calcAiGain() {
  const bill = Number(document.getElementById("aiBillIn").value);
  const eq = Number(document.getElementById("aiEqIn").value);
  const cuts = Number(document.getElementById("aiCutIn").value);
  document.getElementById("aiBillLbl").textContent = `${bill.toLocaleString("fr-FR")} DT`;
  document.getElementById("aiEqLbl").textContent = eq;
  document.getElementById("aiCutLbl").textContent = cuts;
  const billSave = Math.round(bill * 12 * 0.15);
  const lossSave = Math.round(cuts * (220 + eq * 65) + eq * 280);
  document.getElementById("aiGainOut").textContent = `${(billSave + lossSave).toLocaleString("fr-FR")} DT / an`;
  document.getElementById("aiBreakOut").textContent = `Facture IA : ${billSave.toLocaleString("fr-FR")} DT + Pertes évitées : ${lossSave.toLocaleString("fr-FR")} DT`;
}

/* ---------------- ADMIN PORTAL ---------------- */
async function loadAdminOverview() {
  const d = await api("/api/admin/overview");
  APP.adminData = d;
  document.getElementById("adClients").textContent = d.kpis.total_clients;
  document.getElementById("adMrr").textContent = `${Number(d.kpis.mrr_dt).toLocaleString("fr-FR")} DT`;
  document.getElementById("adPending").textContent = `${d.kpis.active_outages} / ${d.kpis.pending_approvals}`;
  document.getElementById("adSurges").textContent = d.kpis.total_surges_blocked;

  document.getElementById("adClientsTbody").innerHTML = d.clients.map(c => `
    <tr>
      <td><strong>${c.business_name}</strong><br><span class="muted" style="font-size:0.78rem;">${c.business_type} • ${c.city}</span></td>
      <td><strong>${c.pack_label}</strong><br><span class="muted" style="font-size:0.78rem;">${c.mrr_dt} DT/mois</span></td>
      <td><span class="tag ${c.grid_status === "outage" ? "tag-amber" : "tag-teal"}">${c.grid_status === "outage" ? "⚡ SECOURS" : "✓ NORMAL"}</span></td>
      <td><strong>${Math.round(c.battery_pct)}%</strong> • ${c.metrics.total_kw} kW<br><span class="muted" style="font-size:0.78rem;">${c.equipment_count} équipements</span></td>
      <td style="font-size:0.78rem;">${c.email}<br>${c.phone_whatsapp}</td>
      <td>
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
          <button class="btn btn-danger btn-sm" onclick="adminAction(${c.id}, 'outage')">⚡ Coupure</button>
          <button class="btn btn-amber btn-sm" onclick="adminAction(${c.id}, 'ai_alert')">🤖 Alerte IA</button>
          <button class="btn btn-primary btn-sm" onclick="adminAction(${c.id}, 'send_invoice')">📄 Facture</button>
          ${c.grid_status !== "normal" ? `<button class="btn btn-outline btn-sm" onclick="adminAction(${c.id}, 'restore')">✓ Rétablir</button>` : ""}
        </div>
      </td>
    </tr>
  `).join("");

  document.getElementById("adInvoicesTbody").innerHTML = d.invoices.map(i => `
    <tr>
      <td><strong>${i.invoice_number}</strong></td>
      <td>${i.business_name}</td>
      <td>${Number(i.amount_ttc).toFixed(2)} DT</td>
      <td><span class="tag tag-teal">${i.status}</span></td>
      <td><a class="btn btn-outline btn-sm" href="/invoice/${i.id}" target="_blank">PDF</a></td>
    </tr>
  `).join("");

  document.getElementById("adNotifsList").innerHTML = d.notifications.slice(0, 12).map(n => `
    <div class="notif-item">
      <div style="display:flex;justify-content:space-between;gap:0.4rem;flex-wrap:wrap;">
        <strong>${n.channel === "whatsapp" ? "📱" : "📧"} ${n.business_name} — ${n.subject}</strong>
        <span class="muted" style="font-size:0.74rem;">${n.created_at}</span>
      </div>
      <div class="muted" style="font-size:0.78rem;margin-top:0.2rem;">Dest: ${n.recipient} (${n.delivery_status})</div>
    </div>
  `).join("");

  document.getElementById("adTraceTbody").innerHTML = d.traceability.map(l => `
    <tr>
      <td style="white-space:nowrap;">${l.created_at}</td>
      <td>#${l.user_id || "—"}</td>
      <td>${l.actor_email} <span class="muted">(${l.actor_role})</span></td>
      <td><span class="tag tag-teal">${l.event_type}</span></td>
      <td><span class="tag tag-muted">${l.channel}</span></td>
      <td>${l.summary}</td>
    </tr>
  `).join("");
}

async function adminAction(clientId, action) {
  const res = await api(`/api/admin/clients/${clientId}/action`, "POST", { action });
  const wa = res.dispatch?.wa_link;
  showToast(
    `🛡️ Action Admin exécutée (${action})`,
    `Client #${clientId} mis à jour en SQLite + notification envoyée.` +
    (wa ? `<br><a href="${wa}" target="_blank">📱 Voir message WhatsApp →</a>` : "")
  );
  await loadAdminOverview();
}

/* ---------------- INIT ---------------- */
(async function init() {
  if (localStorage.getItem("dima_theme") === "dark") toggleTheme();
  calcAiGain();
  const me = await api("/api/me");
  APP.packs = me.packs;
  APP.smtpConfigured = me.smtp_configured;
  APP.user = me.user;
  renderPublicPlans();

  if (APP.user) {
    await enterPortal();
  } else {
    renderNav();
    showView("public-home");
  }
})();
