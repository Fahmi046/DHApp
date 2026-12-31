const V='dhapps-gh-12',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dhapps')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// ambil versi terbaru saat online, pakai salinan saat offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;e.respondWith(fetch(r).then(x=>{if(x.ok){const s=x.clone();caches.open(V).then(c=>c.put(r,s))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
