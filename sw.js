self.addEventListener('install', e => {
  e.waitUntil(caches.open('pwfca-v1').then(c => c.addAll(['/PWFCA/', '/PWFCA/index.html'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
