/* Lumina Cut · modo offline. Arquivos do próprio app ficam guardados; o conversor e o transcritor (outros sites) não passam por aqui. */
const CACHE='lumina-cut-v2.3.10';
const FILES=['./','index.html','manifest.webmanifest','favicon.ico','icons/any-192.png','icons/any-512.png','icons/maskable-192.png','icons/maskable-512.png','icons/apple-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lumina-cut-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    /* página: tenta a versão nova na internet; sem internet, abre a guardada */
    e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open(CACHE).then(k=>k.put('./',c));return res;}).catch(()=>caches.match('./',{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r)));
});
