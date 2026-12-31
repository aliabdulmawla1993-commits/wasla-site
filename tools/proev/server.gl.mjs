// lokal server med Range-svar (206) ligesom det rigtige webhotel
import http from 'http';import fs from 'fs';import path from 'path';
const rod=process.argv[2],port=+process.argv[3],T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.mp3':'audio/mpeg','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.css':'text/css'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(rod,p);if(!f.startsWith(rod)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 const n=fs.statSync(f).size,h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'},m=/bytes=(\d*)-(\d*)/.exec(q.headers.range||'');
 if(m){const a=m[1]?+m[1]:n-+m[2],z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${z}/${n}`,'Content-Length':z-a+1});return fs.createReadStream(f,{start:a,end:z}).pipe(r)}
 r.writeHead(200,{...h,'Content-Length':n});fs.createReadStream(f).pipe(r)}).listen(port,()=>console.log('klar',port));
