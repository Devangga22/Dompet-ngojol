const CACHE = 'ngojol-v2';
const FILE = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE))));
// Tampilkan dari cache (bisa offline), lalu perbarui di belakang layar
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const lama = await c.match(e.request);
    const baru = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!lama) return baru;
    e.waitUntil(baru.catch(() => {}));
    return lama;
  }));
});
