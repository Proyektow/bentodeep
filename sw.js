const CACHE_NAME = "bentodeep-v7";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./pack-1.js",
  "./pack-2.js",
  "./pack-3.js",
  "./app.js",
  "./manifest.json",
  "./book-mode.css",
  "./book-mode.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
