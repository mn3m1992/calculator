self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const registrations = await self.registration.scope;
    await caches.keys().then(keys => Promise.all(keys.map(key => caches.delete(key))));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({type: 'window'});
    clients.forEach(client => client.navigate(client.url));
  })());
});
self.addEventListener('fetch', () => {});
