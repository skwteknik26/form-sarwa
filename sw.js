// Service worker sederhana: menyimpan tampilan aplikasi agar cepat dibuka. Data tidak pernah disimpan di sini.
var CACHE = 'form-sarwa-v1';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;   // permintaan ke server Apps Script tidak disentuh
  e.respondWith(fetch(r).then(function (res) {
    var salinan = res.clone();
    caches.open(CACHE).then(function (c) { c.put(r, salinan); });
    return res;
  }).catch(function () { return caches.match(r); }));
});
