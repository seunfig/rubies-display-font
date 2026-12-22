const CACHE = 'rubies-static-v1';
const OFFLINE = '/pwa/offline.html';
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([OFFLINE, '/pwa/icon-192.png', '/pwa/icon-512.png']))); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('rubies-static-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') { event.respondWith(fetch(request).catch(async () => { const offline = await caches.match(OFFLINE); return new Response(await offline.text(), {headers: {'Content-Type': 'text/html; charset=utf-8'}}); })); return; }
  if (!url.pathname.startsWith('/pwa/') || !['image', 'font', 'style'].includes(request.destination)) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => { if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(request, copy)); } return response; })));
});
