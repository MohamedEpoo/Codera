const CACHE_NAME = 'codera-cache-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/materialize.min.css',
  '/css/style.css',
  '/css/style.min.css',
  '/css/swiper-bundle.min.css',
  '/css/remixicon.css',
  '/js/materialize.min.js',
  '/js/custom.js',
  '/js/custom.min.js',
  '/js/swiper-bundle.min.js',
  '/images/logooo-removebg-preview.png',
  '/images/play.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(key => {
      if (key !== CACHE_NAME) return caches.delete(key);
    })))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const respClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, respClone));
        }
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('/index.html');
      });
    })
  );
});
