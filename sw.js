// Guarda solo los archivos de la app, las letras y el código de Firebase; nunca los datos de nadie.
const C = 'mi-plan-2';
const mine = u => u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.host) || (u.host === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/'));
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !mine(new URL(e.request.url))) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); }
    return r;
  }).catch(() => caches.match(e.request).then(m => m || Response.error())));
});
