// node server.mjs <mappe> <port> <logfil> – siden som på webhotellet (Range 206) + et lille script, der skriver ned, hvad telefonen gør
import http from 'http';import fs from 'fs';import path from 'path';
const [,,rod,port,logfil,variant='']=process.argv,T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.mp3':'audio/mpeg','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.css':'text/css'};
const spion=fs.readFileSync(new URL('./spion.js',import.meta.url));fs.writeFileSync(logfil,'');
const svar=(q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);
 /* hvornår blev lydfilerne bedt om, og hvornår var de sendt? */
 if(/\.mp3$|pakke\.php$/.test(p)){const t=Date.now(),skriv=(h,x)=>{try{fs.appendFileSync(logfil,JSON.stringify({ur:Date.now(),h,fil:q.url.split('/').pop().slice(-60),bid:q.headers.range||'',til:q.headers['sec-fetch-dest']||'',...x})+'\n')}catch(e){}};skriv('> hentes');r.on('close',()=>skriv('< sendt',{ms:Date.now()-t,hele:r.writableFinished}))}
 if(p==='/__log'){let b='';q.on('data',d=>b+=d);q.on('end',()=>{try{fs.appendFileSync(logfil,JSON.stringify({ur:Date.now(),...JSON.parse(b)})+'\n')}catch(e){}r.writeHead(204);r.end()});return}
 if(variant==='haenger'&&/historie-nuh-1\.mp3$/.test(p))return;
 if(variant==='haenger'&&p==='/nour/pakke.php'&&!q.ventet){q.ventet=true;return setTimeout(()=>svar(q,r),8000)}
 /* langsomt net: historiens lyd er 20 sekunder om at komme, men titlen kommer med det samme */
 /* senfrisk: det samme, men som første besøg hver gang: ingen hjælper til "uden internet", og intet bliver gemt */
 if(variant==='senfrisk'&&p.endsWith('sw.js')){r.writeHead(404);return r.end()}
 if(/^sen/.test(variant)&&(p==='/nour/pakke.php'||/\/historie-nuh-[^/]*\.mp3$/.test(p))&&!q.ventet){q.ventet=true;return setTimeout(()=>svar(q,r),20000)}
 if(p==='/__spion.js'){r.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-store'});return r.end(spion)}
 /* det samme svar som nour/pakke.php giver på webhotellet */
 if(p==='/nour/pakke.php'){const Q=new URL(q.url,'http://x').searchParams,h=Q.get('h'),l=Q.get('l')||'da',alt=Q.get('d')==='alt',L=rod+'/cases/nour-lyd/',R=h==='hadith'?/^(hadith-\d+-(da|ar)|laer-hadith-\d+-[a-z](-\d)?)\.mp3$/:new RegExp('^(historie-'+h+'-\\d+(x\\d+)?'+(alt?'|laer-'+h+'-[a-z](-\\d)?':'')+')\\.mp3$'),F=new Map();
  if(!fs.existsSync(rod+p)){r.writeHead(404);return r.end()}
  for(const m of l==='da'?['']:[l+'/',''])for(const f of fs.readdirSync(L+m).sort())if(R.test(f)&&!F.has(f))F.set(f,['/cases/nour-lyd/'+m+f,fs.readFileSync(L+m+f)]);
  const b=Buffer.concat([Buffer.from(JSON.stringify([...F.values()].map(x=>[x[0],x[1].length]))+'\n'),...[...F.values()].map(x=>x[1])]);r.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':b.length});return r.end(b)} if(p==='/')p='/nour/';if(p.endsWith('/'))p+='index.html';const f=path.join(rod,p);if(!f.startsWith(rod)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 /* prøver på årsagen: udensw = uden hjælperen til "uden internet", udenclaim = hjælperen tager først over, næste gang siden åbnes */
 const NAVN={udensw:'Nour B',udenclaim:'Nour C'}[variant];
 if(NAVN&&p.endsWith('manifest.json')){r.writeHead(200,{'Content-Type':T['.json'],'Cache-Control':'no-cache'});return r.end(fs.readFileSync(f,'utf8').replace('"short_name": "Mit Nour"','"short_name": "'+NAVN+'"'))}
 if(variant==='udenclaim'&&p.endsWith('sw.js')){r.writeHead(200,{'Content-Type':T['.js'],'Cache-Control':'no-cache'});return r.end(fs.readFileSync(f,'utf8').replace('.then(()=>self.clients.claim())',''))}
 if(p.endsWith('.html')){let h=fs.readFileSync(f,'utf8').replace('</body>','<script src="/__spion.js"></script></body>');if(NAVN)h=h.replace('content="Mit Nour"','content="'+NAVN+'"');if(variant==='udensw')h=h.replace('if("serviceWorker"in navigator)addEventListener("load"','if(0)addEventListener("load"');r.writeHead(200,{'Content-Type':T['.html'],'Cache-Control':'no-cache'});return r.end(h)}
 const n=fs.statSync(f).size,h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':variant==='senfrisk'?'no-store':'no-cache'},m=/bytes=(\d*)-(\d*)/.exec(q.headers.range||'');
 if(m){const a=m[1]?+m[1]:n-+m[2],z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${z}/${n}`,'Content-Length':z-a+1});return fs.createReadStream(f,{start:a,end:z}).pipe(r)}
 r.writeHead(200,{...h,'Content-Length':n});fs.createReadStream(f).pipe(r)};
http.createServer(svar).listen(+port,()=>console.log('klar',port));
