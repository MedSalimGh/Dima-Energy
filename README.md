<div align="center">

<a href="https://dimaenergy-frontend.onrender.com/">
  <img src="./public/brand/dimaenergy-banner.svg" alt="DimaEnergy Battery-as-a-Service Banner" width="100%" />
</a>

<br />

### **Your business never stops. Neither should your power.**

*Silent Battery-as-a-Service (BaaS) protecting Tunisian SMEs (bakeries, gyms, hotels) against STEG outages &amp; voltage surges — with **zero upfront hardware CAPEX**.*

<p>
  <a href="https://dimaenergy-frontend.onrender.com/"><img src="https://img.shields.io/badge/LIVE_WEBSITE-dimaenergy--frontend-B6F36B?style=for-the-badge&logo=googlechrome&logoColor=07111F&labelColor=07111F" alt="Live Website" /></a>
  <a href="https://dimaenergy-frontend.onrender.com/portal"><img src="https://img.shields.io/badge/LIVE_PORTAL-Client_%26_Admin-78F0B0?style=for-the-badge&logo=statuspage&logoColor=07111F&labelColor=07111F" alt="Live Operations Portal" /></a>
  <a href="https://dimaenergy-frontend.onrender.com/#promo-film"><img src="https://img.shields.io/badge/PROMO_FILM-Watch_MP4-B6F36B?style=for-the-badge&logo=youtube&logoColor=07111F&labelColor=07111F" alt="Watch Promotional Film" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16.5-07111F?style=flat-square&logo=nextdotjs&logoColor=B6F36B" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React_Three_Fiber-3D_Cabinet-07111F?style=flat-square&logo=threedotjs&logoColor=78F0B0" alt="Three.js R3F" />
  <img src="https://img.shields.io/badge/Flask_%2B_SQLite-REST_API-07111F?style=flat-square&logo=flask&logoColor=B6F36B" alt="Flask SQLite" />
  <img src="https://img.shields.io/badge/Language-EN_%7C_FR_Toggle-07111F?style=flat-square" alt="Bilingual EN FR" />
  <img src="https://img.shields.io/badge/Render-Blueprint_Ready-07111F?style=flat-square&logo=render&logoColor=78F0B0" alt="Render Blueprint" />
</p>

</div>

---

## Live Deployment Links

| Experience | Direct URL | Highlights |
| :--- | :--- | :--- |
| **Main Startup Showcase** | https://dimaenergy-frontend.onrender.com/ | 3D cabinet configurator, Lean Canvas economics, ROI simulator, `EN \| FR` toggle & **DimaBot** |
| **Promotional Film Spotlight** | https://dimaenergy-frontend.onrender.com/#promo-film | Integrated HTML5 cinema showcase of the official **DimaEnergy** product film |
| **Client & Admin Portal** | https://dimaenergy-frontend.onrender.com/portal | Live Flask + SQLite simulations, approvals, `19%` TVA PDF invoices & CSV audit export |

> **Hosting Note (Render Free Tier):** Both services auto-sleep after `15` minutes of inactivity. The very first load of the website or `/portal` may take `30–50s` while instances wake up; a quick page refresh right afterward restores instant response times.

---

## Official Promotional Film

<div align="center">

<a href="https://dimaenergy-frontend.onrender.com/#promo-film">
  <img src="./public/brand/dimaenergy-video-card.svg" alt="Watch the Official DimaEnergy Promotional Film" width="90%" />
</a>

<br />

**[Watch on Live Website](https://dimaenergy-frontend.onrender.com/#promo-film)** · **[Stream Raw MP4 (GitHub)](https://github.com/MedSalimGh/Dima-Energy/raw/main/public/videos/dimaEnergy-promotional-video.mp4)** · **[Direct MP4 Stream (Render)](https://dimaenergy-frontend.onrender.com/videos/dimaEnergy-promotional-video.mp4)**

</div>

---

## Problem &amp; Value Proposition

During summer **STEG** peak load-shedding (`1–2h` between `11:00` and `18:00`) and year-round grid voltage spikes, commercial establishments in **Sfax** lose sales, spoil cold-chain stock, and damage sensitive compressors or cardio machines. Diesel generators are noisy and banned in dense urban buildings, while buying solar + lithium upfront costs `15,000–35,000 DT`.

**DimaEnergy** converts backup power into a **zero-CAPEX, zero-maintenance monthly subscription**:

| Package | Inverter &amp; Storage | Installation (HT) | Monthly (HT) | Target Profile |
| :--- | :--- | :---: | :---: | :--- |
| **Pack Essentiel** | `5 kW` · `5 kWh` LiFePO4 | `1,200 DT` | `590 DT/mo` | Compact pastry shop / POS &amp; vital lighting |
| **Pack Pro** *(Recommended)* | `8 kW` · `10 kWh` LiFePO4 | `1,600 DT` | `950 DT/mo` | Pastry, restaurant cold-chain, or private gym |
| **Pack Intense** | `12 kW (3-ph)` · `15 kWh` LiFePO4 | `2,200 DT` | `1,450 DT/mo` | Hotels &amp; three-phase commercial kitchens |
| **Option DimaCare** | Client existing hardware | `600 DT` | `190 DT/mo` | Digital 24/7 monitoring &amp; maintenance SLA |

- **Unit Economics Benchmark:** `8,000 DT/mo` fixed base · Break-even target at **27 BaaS subscribers** (`19,270 DT` MRR) or `20` BaaS + `15` DimaCare sites.

---

## Key Platform Capabilities

### 1. Bilingual Startup Showcase (`/` — English Primary + French Toggle)
- **Interactive 3D Hardware Explorer:** Orbit, explode layers, and inspect 5 engineering hotspots (`01` Hybrid Inverter, `02` LiFePO4 Cells, `03` `<20 ms` ATS Switchover, `04` Vital Load Subpanel, `05` 24/7 Telemetry) powered by **React Three Fiber / Three.js**.
- **Custom Procedural UI:** Canvas Perlin/FBM `ElectricBorder` framing, custom charging-battery brand wordmark, and Midnight Navy / Energy Green visual language.
- **Decision &amp; Validation Tools:** Vertical downtime cost calculator, competitive 2D radar positioning matrix, unit-economics break-even explorer, downloadable **Lean Canvas PDF**, and **DimaBot** (conversational customer discovery widget saving structured feedback via `/api/discovery`).

### 2. Full-Stack Operations Portal (`/portal` — Client &amp; Admin Ops)
- **Runtime Reverse Proxy ([`src/proxy.ts`](./src/proxy.ts)):** Dynamically proxies `/api/me`, `/api/auth/*`, `/api/client/*`, `/api/scenarios/*`, `/api/approvals/*`, `/api/invoices/*`, `/api/traceability/*`, `/api/admin/*`, `/invoice/*`, and `/approve/*` to `FLASK_BACKEND_URL`.
- **Client Portal:** Trigger live STEG outage simulations (`14 ms` switchover), intercept `265 V` voltage surges, approve non-priority equipment load-shedding via secure tokens &amp; WhatsApp links, manage vital vs. sheddable loads in SQLite, generate **19% TVA PDF invoices**, and export audit trails as CSV.
- **Admin Ops Dashboard (Sfax Fleet):** Supervise all client installations, track aggregate **MRR**, trigger remote outage/AI-savings alerts, issue client invoices, and monitor global traceability logs.

---

## Instant Portal Demo Accounts (`/portal`)

You can sign in directly or click any **1-Click Sfax Demo Link** below:

| Role | Establishment | Email | Password | 1-Click Direct Link |
| :--- | :--- | :--- | :--- | :--- |
| **Client** | Pâtisserie Dammak *(Pro)* | `dammak@sfax.tn` | `client123` | https://dimaenergy-frontend.onrender.com/portal?demo=dammak |
| **Client** | Salle de sport Omega *(Pro)* | `omega@sfax.tn` | `client123` | https://dimaenergy-frontend.onrender.com/portal?demo=omega |
| **Client** | Hôtel Borj Dhiafa *(Intense)* | `borjdhiafa@sfax.tn` | `client123` | https://dimaenergy-frontend.onrender.com/portal?demo=borjdhiafa |
| **Admin** | DimaEnergy Operations Sfax | `admin@dimaenergy.tn` | `admin123` | https://dimaenergy-frontend.onrender.com/portal?demo=admin |

---

## Lean Canvas Reference

<div align="center">

<a href="./public/docs/dimaenergy-lean-canvas.pdf">
  <img src="./public/images/lean-canvas-preview.png" alt="DimaEnergy Lean Canvas Preview" width="76%" />
</a>

<br />

**[Download Original Lean Canvas PDF](./public/docs/dimaenergy-lean-canvas.pdf)**

</div>

---

## Project Architecture &amp; Deployment

```text
Dima-Energy/
├── backend/                     # Flask + SQLite API (Auth, Scenarios, Approvals, Invoices, CSV)
│   ├── app.py
│   ├── database.py
│   ├── notifications.py
│   ├── requirements.txt
│   └── .env.example             # Optional SMTP & CallMeBot configuration template
├── public/
│   ├── brand/                   # Self-contained vector banners & video player card SVGs
│   ├── docs/                    # Authoritative Lean Canvas PDF
│   ├── images/                  # Rendered Lean Canvas preview
│   └── videos/                  # Official DimaEnergy promotional film (MP4)
├── src/
│   ├── app/                     # Next.js App Router (/, /portal, /api/discovery)
│   ├── components/              # 3D Cabinet, ElectricBorder, DimaBot, Portal Client/Admin UIs
│   ├── data/                    # Verified financial, package & Sfax market specs
│   ├── i18n/                    # Complete English & French dictionaries
│   └── proxy.ts                 # Dynamic Next.js runtime reverse proxy to Flask backend
└── render.yaml                  # Multi-service Render Blueprint (Python API + Node Frontend)
```

### Deploy via Render Blueprint
1. On [Render](https://render.com), select **New + → Blueprint** and connect `MedSalimGh/Dima-Energy` (`main`).
2. Render automatically provisions `dimaenergy-backend` (`backend/`) and `dimaenergy-frontend` from [`render.yaml`](./render.yaml).
3. Verify that `FLASK_BACKEND_URL` in **`dimaenergy-frontend` → Environment** matches the exact public `https://...onrender.com` URL assigned to `dimaenergy-backend`.

### Local Development
```bash
# Terminal 1 — Flask API (:5000)
cd backend
pip install -r requirements.txt
python app.py

# Terminal 2 — Next.js Frontend (:3000)
npm install
npm run dev
```

---

## Co-Founders

- **Nour Abed** — *Co-Founder* · Data Engineering (`I3`), Product Strategy, Unit Economics &amp; Full-Stack Ops Prototype
- **Med Salim Gharsellaoui** — *Co-Founder* · Data Engineering (`I3`), System Telemetry, 3D Architecture &amp; Web Platform

<div align="center">
  <sub>Built with love for resilient Tunisian businesses · Phase 1 Launch Focus: <strong>Sfax, Tunisia</strong></sub>
</div>
