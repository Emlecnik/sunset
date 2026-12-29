// Guarda la app en el teléfono para que abra sin internet, y muestra los avisos aunque esté cerrada.
const CAJA = 'sunset-app-1';
const APP = ['./', 'index.html', 'app.js', 'config.js', 'supabase.js', 'manifest.webmanifest', 'logo.png', 'icono-180.png', 'icono-192.png', 'icono-512.png', 'atardecer-cel.webp', 'atardecer-pc.webp', 'precuidados.jpg', 'promos.jpg'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CAJA);
  await Promise.all(APP.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('sunset-app-') && k !== CAJA) await caches.delete(k);
  await self.clients.claim();
})()));
// Con internet siempre usa la versión nueva. Si no hay, o tarda más de 4 segundos, usa la guardada. Los datos no pasan por acá.
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), propio = u.origin === location.origin && u.href.startsWith(self.registration.scope), letra = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (q.method !== 'GET' || (!propio && !letra)) return;
  e.respondWith((async () => {
    const c = await caches.open(CAJA), llave = q.mode === 'navigate' ? './' : q, vieja = await c.match(llave, { ignoreSearch: propio });
    if (letra && vieja) return vieja;
    const red = fetch(q).then(r => { if (r.ok && !(q.mode === 'navigate' && u.search)) c.put(llave, r.clone()); return r; });
    if (!vieja) return red;
    return Promise.race([red.catch(() => vieja), new Promise(s => setTimeout(() => s(vieja), 4000))]);
  })());
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titulo || 'Sunset Tattoo', {
    body: d.texto || 'Hay algo nuevo.', icon: 'icono-192.png', tag: d.tag, data: { ver: d.ver || '' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const ver = e.notification.data?.ver || '';
  e.waitUntil((async () => {
    const l = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (l[0]) { await l[0].focus(); l[0].postMessage({ ver }); return; }
    await self.clients.openWindow(self.registration.scope + (ver ? '?ver=' + encodeURIComponent(ver) : ''));
  })());
});
