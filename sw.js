// Service worker de maintenance : vide le cache et se désinscrit.
// L'original est conservé dans sw-avant-maintenance.js et sur la branche avant-maintenance-20261129.
self.addEventListener("install", function (e) { e.waitUntil(self.skipWaiting()); });
self.addEventListener("activate", function (e) {
  e.waitUntil((async function () {
    var ks = await caches.keys();
    await Promise.all(ks.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var clients = await self.clients.matchAll({ type: "window" });
    for (var i = 0; i < clients.length; i++) clients[i].navigate(clients[i].url);
  })());
});
