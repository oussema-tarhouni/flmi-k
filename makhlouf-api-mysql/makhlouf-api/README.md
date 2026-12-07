# Makhlouf API (Node + Express + MySQL)

## Setup
1. Install Node 18+ and MySQL 8 (or MariaDB 10.5+).
2. `cp .env.example .env` and fill in `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`
   (the database and all tables are created automatically on first start; `schema.sql` is there for reference).
3. `npm install && npm start` (API on http://localhost:3000)
4. Website: `cd ../makhlouf && npm install && ng serve`, open http://localhost:4200/#/admin
   Log in with `ADMIN_PASSWORD` (default `admin123`) and change it right away (Security tab).
5. The first time you edit anything, the current site content is saved to the database.

## Production
`ng build`, then set `STATIC_DIR=../makhlouf/dist/makhlouf/browser` so one Node process serves the site, the API and `/uploads`
(run it behind HTTPS, e.g. nginx or Caddy; set `CORS_ORIGIN` to your domain if the site is hosted elsewhere).
If the site is hosted separately from the API, set the API address in `makhlouf/src/app/cms.ts` (`ORIGIN`).

## Endpoints
GET /api/content (public) · PUT /api/content, POST /api/upload, POST /api/password, GET /api/me (admin token) · POST /api/login (10 tries / 15 min)

## Tables
admins, cars, locations, reviews, hero_slides, settings, translations. Passwords are bcrypt-hashed; uploads go to `uploads/`.
Forgot the password: `UPDATE admins SET password_hash=...` or delete the `admins` row and restart (a new admin is created from `ADMIN_PASSWORD`).
