# ⚡ DimaEnergy — Bilingual BaaS Platform & Operations Portal (Sfax, Tunisia)

Full-stack web showcase and real-time Energy Operations Portal for **DimaEnergy**, a Battery-as-a-Service (BaaS) platform helping Tunisian SMEs (bakeries, private gyms, hotels) stay online through `<20 ms` automatic switchover, surge protection, and 24/7 digital supervision with zero upfront CAPEX.

## Stack Architecture

- **Frontend (`/` & `/portal`)**: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, React Three Fiber (`Three.js`), EN/FR localization, DimaBot customer discovery widget (`/api/discovery`), and an official promotional film showcase (`/#promo-film`).
- **Backend (`/backend`)**: Flask + SQLite REST API (`backend/app.py`, `database.py`, `notifications.py`), session auth, outage/surge/AI-alert simulations, approval tokens (`/approve/<token>`), 19% TVA invoice generation (`/invoice/<id>`), and CSV audit exports.
- **Runtime Reverse Proxy (`src/proxy.ts`)**: Forwards portal API, invoice, and approval routes dynamically at runtime to `FLASK_BACKEND_URL`.

## Hosting on Render (Blueprint)

1. Push this repository to GitHub and open [Render](https://render.com) → **New +** → **Blueprint**, connecting the repository.
2. Render creates two Free Web Services from `render.yaml`:
   - `dimaenergy-backend` (`backend/`, Gunicorn Flask API)
   - `dimaenergy-frontend` (Next.js production app)
3. **Important:** After both services provision, verify the exact public `.onrender.com` URL assigned to `dimaenergy-backend`. If Render appended a random suffix to the backend hostname, update `FLASK_BACKEND_URL` on `dimaenergy-frontend` in **Environment** to match that exact `https://...onrender.com` URL.
4. *(Optional)* Add SMTP / CallMeBot credentials from `backend/.env.example` directly in Render's Environment Variables if you want live emails or WhatsApp pushes dispatched.

## Prototype Demo Accounts (`/portal`)

| Role | Email | Password | Establishment |
| :--- | :--- | :--- | :--- |
| **Client** | `dammak@sfax.tn` | `client123` | Pâtisserie Dammak |
| **Client** | `omega@sfax.tn` | `client123` | Salle de sport Omega |
| **Client** | `borjdhiafa@sfax.tn` | `client123` | Hôtel Borj Dhiafa |
| **Admin** | `admin@dimaenergy.tn` | `admin123` | DimaEnergy Ops Sfax |

## Local Development

```bash
# Terminal 1 — Backend (:5000)
cd backend
pip install -r requirements.txt
python app.py

# Terminal 2 — Frontend (:3000)
npm install
npm run dev
```
