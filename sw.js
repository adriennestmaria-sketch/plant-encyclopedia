// Network first, so updates show up; the saved copy is used offline.
const C='plants-v1',CORE=['./','manifest.webmanifest','icon-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  if(e.request.method!='GET')return;
  // Name lists carry their release date in the file name, so a saved copy never goes stale.
  if(e.request.url.includes('/data/')){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}))}return r})));
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
