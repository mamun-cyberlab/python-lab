# Mamun Cyber Lab

A lightweight, responsive Progressive Web App (PWA) for learning programming and practicing cybersecurity safely.

## Features in version 0.1.0
- Responsive dashboard for desktop and mobile
- Learning roadmap for Python, HTML/CSS, JavaScript and cybersecurity foundations
- Personal notes saved in the current browser using localStorage
- Installable PWA on supported browsers
- Basic app-shell caching for offline access after the first successful load

## Run in GitHub Codespaces
From the repository root:

```bash
python -m http.server 8000 --directory app
```

Open the forwarded port 8000 in the browser. For service-worker and install testing, use the HTTPS forwarded preview.

## Install on Android
1. Open the HTTPS app URL in Chrome.
2. Use the browser menu and choose **Install app** or **Add to Home screen**.
3. Launch it from the home screen.

## Important notes
- Notes are stored locally in that browser profile. They are not synced or backed up.
- This first version has no real account system or cloud database. Do not enter real passwords or sensitive information.
- Offline mode caches the app shell after the first successful online visit. Dynamic features and future content may need a connection.
- Only use the lab for systems you own or have explicit permission to test.
