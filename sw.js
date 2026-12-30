// v2: internet থাকলে সবসময় নতুন ফাইল, না থাকলে সেভ করা ফাইল
const F=['index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('amol').then(c=>Promise.all(F.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(f,r)).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
if(q.method!=='GET'||u.origin!==location.origin||u.searchParams.has('u'))return;
const key=q.mode==='navigate'?'index.html':q;
e.respondWith(caches.open('amol').then(async c=>{
const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
const old=await c.match(key);if(!old)return net;
return Promise.race([net.then(r=>r.ok?r:old),new Promise(f=>setTimeout(f,4000,old))]).catch(()=>old)}))});
