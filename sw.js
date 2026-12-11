// Service worker: permite usar la app sin conexión.
// Cambia CACHE_VERSION cada vez que publiques cambios en los archivos.
const CACHE_VERSION = "ceasm-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./confession-data.js",
  "./info-data.js",
  "./app.js",
  "./fonts/plus-jakarta-sans.woff2",
  "./fonts/plus-jakarta-sans-italic.woff2",
  "./fonts/fraunces.woff2",
  "./manifest.json",
  "./apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Red primero (para recibir actualizaciones); si no hay conexión, usa la caché.
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("./index.html"))
      )
  );
});
