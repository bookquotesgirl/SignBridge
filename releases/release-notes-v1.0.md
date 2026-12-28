# SignBridge Release Notes: v1.0

- **Release:** v1.0 (Git tag `v1.0`)
- **Date:** 27 December 2026
- **Type:** Initial working prototype
- **Repository:** https://github.com/bookquotesgirl/SignBridge

## What is included

| CI ID | Item | Version | Location |
|---|---|---|---|
| SB-SRC-001 | Login (index.html, js/auth.js, css/style.css) | 1.0 | `src/` |
| SB-SRC-002 | Interpreter list and booking (services.html, js/services.js) | 1.0 | `src/` |
| SB-DB-001 | Sample data (users.json, interpreters.json) | 1.0 | `src/data/` |
| SB-TST-001 | Test cases (results for v1.0) | 1.0 | `tests/SignBridge_TestCases_1.0_20261227.xlsx` |
| SB-SCM-005 | Release notes (this file) | 1.0 | `releases/` |

Baseline BL1 documents remain unchanged (see `configuration/baseline-record.md`).

## Features

- Log in with a username and password read from `src/data/users.json`.
- The services page is protected and redirects to login when there is no session.
- View a list of six sample interpreters with specialties, languages and availability.
- Request a booking (date, time, purpose, note). Requests are saved in the browser and listed under My bookings.

## How to run

```
cd src
python3 -m http.server 8000
```

Open http://localhost:8000. Demo account: `demo` / `demo123`.

## Known limitations

- There is no logout button.
- The interpreter list cannot be filtered.
- A booking can be requested for a date in the past.

These are planned as change requests for v1.1 (see `docs/change-control/` Change Log).

## Change requests included

None. This is the first release.
