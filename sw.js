// Simon toimii ilman verkkoa: näytetään tallennettu kopio ja haetaan uusi taustalla.
const KOPIO = 'simon-v4';
const TIEDOSTOT = ['./', 'index.html', 'soittolauta.html', 'vendor/lamejs/lame.min.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
// Sivut, joilla on oma osoite. Muut siirtymät näyttävät Simonin pääsivun.
const SIVUT = ['soittolauta.html'];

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
  const sivu = SIVUT.find(s => url.pathname.endsWith('/' + s));
  const avain = e.request.mode === 'navigate' ? (sivu || './') : e.request;
  const haku = caches.open(KOPIO).then(async c => {
    const v = await fetch(e.request.mode === 'navigate' ? (sivu || './') : e.request, { cache: 'no-cache' });
    if (v.ok) await c.put(avain, v.clone());
    return v;
  });
  e.waitUntil(haku.catch(() => {}));
  e.respondWith(caches.open(KOPIO).then(c => c.match(avain)).then(v => v || haku));
});
