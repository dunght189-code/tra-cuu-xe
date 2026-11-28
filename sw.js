// Luu giao dien app de mo nhanh; du lieu (data.json, da ma hoa) luon lay moi, mat mang thi dung ban gan nhat
var C = 'tracuuxe-v1';
var SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(SHELL); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var isData = /data\.json$/.test(u.pathname);
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var cp = r.clone(); caches.open(C).then(function (c) { c.put(isData ? 'data.json' : e.request, cp); }); }
    return r;
  }).catch(function () { return caches.match(isData ? 'data.json' : e.request, { ignoreSearch: true }); }));
});
