// film.mjs stills 10,80 mappe | klip fra til fil.mp4 | foto x,y,z,a,p,fov lys N fil.jpg   (SK=skala)
import { createRequire } from 'module'; import fs from 'fs'; import { spawn } from 'child_process'; import { SIDE, N } from './spor.mjs';
const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
const [,, slags, A, B, C, D] = process.argv, FPS = 30, R=(process.env.SIDEN||'/home/claude/wasla-site')+'/cases/';
const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist','--hide-scrollbars'] });
const p = await b.newPage({ viewport:{width:540,height:960}, deviceScaleFactor:+(process.env.SK||2), isMobile:true, hasTouch:true });
p.on('pageerror',e=>console.log('PAGEERROR',e.message)); p.on('console',m=>{if(m.type()==='error'&&!/gsi|accounts|ERR_TUNNEL/.test(m.text()))console.log('fejl',m.text().slice(0,200));});
const en=(t,a,c)=>{ if(t.split(a).length!==2) throw new Error('ikke præcis én: '+a); return t.replace(a,()=>c); };
await p.route('**/cases/indret-3d.js*', r=>{ let t=fs.readFileSync(R+'indret-3d.js','utf8');
  t=en(t,"function tik(nuT){requestAnimationFrame(tik);","function tik(nuT){return;");
  t=en(t,"let maler=1,skarp=Math.min(devicePixelRatio||1,grov?1.75:2);","let maler=1,skarp=devicePixelRatio;");
  t+=`;const rodt=new Map();Object.assign(window.MF,{GL,scene,regn,erS:()=>S,
 saet:v=>{visn=v;brug(maalKam(v))},nu:()=>({p:ks.p.clone(),q:ks.q.clone(),fov:ks.fov,ox:ks.ox||0,oy:ks.oy||0}),
 kreds:(fra,k,a,pp,r,oy)=>{visn='hus';tilpas();const R1=bane.r*r,D0=fra.p.z-S.d/200,u=(x,y)=>x+(y-x)*k,T0=V(fra.p.x,fra.p.y,fra.p.z-D0),m=T0.clone().lerp(bane.m,k),az=u(0,a),po=u(Math.PI/2,pp),rr=Math.exp(u(Math.log(D0),Math.log(R1)));bane.a=a;bane.p=pp;bane.r=R1;
  hj.position.set(m.x+rr*Math.sin(po)*Math.sin(az),m.y+rr*Math.cos(po),m.z+rr*Math.sin(po)*Math.cos(az));hj.up.set(0,1,0);hj.lookAt(m);brug({p:hj.position.clone(),q:hj.quaternion.clone(),fov:u(fra.fov,36),ox:u(fra.ox,0),oy:u(fra.oy,oy||0)})},
 sofa:(i,w)=>{if(i.w===w)return;i.w=w;hold(i,true);saetTing();GL.shadowMap.needsUpdate=true},
 roed:on=>{if(on===!!rodt.size)return;if(on){for(const i of S.ting)if(i.t==='hjsofa'||i.t==='reol')i.G.traverse(q=>{if(q.isMesh){rodt.set(q,q.material);const m=q.material.clone();m.color.lerp(new THREE.Color('#d4311c'),.72);m.emissive&&m.emissive.set('#5a0f06');q.material=m}})}else{for(const[q,m]of rodt)q.material=m;rodt.clear()}},
 vaeg:(v,g,c)=>{const l=S.ting.find(i=>i.t==='laenestol');if(S.vaeg===v&&S.gulv===g&&l.c===c)return;const b=S.vaeg!==v||S.gulv!==g;S.vaeg=v;S.gulv=g;l.c=c;if(b)byggSkal();saetTing();lys()},
 oje:(x,y,z,a,pp,f)=>{visn='oje';oje.p.set(x,y,z);oje.a=a;oje.p2=pp;oje.fov=f;hj.position.copy(oje.p);hj.rotation.set(pp,a,0,'YXZ');brug({p:oje.p.clone(),q:hj.quaternion.clone(),fov:f,ox:0,oy:0})},
 lampe:()=>{if(S.ting.some(i=>i.t==='gulvlampe'))return;S.ting.push(fyld({t:'gulvlampe',x:298,z:62,w:46,d:46,h:168,c:'#c2a05a'}));saetTing();lys()},skjulMark:()=>{valgt=null;markering(new Set())},lysny:v=>{S.lys=v;lys()},loft:o=>{loftM.transparent=o<1;loftM.opacity=o;loftM.needsUpdate=true},tegn:()=>{synlig();if(visn==='hus'){scene.background=null;maatte.visible=true}GL.render(scene,cam)}});window.MF_KLAR=1;`;
  r.fulfill({contentType:'text/javascript; charset=utf-8',body:t}); });
await p.addInitScript(()=>{try{localStorage.setItem('wasla-consent','no')}catch(e){}});
await p.goto('http://127.0.0.1:8123/cases/indret-3d.html?b=foto&i=0'); await p.waitForFunction('window.MF_KLAR',undefined,{timeout:120000}); await p.waitForTimeout(700);
await p.evaluate(SIDE);
const du=f=>fs.existsSync(f)?'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64'):'';
if(slags==='foto'||slags==='kig'){ const [x,y,z,a,pp,f]=A.split(',').map(Number); await p.evaluate('film.start()'); await p.addStyleTag({content:'#lag,#maatte2{display:none!important}#rm2 #fo{display:none}'});
  await p.evaluate(async([l,x,y,z,a,pp,f])=>{const S=MF.S,s=S.ting.find(i=>i.t==='hjsofa');MF.sofa(s,240);MF.vaeg('#d9aea6','sild','#5f8064');MF.lampe();MF.lysny(l);document.querySelector('#gl').style.clipPath='';document.querySelector('#gl').style.opacity=1;MF.oje(x,y,z,a,pp,f)},[+B,x,y,z,a,pp,f]);
  if(slags==='kig'){ await p.evaluate('MF.tegn()'); await p.screenshot({path:C,type:'jpeg',quality:88}); }
  else { const t=Date.now(),u=await p.evaluate(async n=>{const c=await MF.regn(1080,1920,n);return c.toDataURL('image/jpeg',.94)},+C); fs.writeFileSync(D,Buffer.from(u.split(',')[1],'base64')); console.log(D,Date.now()-t,'ms'); } await b.close(); process.exit(0); }
await p.evaluate(([a,c])=>film.start(a,c),[du('dag.jpg'),du('aften.jpg')]); await p.waitForTimeout(200);
const skridt=async(i,t)=>{ await p.evaluate(([i,t])=>film.billede(i,t),[i,t]); if(t) await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))); };
if(slags==='stills'){ const L=A.split(',').map(Number),m=Math.max(...L); fs.mkdirSync(B,{recursive:true}); for(let i=0;i<=m;i++){ const s=L.includes(i),t=Date.now(); await skridt(i,s); if(s){ await p.screenshot({path:`${B}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92}); console.log(i,Date.now()-t,'ms'); } } }
else { const fra=+A,til=+B; for(let i=0;i<fra;i++) await skridt(i,false);
  const tmp=C.replace(/\.mp4$/,'.del.mp4'), ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-r',String(FPS),tmp],{stdio:['pipe','inherit','inherit']});
  const t0=Date.now(); for(let i=fra;i<til;i++){ await skridt(i,true); const s=await p.screenshot({type:'jpeg',quality:92}); if(!ff.stdin.write(s)) await new Promise(r=>ff.stdin.once('drain',r)); if((i-fra)%25===24) console.log(i+1,'/',til,((Date.now()-t0)/(i-fra+1)/1000).toFixed(2),'s pr. billede'); }
  ff.stdin.end(); const k=await new Promise(r=>ff.on('close',r)); if(k===0){ fs.renameSync(tmp,C); console.log('færdig',C); } else { console.log('ffmpeg fejlede',k); process.exitCode=1; } }
await b.close();
