// film.mjs stills 10,80,... mappe   |   film.mjs klip fra til fil.mp4
import { createRequire } from 'module'; import fs from 'fs'; import { spawn } from 'child_process'; import { SIDE } from './spor.mjs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const [,, slags, A, B, C] = process.argv, FPS = 30;
const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist','--hide-scrollbars'] });
const p = await b.newPage({ viewport:{width:540,height:960}, deviceScaleFactor:+(process.env.SK||2), isMobile:true, hasTouch:true });
p.on('pageerror',e=>console.log('PAGEERROR',e.message)); p.on('console',m=>{if(m.type()==='error'&&!/gsi|accounts/.test(m.text()))console.log('fejl',m.text().slice(0,200));});
const R=(process.env.SIDEN||'../../..')+'/cases/'; const en=(t,a,c)=>{ if(t.split(a).length!==2) throw new Error('ikke præcis én: '+a); return t.replace(a,()=>c); };
await p.route('**/cases/bolig-3d.js*', r=>{ let t=fs.readFileSync(R+'bolig-3d.js','utf8');
  t=en(t,"function plads(){","function plads(){if(window.FP)return FP[S.m==='taarn'?0:1];");
  t=en(t,"now-sidstRoert>5200&&","false&&");
  t=en(t,"tegnBillede(K,ind);if(varm","window.FSKIP||tegnBillede(K,ind);if(varm");
  t=en(t,"window.BOLIG={pause:false,","window.BOLIG={set ringK(v){ringK=v;},stil:(m,k,b,yaw,pit)=>{Object.assign(o,rig(m,k,b,yaw,pit));Object.assign(oT,o);},etTop,pause:false,");
  r.fulfill({contentType:'text/javascript; charset=utf-8',body:t}); });
await p.goto('http://127.0.0.1:8123/cases/bolig-3d.html'); await p.waitForFunction('window.BOLIG_OK',undefined,{timeout:240000}); await p.waitForFunction('BOLIG.MOD.p&&BOLIG.MOD.p.d&&BOLIG.MOD.e.d',undefined,{timeout:240000});
await p.evaluate('BOLIG.pause=true;BOLIG.trin(6,6)'); await p.waitForTimeout(400);
await p.evaluate(SIDE); await p.evaluate('film.start()'); await p.waitForTimeout(300);
const skridt=async(i,tegn)=>{ await p.evaluate(([i,t])=>film.billede(i,t),[i,tegn]); if(tegn) await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))); };
if(slags==='stills'){ const L=A.split(',').map(Number),m=Math.max(...L); fs.mkdirSync(B,{recursive:true}); for(let i=0;i<=m;i++){ const s=L.includes(i); const t=Date.now(); await skridt(i,s); if(s){ await p.screenshot({path:`${B}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92}); console.log(i,Date.now()-t,'ms'); } } }
else { const fra=+A,til=+B; for(let i=0;i<fra;i++) await skridt(i,false);
  const tmp=C.replace(/\.mp4$/,'.del.mp4'), ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r',String(FPS),tmp],{stdio:['pipe','inherit','inherit']});
  const t0=Date.now(); for(let i=fra;i<til;i++){ await skridt(i,true); const s=await p.screenshot({type:'jpeg',quality:92}); if(!ff.stdin.write(s)) await new Promise(r=>ff.stdin.once('drain',r)); if((i-fra)%25===24) console.log(i+1,'/',til,((Date.now()-t0)/(i-fra+1)/1000).toFixed(2),'s pr. billede'); }
  ff.stdin.end(); const k=await new Promise(r=>ff.on('close',r)); if(k===0){ fs.renameSync(tmp,C); console.log('færdig',C); } else { console.log('ffmpeg fejlede',k); process.exitCode=1; } }
await b.close();
