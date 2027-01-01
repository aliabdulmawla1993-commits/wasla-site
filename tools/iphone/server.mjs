// node server.mjs <mappe> <port>: siden som på webhotellet og en lille hjælper, der svarer på prøvens spørgsmål
import http from 'http';import fs from 'fs';import path from 'path';
const [,,rod,port]=process.argv,D='/tmp/skud/',T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.mp3':'audio/mpeg','.m4a':'audio/mp4','.mp4':'video/mp4','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.css':'text/css','.wasm':'application/wasm'};
const robot=fs.readFileSync(new URL('./robot.js',import.meta.url));fs.mkdirSync(D,{recursive:true});for(const f of ['log.txt','opg.json','svar.json'])fs.writeFileSync(D+f,'');
const krop=q=>new Promise(r=>{let b='';q.on('data',d=>b+=d);q.on('end',()=>r(b));});
http.createServer(async(q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);
 if(p==='/__log'){fs.appendFileSync(D+'log.txt',Date.now()+' '+await krop(q)+'\n');r.writeHead(204);return r.end();}
 if(p==='/__svar'){const b=await krop(q);fs.writeFileSync(D+'svar.del',b);fs.renameSync(D+'svar.del',D+'svar.json');r.writeHead(204);return r.end();}
 if(p==='/__opg'){r.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});return r.end(fs.readFileSync(D+'opg.json','utf8')||'{}');}
 if(p==='/__robot.js'){r.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-store'});return r.end(robot);}
 if(q.method!=='GET'&&q.method!=='HEAD'){fs.appendFileSync(D+'log.txt',Date.now()+' SENDT '+q.method+' '+q.url+' '+(q.headers['content-length']||'')+'\n');r.writeHead(204);return r.end();}
 if(p.endsWith('/'))p+='index.html';let f=path.join(rod,p);if(!f.startsWith(rod)){r.writeHead(403);return r.end();}if(!fs.existsSync(f)&&fs.existsSync(f+'.html'))f+='.html';if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f+='/index.html';
 if(!fs.existsSync(f)){fs.appendFileSync(D+'log.txt',Date.now()+' MANGLER '+p+'\n');r.writeHead(404);return r.end();}
 if(f.endsWith('three160.js')){const h=fs.readFileSync(f,'utf8').replace(/((?:this|s)\.render=function\(w,F\)\{)/g,'$1if(F&&F.isPerspectiveCamera&&w&&w.isScene&&w.children.length>2)globalThis.__K=F;');r.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'max-age=600'});return r.end(h);}
 if(f.endsWith('.html')){const h=fs.readFileSync(f,'utf8').replace('</head>','<script src="/__robot.js"></script></head>');r.writeHead(200,{'Content-Type':T['.html'],'Cache-Control':'no-store'});return r.end(h);}
 const n=fs.statSync(f).size,h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'max-age=600'},m=/bytes=(\d*)-(\d*)/.exec(q.headers.range||'');
 if(m){const a=m[1]?+m[1]:n-+m[2],z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${z}/${n}`,'Content-Length':z-a+1});return fs.createReadStream(f,{start:a,end:z}).pipe(r);}
 r.writeHead(200,{...h,'Content-Length':n});fs.createReadStream(f).pipe(r);}).listen(+port,()=>console.log('klar',port));
