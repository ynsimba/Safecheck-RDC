# Safecheck RDC - Deployment

## Prerequisites

- Node.js 20+ and npm
- A Hostinger hosting plan with file manager or FTP access

## Local checks before deploy

```bash
npm install
npm run lint
npm run build
```

The production files are generated in `dist/`.

## Hostinger preparation included in this project

- `public/.htaccess`: SPA rewrite for React Router (`index.html` fallback)
- `vite.config.js`: supports `VITE_BASE_PATH` for subfolder deployment
- `.env.production.example`: production environment template

## Environment variables

1. Copy `.env.production.example` to `.env.production`
2. Fill values for your environment

Important:
- If frontend and API are not hosted on the same domain/path, set `VITE_CONTACT_ENDPOINT`.
- If you use a dedicated appointment endpoint, set `VITE_APPOINTMENT_ENDPOINT`.
- To block booking on holidays, set `VITE_HOLIDAY_DATES` (comma-separated `YYYY-MM-DD` values).
- If app is deployed in a subfolder, set `VITE_BASE_PATH` (example: `/safecheck/`).

## Deploy on Hostinger (frontend)

1. Build locally:
   ```bash
   npm run build
   ```
2. Upload the full content of `dist/` into `public_html/` (or your target subfolder).
3. Ensure `.htaccess` is present in the deployed folder root.
4. Test:
   - Home page loads
   - Direct access to routes works (example: `/services`)
  - Contact form reaches configured endpoint
  - Appointment modal form reaches configured endpoint

## Contact API note

The project includes an Express API (`server/index.js`) for:
- `/api/contact`
- `/api/appointments`

On classic static hosting, Node apps may not run.

Options:
- Host the API on a Node-compatible service (VPS, Railway, Render, etc.) and set `VITE_CONTACT_ENDPOINT` / `VITE_APPOINTMENT_ENDPOINT`.
- Or keep only static frontend and connect form to an external webhook/API.

Optional forwarding variables on backend:
- `CONTACT_FORWARD_ENDPOINT`
- `APPOINTMENT_FORWARD_ENDPOINT` (falls back to `CONTACT_FORWARD_ENDPOINT` if empty)
