/**
 * Service Worker — Padaria Nina & Valter (PWA Offline para Android & iOS)
 */
const CACHE_NAME = 'nv-pwa-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './cartao.html',
  './styles.css',
  './cartao.css',
  './app.js',
  './cartao.js',
  './pwa.js',
  './manifest.webmanifest',
  './vendor/qrcode.min.js',
  './assets/pix-qrcode.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação e arquivos de código: Network-First com fallback instantâneo para Cache
  const isDocOrCode =
    request.mode === 'navigate' ||
    /\.(html|css|js|webmanifest)$/i.test(url.pathname);

  if (isDocOrCode) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            if (request.mode === 'navigate') {
              return caches.match('./cartao.html') || caches.match('./index.html');
            }
            return undefined;
          })
        )
    );
    return;
  }

  // Imagens e demais assets locais: Cache-First com atualização em segundo plano
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
