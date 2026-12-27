// Nour offline: siden og lydfiler gemmes, når de er brugt én gang.
const C='nour-v22-film';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/nour/','/nour/manifest.json','/nour/icon-192.png','/cases/nour-lyd/index.json','/cases/nour-quran/index.json']).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin&&(u.pathname.startsWith('/nour/')||u.pathname.startsWith('/cases/nour-'))){
  // netværk først for siden, cache bagefter; cache først for lyd og tekst
  if(u.pathname==='/nour/'||u.pathname.endsWith('.html')){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return}
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r})));
 }});
