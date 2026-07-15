const CACHE = "choricarnes-v1";
const ASSETS = [
  "./","index.html","styles.css","config.js","app.js","manifest.webmanifest",
  "assets/logo.png","assets/icon-192.png","assets/icon-512.png","assets/hero-food.webp","assets/pepito.webp","assets/choripan.webp","assets/burger.webp","assets/parrillero.webp","assets/fries.webp","assets/wood-pattern.webp","assets/og-cover.webp"
];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))); self.clients.claim(); });
self.addEventListener("fetch", event => { if (event.request.method !== "GET") return; event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); return response; }).catch(() => caches.match("index.html")))); });
