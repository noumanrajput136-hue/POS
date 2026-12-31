const C='pos-v2',FB='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const FILES=['./','index.html','manifest.json',FB+'app-compat.js',FB+'auth-compat.js',FB+'firestore-compat.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!='GET'||!(u.origin==location.origin||['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname)))return;
e.respondWith(fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode=='navigate'?caches.match('index.html'):Response.error()))))});
