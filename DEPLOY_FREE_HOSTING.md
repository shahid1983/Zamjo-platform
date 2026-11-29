# ZAMJO Free Cloud Hosting + GitHub + Custom Domain Guide

1. GitHub Private Repo:
   - Create a private repository on GitHub (e.g., `zamjo-ecommerce`).
   - Push `server/`, `storefront/`, `admin/`, and `render.yaml`.

2. Free PostgreSQL Database (Neon.tech or Supabase):
   - Create a free project -> copy the PostgreSQL `DATABASE_URL`.

3. Free Node.js Hosting (Render.com):
   - Connect your GitHub repo -> Web Service -> Root Directory: `server` -> Start Command: `npm start`.
   - Paste `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `PAYTM_MID`, and `PAYTM_MERCHANT_KEY` in Environment Variables.

4. Custom Domain (`zamjo.shop` & `admin.zamjo.shop`):
   - Add `zamjo.shop` and `admin.zamjo.shop` in Render Custom Domains.
   - Update CNAME/A DNS records in your domain registrar.
