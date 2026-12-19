const CACHE_NAME = "mamun-cyber-lab-v23";
const APP_FILES = [
  "./", "./index.html", "./styles.css", "./app.js", "./python-worker.js",
  "./auth-v2.js", "./auth-session-v2.js", "./auth-pages-v2.js", "./python-academy.js",
  "./login-v2.html", "./signup-v2.html", "./manifest.webmanifest", "./icons/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith("mamun-cyber-lab-") && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const isAppCode = request.mode === "navigate" || /\.(?:html|css|js)$/i.test(url.pathname);

  event.respondWith((async () => {
    if (isAppCode) {
      // Prefer the newest app shell while online; use the cached copy offline.
      try {
        const response = await fetch(request, { cache: "no-cache" });
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) ||
          (request.mode === "navigate" ? await caches.match("./index.html") : null) ||
          new Response("Offline and resource not cached.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
      }
    }

    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return new Response("Offline and resource not cached.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
