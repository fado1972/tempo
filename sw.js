const CACHE = 'tempo-v31';
const FILES = ['./', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png',
  'img/nino.webp', 'img/gato-vaca.webp', 'img/mariposa.webp', 'img/puente.webp', 'img/rodillas.webp',
  'img/extension-pared.webp', 'img/piernas-pared.webp', 'img/rana.webp', 'img/torsion.webp', 'img/hombros-pared.webp', 'img/nino2.webp', 'img/puente-gluteos.webp', 'img/isquios-correa.webp',
  'img/rotacion.webp', 'img/mariposa2.webp', 'img/perro-arriba.webp', 'img/paloma.webp', 'img/sentadilla.webp', 'img/nino3.webp', 'img/zancada-baja.webp', 'img/perro-abajo.webp', 'img/isquios.webp', 'img/lagarto.webp', 'img/zancada-brazos.webp', 'img/camello.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Red primero (siempre la última versión); caché si no hay conexión
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
