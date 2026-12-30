// Retire the old offline shell without touching agendas, accounts or caches.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", (event) => {
  event.waitUntil(self.registration.unregister());
});
