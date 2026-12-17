const CACHE = 'iqra-shell-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './iqra-icon-32.png', './iqra-icon-180.png', './iqra-icon-192.png', './iqra-icon-512.png', './iqra-icon-maskable-512.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') { event.respondWith(fetch(req).then(res => { const copy=res.clone(); caches.open(CACHE).then(cache=>cache.put('./index.html',copy)); return res; }).catch(() => caches.match('./index.html'))); return; }
  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
