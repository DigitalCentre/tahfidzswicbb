self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// Selalu ambil dari jaringan (tanpa cache) agar pembaruan langsung terbaca
self.addEventListener('fetch', () => {});
