// node film.mjs <mappe> <fra> <til> <ud.mp4>   (sekunder, 30 billeder i sekundet)
import { createRequire } from 'module'; import fs from 'fs'; import { spawn } from 'child_process'; const require=createRequire('/opt/npm-tools/node_modules/'); const { chromium }=require('playwright');
const [M,A,Z,UD]=[process.argv[2],+process.argv[3],+process.argv[4],process.argv[5]], F=30;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--force-color-profile=srgb','--hide-scrollbars','--disable-gpu-vsync','--disable-frame-rate-limit','--force-gpu-mem-available-mb=3072']});
const c=await b.newContext({viewport:{width:1080,height:1920},deviceScaleFactor:1}); await c.addInitScript(fs.readFileSync(M+'/ur.js','utf8')); const p=await c.newPage(); p.on('pageerror',e=>console.log('FEJL',e.message.slice(0,160)));
await p.route('**/_film/*',r=>r.fulfill({path:M+'/'+r.request().url().split('/').pop().split('?')[0],contentType:/\.html/.test(r.request().url())?'text/html':undefined}));
await p.goto('http://127.0.0.1:8126/_film/scene.html',{waitUntil:'load'}); await p.waitForTimeout(1500); await p.evaluate('klar()'); await p.waitForTimeout(2200); await p.evaluate('frys()');
const cdp=await c.newCDPSession(p); const tmp=UD.replace(/\.mp4$/,'.del.mp4');
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',String(F),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp]); ff.stderr.on('data',d=>console.log(String(d)));
const n0=Math.round(A*F), n1=Math.round(Z*F); const t0=Date.now();
for(let n=Math.max(0,n0-12);n<n0;n++){ await p.evaluate(t=>{tegn(t)},n/F); await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:20}); }
for(let n=n0;n<n1;n++){ await p.evaluate(t=>new Promise(r=>{tegn(t);r()}),n/F); const s=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:93,optimizeForSpeed:true}); if(!ff.stdin.write(Buffer.from(s.data,'base64'))) await new Promise(r=>ff.stdin.once('drain',r)); if((n-n0)%60===0) console.log(n,((Date.now()-t0)/1000).toFixed(0)+' s'); }
ff.stdin.end(); await new Promise(r=>ff.on('close',k=>{ if(k===0) fs.renameSync(tmp,UD); console.log('faerdig',k); r(); })); await b.close();
