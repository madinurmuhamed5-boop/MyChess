const CACHE_NAME = 'madi-chess-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://i.ibb.co.com/PvSJF9T9/madichesslogo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
