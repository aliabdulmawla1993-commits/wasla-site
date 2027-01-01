// node still.mjs <mappe> <tider> <ark.jpg> [kolonner]   tegner billederne og samler dem på et ark
import { createRequire } from 'module'; import path from 'path'; import { execFileSync } from 'child_process'; const require=createRequire('/opt/npm-tools/node_modules/'); const { chromium }=require('playwright');
const M=path.resolve(process.argv[2]), tider=process.argv[3].split(',').map(Number), ark=process.argv[4], K=+(process.argv[5]||4), B=+(process.argv[6]||540);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--force-color-profile=srgb','--hide-scrollbars']});
const c=await b.newContext({viewport:{width:1080,height:1920},deviceScaleFactor:1}); const p=await c.newPage(); p.on('pageerror',e=>console.log('FEJL',e.message)); p.on('console',m=>m.type()==='error'&&!/ERR_|403|404/.test(m.text())&&console.log('konsol',m.text().slice(0,200)));
await p.route('**/_film/*',r=>r.fulfill({path:M+'/'+r.request().url().split('/').pop().split('?')[0],contentType:/\.html/.test(r.request().url())?'text/html':undefined}));
await p.goto('http://127.0.0.1:8126/_film/scene.html',{waitUntil:'load'}); await p.evaluate('klar()'); await p.waitForTimeout(700); const f=[];
for(const t of tider){ await p.evaluate(t=>{tegn(t)},t); const n=`/home/claude/w/feb/pr/${path.basename(M)}_${t.toFixed(2)}.jpg`; await p.screenshot({path:n,quality:90,type:'jpeg'}); f.push(n); }
await b.close(); execFileSync('python3',['-c',`
import sys; from PIL import Image
f=sys.argv[4:]; K=int(sys.argv[2]); B=int(sys.argv[3]); H=B*16//9; R=(len(f)+K-1)//K; a=Image.new('RGB',(K*B+(K-1)*12,R*H+(R-1)*12),'#888')
for i,n in enumerate(f): a.paste(Image.open(n).resize((B,H),Image.LANCZOS),((i%K)*(B+12),(i//K)*(H+12)))
a.save(sys.argv[1],quality=88)`,ark,String(K),String(B),...f]); console.log(ark);
