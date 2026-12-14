// Trabajador de servicio: deja el juego guardado en el teléfono para jugar sin internet.
// Con internet siempre busca la versión nueva; sin internet usa la guardada.
const CACHE = 'toby-v2';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './iconos/icono-192.png', './iconos/icono-512.png', './iconos/apple-touch-icon.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// La página manda la lista de archivos que cargó al abrir, para guardarlos todos.
self.addEventListener('message', e => {
  if (Array.isArray(e.data?.guardar)) e.waitUntil(caches.open(CACHE).then(c => Promise.all(e.data.guardar.map(u => c.add(u).catch(() => {})))));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // no-cache: pregunta siempre al servidor si hay versión nueva (si no la hay, responde rápido sin bajar de nuevo).
  e.respondWith(fetch(new Request(r, {cache: 'no-cache'})).then(res => {
    if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
    return res;
  }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
