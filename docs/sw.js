// Only shows reminders. It caches nothing, so the site is always fresh.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch { /* empty push */ }
  e.waitUntil(self.registration.showNotification(m.title || 'Linie A1', { body: m.body || 'Zeit für Deutsch!', icon: 'icon-512.png', badge: 'icon-180.png', tag: 'linie-a1', lang: 'en', data: { url: m.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = new URL(e.notification.data?.url || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async ws => { const w = ws.find(x => x.url.startsWith(self.registration.scope)); if (w) { await w.focus(); return w.navigate(url).catch(() => {}); } return self.clients.openWindow(url); }));
});
