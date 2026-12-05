const CACHE_NAME = 'terminal-cache-v7'; // Изменили версию на v7
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// Установка: принудительно активируем новый SW и кешируем файлы
self.addEventListener('install', (e) => {
  self.skipWaiting(); // <--- ВАЖНО: заставляет ждать активации немедленно
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Активация: удаляем все старые кеши и забираем контроль
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Удаляем старый кеш:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim()) // <--- ВАЖНО: берем контроль над страницей сразу
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});