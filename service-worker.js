const CACHE_NAME = 'bisonte-gta6-v1';
const APP_ASSETS = ['./','./index.html','./manifest.json','./bison-icon-180-v6.png','./bison-icon-192-v6.png','./bison-icon-512-v6.png','./favicon-32-v6.png','./favicon-16-v6.png','./bison-emblem-64.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))); self.clients.claim(); });
self.addEventListener('fetch', event => { if (event.request.method !== 'GET') return; event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).catch(() => caches.match('./index.html')))); });
