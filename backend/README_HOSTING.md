# DimaEnergy — Guide de Lancement Local & Hébergement Gratuit

## 1. Tester en local (1 clic sur Windows)
Double-cliquez sur **`start_local.bat`** (ou lancez `python app.py` dans ce dossier), puis ouvrez `http://127.0.0.1:5000`.

### Comptes pré-remplis dans la base SQLite (`dimaenergy.db`)
- **Admin DimaEnergy** : `admin@dimaenergy.tn` / `admin123`
- **Client 1 — Pâtisserie Dammak (Sfax)** : `dammak@sfax.tn` / `client123`
- **Client 2 — Salle de sport Omega (Sfax)** : `omega@sfax.tn` / `client123`
- **Client 3 — Hôtel Borj Dhiafa (Sfax)** : `borjdhiafa@sfax.tn` / `client123`
- *Ou créez un tout nouveau compte client directement depuis « Créer un compte ».*

## 2. Activer l'envoi de vrais Emails (Optionnel, 2 min)
1. Renommez `.env.example` en `.env`.
2. Renseignez `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER` et votre **Mot de passe d'application Gmail** (`SMTP_PASS`).
3. Pour WhatsApp : chaque notification génère déjà un **vrai lien `wa.me`** ouvrant WhatsApp avec le message prêt, et vous pouvez en plus activer **CallMeBot** dans `.env` pour le push automatique.

## 3. Héberger gratuitement en 3 minutes (Render.com)
1. Créez un dépôt GitHub et poussez le dossier `demo/` (incluant `app.py`, `database.py`, `notifications.py`, `requirements.txt`, `render.yaml`, `templates/`, `static/`).
2. Allez sur [render.com](https://render.com) → **New +** → **Web Service** → connectez votre dépôt GitHub.
3. Render détecte automatiquement `requirements.txt` et `gunicorn app:app --bind 0.0.0.0:$PORT`.
4. (Optionnel) Ajoutez vos variables `SMTP_*` dans **Environment Variables** pour recevoir de vrais emails depuis l'URL publique `https://votre-site.onrender.com` !
