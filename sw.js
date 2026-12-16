// Simon toimii ilman verkkoa: näytetään tallennettu kopio ja haetaan uusi taustalla.
const KOPIO = 'simon-v1';
const TIEDOSTOT = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KOPIO)
    .then(c => c.addAll(TIEDOSTOT.map(t => new Request(t, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('simon-') && n !== KOPIO).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const avain = e.request.mode === 'navigate' ? './' : e.request;
  const haku = caches.open(KOPIO).then(async c => {
    const v = await fetch(e.request.mode === 'navigate' ? './' : e.request, { cache: 'no-cache' });
    if (v.ok) await c.put(avain, v.clone());
    return v;
  });
  e.waitUntil(haku.catch(() => {}));
  e.respondWith(caches.open(KOPIO).then(c => c.match(avain)).then(v => v || haku));
});
