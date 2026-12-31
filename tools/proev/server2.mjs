// lokal server som webhotellet: Range-svar (206), rigtig PHP og (hvis man beder om det) stop ved for mange forespørgsler (429)
import http from 'http';import fs from 'fs';import path from 'path';import {spawn} from 'child_process';
let H=null,fri=null;const HL=[];let rod=process.argv[2],nede=false,G=null,tider=[],straf=0,php=null,phpKlar=null;const antal={},log=[];const port=+process.argv[3],PP=port+12000,T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.mp3':'audio/mpeg','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.css':'text/css'};
const start=()=>phpKlar||=new Promise(ok=>{php=spawn('php',['-S','127.0.0.1:'+PP,'-t','/'],{stdio:'ignore'});const se=n=>{const q=http.get({host:'127.0.0.1',port:PP,path:'/etc/hostname'},r=>{r.resume();ok()});q.on('error',()=>n?setTimeout(()=>se(n-1),80):ok())};se(60)});
for(const s of ['exit','SIGTERM','SIGINT'])process.on(s,()=>{php&&php.kill();if(s!=='exit')process.exit()});
http.createServer(async(q,r)=>{const U=new URL(q.url,'http://x');let p=decodeURIComponent(U.pathname);
 if(p.startsWith('/__')){const [,k,v]=/^\/__([a-z]+)(.*)$/.exec(p);if(k==='ned')nede=true;if(k==='op')nede=false;if(k==='rod')rod=v;if(k==='graense'){G=U.searchParams.has('n')?{n:+U.searchParams.get('n'),s:+U.searchParams.get('s'),straf:+U.searchParams.get('straf')}:null;tider=[];straf=0}if(k==='nulstil'){log.length=0}if(k==='haeng'){H=new RegExp(U.searchParams.get('re'));fri=null}if(k==='slip'){const kun=U.searchParams.get('kun');if(kun){fri=new RegExp(kun);for(let i=HL.length-1;i>=0;i--)if(fri.test(HL[i][0]))HL.splice(i,1)[0][1]()}else{H=fri=null;HL.splice(0).forEach(f=>f[1]())}}
  r.writeHead(200,{'Access-Control-Allow-Origin':'*'});return r.end(JSON.stringify(k==='antal'?antal:k==='log'?log:{nede,rod,G}))}
 if(nede){q.socket.destroy();return}
 if(H&&H.test(q.url)&&!(fri&&fri.test(q.url)))await new Promise(ok=>HL.push([q.url,ok]));
 const nu=Date.now(),L={t:nu,p,s:200};log.push(L);
 if(G){tider=tider.filter(t=>nu-t<G.s*1e3);if(nu<straf||tider.length>=G.n){if(nu>=straf)straf=nu+G.straf*1e3;L.s=429;r.writeHead(429,{'Content-Type':'text/html'});return r.end('Too many requests')}tider.push(nu)}
 antal[p]=(antal[p]||0)+1;if(p==='/')p='/nour/index.html';if(p.endsWith('/'))p+='index.html';const f=path.join(rod,p);if(!f.startsWith(rod)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){L.s=404;r.writeHead(404);return r.end()}
 if(f.endsWith('.php')){await start();const x=http.request({host:'127.0.0.1',port:PP,path:f+U.search,method:q.method,headers:{...q.headers,host:'mitnour.com'}},y=>{L.s=y.statusCode;const h={...y.headers};delete h.connection;r.writeHead(y.statusCode,h);y.pipe(r)});x.on('error',()=>{r.writeHead(502);r.end()});return q.pipe(x)}
 const n=fs.statSync(f).size,h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'},m=/bytes=(\d*)-(\d*)/.exec(q.headers.range||'');
 if(m){const a=m[1]?+m[1]:n-+m[2],z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${z}/${n}`,'Content-Length':z-a+1});return fs.createReadStream(f,{start:a,end:z}).pipe(r)}
 r.writeHead(200,{...h,'Content-Length':n});fs.createReadStream(f).pipe(r)}).listen(port,()=>console.log('klar',port));
