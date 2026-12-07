# ⚡ DimaEnergy — Backup-as-a-Service (Sfax, Tunisie)

Full-stack interactive prototype for **DimaEnergy**, a zero-CAPEX Backup-as-a-Service (BaaS) platform helping Tunisian urban businesses (starting in **Sfax**: *Pâtisserie Dammak*, *Salle de sport Omega*, *Hôtel Borj Dhiafa*) stay operational during STEG outages and protect critical equipment from voltage surges.

---

## ✨ Key Features Included in This Prototype

- **Dual Portals (Role-Based Auth)**
  - **Client Portal (Battery User)**: Sign up with a real account, choose a subscription pack, add/toggle/delete your own equipments (*Vital* vs *Non-Priority*), and manage your WhatsApp contact.
  - **Admin Portal (DimaEnergy Operations Sfax)**: Supervise all subscribed clients, track live **MRR**, trigger remote outage/AI scenarios on any client, issue invoices, and inspect the global audit log.
- **Real Outage & AI Turn-Off Approval Scenarios**
  - Trigger a STEG outage (`14 ms` switchover) or an AI high-loss alert → the backend generates a secure approval link (`/approve/<token>`) and dispatches **WhatsApp (`wa.me` + optional CallMeBot)** and **Email (optional SMTP + built-in inbox)** notifications.
  - Approving the turn-off switches non-priority equipments `OFF` in SQLite, recalculates live battery autonomy, and updates monthly DT savings.
- **Official Printable Invoices & Monthly Analysis Reports (`/invoice/<id>`)**
  - Auto-calculates HT, TVA (19%), TTC + bridged outages, blocked surges, and AI savings, ready to print/save as PDF and send via Email/WhatsApp.
- **Full Traceability Audit Trail**
  - Every login, equipment change, outage, approval, and invoice is timestamped in SQLite and exportable as **CSV** (`/api/traceability/export`).
- **Accessible Minimalist UI**: Light & Dark Mode + `A+` large-text mode for all ages.

---

## 📂 Project Structure

```text
demo/
├── app.py                  # Flask server, REST API, Auth, Scenarios, Invoices & CSV export
├── database.py             # SQLite schema (6 tables) + automatic Sfax demo seed data
├── notifications.py        # Multi-channel Email (SMTP) & WhatsApp (wa.me / CallMeBot) dispatcher
├── templates/
│   ├── index.html          # Main web UI (Public Showcase, Client Portal & Admin Portal)
│   └── invoice.html        # Printable official Invoice + Monthly Analysis Report
├── static/
│   ├── styles.css          # Minimalist Light/Dark Mode design system
│   └── app.js              # Frontend state & API integration
├── requirements.txt        # Python dependencies (flask, gunicorn, requests)
├── render.yaml & Procfile  # Ready-to-deploy config for Render.com / Railway
├── .env.example            # Optional SMTP Gmail / CallMeBot configuration template
├── start_local.bat         # One-click Windows launcher
└── README_HOSTING.md       # Step-by-step free cloud deployment guide (Render.com)
```

---

## 🚀 Quick Start (Run Locally in 2 Steps)

> Requires **Python 3.10+**

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
2. **Start the server**:
   ```bash
   python app.py
   ```
   *(On Windows, you can also just double-click `start_local.bat`.)*

3. Open **`http://127.0.0.1:5000`** in your browser. The SQLite database (`dimaenergy.db`) is created and seeded automatically on first launch!

---

## 🔐 Pre-Seeded Demo Accounts (Sfax)

| Role | Email | Password | Establishment |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@dimaenergy.tn` | `admin123` | DimaEnergy Operations (Sfax) |
| **Client** | `dammak@sfax.tn` | `client123` | Pâtisserie Dammak (Pack Pro) |
| **Client** | `omega@sfax.tn` | `client123` | Salle de sport Omega (Pack Pro) |
| **Client** | `borjdhiafa@sfax.tn` | `client123` | Hôtel Borj Dhiafa (Pack Intense) |

*(You can also register any new client account directly from **Créer un compte**.)*

---

## ☁️ Optional: Real Emails & Free Cloud Hosting

- **Real SMTP Emails**: Copy `.env.example` to `.env` and fill in your Gmail App Password (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`). Never commit `.env` to GitHub!
- **Free Hosting**: See `README_HOSTING.md` to deploy in 3 minutes on **Render.com** using the included `render.yaml`.

---

## 👥 Team
**Nour Abed & Med Salim Gharsellaoui** — Entrepreneurship Project (*DimaEnergy*, Sfax, Tunisia).
