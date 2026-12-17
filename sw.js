const CACHE = "hearthbound-v17";

const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./hearthbound-icon.svg",
  "./nael.jpg",
  "./sage.jpg",
  "./devon.jpg",
  "./daren.jpg",
  "./vigil.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(
      cached => cached || fetch(event.request)
    )
  );
});
