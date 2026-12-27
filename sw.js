const CACHE_NAME = 'james-web-cache-v11';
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

  // Navigation requests: network-first, cache successful pages, then use an offline fallback.
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const response = await fetch(event.request);
          if (response && response.ok) await cache.put(event.request, response.clone());
          return response;
        } catch (error) {
          return (await cache.match(event.request)) ||
            (await cache.match(url.origin + url.pathname)) ||
            (await cache.match(OFFLINE_URL)) ||
            new Response('This page is not available offline. Reconnect and try again.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            });
        }
      })
    );
    return;
  }

  // PDF files: network-first. Cache complete responses only; reconstruct byte ranges
  // from the cached full PDF while offline so PDF.js range requests remain valid.
  if (url.pathname.endsWith('.pdf')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const rangeHeader = event.request.headers.get('Range');
        try {
          const response = await fetch(event.request);
          if (response && response.ok && response.status === 200 && !rangeHeader) {
            await cache.put(url.href, response.clone());
          }
          return response;
        } catch (error) {
          const cached = await cache.match(url.href);
          if (!cached) {
            return new Response('This PDF is not available offline yet. Reconnect and open it once to cache it.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            });
          }

          if (!rangeHeader) return cached;
          const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
          if (!match) return new Response(null, { status: 416 });

          const blob = await cached.blob();
          const total = blob.size;
          let start = match[1] ? Number(match[1]) : null;
          let end = match[2] ? Number(match[2]) : null;

          if (start === null) {
            const suffixLength = end;
            if (!suffixLength || suffixLength <= 0) return new Response(null, { status: 416 });
            start = Math.max(total - suffixLength, 0);
            end = total - 1;
          } else {
            if (end === null || end >= total) end = total - 1;
          }

          if (start < 0 || start >= total || end < start) return new Response(null, {
            status: 416,
            headers: { 'Content-Range': `bytes */${total}` }
          });

          const part = blob.slice(start, end + 1);
          return new Response(part, {
            status: 206,
            headers: {
              'Content-Type': cached.headers.get('Content-Type') || 'application/pdf',
              'Accept-Ranges': 'bytes',
              'Content-Range': `bytes ${start}-${end}/${total}`,
              'Content-Length': String(part.size)
            }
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

