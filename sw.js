// Jaringan lebih dulu; salinan lokal dipakai saat tidak ada internet
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const c = r.clone();
    if (r.ok) caches.open('spj-1').then(k => k.put(e.request, c));
    return r;
  }).catch(() => caches.match(e.request)));
});
