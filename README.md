# Mamun Cyber Lab

A lightweight personal learning workspace for Python, web development, and defensive cybersecurity fundamentals.

## Run locally

Requirements: Python 3 or any static HTTP server, and a modern browser.

```bash
python -m http.server 8000 --directory app
```

Open [http://localhost:8000](http://localhost:8000).

Use localhost or HTTPS. Browser features such as the Web Crypto API and service workers are restricted on insecure origins.

## Features

- **Overview:** quick links and workspace summary.
- **Learning path:** beginner lessons with locally saved completion progress.
- **Python Learning Centre:** short examples and a knowledge check.
- **Python Practice Lab:** runs Python in a browser Web Worker with Pyodide. The first use needs internet to download the Python runtime.
- **Web Development Centre:** HTML, CSS and JavaScript examples.
- **Web Development Lab:** edit HTML/CSS/JavaScript and preview inside a sandboxed iframe.
- **Cybersecurity Basics and Safe Lab:** defensive concepts and responsible practice boundaries.
- **Notes and Projects:** saved locally in the current browser.
- **Backup and restore:** export/import notes, projects and lesson progress as JSON.
- **PWA:** installable on supported browsers; cached app shell can open offline after a successful first load.

## Login and privacy limitations

The current Login/Signup feature is a **local demonstration only**. It stores one demo account in browser local storage and a session in session storage. It does not provide server-side identity, multi-device sync, account recovery, or production-grade authentication. Do not use a real, reused, or sensitive password. Do not store secrets in notes or code.

Notes, projects, and lesson progress are stored in the browser on this device. They are not automatically synchronized to another device. Export a backup regularly if the data matters.

## Python runtime and offline use

The app shell can be available offline after it has been cached, but the Python interpreter is loaded from the Pyodide CDN on first use. Therefore, the Python Lab may not start offline on a fresh browser or after site data is cleared. Keep the browser online for the first Python runtime download.

Python code runs in a worker in the browser, not on an application server. It is not a full operating-system terminal and has limited file, network, and system access. Avoid secrets and untrusted code.

## Safe cybersecurity practice

Only test devices, accounts, services, and networks that you own or have explicit permission to assess. This project is a learning workspace; it does not authorize scanning or testing third-party systems.

## Quality checks

Run the lightweight source checks with Node.js:

```bash
npm run check
```

The checks verify JavaScript syntax and that the app's local script/style references exist. They do not replace browser testing.

## Deployment

Serve the contents of the `app/` directory from a static HTTPS host. Configure the host to serve `app/index.html` as the app entry point. Service workers and installation prompts require HTTPS, except on localhost.

## Current release scope

Version 1.0 is a personal, local-first learning workspace. A real multi-user login system, cloud sync, remote account management, and production security backend are intentionally out of scope until a trusted backend is designed and deployed.
