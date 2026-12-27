const CACHE_NAME = 'james-web-cache-v10';
const OFFLINE_URL = '/offline.html';

const ASSETS_TO_CACHE = [
  '/',
  '/logical/',
  '/updates/',
  '/.well-known/security.txt',
  '/books-library/logical.pdf',
  '/learning/',
  '/reader/',
  '/about/',
  '/ethics/',
  '/contact/',
  '/privacy/',
  '/disclaimer/',
  '/corrections/',
  '/assets/css/service-pages.css',
  '/assets/css/site-pages.css',
  '/assets/images/logo.svg',
  '/assets/images/icon-192.png',
  '/assets/images/icon-512.png',
  '/assets/images/apple-touch-icon.png',
  '/assets/images/james-web-logical-book.jpg',
  '/manifest.json',
  '/offline.html',
  '/404.html',
  '/403.html',
  '/500.html'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Navigation requests: network-first with offline fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() =>
        caches.open(CACHE_NAME).then((cache) => cache.match(OFFLINE_URL))
      )
    );
    return;
  }

  // PDF files: network-first; cache successful responses for later offline reading.
  if (url.pathname.endsWith('.pdf')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const response = await fetch(event.request);
          if (response && response.ok && event.request.method === 'GET') {
            await cache.put(event.request, response.clone());
          }
          return response;
        } catch (error) {
          const cached = await cache.match(event.request);
          if (cached) return cached;
          return new Response('This PDF is not available offline yet. Reconnect and open it once to cache it.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        }
      })
    );
    return;
  }

  // Everything else: cache-first with network fallback
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});

