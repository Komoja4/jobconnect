# JobConnect API

Local base URL: http://127.0.0.1:4000/api. Authenticated browser calls use the jobconnect_token HttpOnly cookie plus X-CSRF-Token on state-changing requests. Postman retains the session cookie; the collection saves the CSRF value in the csrfToken variable. Bearer tokens are also accepted for command-line clients.

## Postman run order

1. Select the collection and use the running API as baseUrl.
2. Set a unique throwaway test email and password, then run Register seeker.
3. Run Current account, Save seeker skills, and Skill-matched roles.
4. Register an employer with a different email; save the company profile and create a vacancy. New vacancies start as pending.
5. Sign in as a privately provisioned admin and publish that vacancy, then sign back in as the seeker.
6. Upload a PDF CV in the browser before testing applications. Apply, repeat the application to verify 409 duplicate prevention, and check application history.
7. Test employer applicant review/status changes and admin moderation/statistics.
8. Check missing credentials (401), wrong roles (403), invalid fields (400), missing records (404), duplicates (409), and database health (503 if unavailable).

Do not use real personal information or CVs in shared environments. The collection is a workflow; save actual Postman results separately as evidence.

## Routes

Every route is prefixed with /api.

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | /health | Public | API and MySQL health |
| POST | /auth/register | Public | Register seeker/employer |
| POST | /auth/login | Public | Sign in |
| POST | /auth/logout | Public | Clear session |
| GET | /auth/me | Signed in | Current account |
| GET | /jobs | Public | Search published vacancies (q, type, location, category, limit) |
| GET | /jobs/filters | Public | Live titles, categories, locations, job types |
| GET | /jobs/recommended | Seeker | Skill-matched published vacancies not already applied to |
| GET | /jobs/mine | Employer | Employer vacancies and applicant counts |
| GET | /jobs/:id | Public | Published vacancy details |
| POST | /jobs | Employer | Create pending vacancy |
| PATCH | /jobs/:id | Owning employer | Edit vacancy |
| DELETE | /jobs/:id | Owning employer | Close vacancy |
| GET/PUT | /profile/me | Seeker/employer | Read/update profile |
| GET/PUT | /profile/skills | Seeker | Read/update skills |
| POST | /profile/cv | Seeker | Upload PDF CV (multipart field cv) |
| GET | /profile/cv/:applicationId | Applicant, owning employer, or admin | Authorized CV download |
| POST | /applications | Seeker | Apply once (jobId) |
| GET | /applications/mine | Seeker | Application history |
| GET | /applications/job/:jobId | Owning employer/admin | Applicants |
| PATCH | /applications/:id/status | Owning employer/admin | Update status |
| GET | /saved-jobs | Seeker | List saved vacancies |
| POST/DELETE | /saved-jobs/:jobId | Seeker | Save/remove vacancy |
| GET | /admin/stats | Admin | Platform totals |
| GET | /admin/users | Admin | User list |
| PATCH | /admin/users/:id/status | Admin | Change account status |
| GET | /admin/jobs?status=pending | Admin | Moderation queue |
| PATCH | /admin/jobs/:id/moderate | Admin | Publish/reject/close vacancy |

## Matching logic

GET /jobs/recommended reads the signed-in seeker's saved skills, compares skill names against published vacancy title, category, description, and requirements, ranks by the number of matched skills, excludes expired and already-applied vacancies, and returns up to six. It returns hasSkills=false when no skills are saved.

## Deployment security

Set an exact HTTPS CLIENT_ORIGIN, a private JWT_SECRET, and TLS for remote MySQL (DB_SSL=true or a trusted CA in DB_SSL_CA). Public-key retrieval is enabled only for loopback MySQL hosts. Never expose database credentials or CV files.
