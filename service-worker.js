const CACHE_NAME = "portfolio-cache-v1";
const urlsToCache = [
  "./",
  "./index.html",
  "./css/style.css", // ✅ fixed path
  "./js/index.js", // ✅ fixed path
  "./manifest.json",
  "./assets/images/icon-192.png",
  "./assets/images/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim()); // ✅ added — takes control immediately
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request)),
  );
});
