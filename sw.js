// Muestra los avisos aunque la app esté cerrada. No guarda nada en el teléfono.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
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
