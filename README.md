# Rooted

Rooted is a faith-based goal planner. Accounts use email and password sign-in; goals and sessions are stored in PostgreSQL and scoped to the signed-in account. Passwords are stored as bcrypt hashes, and session cookies are HTTP-only.

## Run locally

1. Install Node.js 20+ and PostgreSQL.
2. Create a local database named `rooted`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`, a long random `SESSION_SECRET`, and `CORS_ORIGINS` for the local app origin.
4. Run `npm ci`, `npm test`, `npm run build`, and `npm start`.
5. Open `http://localhost:3000`.

The server creates the user, goal, badge-progress, and session tables on startup. Goal data and per-account badge milestone history are stored in PostgreSQL; only the appearance preference and any not-yet-imported legacy goals remain in browser storage. Badge counts use the existing growth-point formula and retain the highest tier reached; tier unlock timestamps are recorded when a threshold is first reached. Existing progress discovered before history tracking began is labeled as earlier progress rather than assigned a fabricated unlock date. The Render deployment keeps the existing static-site URL and uses a separate API service with credentialed CORS restricted to the app and API origins.

## Existing browser goals

When creating an account, you can choose to import goals previously saved in that browser. If you skip that option, the app offers an explicit import after sign-in. Imported browser data is removed only after the database confirms a successful save.

## Render database

The Render Blueprint provisions a **free PostgreSQL database for testing**. Render free databases expire 30 days after creation and do not include backups; upgrade the database before expiry to keep data beyond that period. The current account flow does not include email verification or password recovery, so keep account credentials safe.
