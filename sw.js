// Guarda la app para que funcione sin internet. Sube VERSION al cambiar archivos.
const VERSION='estadistica-v2';
const FILES=['./','index.html','estilo.css','base.js','curso-1.js','curso-2.js','curso-3.js','dificiles.js','retos.js','diccionario.js','laboratorio.js','app.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
// Borra solo versiones viejas de esta app: la de fichas comparte el mismo almacén.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('estadistica-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Primero internet (para recibir mejoras); si no hay, la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
