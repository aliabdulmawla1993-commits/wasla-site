// Fælles: åbner butikken fra udkastet, stopper sidens egen løkke og giver filmen adgang til kamera, lys og kort
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
export async function aabn({SK=2,W=540,H=960}={}){
 const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist','--hide-scrollbars','--force-color-profile=srgb'] });
 const c = await b.newContext({ viewport:{width:W,height:H}, deviceScaleFactor:SK, isMobile:true, hasTouch:true });
 await c.addInitScript(()=>{try{localStorage.setItem('wasla-consent','no')}catch(e){}});
 const p = await c.newPage(); p.on('pageerror',e=>console.log('PAGEERROR',e.message.slice(0,400))); p.on('console',m=>{const t=m.text();if(m.type()==='error'&&!/GPU stall|gsi|accounts/.test(t))console.log('konsol',t.slice(0,400));});
 const en=(t,a,x)=>{ if(t.split(a).length!==2) throw new Error('ikke præcis én: '+a.slice(0,60)); return t.replace(a,()=>x); };
 await p.route('**/butik-3d.html*', async r=>{ let t=fs.readFileSync('/home/claude/demoer/cases/butik-3d.html','utf8');
  t=en(t,"const PRMAX=Math.min(devicePixelRatio||1,coarse?1.5:1.6)","const PRMAX="+SK);
  t=en(t,"function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);","function resize(){const w=innerWidth,h=innerHeight;R.setSize(w+56,h,false);");
  t=en(t,"function frame(){","function frame(){if(window.FILM)return;");
  t=en(t,"y=Math.max(110,Math.min(innerHeight-90,(1-tv.y)/2*innerHeight));","y=Math.max(110,Math.min(innerHeight-90,(1-tv.y)/2*innerHeight));nearB.dataset.x=(tv.x+1)/2*(innerWidth+56)-28;");
  t=en(t,"window.BUTIK={gaaTil,","window.BUTIK={THREE,R,scene,cam,vScene,vCam,BAGT,beamM,dust,SIGN,RUM,INV,sonde,skyggeTrin,dustTick,nearTick,staffTick,selVar,addCur,get staff(){return staffW},get cur(){return cur},get size(){return size},set alt(v){alt=v;},get v(){return{vYaw,vPitch,vDist,vH,vObj}},setV(a,b,c,d){vYaw=a;vPitch=b;if(c!=null)vDist=c;if(d!=null)vH=d;},setIntro(v){intro=v;},setPos(x,z,y,q){pos.set(x,z);yaw=y;pitch=q;},gaaTil,");
  await r.fulfill({contentType:'text/html; charset=utf-8',body:t}); });
 await p.route('**/film/*', r=>{const f=r.request().url().split('/film/')[1].split('?')[0];r.fulfill({path:'/home/claude/w/fonte/film/'+f,contentType:f.endsWith('.woff2')?'font/woff2':'image/png'});});
 await p.goto('http://127.0.0.1:8126/cases/butik-3d.html',{waitUntil:'load',timeout:120000}); await p.waitForFunction(()=>window.BUTIK_ALL,null,{timeout:240000}); await p.waitForTimeout(2600);
 await p.evaluate(()=>{window.FILM=true;const B=BUTIK;B.setIntro(null);B.BAGT.U.uVarer.value=.8;B.sonde();});
 return {b,p};
}
