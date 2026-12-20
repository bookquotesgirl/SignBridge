# SignBridge prototype

A small prototype for the SCM course project. It shows three things:

1. A login page (`index.html`)
2. A list of interpreters (`services.html`)
3. One core action: requesting an interpreter booking

Data is stored in JSON files in `data/`. Bookings are saved in the browser (localStorage).

## Run it

The page reads JSON files, so it must be opened through a local web server (opening the file directly will not work).

```
cd src
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

Demo account: `demo` / `demo123` (sample data only, not real credentials).

## Structure

| Path | Content | CI |
|---|---|---|
| `index.html`, `js/auth.js` | Login | SB-SRC-001 |
| `services.html`, `js/services.js` | Interpreter list and booking | SB-SRC-002 |
| `css/style.css` | Styles | SB-SRC-001, SB-SRC-002 |
| `data/*.json` | Sample users and interpreters | SB-DB-001 |

Version: 1.0 (initial prototype). Known limitations are listed in the release notes.
