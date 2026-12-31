// som webhotellet, når det gælder størrelse: sender kode og tekst pakket (brotli). Kun til hastighedsmåling. node server.br.mjs <mappe> <port>
import http from 'http';import fs from 'fs';import path from 'path';import zlib from 'zlib';
const [,,rod,port]=process.argv,T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.mp3':'audio/mpeg','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.css':'text/css'},K=new Map();
http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/nour/index.html';if(p.endsWith('/'))p+='index.html';const f=path.join(rod,p);if(!f.startsWith(rod)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 const e=path.extname(f),s=fs.statSync(f);let b=fs.readFileSync(f),h={'Content-Type':T[e]||'application/octet-stream','Cache-Control':'no-cache'};
 if(/html|js|css|svg|json/.test(e)&&/br/.test(q.headers['accept-encoding']||'')){const k=f+s.mtimeMs;if(!K.has(k))K.set(k,zlib.brotliCompressSync(b,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}}));b=K.get(k);h['Content-Encoding']='br'}
 r.writeHead(200,{...h,'Content-Length':b.length});r.end(b)}).listen(+port,()=>console.log('klar',port));
