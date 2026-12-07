# Mamun Cyber Lab

A lightweight, responsive Progressive Web App for personal programming and defensive cybersecurity learning.

## Current features

- Dashboard with navigation for Overview, Learning Path, Python Centre, Web Development, Cybersecurity Basics, Notes, Projects, and Safe Lab.
- Beginner Python examples and a knowledge-check quiz. The example buttons display expected teaching output; they do not execute arbitrary Python code.
- HTML, CSS, and JavaScript sample lessons.
- Defensive cybersecurity fundamentals and responsible-testing guidance.
- Notes with add/delete actions.
- Personal project list with add/delete actions.
- Lesson completion tracking.
- Responsive desktop and mobile layout.
- PWA manifest and service-worker app-shell caching.

## Run in GitHub Codespaces

From the repository root, run:

```bash
python -m http.server 8000 --directory app
```

Open the Ports tab, then open port 8000 in a browser. Use the HTTPS forwarded URL for PWA installation and service-worker testing.

## Install on Android

Open the HTTPS forwarded URL in Chrome on Android. Use the browser menu and choose Install app or Add to Home screen when offered.

## Local data and privacy

Notes, custom projects, and learning progress are stored in browser localStorage on the current device/browser. They are not synchronized, encrypted as a separate vault, or backed up to a server. Clearing browser site data may erase them. Do not store passwords, private keys, or sensitive personal information in this app.

## Current limitations

- No user accounts, authentication, cloud database, or cross-device sync.
- No real Python runtime or arbitrary code execution.
- No network scanning, exploit tools, or remote testing features.
- Offline availability depends on a successful first load and service-worker installation; browser storage and cache can be cleared by the browser.

## Safety

Use the learning material and any future lab tools only on devices and systems you own or have explicit permission to test.
