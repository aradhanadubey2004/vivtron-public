# Vivtron Public Website (`vivtronevcs.com`)

Static / Public frontend repository for **Vivtron EV & EVCS** (`vivtronevcs.com`).
All Login, Registration, and Associate/Admin Dashboard operations link directly to the separate portal repository deployed on **`https://vivtronportal.com`**.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Hostinger Deployment (`vivtronevcs.com`)
1. Check `.env.production`:
   - `VITE_API_BASE_URL=https://vivtronportal.com/api`
   - `VITE_PORTAL_URL=https://vivtronportal.com`
2. Build static files:
   ```bash
   npm install
   npm run build
   ```
3. Upload everything inside `dist/` (including `.htaccess` automatically copied from `public/.htaccess`) to `public_html/` on **`vivtronevcs.com`** (or connect this GitHub repo to Hostinger static/Vite deployment).
