const F=['index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('amol').then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.searchParams.has('u'))return;
const key=e.request.mode==='navigate'?'index.html':e.request;
e.respondWith(caches.open('amol').then(c=>c.match(key)).then(r=>r||fetch(e.request)))});
