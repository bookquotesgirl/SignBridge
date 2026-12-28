# SignBridge Release Notes: v1.1

- **Release:** v1.1 (Git tag `v1.1`)
- **Date:** 2026-12-28
- **Type:** Maintenance release after change requests
- **Based on:** v1.0; included in baseline BL2 (SB-BL-002)
- **Repository:** https://github.com/bookquotesgirl/SignBridge

## Change requests implemented

| CR ID | Description | Affected CI | New version | Branch / PR |
|---|---|---|---|---|
| SB-CR-001 | Add Log out button | SB-SRC-001 | 1.1 | cr/SB-CR-001-logout / PR #13 |
| SB-CR-002 | Add specialty filter to the interpreter list | SB-SRC-002 | 1.1 | cr/SB-CR-002-specialty-filter / PR #16 |
| SB-CR-003 | Reject bookings with a past date | SB-SRC-002 | 1.2 | cr/SB-CR-003-past-date-check / PR #17 |

## Included items and versions

| CI ID | Item | Version |
|---|---|---|
| SB-SRC-001 | Login (index.html, js/auth.js, css/style.css) | 1.1 |
| SB-SRC-002 | Interpreter list and booking (services.html, js/services.js) | 1.2 |
| SB-DB-001 | Sample data (users.json, interpreters.json) | 1.0 |
| SB-TST-001 | Test cases (results for v1.0 and v1.1) | 1.1 |
| SB-SCM-005 | Release notes (v1.0 and v1.1) | 1.1 |
| SB-SCM-008 | Change Log | 1.1 |

## What users will notice

- A **Log out** button on the services page.
- A **Filter by specialty** menu above the interpreter list.
- Booking requests with a date in the past are refused with a message.
- The pages now show "prototype v1.1".

## How to run

```
cd src
python3 -m http.server 8000
```

Open http://localhost:8000. Demo account: `demo` / `demo123`.

## Verification

All 11 test cases in `tests/SignBridge_TestCases_1.1_20261227.xlsx` were run on v1.1. Result: all 11 pass (TC-09, TC-10 and TC-11, which failed on v1.0, now pass).

## Known issues

None known. This is a course prototype: bookings are stored in the browser only, and the demo accounts are sample data.
