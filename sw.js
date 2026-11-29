self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(!(u.origin===location.origin||u.host==='www.gstatic.com'))return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('dms1').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
