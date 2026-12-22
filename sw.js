const CACHE='sto-vaya-v2';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.mode==='navigate'||(req.destination&&req.destination==='document')){
    e.respondWith(fetch(req).then(r2=>{const cp=r2.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return r2}).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./'))));
  }else{
    e.respondWith(caches.match(req).then(m=>m||fetch(req)));
  }
});