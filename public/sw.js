// Online requests pass straight through, so real status codes are preserved.
// The cache is used only when the network fails.
const CACHE='nightline-v13';
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  for(const url of ['/','/about.html','/404.html','/entry.css','/entry.js']){
    const r=await fetch(url,{cache:'reload'});
    if(!r.ok) throw new Error('precache failed: '+url);
    // Rebuild the response to drop any "redirected" flag added by clean-URL hosts
    await c.put(url,new Response(await r.blob(),{headers:r.headers}));
  }
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate'){
    const p=new URL(e.request.url).pathname;
    if(new URL(e.request.url).origin===self.location.origin && (p==='/entry.css'||p==='/entry.js'))
      e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(fetch(e.request).catch(async()=>{
    const c=await caches.open(CACHE);
    let p=new URL(e.request.url).pathname;
    if(p==='/index.html') p='/';
    const hit=await c.match(p);
    if(hit) return hit;
    const miss=await c.match('/404.html');
    return new Response(await miss.blob(),{status:404,headers:{'Content-Type':'text/html; charset=utf-8'}});
  }));
});
