// The site no longer uses a service worker. This one removes the old cache, so returning visitors get the current page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.map(n => caches.delete(n))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(c => c.forEach(w => w.navigate(w.url)))
));
