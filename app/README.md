# Mamun Cyber Lab

A lightweight, responsive Progressive Web App for personal programming and defensive cybersecurity learning.

## Current features

- Dashboard with navigation for Overview, Learning Path, Python Centre, Web Development, Cybersecurity Basics, Notes, Projects, and Safe Lab.
- Guided roadmap with 33 lesson entries covering Python, web development and cybersecurity foundations; each opens an explanation, example and practice task.
- Expanded Python and web development learning centres with examples, explanations and practice prompts.
- Cybersecurity course covering ethics, operating systems, networking, web security, identity, threats, incident response and reporting.
- Interactive Python Practice Lab powered by Pyodide in a browser Web Worker. Python code runs locally in the browser, not on an application server. The runtime is downloaded from jsDelivr on first use and needs an internet connection to initialize.
- HTML, CSS, and JavaScript sample lessons.
- Defensive cybersecurity fundamentals and responsible-testing guidance.
- Notes with add, edit, cancel-edit and delete actions.
- Downloadable JSON backup and validated restore for notes, projects, lesson progress and saved practice answers.
- Personal project list with add, status tracking and delete actions.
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

- No user accounts, server-side authentication, cloud database, or cross-device sync. This is a personal learning PWA, not a production multi-user service.
- The Python runtime is browser-based, not a full operating-system terminal. It has limited access to files, system commands and networking. A 15-second execution limit helps stop runaway code. The Stop button terminates the worker and clears pending timers.
- The Pyodide runtime is downloaded from a third-party CDN when first opened; the app shell can work offline after caching, but a fresh Python runtime load may still need internet. Browser caching may retain the runtime, but offline availability is not guaranteed.
- No network scanning, exploit tools, or remote testing features.
- Offline availability depends on a successful first load and service-worker installation; browser storage and cache can be cleared by the browser.

## Safety

Use the learning material and any future lab tools only on devices and systems you own or have explicit permission to test. Do not run code copied from unknown sources, and never paste passwords, private keys or other secrets into the Python editor.


## Before sharing publicly

This app intentionally has no account system or server-side access control. Do not put private user data on a public host and assume it is protected. A production multi-user release needs a separately designed backend, secure authentication, authorization, HTTPS, server-side validation, and privacy/security testing. The Web Development Lab preview uses a sandboxed iframe with a restrictive Content Security Policy; still treat pasted code as untrusted.
