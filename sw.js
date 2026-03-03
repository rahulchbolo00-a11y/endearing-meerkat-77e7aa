const V='helpoo-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(['unpkg','googleapis','gstatic','supabase','nominatim'].some(h=>u.hostname.includes(h)))return;
  e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{
    if(r&&r.status===200&&r.type!=='opaque'){const cl=r.clone();caches.open(V).then(c=>c.put(e.request,cl));}
    return r;
  }).catch(()=>caches.match('/index.html'))));
});
