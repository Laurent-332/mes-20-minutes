// Réseau d'abord pour recevoir les mises à jour, copie locale si le réseau manque ou tarde.
const CACHE = 'vingt-minutes-v4';
const FICHIERS = ['./', 'seances.js?v=3', 'outfit.woff2', 'manifest.webmanifest', 'icon-192-v2.png', 'icon-512-v2.png', 'icon-maskable-v2.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(noms => Promise.all(noms.filter(n => n.startsWith('vingt-minutes-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cle = e.request.mode === 'navigate' ? './' : e.request;
    const reseau = fetch(e.request.url, {cache: 'no-cache'}).then(async r => {
      if (r.ok) await cache.put(cle, r.clone());
      return r;
    });
    reseau.catch(() => {});
    const copie = await cache.match(cle);
    if (!copie) return reseau;
    const delai = new Promise(ok => setTimeout(ok, 2500, copie));
    return Promise.race([reseau.then(r => r.ok ? r : copie, () => copie), delai]);
  })());
});
