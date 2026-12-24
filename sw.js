self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Halaman selalu diambil dari internet; tampilkan pesan bila sedang offline
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p style="font-family:sans-serif;padding:24px">Tidak ada koneksi internet.</p>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  )));
});
