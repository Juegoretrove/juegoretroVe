// Modo sin internet. Si hay red se usa la versión nueva; si no, la guardada.
const CACHE = 'dardo72-v16';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'privacidad.html', 'splash.jpg',
  'audios/(Plaza%20Las%20Hero%C3%ADnas%20%20Telef%C3%A9rico%20Mukumbar%C3%AD).mp3',
  'audios/Asfalto%20mojado%20%20Neblina%20helada.mp3',
  'audios/Bajada%20%20Gandolas.mp3',
  'audios/Bas%C3%ADlica%20de%20La%20Chinita.mp3',
  'audios/Cami%C3%B3n%20de%20hortalizas%20%20T%C3%BAnel.mp3',
  'audios/Carrito%20por%20puesto.mp3',
  'audios/Castillo%20de%20Pampatar.mp3',
  'audios/Ciclistas%20%20Derrumbe.mp3',
  'audios/El%20Palito%20%20Puerto%20Cabello.mp3',
  'audios/Fort%C3%ADn%20de%20Juan%20Griego.mp3',
  'audios/Gandolas%20%20Neblina.mp3',
  'audios/Gran%20Final%20en%20Santa%20Elena).mp3',
  'audios/Lluvia%20%20La%20Escalera.mp3',
  'audios/Peaje%20de%20Taz%C3%B3n.mp3',
  'audios/Pico%20El%20%C3%81guila.mp3',
  'audios/Puerto%20Colombia%20%20Choron%C3%AD.mp3',
  'audios/Puestos%20en%20la%20v%C3%ADa.mp3',
  'audios/San%20Francisco%20%20Maracaibo.mp3',
  'audios/Telef%C3%A9rico%20%20Marip%C3%A9rez.mp3',
  'audios/Tr%C3%A1fico%20tur%C3%ADstico.mp3',
  'audios/Viento%20%20Puente.mp3',
  'audios/urvas%20cerradas%20de%20selva.mp3'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
