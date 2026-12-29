// Nour offline: siden og lydfiler gemmes, når de er brugt én gang.
const C='nour-v31-liv';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/nour/','/nour/manifest.json','/nour/icon-192.png','/cases/nour-lyd/index.json','/cases/nour-quran/index.json']).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// iPhone og Safari henter lyd i bidder og vil have svar 206. Ligger filen her allerede, skæres bidden ud af den.
async function bid(q,m){const b=await m.arrayBuffer(),n=b.byteLength,r=/bytes=(\d*)-(\d*)/.exec(q.headers.get('range')||'')||[],a=r[1]?+r[1]:r[2]?Math.max(0,n-r[2]):0,z=r[1]&&r[2]?Math.min(+r[2],n-1):n-1;
 if(a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(b.slice(a,z+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+a+'-'+z+'/'+n,'Content-Length':''+(z-a+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin&&(u.pathname.startsWith('/nour/')||u.pathname.startsWith('/cases/nour-'))){
  // netværk først for siden, cache bagefter; cache først for lyd og tekst
  if(u.pathname==='/nour/'||u.pathname.endsWith('.html')){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return}
  e.respondWith(caches.match(e.request).then(m=>m?(e.request.headers.has('range')?bid(e.request,m):m):fetch(e.request).then(r=>{if(r.status===200){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r})));
 }});
