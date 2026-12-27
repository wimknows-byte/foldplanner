/* FoldPlanner Service Worker v1.2.0 */
const CACHE_NAME = 'foldplanner-shell-v1.2.0';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  const liveHosts = [
    'workers.dev',
    'api.irail.be',
    'api.transitous.org',
    'photon.komoot.io',
    'nominatim.openstreetmap.org',
    'routing.openstreetmap.de',
    'router.project-osrm.org',
    'api.open-meteo.com',
    'tile.openstreetmap.org'
  ];
  if (liveHosts.some((h) => url.hostname === h || url.hostname.endsWith('.' + h))) {
    return;
  }

  if (url.origin === self.location.origin || url.hostname === 'unpkg.com') {
    event.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});
