// Offline cache: network first (with a timeout for slow party wifi), fall back to cache.
const C = 'oerpraat-v2';
const FILES = ['./', 'index.html', 'words.js', 'manifest.json', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const net = fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
    return r;
  });
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  const slow = new Promise(res => setTimeout(res, 3000)).then(cached);
  e.respondWith(Promise.race([net, slow.then(r => r || net)]).then(r => r || net).catch(() => cached().then(r => r || Response.error())));
});
