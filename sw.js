const CACHE='contratistas-v12';
const BASE=['./','index.html','config.js','manifest.json','logo.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('contratistas-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// red primero: las actualizaciones se ven al recargar; sin señal usa la copia guardada
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const propio=u.origin===location.origin, libreria=/gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(u.host);
  if(e.request.method!=='GET'||!(propio||libreria))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
