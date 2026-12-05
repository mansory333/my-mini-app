const CACHE_NAME = 'terminal-cache-v4'; // <-- ОБЯЗАТЕЛЬНО МЕНЯЙТЕ ЭТО ЧИСЛО КАЖДЫЙ РАЗ, КОГДА МЕНЯЕТЕ HTML
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});