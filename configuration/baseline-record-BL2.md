# SignBridge Baseline Record: BL2

- **Project:** SignBridge: Ethiopian Sign Language Interpreter Booking and Learning Platform
- **Baseline ID / Git tag:** SB-BL-002 / BL2
- **Baseline date:** 2026-12-28
- **Repository:** https://github.com/bookquotesgirl/SignBridge
- **Commit / PR reference:** tag BL2  /  PR #[PR_BL2]
- **Previous baseline:** SB-BL-001 / BL1
- **Prepared by:** Hiwot Abere, GitHub and Baseline Lead
- **Scope:** Working prototype with change requests SB-CR-001 to SB-CR-003 implemented (release v1.1)

## 1. Items in this baseline

| CI ID | Item | Version | Location | Change since BL1 |
|---|---|---|---|---|
| SB-SRC-001 | Login (index.html, js/auth.js, css/style.css) | 1.1 | `src/` | SB-CR-001 |
| SB-SRC-002 | Interpreter list and booking (services.html, js/services.js) | 1.2 | `src/` | SB-CR-002, SB-CR-003 |
| SB-DB-001 | Sample data (users.json, interpreters.json) | 1.0 | `src/data/` | None (new in BL2) |
| SB-TST-001 | Test cases and results | 1.1 | `tests/SignBridge_TestCases_1.1_20261227.xlsx` | Results added |
| SB-SCM-005 | Release notes v1.0 and v1.1 | 1.1 | `releases/` | New |
| SB-SCM-007 | Change Request Form and three completed CR forms | 1.0 | `docs/change-control/` | CR forms completed |
| SB-SCM-008 | Change Log | 1.1 | `docs/change-control/SignBridge_ChangeLog_1.1_20261220.xlsx` | 3 CRs closed |
| SB-SCM-002 | CI Register | 1.1 | `docs/configuration/ci-inventory.xlsx; configuration/ci-inventory.csv` | Updated |
| SB-SCM-006 | SCM Tool Identification (benefits and limitations added) | 1.1 | `docs/scmp/` | Updated |
| SB-SCM-004 | Baseline records (BL1 and this record) | 1.1 | `configuration/` | BL2 record added |

Unchanged from BL1 at version 1.0: SB-REQ-001, SB-SCM-003, SB-DOC-001.

## 2. Change requests included

| CR ID | Description | Affected CI | New version |
|---|---|---|---|
| SB-CR-001 | Add Log out button | SB-SRC-001 | 1.1 |
| SB-CR-002 | Add specialty filter | SB-SRC-002 | 1.1 |
| SB-CR-003 | Reject past booking dates | SB-SRC-002 | 1.2 |

## 3. Approval

| Name | Decision | Date |
|---|---|---|
| Hewan Solomon | Approved | 2026-12-28 |
| Hermela Mulugeta | Approved | 2026-12-28 |

## 4. Change history

| Version | Date | Description | Approval |
|---|---|---|---|
| 1.0 | 2026-12-28 | Baseline BL2 established | PR #[PR_BL2] |
