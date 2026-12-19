const CACHE_NAME = "mamun-cyber-lab-v17";
const APP_FILES = ["./", "./index.html", "./styles.css", "./app.js", "./python-worker.js", "./auth-v2.js", "./auth-session-v2.js", "./auth-pages-v2.js", "./login-v2.html", "./signup-v2.html", "./manifest.webmanifest", "./icons/icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((key) => key.startsWith("mamun-cyber-lab-") && key !== CACHE_NAME).map((key) => caches.delete(key)))
  ));
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith((async () => {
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
      if (request.mode === "navigate") {
        return (await caches.match("./index.html")) || new Response("Offline and page not cached.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
      }
      return new Response("Offline and resource not cached.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
    }
  })());
});
