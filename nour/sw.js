// Mit Nour uden internet. Siden hentes altid frisk, når der er net, og tages ellers herfra. Lyd, billeder og kode gemmes første gang, de bruges.
// C får et nyt navn ved hver udgivelse. F beholdes, så gemte historier ikke forsvinder, når siden bliver opdateret.
const C='nour-v34',F='nour-fast';
const GRUND=['/nour/manifest.json','/nour/icon-192.png','/cases/nour-lyd/index.json','/cases/nour-lyd/tid.json','/cases/nour-quran/index.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.all([caches.open(C),caches.open(F)]).then(async([c,f])=>{
 await c.add(new Request('/nour/',{cache:'no-cache'}));
 // koden, der allerede ligger her, hentes på ny, så en udgivelse aldrig blander gammelt og nyt. Resten ses efter, når det bruges
 const g=(await f.keys()).map(k=>k.url).filter(u=>/\/nour\/[^?]*\.js(\?|$)/.test(u));
 await Promise.all([...new Set([...g,...GRUND.map(u=>new URL(u,location.origin).href)])].map(u=>frisk(f,u)))}).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nour-')&&x!==C&&x!==F).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const frisk=(c,u)=>fetch(u,{cache:'no-cache'}).then(r=>r.status===200?gem(c,u,r):0).catch(()=>{});
// gem en fil, og smid ældre udgaver af den samme fil ud (?v=13 bliver til ?v=14)
async function gem(c,u,r){const g=await c.keys(u,{ignoreSearch:true});await c.put(u,r);await Promise.all(g.filter(k=>k.url!==u).map(k=>c.delete(k)))}
// iPhone og Safari henter lyd i bidder og vil have svar 206. Ligger filen her allerede, skæres bidden ud af den.
async function bid(q,m){const b=await m.arrayBuffer(),n=b.byteLength,r=/bytes=(\d*)-(\d*)/.exec(q.headers.get('range')||'')||[],a=r[1]?+r[1]:r[2]?Math.max(0,n-r[2]):0,z=r[1]&&r[2]?Math.min(+r[2],n-1):n-1;
 if(a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(b.slice(a,z+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+a+'-'+z+'/'+n,'Content-Length':''+(z-a+1),'Accept-Ranges':'bytes'}})}
// arbejde, der må blive færdigt, efter at svaret er sendt
const ogsaa=(e,p)=>{try{e.waitUntil(p)}catch(x){}};
const svar=(q,m)=>q.headers.has('range')?bid(q,m):m;
// siden selv og lydlisterne: nettet først. Er nettet væk eller meget langsomt, bruges den gemte.
async function netFoerst(q,navn,u){const c=await caches.open(navn),m=await c.match(u),net=fetch(q).then(r=>{if(r.status===200)c.put(u,r.clone());return r});
 if(!m)return net;net.catch(()=>{});return Promise.race([net,new Promise(r=>setTimeout(()=>r(m),5000))]).catch(()=>m)}
// alt andet: den gemte først. Filer uden ?v= ses efter igen, når de er over et døgn gamle (ikoner: 14 dage).
async function gemtFoerst(e,q,u){const c=await caches.open(F),m=await c.match(u.href);
 if(m){if(!/[?&]v=/.test(u.search)&&!(Date.now()-Date.parse(m.headers.get('date'))<864e5*(u.pathname.endsWith('.svg')?14:1)))ogsaa(e,frisk(c,u.href));return svar(q,m)}
 try{const r=await fetch(q);if(r.status===200)ogsaa(e,gem(c,u.href,r.clone()));return r}
 catch(x){const g=await c.match(u.href,{ignoreSearch:true});if(g)return svar(q,g);throw x}}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),p=u.pathname;if(q.method!=='GET'||u.origin!==location.origin||p.endsWith('.php'))return;
 if(p==='/'||p==='/nour/'||p==='/nour/index.html')e.respondWith(netFoerst(q,C,'/nour/'));
 else if(/^\/cases\/nour-lyd\/.*\.json$/.test(p))e.respondWith(netFoerst(q,F,u.href));
 else if(p.startsWith('/nour/')||p.startsWith('/cases/nour-'))e.respondWith(gemtFoerst(e,q,u))});
