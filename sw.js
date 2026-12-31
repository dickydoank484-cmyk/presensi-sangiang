// Hanya menyimpan tampilan. Data absen, foto, dan jawaban server tidak pernah disimpan di sini.
const CACHE='sangiang-presensi-8e8d8775c5';
const FILES=['./','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','plus-jakarta-sans.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sangiang-presensi-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const target=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(CACHE).then(c=>c.match(target)).then(hit=>hit||fetch(e.request)));
});
