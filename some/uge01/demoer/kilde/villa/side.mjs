// Fælles: åbner villaen fra udkastet, giver filmen fri adgang til kameraet og fuld opløsning
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
export async function aabn({SK=2,W=540,H=960}={}){
 const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist','--hide-scrollbars','--force-color-profile=srgb'] });
 const c = await b.newContext({ viewport:{width:W,height:H}, deviceScaleFactor:SK, isMobile:true, hasTouch:true });
 await c.addInitScript(()=>{window.SOLVIG_STOP=1;try{localStorage.setItem('wasla-consent','no')}catch(e){}});
 const p = await c.newPage(); p.on('pageerror',e=>console.log('PAGEERROR',e.message.slice(0,400))); p.on('console',m=>{const t=m.text();if(m.type()==='error'&&!/GPU stall|gsi|accounts/.test(t))console.log('konsol',t.slice(0,400));});
 const en=(t,a,x)=>{ if(t.split(a).length!==2) throw new Error('ikke præcis én: '+a.slice(0,60)); return t.replace(a,()=>x); };
 await p.route('**/ferie-3d.js*', async r=>{ let t=fs.readFileSync('/home/claude/demoer/cases/ferie-3d.js','utf8');
  t=en(t,"const PRMAX=Math.min(devicePixelRatio||1,coarse?1.5:1.6)","const PRMAX="+SK);
  t=en(t,"R.setPixelRatio(PR);R.setSize(w,h,false);cam.aspect=w/h;","R.setPixelRatio(PR);R.setSize(w+56,h,false);cam.aspect=w/h;");
  t=en(t,"translate(${(tv.x+1)/2*w}px,","translate(${(tv.x+1)/2*(w+56)-28}px,");
  t=en(t,"if(w>760)cam.setViewOffset(w,h,-Math.min(170,w*.065),0,w,h);else cam.setViewOffset(w,h,0,h*.1,w,h);","cam.clearViewOffset();");
  t=en(t,"if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix();}}","if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix();}if(window.KAM)window.KAM(cam,VIL[sel],dt);}");
  t=en(t,"if(Math.abs(pT-p)<.0006)p=pT;","if(Math.abs(pT-p)<.0006)p=pT;if(window.PL!=null)p=window.PL;");
  t=en(t,"window.SOLVIG={","window.SOLVIG={T:THREE,V,VIL,cam,scene,cur,MODE,pose,R,U,setP(v,k){p=v;pT=k===undefined?v:k;},saetMT(v){mT=v;lerpMode(v);},oje(o,l){oje=o;lukke=l;},get oje2(){return[oje,lukke]},skygge:()=>{shKey='';shadowFor(true);},azel(a,e){az=a;if(e!=null)el=e;},get az(){return az},okv,PIN,enkel,FINE,get fin3(){return fin},get T0(){return T0},set T0(v){T0=v;},");
  await r.fulfill({contentType:'text/javascript; charset=utf-8',body:t}); });
 await p.route('**/film/*', r=>{const f=r.request().url().split('/film/')[1].split('?')[0];r.fulfill({path:'/home/claude/w/fonte/film/'+f,contentType:f.endsWith('.woff2')?'font/woff2':'image/png'});});
 await p.goto('http://127.0.0.1:8126/cases/ferie-3d.html#v=10',{waitUntil:'load',timeout:120000}); await p.waitForFunction(()=>window.SOLVIG_OK,null,{timeout:240000});
 return {b,p};
}
