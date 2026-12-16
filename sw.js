const C="teika-app-v4";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([".","index.html","manifest.json?v=3","apple-touch-icon.png","icon-192-v3.png","icon-512-v3.png"])));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate"||e.request.destination==="document"){e.respondWith(fetch(e.request).catch(()=>caches.match("index.html")));return;}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
