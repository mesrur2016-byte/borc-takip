const AD='borc-takip-458c59da56aa',DOSYA=["./", "index.html", "manifest.webmanifest", "simge-180.png", "simge-192.png", "simge-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA.map(d=>new Request(d,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('borc-takip-')&&k!==AD).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/servis/'))return;
  e.respondWith(caches.open(AD).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
