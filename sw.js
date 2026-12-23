const V='eds-v1',BASE=['./','index.html','app.css','app.js','territorios.js','contenido.js','manifest.webmanifest','fonts/bricolage.woff2','fonts/figtree.woff2','img/app-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const red=()=>fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(V).then(k=>k.put(r,c)))}return x});
if(/\.(webp|png|jpg|woff2)$/.test(new URL(r.url).pathname))e.respondWith(caches.match(r).then(x=>x||red()));
else e.respondWith(red().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
