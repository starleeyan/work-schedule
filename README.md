# Work Schedule Starter

Node.js + Express starter project. It includes a basic account registration/login flow,
JWT authentication in an HttpOnly cookie, and example protected schedule endpoints.

## Requirements
- Node.js 20 or newer
- npm

## Run locally
1. Copy `.env.example` to `.env`.
2. Set `JWT_SECRET` to a long random secret (at least 32 characters).
3. Install packages: `npm install`
4. Start: `npm run dev`
5. Open `http://localhost:3000/health`

## API routes
- `POST /api/auth/register` — create an account (`email`, `password`)
- `POST /api/auth/login` — log in
- `POST /api/auth/logout` — clear the login cookie
- `GET /api/auth/me` — current user (login required)
- `GET /api/schedules` — list the current user's example schedules (login required)
- `POST /api/schedules` — add a schedule (login required)

## Important limitations
This is a learning scaffold, not a production-ready service. User accounts and schedules
are stored in memory and are cleared when the server restarts. Replace `src/store.js`
with a persistent database before real use. Add rate limiting, email verification,
password reset, CSRF protection appropriate to your deployment, and automated tests
before production.

Never commit `.env`, passwords, API keys, JWT secrets, or access tokens.
