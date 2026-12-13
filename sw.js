// Modo sin internet. Si hay red se usa la versión nueva; si no, la guardada.
const CACHE = 'dardo72-v9';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'privacidad.html', 'splash.jpg',
  'audios/Ciclistas%20%20Derrumbe.mp3', 'audios/Telef%C3%A9rico%20%20Marip%C3%A9rez.mp3',
  'audios/Gandolas%20%20Neblina.mp3', 'audios/Peaje%20de%20Taz%C3%B3n.mp3',
  'audios/Viento%20%20Puente.mp3', 'audios/San%20Francisco%20%20Maracaibo.mp3'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
