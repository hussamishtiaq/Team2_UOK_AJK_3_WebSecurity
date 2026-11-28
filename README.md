# Visio Spark 2026: Build, Break & Secure

| Team ID | University | Serial number |
| --- | --- | --- |
| 2 | UOK_AJK | 3 |

| Folder | Application | Address |
| --- | --- | --- |
| `vulnerable_app/` | Employee portal with five deliberate flaws | http://127.0.0.1:5000 |
| `fixed_app/` | The same portal, remediated | http://127.0.0.1:5000 |
| `pentest_tool/` | Security Test Console | http://127.0.0.1:5001 |
| `evidence/` | Report, exports and screenshots (start with `REPORT.pdf`) | |

**Local lab use only.** Never expose the vulnerable build to a shared or public network. All data is synthetic.

**Stack note:** the participant brief names Python, Flask and SQLite. This submission uses React, Tailwind CSS,
Node.js, Express and SQLite, as proposed in the team's SRS. This needs organizer approval.

## Setup

Needs Node.js 22.13 or newer. Run all commands in this folder.

```bash
npm run setup      # installs packages (internet needed once), builds the pages, resets both databases
```

## Run

Run **one portal at a time** on port 5000, and the tool in a second terminal. Stop with Ctrl+C.

```bash
npm run start:tool          # terminal 1, keep running
npm run start:vulnerable    # terminal 2: test first
npm run start:fixed         # terminal 2: after stopping the vulnerable build
```

## Seed / reset

```bash
npm run seed                      # both portals
npm run seed -w vulnerable_app    # one portal
```

Saved scan runs are in `pentest_tool/scanner.db`. Delete that file (tool stopped) to clear the history.

## Dummy accounts (competition only)

| ID | Username | Password | Role | Profile marker |
| --- | --- | --- | --- | --- |
| 1 | `employee_a` | `alpha-pass-123` | employee | employee.a@portal.test |
| 2 | `employee_b` | `bravo-pass-123` | employee | employee.b@portal.test |
| 3 | `admin_demo` | `admin-pass-123` | admin | admin.demo@portal.test |

## Using the tool

1. Check that the header shows the target online and the expected build.
2. Press **Run all tests** (or **Run test** on one card). Inputs can be changed under **Test inputs**.
3. Click a result to see the evidence and the requests sent.
4. Download **JSON** or **CSV**.
5. Switch to the fixed build, run again, then press **Compare runs**.
6. For V5, open the demo link in the result and record what you saw.

## Manual test inputs

| ID | Steps in the browser | Vulnerable build | Fixed build |
| --- | --- | --- | --- |
| V1 | `/login`: username `admin_demo' --`, any password | Signed in as admin | Rejected |
| V2 | `/quick-login`: `employee_b` with a wrong or empty password | Signed in | Rejected |
| V3 | Sign in as `employee_a`, open `/admin`, then `/admin?role=admin` | Second one shows the panel | Both denied |
| V4 | Signed in as `employee_a`, open `/profile/2` | Muzzamil's profile | Denied |
| V5 | Open `/search?q=<script>alert('VS26-XSS')</script>` | Alert box appears | Shown as text |

Sign out (or restart the portal) between tests.

## Routes

| Brief route | Page (React) | API / handler |
| --- | --- | --- |
| `GET /` | redirects to login or dashboard | |
| `GET/POST /login` | Sign in | `POST /api/auth/login` (also `POST /login`) |
| `GET/POST /quick-login` | Quick login | `POST /api/auth/quick-login` (also `POST /quick-login`) |
| `GET /dashboard` | Dashboard | `GET /api/dashboard`, `GET /api/auth/me` |
| `GET /admin` | Admin panel | `GET /api/admin` |
| `GET /profile/<id>` | Profile | `GET /api/profiles/:id` |
| `GET /search?q=` | Server-rendered by Express | `server/search.js` (also `/api/search`) |
| `POST /logout` | | `POST /api/auth/logout` (also `POST /logout`) |

`/search` is rendered on the server on purpose: React escapes text automatically, so a React-only page would not
show reflected XSS in the HTTP response.

## Security settings

- Both servers listen on `127.0.0.1` only.
- Server-side sessions with HttpOnly, SameSite=Strict cookies. Nothing is kept in localStorage.
- CORS allows only the local app and development addresses. Other origins cannot make state-changing requests.
- A random session secret is created at each start (or set `SESSION_SECRET`). No stack traces are sent to browsers.
- The tool has one hard-coded target, a route allowlist, no redirect following, a 4 s request timeout,
  at most 12 requests per test, and input validation. Passwords and cookies are not saved or exported.

## Development (optional)

With a portal running: `npm run dev:client -w vulnerable_app` (http://127.0.0.1:5173).
After changing page code, run `npm run build`.

## Known limitations

- The tool checks five specific behaviours. Passing them does not make the portal production-secure.
- No login rate limiting or account lockout.
- Sessions are held in memory and end when the portal restarts.
- The cookie `Secure` flag is off because the lab uses plain HTTP on loopback.
- The vulnerable build stores plain-text dummy passwords.
- The fixed build keeps `/quick-login`, which now uses the same password check as normal login.
- `/search` is public. It lists made-up workplace resources only, never user accounts.
- Script execution (V5) cannot be proven by the tool; confirm it in a browser.
- Screenshots in `evidence/` were taken by an automated headless Chrome script, not by hand.
# Team2_UOK_AJK_3_WebSecurity
