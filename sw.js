// Shows a notification when a homework step happens, also while the app is closed. It stores no pages.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || 'Homework Tracker', { body: d.body || 'Open the app to see what is new.', icon: 'icon-192.png', data: d.hash || '' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const hash = /^#lesson-\w+$/.test(e.notification.data) ? e.notification.data : '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async w => {
    const c = w.find(x => x.url.startsWith(self.registration.scope));
    if (!c) return self.clients.openWindow(self.registration.scope + hash);
    if (hash) c.postMessage({ go: hash });
    return c.focus();
  }));
});
