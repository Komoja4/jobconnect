# JobConnect

JobConnect is the TECH4YOUTH recruitment and application capstone. The runnable capstone is in client/ (React, React Router, Vite) and server/ (Node.js, Express, mysql2). MySQL stores application records; the frontend does not use mock records or LocalStorage.

## Features

- Public vacancy search with live title suggestions, category, job type, and location filters.
- Public Home, About, and Contact pages, interactive FAQ/category browsing, mobile navigation, and persistent light/dark theme preference.
- Seeker and employer registration, login, profiles, and protected pages/API routes.
- Seeker skills, PDF CV upload, saved jobs, applications, and application status tracking.
- Skill-based matching roles from seeker profile skills and published vacancies.
- Employer company profile, vacancy create/edit/close, applicant review, CV access, and status changes.
- Admin statistics, account status management, and vacancy moderation.
- Relational MySQL schema, foreign keys, duplicate-application constraint, parameterized queries, and status history.
- HttpOnly JWT cookie, bcrypt, CSRF protection, Helmet, rate limiting, and centralized JSON errors.

The capstone is run from client/ and server/. The repository root still contains the original Next.js starter package; do not use the root build command for the capstone. Build the React app from client/ with npm.cmd run build.

## Requirements

- Node.js 20+ and npm.
- MySQL 8.0+.
- Postman for the API workflow in docs/JobConnect.postman_collection.json.

## Local setup (Windows PowerShell)

Import database/schema.sql into MySQL. With the default MySQL installation path:

    $mysql = "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe"
    $schema = Get-Content .\database\schema.sql -Raw
    & $mysql --user=root --password -e $schema

Set up the API environment file and edit it:

    Copy-Item .\server\.env.example .\server\.env
    notepad .\server\.env

Set DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME to your local database values. Do not use the MySQL root password as the application password. Replace JWT_SECRET with a private random secret of at least 32 characters. Never share or commit .env.

Start the API in one terminal:

    cd .\server
    npm.cmd install
    npm.cmd run dev

In a second terminal, set up and start React:

    cd .\client
    Copy-Item .env.example .env
    npm.cmd install
    npm.cmd run dev

Open http://127.0.0.1:5173. API health check: http://127.0.0.1:4000/api/health. A healthy response is {"status":"ok","database":"connected"}.

## First demo workflow

1. Register an employer and complete the company profile.
2. Create a vacancy; it begins as pending.
3. Provision a trusted admin account privately in the local database. Public admin registration is intentionally disabled.
4. Sign in as that admin and publish the vacancy.
5. Register as a seeker, add skills under Profile, and view Matching roles on the seeker dashboard.
6. Upload a PDF CV before applying. Apply to the published vacancy and review the application from the employer dashboard.

Matching requires seeker skills and published vacancies with matching text in the title, category, description, or requirements. An empty recommendation list is expected until those records exist.

## API and database references

- API routes and Postman workflow: docs/api.md
- Postman collection: docs/JobConnect.postman_collection.json
- MySQL schema: database/schema.sql

The API prefix is /api. The schema relates users to seeker/employer profiles, employers to companies, companies to vacancies, and seekers to vacancies through applications and saved jobs. Skills are stored in skills, seeker_skills, and job_skills. Applications enforce uniqueness on (job_id, seeker_profile_id).

## Production hosting checklist

No GitHub remote or live deployment is configured in this workspace yet. Before describing the capstone as hosted or submission-ready:

1. Create a GitHub repository and push this source without .env files, uploads, or credentials.
2. Provision production MySQL 8 and a least-privilege API user; import database/schema.sql.
3. Deploy the Express API and React frontend. Configure production DB_*, DB_SSL/DB_SSL_CA, JWT_SECRET, CLIENT_ORIGIN, and VITE_API_URL in the hosting dashboards.
   For Vercel, the repository-root vercel.json builds the React app from client/ and rewrites SPA routes; keep Root Directory as the repository root. If setting Root Directory to client, client/vercel.json provides the SPA rewrite. Set VITE_API_URL to the deployed Express API URL.
4. Use HTTPS and secure-cookie-compatible frontend/API hostnames. Store uploaded CVs on persistent private storage; the current handler writes to server/uploads, which requires a persistent private disk or private object storage on ephemeral hosts.
5. Run the Postman workflows against the deployed URLs. Verify role permissions, seeker/employer/admin flows, and mobile/tablet/desktop layouts.
6. Add actual repository/frontend/API URLs, screenshots, Postman run evidence, and final presentation notes here.

Never publish environment secrets or real CVs in screenshots or demo data.

## Current verification status

- Local MySQL service and API health were verified connected.
- React production build passed after the search and matching-role changes.
- The Postman collection is a workflow asset; record real Postman results before claiming all API workflows are tested.
- GitHub remote, production hosting, production CV storage, screenshots, and final presentation materials remain to be configured.
