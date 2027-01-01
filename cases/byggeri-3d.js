/* Mågekaj – et byggeri i 3D: tidsplan, lag, etager, kollisioner, sol og snit.
   Alt er tegnet i kode. Mængder, solhøjde, soltimer og kollisioner regnes ud fra modellen, ikke skrevet ind. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {lysLoekke,lysSkygge} from '/lib/lys.js?v=1';lysLoekke(THREE);lysSkygge(THREE);
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {T} from './byggeri-3d-tekst.js?v=5';
import {bygninger,skift} from './byggeri-valg.js?v=2';
import {Plan} from './byggeri-plan.js?v=1';
import {toIFC,hent} from './byggeri-gem.js?v=1';
const $=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const coarse=matchMedia('(pointer:coarse)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
let L='da';try{L=localStorage.getItem('maagekaj-lang')||L;}catch(e){}
const Q=new URLSearchParams(location.hash.slice(1));if(T[Q.get('l')])L=Q.get('l');if(!T[L])L='da';const t=()=>T[L];
const loc=()=>L==='da'?'da-DK':L==='en'?'en-GB':'ar-EG-u-nu-latn',num=(n,d=0)=>n.toLocaleString(loc(),{maximumFractionDigits:d,minimumFractionDigits:d});

/* ================= bygningen ================= */
const FH=3.3,PH=4.5,NF=19,WEEKS=80;
const F=[{y:-3.6,h:3.6},{y:0,h:PH},{y:PH,h:PH}];for(let i=3;i<NF;i++)F.push({y:9+(i-3)*FH,h:FH});
const ROOF=9+16*FH,TW=[{x:-21,z:-5,n:'A',lag:0},{x:21,z:-5,n:'B',lag:3}],W=24,D=17,PX=39,PZ0=-17,PZ1=21;
const E=[];                                  /* alle bygningsdele */
const C={beton:0xc3c1ba,beton2:0xaeaca5,tegl:0xb5573a,tegl2:0xc56b4a,lys:0xe9e2d4,glas:0x9fc3d0,trae:0xc79b69,hvid:0xf3f0ea,flise:0xb9cdd0,jord:0x7b6048,jord2:0x5f4a38,groen:0x6f9150,vand:0x2277d8,vent:0x35b6a4,el:0xf0a51e,spr:0xe2352b,graa:0x8c9196,sofa:0x3f6b74,seng:0xe8ddcf,moerk:0x3b4147};
/* s: lag · g: form b/x/y/z · f: etage · w: hvilket tårn · a..: kasse · st: uge */
function add(s,g,f,w,x0,x1,y0,y1,z0,z1,c,o={}){const e={s,g,f,w,b:[x0,x1,y0,y1,z0,z1],c:new THREE.Color(c),st:o.st??0,k:o.k||'',grp:o.grp||null,dy:0,gl:!!o.gl,len:o.len||0,up:!!o.up};E.push(e);return e;}
const wk=(f,lag,s)=>{const base=f===0?2:f===1?9:f===2?13:17+(f-3)*2.2+lag;
 return base+(s==='bet'?rnd()*1.7:s==='fac'?9+rnd()*2.4:s==='ind'?14+rnd()*4:6.5+rnd()*3);};
const B=(s,f,w,x0,x1,y0,y1,z0,z1,c,o)=>add(s,'b',f,w,x0,x1,y0,y1,z0,z1,c,{st:wk(f,w?w.lag:0,s),...o});

for(let f=3;f<NF;f++)for(const w of TW){const y=F[f].y,cx=w.x,cz=w.z,X0=cx-W/2,X1=cx+W/2,Z0=cz-D/2,Z1=cz+D/2,b=(...a)=>B('bet',f,w,...a),ys=y+.24,yt=y+FH;
 /* dæk med hul til skakt */
 const s0=wk(f,w.lag,'bet');const sl={k:'daek',st:17+(f-3)*2.2+w.lag};
 b(X0,cx-1.7,y,ys,Z0,Z1,C.beton,sl);b(cx+1.7,X1,y,ys,Z0,Z1,C.beton,sl);b(cx-1.7,cx+1.7,y,ys,Z0,cz-1.3,C.beton,sl);b(cx-1.7,cx+1.7,y,ys,cz+1.3,Z1,C.beton,sl);
 /* kerne og søjler */
 const up={up:1};
 for(const q of[-1,1]){b(cx+q*4-.12,cx+q*4+.12,ys,yt,cz-3,cz-.6,C.beton2,up);b(cx+q*4-.12,cx+q*4+.12,ys,yt,cz+.6,cz+3,C.beton2,up);
  b(cx-3.88,cx+3.88,ys,yt,cz+q*3-.12,cz+q*3+.12,C.beton2,up);b(cx+q*1.8-.08,cx+q*1.8+.08,ys,yt,cz-1.4,cz+1.4,C.beton2,up);
  for(const px of[-11.6,-4,4,11.6])b(cx+px-.2,cx+px+.2,ys,yt,cz+q*8.1-.2,cz+q*8.1+.2,C.beton,up);}
 /* fire boliger pr. tårn pr. etage */
 const n=(...a)=>B('ind',f,w,...a);
 for(const sx of[-1,1])for(const sz of[-1,1]){const box=(x0,x1,y0,y1,z0,z1,c,o)=>{const a=cx+sx*x0,d=cx+sx*x1,g=cz+sz*z0,h=cz+sz*z1;n(Math.min(a,d),Math.max(a,d),ys+y0,ys+y1,Math.min(g,h),Math.max(g,h),c,o);};
  const gulv={k:'gulv'};box(.1,4,0,.03,3.12,8.3,C.trae,gulv);box(4.12,11.8,0,.03,.08,8.3,C.trae,gulv);
  box(7.3,7.4,.03,2.7,4.4,8.3,C.hvid,up);box(7.3,10.2,.03,2.7,4.3,4.4,C.hvid,up);box(4.2,7.1,.03,2.7,2.7,2.8,C.hvid,up);box(7.1,7.2,.03,2.7,.08,1.7,C.hvid,up);
  box(4.13,7.1,.03,.05,.1,2.7,C.flise);box(4.3,6,.05,.55,.2,.95,C.hvid);
  box(8.6,10.4,.03,.5,5.9,8,C.seng);box(8.7,10.3,.5,.62,7.4,7.95,C.hvid);box(10.9,11.6,.03,2.2,4.6,6.4,C.hvid);
  box(4.5,6.9,.03,.75,6.9,7.8,C.sofa);box(5,6.4,.03,.4,5.4,6,C.trae);
  box(.25,.85,.03,.92,3.3,6.9,C.hvid);box(.25,.85,.92,.96,3.3,6.9,C.moerk);box(1.9,3.1,.7,.76,5,7,C.trae);box(2.3,2.7,.03,.7,5.7,6.3,C.moerk);
  box(9,11.5,.03,.75,.6,1.3,C.trae);}
 n(cx-.08,cx+.08,ys,yt-.1,Z0+.3,cz-3.12,C.hvid,up);n(cx-.08,cx+.08,ys,yt-.1,cz+3.12,Z1-.3,C.hvid,up);
 for(const q of[-1,1]){const a=cx+q*4.12,d=cx+q*11.8;n(Math.min(a,d),Math.max(a,d),ys,yt-.1,cz-.08,cz+.08,C.hvid,up);}
 /* facade */
 const fa=(...a)=>B('fac',f,w,...a),gl={gl:1,k:'glas'},col=f%2?C.tegl:C.tegl2;
 fa(X0-.3,X1+.3,y-.06,y+.42,Z1,Z1+.3,C.lys);fa(X0-.3,X1+.3,y-.06,y+.42,Z0-.3,Z0,C.lys);fa(X0-.3,X0,y-.06,y+.42,Z0,Z1,C.lys);fa(X1,X1+.3,y-.06,y+.42,Z0,Z1,C.lys);
 const alt=(i,q)=>((i*7+f*3+q*5)%11)<3;
 for(let i=0;i<12;i++){const x=X0+i*2;for(const q of[-1,1]){const z=cz+q*(D/2+.12);if(alt(i,q)&&!(q>0&&i>2&&i<9))fa(x+.02,x+1.98,y+.42,yt-.06,z-.12,z+.12,col);else fa(x+.1,x+1.9,y+.42,yt-.06,z-.03,z+.03,C.glas,gl);fa(x-.07,x+.07,y+.42,yt-.06,z-.12,z+.2*q+.02,C.lys);}}
 for(let i=0;i<8;i++){const z=Z0+i*2.125;for(const q of[-1,1]){const x=cx+q*(W/2+.12);if(alt(i,q+3))fa(x-.12,x+.12,y+.42,yt-.06,z+.02,z+2.1,col);else fa(x-.03,x+.03,y+.42,yt-.06,z+.1,z+2.03,C.glas,gl);fa(x-.12,x+.12,y+.42,yt-.06,z-.07,z+.07,C.lys);}}
 for(let j=0;j<2;j++){const bx=X0+1.4+j*12+(f%2)*3.4;fa(bx,bx+5.4,y+.02,y+.22,Z1+.3,Z1+2.1,C.lys);fa(bx,bx+5.4,y+.22,y+1.25,Z1+2.04,Z1+2.1,C.glas,{gl:1});fa(bx,bx+.05,y+.22,y+1.25,Z1+.3,Z1+2.04,C.glas,{gl:1});fa(bx+5.35,bx+5.4,y+.22,y+1.25,Z1+.3,Z1+2.04,C.glas,{gl:1});fa(bx,bx+5.4,y+1.25,y+1.31,Z1+2.02,Z1+2.12,C.moerk);}
}
/* tage */
for(const w of TW){const f=NF-1,y=ROOF,X0=w.x-W/2,X1=w.x+W/2,Z0=w.z-D/2,Z1=w.z+D/2,o={st:54+w.lag,k:'daek'};const r=(s,...a)=>B(s,f,w,...a);
 r('bet',X0,X1,y,y+.3,Z0,Z1,C.beton,o);const p={st:57+w.lag};
 r('fac',X0-.3,X1+.3,y,y+1.1,Z1,Z1+.3,C.lys,p);r('fac',X0-.3,X1+.3,y,y+1.1,Z0-.3,Z0,C.lys,p);r('fac',X0-.3,X0,y,y+1.1,Z0,Z1,C.lys,p);r('fac',X1,X1+.3,y,y+1.1,Z0,Z1,C.lys,p);
 r('bet',w.x-4.5,w.x+4.5,y+.3,y+3.3,w.z-3.4,w.z+3.4,C.lys,{st:58+w.lag,up:1});
 for(const q of[-1,1]){r('fac',w.x+q*8-2.6,w.x+q*8+2.6,y+.3,y+.42,w.z-6.5,w.z+6.5,C.groen,p);r('vent',w.x+q*2.6-1.1,w.x+q*2.6+1.1,y+3.3,y+4.9,w.z-1.5,w.z+1.5,C.graa,{st:60+w.lag});}}
/* sokkel og kælder */
for(const f of[0,1,2]){const y=F[f].y,yt=y+F[f].h,b=(...a)=>B('bet',f,null,...a),up={up:1};
 const holes=TW.map(w=>[w.x-1.7,w.x+1.7]);let x=-PX;const sl={k:'daek',st:[2,9,13][f]};
 for(const h of holes){b(x,h[0],y,y+.3,PZ0,PZ1,C.beton,sl);b(h[0],h[1],y,y+.3,PZ0,-6.3,C.beton,sl);b(h[0],h[1],y,y+.3,-3.7,PZ1,C.beton,sl);x=h[1];}b(x,PX,y,y+.3,PZ0,PZ1,C.beton,sl);
 for(let i=0;i<10;i++)for(const z of[-16.2,-7.5,3,12,20.2]){const px=-38.3+i*8.51;b(px-.25,px+.25,y+.3,yt,z-.25,z+.25,C.beton,up);}
 for(const w of TW)for(const q of[-1,1]){b(w.x+q*4-.15,w.x+q*4+.15,y+.3,yt,w.z-3,w.z+3,C.beton2,up);b(w.x-3.85,w.x+3.85,y+.3,yt,w.z+q*3-.15,w.z+q*3+.15,C.beton2,up);}
 if(!f){for(const q of[0,1]){const z=q?PZ1:PZ0-.4;b(-PX-.4,PX+.4,y,0,z,z+.4,C.beton2,up);const xx=q?PX:-PX-.4;b(xx,xx+.4,y,0,PZ0,PZ1,C.beton2,up);}
  for(let i=0;i<13;i++){const px=-36+i*5.7;if(rnd()<.25)continue;const c=[0x9a2f2a,0x2f4f6d,0xd8d8d6,0x44484c,0x6c7b52][i%5];B('ind',0,null,px,px+1.9,y+.6,y+1.25,13,17.4,c,{st:66});B('ind',0,null,px+.15,px+1.75,y+1.25,y+1.75,14,16.6,C.moerk,{st:66});}
 }else{const fa=(...a)=>B('fac',f,null,...a);
  for(const q of[0,1]){const z=q?PZ1:PZ0;fa(-PX-.2,PX+.2,yt-.7,yt+(f===2?.1:.05),z-.2,z+.2,C.lys);for(let i=0;i<20;i++){const a=-PX+i*3.9;fa(a+.12,a+3.78,y+.3,yt-.7,z-.04,z+.04,C.glas,{gl:1,k:'glas'});fa(a-.14,a+.14,y,yt-.7,z-.2,z+.2,f===1?C.tegl:C.lys);}
   const xx=q?PX:-PX;fa(xx-.2,xx+.2,yt-.7,yt+(f===2?.1:.05),PZ0,PZ1,C.lys);for(let i=0;i<10;i++){const a=PZ0+i*3.8;fa(xx-.04,xx+.04,y+.3,yt-.7,a+.12,a+3.68,C.glas,{gl:1,k:'glas'});fa(xx-.2,xx+.2,y,yt-.7,a-.14,a+.14,f===1?C.tegl:C.lys);}}
  B('ind',f,null,-PX+.2,PX-.2,y+.3,y+.33,3.1,PZ1-.2,C.trae,{k:'gulv',st:62});
  for(let i=0;i<14;i++){const px=-35+i*5.3;B('ind',f,null,px,px+2.2,y+.33,y+1.05,8+(i%3)*3,9+(i%3)*3,i%2?C.trae:C.hvid,{st:64});}}}
/* tagterrasse på soklen */
{const y=9,o={st:68},r=(...a)=>B('fac',2,null,...a);
 for(const w of[[-PX,-33.4],[-8.6,8.6],[33.4,PX]])B('bet',2,null,w[0],w[1],y,y+.3,PZ0,3.8,C.beton,{k:'daek',st:16});B('bet',2,null,-PX,PX,y,y+.3,3.8,PZ1,C.beton,{k:'daek',st:16});
 r(-6.5,6.5,y+.3,y+.42,7,17.5,0x3a93a5,{...o,k:'bassin'});for(const q of[-1,1]){r(q*7-.4,q*7+.4,y+.3,y+.8,6.2,18.3,C.lys,o);r(-7.4,7.4,y+.3,y+.8,12.25+q*5.65-.4,12.25+q*5.65+.4,C.lys,o);r(q*24-9,q*24+9,y+.3,y+.75,13.4,18.4,C.groen,o);r(q*24-9.3,q*24+9.3,y+.3,y+.65,13.1,18.7,C.lys,o);}
 r(-PX,PX,y+.3,y+1.4,PZ1-.05,PZ1,C.glas,{gl:1,...o});r(-PX,-PX+.05,y+.3,y+1.4,4,PZ1,C.glas,{gl:1,...o});r(PX-.05,PX,y+.3,y+1.4,4,PZ1,C.glas,{gl:1,...o});}
/* jord omkring kælderen – kan skæres op */
{const g=(x0,x1,y0,y1,z0,z1,c)=>add('jord','b',0,null,x0,x1,y0,y1,z0,z1,c,{st:-9});
 for(const[y0,y1,c]of[[-3.9,-.02,C.jord],[-7,-3.9,C.jord2]]){if(y0>-5){g(-52,-PX-.4,y0,y1,-29,32,c);g(PX+.4,52,y0,y1,-29,32,c);g(-PX-.4,PX+.4,y0,y1,-29,PZ0-.4,c);g(-PX-.4,PX+.4,y0,y1,PZ1+.4,32,c);}else g(-52,52,y0,y1-.05,-29,32,c);}
 for(const a of[[-52,-PX-.4,-29,32],[PX+.4,52,-29,32],[-PX-.4,PX+.4,-29,PZ0-.4],[-PX-.4,PX+.4,PZ1+.4,32]])g(a[0],a[1],-.02,.06,a[2],a[3],0xb9b3a6);}

/* ---------- installationer ---------- */
const tubeX=(s,f,w,x0,x1,y,z,d,o)=>add(s,'x',f,w,x0,x1,y-d/2,y+d/2,z-d/2,z+d/2,C[s],{st:wk(f,w?w.lag:0,s),len:x1-x0,...o});
const tubeZ=(s,f,w,x,y,z0,z1,d,o)=>add(s,'z',f,w,x-d/2,x+d/2,y-d/2,y+d/2,Math.min(z0,z1),Math.max(z0,z1),C[s],{st:wk(f,w?w.lag:0,s),len:Math.abs(z1-z0),...o});
const tubeY=(s,f,w,x,y0,y1,z,d,o)=>add(s,'y',f,w,x-d/2,x+d/2,y0,y1,z-d/2,z+d/2,C[s],{st:wk(f,w?w.lag:0,s),len:y1-y0,up:1,...o});
const duct=(f,w,x0,x1,y0,y1,z0,z1,o)=>add('vent','b',f,w,x0,x1,y0,y1,Math.min(z0,z1),Math.max(z0,z1),C.vent,{st:wk(f,w?w.lag:0,'vent'),len:Math.max(x1-x0,Math.abs(z1-z0)),...o});
const tray=(f,w,x0,x1,y0,y1,z0,z1,o)=>add('el','b',f,w,x0,x1,y0,y1,Math.min(z0,z1),Math.max(z0,z1),C.el,{st:wk(f,w?w.lag:0,'el'),len:Math.max(x1-x0,Math.abs(z1-z0)),...o});
/* fejl, projekteringen har "glemt": ledningen ligger for højt og rammer kanalerne */
const FEJL=[[4,0,1,'spr',.2],[6,1,-1,'el',.17],[8,0,-1,'vand',.33],[9,1,1,'spr',.2],[11,0,1,'el',.17],[12,1,1,'vand',.33],[13,0,-1,'spr',.2],[15,1,-1,'vand',.33],[17,0,1,'spr',.2]];
const GR=[];
for(let f=3;f<NF;f++)TW.forEach((w,wi)=>{const yt=F[f].y+FH,cx=w.x,cz=w.z;
 for(const q of[-1,1]){const er=s=>{const h=FEJL.find(k=>k[0]===f&&k[1]===wi&&k[2]===q&&k[3]===s);if(!h)return{u:0,o:{}};const g={f,w,q,s,up:h[4],now:0,to:0,fixed:false,id:GR.length};GR.push(g);return{u:h[4],o:{grp:g}};};
  /* ventilation øverst */
  duct(f,w,cx-9.6,cx+9.6,yt-.34,yt-.08,cz+q*4.6-.25,cz+q*4.6+.25);
  for(const x of[-9,-5.8,-2.2,2.2,5.8,9])duct(f,w,cx+x-.13,cx+x+.13,yt-.31,yt-.11,cz+q*4.85,cz+q*7.6);
  duct(f,w,cx-1.35,cx-.75,yt-.33,yt-.09,cz+q*.3,cz+q*4.35);
  /* el under kanalerne */
  let e=er('el');tray(f,w,cx-10.6,cx+10.6,yt-.44+e.u,yt-.38+e.u,cz+q*5.35-.15,cz+q*5.35+.15,e.o);
  tray(f,w,cx+.95,cx+1.15,yt-.44+e.u,yt-.38+e.u,cz+q*.95,cz+q*5.2,e.o);
  for(const x of[-10.3,-4.6,4.6,10.3])tray(f,w,cx+x-.05,cx+x+.05,yt-.43+e.u,yt-.39+e.u,cz+q*5.5,cz+q*8,e.o);
  /* sprinkler */
  let s=er('spr');tubeX('spr',f,w,cx-10.8,cx+10.8,yt-.51+s.u,cz+q*6.1,.07,s.o);tubeZ('spr',f,w,cx+.35,yt-.51+s.u,cz+q*.5,cz+q*6.1,.07,s.o);
  for(const x of[-10.2,-7.4,-3.4,3.4,7.4,10.2]){tubeZ('spr',f,w,cx+x,yt-.51+s.u,cz+q*3.5,cz+q*7.7,.05,s.o);for(const z of[3.7,7.5])tubeY('spr',f,w,cx+x,yt-.66+s.u,yt-.52+s.u,cz+q*z,.09,{k:'dyse',len:0,up:0,...s.o});}
  /* vand: koldt og varmt */
  let v=er('vand');for(const i of[0,1]){tubeX('vand',f,w,cx-6.6,cx+6.6,yt-.61+v.u,cz+q*(6.6+i*.14),.06,{...v.o});for(const x of[-6.2,6.2])tubeZ('vand',f,w,cx+x+i*.14,yt-.61+v.u,cz+q*1.2,cz+q*(6.6+i*.14),.05,v.o);tubeZ('vand',f,w,cx-.25+i*.14,yt-.61+v.u,cz+q*.9,cz+q*(6.6+i*.14),.06,v.o);}
 }
 const y0=F[f].y;duct(f,w,cx-1.4,cx-.7,y0,yt,cz-.3,cz+.3,{up:1,len:FH});tubeY('spr',f,w,cx+.35,y0,yt,cz,.16);tray(f,w,cx+.85,cx+1.25,y0,yt,cz-.8,cz-.7,{up:1,len:FH});
 for(const i of[0,1])tubeY('vand',f,w,cx-.25+i*.14,y0,yt,cz+.55,.08);tubeY('vand',f,w,cx-.15,y0,yt,cz-.7,.14);});
for(const f of[0,1,2]){const yt=F[f].y+F[f].h,y0=F[f].y;
 for(const z of[5,15.5]){duct(f,null,-36,36,yt-.75,yt-.2,z-.5,z+.5);for(let i=0;i<9;i++)duct(f,null,-34+i*8.5-.2,-34+i*8.5+.2,yt-.65,yt-.3,z-3,z-.5);
  tray(f,null,-37,37,yt-.92,yt-.84,z+1,z+1.5);tubeX('spr',f,null,-37,37,yt-1.05,z+2,.11);for(let i=0;i<16;i++){tubeZ('spr',f,null,-36.6+i*4.88,yt-1.05,z-2.6,z+3.4,.06);for(const k of[-2.2,3])tubeY('spr',f,null,-36.6+i*4.88,yt-1.24,yt-1.07,z+k,.1,{k:'dyse',len:0,up:0});}
  for(const i of[0,1])tubeX('vand',f,null,-36,36,yt-1.25-i*.0,z+2.5+i*.2,.1);}
 for(const w of TW){duct(f,w,w.x-1.4,w.x-.7,y0,yt,w.z-.3,w.z+.3,{up:1,len:F[f].h});duct(f,w,w.x-1.35,w.x-.75,yt-.72,yt-.24,w.z+.3,4.5);tubeY('spr',f,w,w.x+.35,y0,yt,w.z,.16);tray(f,w,w.x+.85,w.x+1.25,y0,yt,w.z-.8,w.z-.7,{up:1,len:F[f].h});for(const i of[0,1])tubeY('vand',f,w,w.x-.25+i*.14,y0,yt,w.z+.55,.08);}}
for(const g of GR)g.els=E.filter(e=>e.grp===g);
const SVC=['vand','vent','el','spr'],isS=s=>SVC.includes(s);

/* ---------- kollisioner: rigtig kontrol af alle dele på samme etage ---------- */
const byF={};E.forEach(e=>{if(isS(e.s)){const k=e.f+(e.w?e.w.n:'-');(byF[k]=byF[k]||[]).push(e);}});
function clashes(){const out=[];for(const k in byF){const l=byF[k];for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j];if(a.s===b.s)continue;const p=a.b,q=b.b,da=a.dy,db=b.dy,
  ox=Math.min(p[1],q[1])-Math.max(p[0],q[0]);if(ox<.01)continue;const oz=Math.min(p[5],q[5])-Math.max(p[4],q[4]);if(oz<.01)continue;const oy=Math.min(p[3]+da,q[3]+db)-Math.max(p[2]+da,q[2]+db);if(oy<.01)continue;
  out.push({a,b,o:oy,p:[(Math.max(p[0],q[0])+Math.min(p[1],q[1]))/2,(Math.max(p[2]+da,q[2]+db)+Math.min(p[3]+da,q[3]+db))/2,(Math.max(p[4],q[4])+Math.min(p[5],q[5]))/2]});}}return out;}
let CL=clashes(),sel=-1;const CL0=CL.length;

/* ---------- mængder ---------- */
const vol=e=>(e.b[1]-e.b[0])*(e.b[3]-e.b[2])*(e.b[5]-e.b[4]),sum=(p,q)=>E.reduce((a,e)=>p(e)?a+q(e):a,0);
const QTY={bet:[sum(e=>e.s==='bet',vol),'m³'],fac:[sum(e=>e.k==='glas',e=>Math.max(e.b[1]-e.b[0],e.b[5]-e.b[4])*(e.b[3]-e.b[2])),'m²'],ind:[sum(e=>e.k==='gulv',e=>(e.b[1]-e.b[0])*(e.b[5]-e.b[4])),'m²'],
 vand:[sum(e=>e.s==='vand',e=>e.len),'m'],vent:[sum(e=>e.s==='vent',e=>e.len),'m'],el:[sum(e=>e.s==='el',e=>e.len),'m'],spr:[sum(e=>e.k==='dyse',()=>1),'stk']};

/* ================= visning ================= */
let R;try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});}
catch(e){window.waslaNoGL&&waslaNoGL({img:'/media/fallback/byggeri-3d.webp',title:t().h1,text:t().desc,links:[]});throw e;}
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.92;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,1,4200);scene.fog=new THREE.Fog(0xcfdfe8,420,1900);
const ctl=new OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.maxPolarAngle=1.52;ctl.minDistance=9;ctl.maxDistance=420;ctl.rotateSpeed=.6;ctl.zoomSpeed=.8;ctl.screenSpacePanning=true;

/* himmel, lys og spejling */
const SU={sun:{value:V(0,1,0)},top:{value:new THREE.Color()},hor:{value:new THREE.Color()},glow:{value:new THREE.Color()}};
const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:SU,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform vec3 sun,top,hor,glow;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(y,.55));float s=max(dot(v,sun),0.);c+=glow*(pow(s,6.)*.28+pow(s,90.)*.5)+vec3(1.,.95,.85)*smoothstep(.9993,.9997,s)*3.;
 if(v.y>.05){vec2 q=v.xz/(v.y+.12)*1.7;float k=n(q)*.5+n(q*2.1+7.)*.28+n(q*4.3)*.15+n(q*9.)*.07;c=mix(c,mix(hor,vec3(1.),.65),smoothstep(.52,.86,k)*.55*smoothstep(.07,.3,v.y));}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(3000,32,20),skyM);scene.add(sky);
const envS=new THREE.Scene();envS.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,16),skyM));const envG=new THREE.Mesh(new THREE.CircleGeometry(50,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x7f8a86}));envG.position.y=-1;envS.add(envG);
const pm=new THREE.PMREMGenerator(R);let envRT=null;function envUpdate(){const n=pm.fromScene(envS,0,.1,100);scene.environment=n.texture;envRT&&envRT.dispose();envRT=n;}
const sunL=new THREE.DirectionalLight(0xffffff,3);sunL.castShadow=true;sunL.shadow.mapSize.set(coarse?1536:2560,coarse?1536:2560);Object.assign(sunL.shadow.camera,{left:-120,right:120,top:105,bottom:-85,near:10,far:620});sunL.shadow.bias=-.0004;sunL.shadow.normalBias=.35;scene.add(sunL,sunL.target);sunL.target.position.set(0,14,0);
const hemi=new THREE.HemisphereLight(0xfff4e6,0xa89a86,.5);scene.add(hemi);

/* forskudt vinduesraster på byens huse */
function windows(m){m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 w4=vec4(transformed,1.);vec3 n4=objectNormal;\n#ifdef USE_INSTANCING\nw4=instanceMatrix*w4;n4=mat3(instanceMatrix)*n4;\n#endif\nvW=(modelMatrix*w4).xyz;vN=normalize(n4);');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vN;').replace('#include <color_fragment>',`#include <color_fragment>
 if(abs(vN.y)<.4&&vW.y>.4){float u=abs(vN.x)>.5?vW.z:vW.x;vec2 g=vec2(u/2.7,(vW.y-.6)/3.1);vec2 a=fract(g)-.5,w=fwidth(g)*.8+.001;float k=(1.-smoothstep(.24-w.x,.24+w.x,abs(a.x)))*(1.-smoothstep(.29-w.y,.29+w.y,abs(a.y)));k*=1.-smoothstep(.25,.9,max(w.x,w.y));
 float r=fract(sin(dot(floor(g),vec2(12.9,78.2)))*4375.5);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.10,.15,.19),vec3(.30,.37,.41),r),k*.88);
 float fr=(1.-smoothstep(.31-w.x,.31+w.x,abs(a.x)))*(1.-smoothstep(.36-w.y,.36+w.y,abs(a.y)))-k;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.84,.79),clamp(fr,0.,1.)*.55*(1.-smoothstep(.2,.6,w.x)));}`);};return m;}

/* byen: karréer med saddeltage */
const BOX=new THREE.BoxGeometry(1,1,1),prism=(()=>{const s=new THREE.Shape([new THREE.Vector2(-.5,0),new THREE.Vector2(.5,0),new THREE.Vector2(.18,1),new THREE.Vector2(-.18,1)]);const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});g.translate(0,0,-.5);return g;})();
const AABB=[],walls=[],roofs=[],trees=[];const wallC=[0xc98a5f,0xd8b483,0xb9674a,0xe0cfae,0xcf9f7a,0xa85a44,0xd9d3c4,0xc7a27e,0xbf7a58],roofC=[0xa3472f,0x8f3f2c,0xb0553a,0x5b5f63,0x6b6e70];
const wing=(x,z,lx,lz,h,c,rc,near)=>{walls.push([x,h/2,z,lx,h,lz,c]);roofs.push(lx>lz?[x,h,z,lz+.8,4.2,lx+.3,rc,1]:[x,h,z,lx+.8,4.2,lz+.3,rc,0]);if(near)AABB.push([x-lx/2,x+lx/2,0,h+2.6,z-lz/2,z+lz/2]);};
for(let i=-8;i<=8;i++)for(let j=0;j<11;j++){const cx=i*82,cz=-68-j*66;if(j===0&&false)continue;const near=Math.abs(i)<4&&j<4,h=15+rnd()*7,lx=62,lz=46;
 const park=(i===1&&j===2)||(i===-3&&j===4)||(i===4&&j===1);if(park){for(let k=0;k<26;k++)trees.push([cx+(rnd()-.5)*58,cz+(rnd()-.5)*42,.9+rnd()*.7]);continue;}
 for(const q of[-1,1]){const a=wallC[Math.floor(rnd()*9)],b=wallC[Math.floor(rnd()*9)],rc=roofC[Math.floor(rnd()*5)];for(let k=0;k<3;k++)wing(cx-lx/3+k*lx/3,cz+q*(lz/2-5.5),lx/3-.02,11,h+(rnd()-.5)*3,wallC[Math.floor(rnd()*9)],rc,near);wing(cx+q*(lx/2-5.5),cz,11,lz-22,h-1+rnd()*2,k2(a,b),rc,near);}
 for(let k=0;k<5;k++)trees.push([cx+(rnd()-.5)*32,cz+(rnd()-.5)*16,.7+rnd()*.4]);if(near||j<6)for(let k=0;k<6;k++)trees.push([cx-34+k*13.4,cz+28.5+rnd(),.62+rnd()*.25]);}
function k2(a,b){return rnd()<.5?a:b;}
for(const q of[-1,1])for(let i=0;i<6;i++){const x=q*(92+i*66),h=17+rnd()*9;for(const z of[-18,16])wing(x,z,50,13,h+(z>0?-4:0),wallC[Math.floor(rnd()*9)],roofC[Math.floor(rnd()*5)],i<2);for(let k=0;k<4;k++)trees.push([x-20+k*13,0+(rnd()-.5)*5,.8]);}
for(let i=-24;i<=24;i++)if(Math.abs(i)>3||i%2)trees.push([i*13.5,37,.7+rnd()*.2]);
/* modsatte kaj */
for(let i=0;i<46;i++){const x=-900+i*40+rnd()*14;wing(x,560+rnd()*70,24+rnd()*10,14,9+rnd()*16,wallC[Math.floor(rnd()*9)],roofC[Math.floor(rnd()*5)],false);}
const inst=(geo,mat,l,fn,sh=true)=>{const m=new THREE.InstancedMesh(geo,mat,l.length),d=new THREE.Object3D(),c=new THREE.Color();l.forEach((a,i)=>{d.rotation.set(0,0,0);fn(d,a);d.updateMatrix();m.setMatrixAt(i,d.matrix);const k=fn.c&&fn.c(a);if(k!=null)m.setColorAt(i,c.set(k));});m.castShadow=m.receiveShadow=sh;m.frustumCulled=false;scene.add(m);return m;};
const wf=(d,a)=>{d.position.set(a[0],a[1],a[2]);d.scale.set(a[3],a[4],a[5]);};wf.c=a=>a[6];inst(BOX,windows(new THREE.MeshStandardMaterial({roughness:.9,envMapIntensity:.6})),walls,wf);
const rf=(d,a)=>{d.position.set(a[0],a[1],a[2]);d.scale.set(a[3],a[4],a[5]);d.rotation.y=a[7]?Math.PI/2:0;};rf.c=a=>a[6];inst(prism,new THREE.MeshStandardMaterial({roughness:.85,envMapIntensity:.6,flatShading:true}),roofs,rf);
/* træer */
const blob=(()=>{const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*Math.sin(x*5+y*3)*Math.cos(z*6+y*4)+.07*Math.sin(x*13+z*11);p.setXYZ(i,x*k,y*k*1.12,z*k);}g.computeVertexNormals();return g;})();
const tf=(d,a)=>{const k=a[2];d.position.set(a[0],(a[3]||0)+5.1*k,a[1]);d.scale.set(2.9*k,3.2*k,2.9*k);d.rotation.y=a[0];};tf.c=a=>[0x6d8f4a,0x7d9a52,0x5f8245,0x89a35c][Math.abs(Math.floor(a[0]*7+a[1]))%4];const treeM=new THREE.MeshStandardMaterial({roughness:1,envMapIntensity:.5});inst(blob,treeM,trees,tf);
const sf=(d,a)=>{const k=a[2];d.position.set(a[0],(a[3]||0)+1.3*k,a[1]);d.scale.set(.32*k,2.8*k,.32*k);};inst(new THREE.CylinderGeometry(1,1,1,6),new THREE.MeshStandardMaterial({color:0x6a5442,roughness:1}),trees,sf);
/* terrassens træer følger byggeriet */
const tt=[];for(const q of[-1,1])for(let k=0;k<5;k++)tt.push([q*24-7+k*3.5,15.9+(k%2?.9:-.9),.5+rnd()*.12,9.7]);const tT=[inst(blob,treeM,tt,tf),inst(new THREE.CylinderGeometry(1,1,1,6),new THREE.MeshStandardMaterial({color:0x6a5442}),tt,sf)];

/* jord, kaj og vand */
let lid;
{const s=new THREE.Shape([[-1500,-46],[1500,-46],[1500,1600],[-1500,1600]].map(a=>new THREE.Vector2(...a)));s.holes.push(new THREE.Path([[-52,-32],[52,-32],[52,29],[-52,29]].map(a=>new THREE.Vector2(...a))));
 const g=new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0xa9a69c,roughness:1,envMapIntensity:.5}));g.receiveShadow=true;scene.add(g);
 g.material.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <color_fragment>',`#include <color_fragment>
  {vec2 p=vW.xz;vec3 vej=vec3(.33,.34,.35),fl=vec3(.63,.6,.55),gr=vec3(.32,.42,.2);vec3 c=fl;
  if(p.y<-35.){float gx=abs(fract((p.x+41.)/82.)-.5)*82.,gz=fract((-p.y-35.)/66.)*66.;float bx=41.-gx;/* afstand til vejmidte */
   float dz=min(gz,66.-gz);c=mix(vej,fl,step(6.5,bx)*step(6.,dz));c=mix(c,gr,step(17.,bx)*step(21.5,dz));
   if(bx<.12&&fract(p.y/6.)<.5&&dz>8.)c=vec3(.8);if(dz<.12&&fract(p.x/6.)<.5&&bx>8.)c=vec3(.8);}
  else if(p.y<32.&&abs(p.x)>53.){c=mix(fl,gr,step(abs(p.y+1.),7.));if(abs(abs(p.x)-59.)<4.5)c=vej;}
  else if(p.y>32.){vec2 t=abs(fract(p/vec2(3.,1.5))-.5);c=fl*(.95-.1*step(.485,max(t.x,t.y)));}
  c=mix(c,vec3(.52,.5,.47),smoothstep(260.,720.,length(vViewPosition)));diffuseColor.rgb=c*c*.95+.01;}`);};
 const kaj=new THREE.Mesh(new THREE.BoxGeometry(3000,5,1.2),new THREE.MeshStandardMaterial({color:0x8d8a82,roughness:.95}));kaj.position.set(0,-2.3,46.4);kaj.receiveShadow=true;scene.add(kaj);
 const pit=new THREE.Mesh(new THREE.BoxGeometry(104,7,61),new THREE.MeshStandardMaterial({color:0x6b5440,roughness:1,side:THREE.BackSide}));pit.position.set(0,-3.52,1.5);pit.receiveShadow=true;scene.add(pit);lid=new THREE.Mesh(new THREE.PlaneGeometry(104,61).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0xb9b3a6,roughness:1,envMapIntensity:.5}));lid.position.set(0,.1,1.5);lid.receiveShadow=true;lid.visible=false;scene.add(lid);
 const far=new THREE.Mesh(new THREE.BoxGeometry(3000,5,900),new THREE.MeshStandardMaterial({color:0x8a8c78,roughness:1}));far.position.set(0,-2.6,990);scene.add(far);}
/* boksens låg skal ikke tegnes, så man kan se ned i hullet */
scene.children.forEach(o=>{if(o.geometry&&o.geometry.type==='BoxGeometry'&&o.material.side===THREE.BackSide){const g=o.geometry,ix=[...g.index.array];ix.splice(12,6);g.setIndex(ix);}});
const WU={T:{value:0}};
{const m=new THREE.MeshStandardMaterial({color:0x1f5560,roughness:.16,metalness:.05,envMapIntensity:1.25});m.onBeforeCompile=s=>{s.uniforms.T=WU.T;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float T;\nvec2 bw(vec2 p,vec2 d,float f,float sp){return d*cos(dot(p,d)*f+T*sp);}').replace('#include <normal_fragment_maps>',`{float ds=length(vViewPosition),k=1./(1.+ds*.006);vec2 p=vW.xz;p+=vec2(sin(p.y*.06),cos(p.x*.05))*3.;vec2 g=bw(p,vec2(.8,.6),.32,.9)*.9+bw(p,vec2(-.5,.86),.55,1.2)*.7+bw(p,vec2(.96,-.28),.93,1.7)*.5*k+bw(p,vec2(.2,.98),1.7,2.3)*.4*k+bw(p,vec2(-.9,.4),2.9,3.1)*.3*k*k;normal=normalize((viewMatrix*vec4(-g.x*.05,1.,-g.y*.05,0.)).xyz);}`);};
 const w=new THREE.Mesh(new THREE.PlaneGeometry(3000,520).rotateX(-Math.PI/2),m);w.position.set(0,-1.9,307);w.receiveShadow=true;scene.add(w);}
/* sejlbåde */
{const hull=new THREE.SphereGeometry(1,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1.5,1.2,5),deck=new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2).scale(1.5,1,5),mast=new THREE.CylinderGeometry(.06,.08,11,6).translate(0,5.5,.6);
 const sail=new THREE.BufferGeometry();sail.setAttribute('position',new THREE.BufferAttribute(new Float32Array([0,1.2,.5,0,10.6,.5,.7,1.2,-3.6]),3));sail.computeVertexNormals();
 [[-70,96,.6],[58,130,-.8],[120,84,2.2],[-150,150,1.5],[16,205,.2],[210,170,.9]].forEach((b,i)=>{const g=new THREE.Group(),w=new THREE.MeshStandardMaterial({color:i%2?0xf4f1ea:0x23415a,roughness:.5});const h=new THREE.Mesh(hull,w),d=new THREE.Mesh(deck,new THREE.MeshStandardMaterial({color:0xc79b69,roughness:.8})),m=new THREE.Mesh(mast,new THREE.MeshStandardMaterial({color:0xdddddd})),s=new THREE.Mesh(sail,new THREE.MeshStandardMaterial({color:0xfffdf6,side:THREE.DoubleSide,roughness:.9}));g.add(h,d,m);if(i!==2)g.add(s);g.position.set(b[0],-1.35,b[1]);g.rotation.y=b[2];scene.add(g);});}

/* bygningens dele: ét net pr. materiale */
const N={solid:0,glas:0,ghost:0,b:0,x:0,y:0,z:0};E.forEach(e=>{if(isS(e.s))N[e.g]++;else if(e.gl)N.glas++;else{N.solid++;if(e.s==='bet')N.ghost++;}});
const mk=(g,m,n,sh)=>{const o=new THREE.InstancedMesh(g,m,n);o.setColorAt(0,new THREE.Color(1,1,1));o.instanceColor.array.fill(1);o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);o.castShadow=sh;o.receiveShadow=true;o.frustumCulled=false;o.count=0;scene.add(o);return o;};
const cyl=new THREE.CylinderGeometry(.5,.5,1,coarse?8:12),svcM=new THREE.MeshStandardMaterial({roughness:.38,metalness:.15,envMapIntensity:.9});
const M={solid:mk(BOX,new THREE.MeshStandardMaterial({roughness:.82,envMapIntensity:.7}),N.solid+N.ghost,true),glas:mk(BOX,new THREE.MeshStandardMaterial({roughness:.06,metalness:.55,transparent:true,opacity:.62,envMapIntensity:1.5}),N.glas,false),
 ghost:mk(BOX,new THREE.MeshStandardMaterial({roughness:.9,transparent:true,opacity:.13,depthWrite:false}),N.ghost,false),b:mk(BOX,svcM,N.b,true),x:mk(cyl.clone().rotateZ(Math.PI/2),svcM,N.x,true),y:mk(cyl,svcM,N.y,true),z:mk(cyl.clone().rotateX(Math.PI/2),svcM,N.z,true)};
M.glas.renderOrder=2;M.ghost.renderOrder=3;
/* kollisionsmærker */
const mark=mk(new THREE.SphereGeometry(1,18,12),new THREE.MeshBasicMaterial({color:0xff2d55,transparent:true,opacity:.5,depthTest:false,depthWrite:false}),Math.max(CL0,1),false);mark.renderOrder=5;mark.receiveShadow=false;

/* kran */
const crane=new THREE.Group();{const mat=new THREE.MeshStandardMaterial({color:0xf2b90f,roughness:.55}),bar=(a,b,s)=>{const d=b.clone().sub(a),l=d.length(),g=new THREE.BoxGeometry(s,s,l);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,0,1),d.normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);return g;};
 const g=[],h=84,r=1;for(const x of[-r,r])for(const z of[-r,r])g.push(bar(V(x,0,z),V(x,h,z),.24));for(let y=0;y<h;y+=2.8){const u=(y/2.8)%2?1:-1;g.push(bar(V(-r*u,y,r),V(r*u,y+2.8,r),.13),bar(V(r*u,y,-r),V(-r*u,y+2.8,-r),.13),bar(V(r,y,-r*u),V(r,y+2.8,r*u),.13),bar(V(-r,y,r*u),V(-r,y+2.8,-r*u),.13));}
 const mast=new THREE.Mesh(mergeGeometries(g),mat);const j=[];for(const z of[-.8,.8]){j.push(bar(V(-15,0,z),V(48,0,z),.2));}j.push(bar(V(-15,1.6,0),V(48,1.6,0),.2));for(let x=-15;x<48;x+=2.1){j.push(bar(V(x,0,-.8),V(x+1.05,1.6,0),.09),bar(V(x+1.05,1.6,0),V(x+2.1,0,-.8),.09),bar(V(x,0,.8),V(x+1.05,1.6,0),.09),bar(V(x+1.05,1.6,0),V(x+2.1,0,.8),.09));}
 j.push(bar(V(0,0,0),V(0,8,0),.5),bar(V(0,8,0),V(34,1.6,0),.08),bar(V(0,8,0),V(-14,1.6,0),.08),new THREE.BoxGeometry(4,2.6,2.2).translate(-13,-1,0),new THREE.BoxGeometry(1.8,2.1,1.7).translate(1.4,-1.2,1.6));
 const jib=new THREE.Group();jib.add(new THREE.Mesh(mergeGeometries(j.map(q=>q)),mat));const wire=new THREE.Mesh(new THREE.BoxGeometry(.08,1,.08).translate(0,-.5,0),new THREE.MeshStandardMaterial({color:0x333333}));wire.position.x=26;const last=new THREE.Mesh(new THREE.BoxGeometry(3.4,.3,2.4),new THREE.MeshStandardMaterial({color:C.beton}));last.position.x=26;jib.add(wire,last);jib.position.y=h;crane.add(mast,jib);crane.position.set(0,0,-19.5);crane.traverse(o=>{o.castShadow=true;});crane.userData={jib,wire,last};scene.add(crane);}

/* solmåleren */
const ring=new THREE.Group();ring.add(new THREE.Mesh(new THREE.RingGeometry(1.5,2.1,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd21f,depthTest:false,transparent:true})),new THREE.Mesh(new THREE.CircleGeometry(.5,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd21f,depthTest:false,transparent:true})));ring.renderOrder=6;ring.children.forEach(o=>o.renderOrder=6);ring.visible=false;scene.add(ring);
TW.forEach(w=>AABB.push([w.x-W/2,w.x+W/2,9,ROOF+1.1,w.z-D/2,w.z+D/2],[w.x-4.5,w.x+4.5,ROOF,ROOF+3.3,w.z-3.4,w.z+3.4]));AABB.push([-PX,PX,0,9.3,PZ0,PZ1]);

/* ================= tilstand ================= */
const S={tab:'byg',week:WEEKS,play:false,lay:{bet:1,fac:1,ind:1,vand:1,vent:1,el:1,spr:1},f:9,only:false,lo:false,lv:.6,sys:'alle',day:0,min:0,cut:1,cv:{1:.5,2:.62,3:.45},pt:V(0,9.4,3)};
const TABS=['byg','lag','etage','ins','ror','sol','snit'];let ex=0;let dirty=true,shadow=true;const touch=()=>{dirty=true;shadow=true;};
const fv=new Float32Array(NF).fill(1);          /* 1 = etagen er synlig, 0 = løftet væk */
const CUT={1:[4,PZ0-6,PZ1+6],2:[0,-PX-6,PX+6],3:[2,-4,ROOF+5]};
const cutAt=()=>{const c=CUT[S.cut];return c?mix(c[1],c[2],S.cv[S.cut]):0;};
const capC=new THREE.Color(0xe04e2f),hot=new THREE.Color(0xff2d55),tmpC=new THREE.Color();
function put(m,i,x0,x1,y0,y1,z0,z1,c){const a=m.instanceMatrix.array,o=i*16;a[o]=x1-x0;a[o+1]=a[o+2]=a[o+3]=a[o+4]=0;a[o+5]=y1-y0;a[o+6]=a[o+7]=a[o+8]=a[o+9]=0;a[o+10]=z1-z0;a[o+11]=0;a[o+12]=(x0+x1)/2;a[o+13]=(y0+y1)/2;a[o+14]=(z0+z1)/2;a[o+15]=1;m.instanceColor.array.set([c.r,c.g,c.b],i*3);}
function build(){const n={solid:0,glas:0,ghost:0,b:0,x:0,y:0,z:0},tb=S.tab,ins=tb==='ins',ror=tb==='ror'||ins,wkOn=tb==='byg',cut=tb==='snit'&&S.cut?CUT[S.cut][0]:-1,cv=cutAt(),selC=tb==='ror'&&sel>=0?GR[sel]:null;
 for(let i=0;i<E.length;i++){const e=E[i],svc=isS(e.s);if(e.s!=='jord'){if(ror){if(e.s==='fac'||e.s==='ind')continue;}else if(!S.lay[e.s]&&tb==='lag')continue;}
  if(svc&&tb==='etage'&&!S.lo&&e.f===S.f)continue;if(ins&&!svc&&e.s!=='bet')continue;if(ins&&svc&&S.sys!=='alle'&&S.sys!==e.s)continue;const vis=fv[e.f];if(vis<.01&&e.s!=='jord')continue;
  let x0=e.b[0],x1=e.b[1],y0=e.b[2]+e.dy,y1=e.b[3]+e.dy,z0=e.b[4],z1=e.b[5];
  if(wkOn&&S.week<WEEKS){const k=clamp((S.week-e.st)/.9,0,1);if(k<=0)continue;if(k<1){if(e.up)y1=mix(y0,y1,k);else{const l=(1-k)*(1-k)*2.6;y0+=l;y1+=l;}}}
  if(vis<1&&e.s!=='jord'){const l=S.tab==='etage'&&e.f<S.f?0:(1-vis)*(1-vis)*46;y0+=l;y1+=l;const s=Math.min(1,vis*3),mx=e.w?e.w.x:0,mz=e.w?e.w.z:0;if(s<1){x0=mix(mx,x0,s);x1=mix(mx,x1,s);z0=mix(mz,z0,s);z1=mix(mz,z1,s);}}
  if(ex&&e.s!=='jord'){const l=e.f*ex*FH;y0+=l;y1+=l;}
  let cap=0;
  if(cut===4){if(z0>=cv)continue;if(z1>cv){if(svc&&e.g!=='z'&&e.g!=='b')continue;z1=cv;cap=1;}}else if(cut===0){if(x0>=cv)continue;if(x1>cv){if(svc&&e.g!=='x'&&e.g!=='b')continue;x1=cv;cap=1;}}else if(cut===2){if(y0>=cv)continue;if(y1>cv){if(svc&&e.g!=='y'&&e.g!=='b')continue;y1=cv;cap=1;}}
  const c=selC&&e.grp===selC?hot:e.c;
  if(svc)put(M[e.g],n[e.g]++,x0,x1,y0,y1,z0,z1,c);else if(e.gl)put(M.glas,n.glas++,x0,x1,y0,y1,z0,z1,c);else if(ror&&e.s==='bet')put(M.ghost,n.ghost++,x0,x1,y0,y1,z0,z1,c);
  else{put(M.solid,n.solid++,x0,x1,y0,y1,z0,z1,c);if(cap&&e.s==='bet'){if(cut===4)put(M.solid,n.solid++,x0,x1,y0,y1,cv,cv+.05,capC);else if(cut===0)put(M.solid,n.solid++,cv,cv+.05,y0,y1,z0,z1,capC);else put(M.solid,n.solid++,x0,x1,cv,cv+.05,z0,z1,capC);}}}
 for(const k in M){const m=M[k];m.count=n[k];m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;}
 const l=tb==='ror'?CL:[];mark.count=l.length;l.forEach((c,i)=>{const r=(selC&&(c.a.grp===selC||c.b.grp===selC))?.2:.5,a=mark.instanceMatrix.array,o=i*16;a.fill(0,o,o+16);a[o]=a[o+5]=a[o+10]=r;a[o+12]=c.p[0];a[o+13]=c.p[1];a[o+14]=c.p[2];a[o+15]=1;});mark.instanceMatrix.needsUpdate=true;
 const tv=!ex&&(!wkOn||S.week>70)&&!ror&&(tb!=='lag'||S.lay.fac)&&!(cut===4&&cv<17)&&!(cut===0&&cv<34)&&!(cut===2&&cv<13)&&fv[2]>.9;tT.forEach(o=>o.visible=tv);
 lid.visible=fv[0]<.4&&!ins;
 crane.visible=wkOn&&S.week>4&&S.week<62;if(crane.visible){const top=Math.min(1,.42+S.week/70);crane.children[0].scale.y=top;crane.userData.jib.position.y=84*top;}
 dirty=false;}

/* gennemlyst: byen slukkes, bygningen bliver glas, og ledningerne lyser */
const mGlans=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:'varying vec3 n,v;void main(){\n#include <beginnormal_vertex>\n#include <defaultnormal_vertex>\n#include <begin_vertex>\n#include <project_vertex>\nn=normalize(transformedNormal);v=-mvPosition.xyz;}',fragmentShader:'varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.36,.68,1.,.012+.06*f*f);\n#include <colorspace_fragment>\n}'});
const mLys=new THREE.MeshBasicMaterial({toneMapped:false,fog:false});mLys.onBeforeCompile=s=>{s.uniforms.T=WU.T;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(instanceMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float T;').replace('#include <color_fragment>','#include <color_fragment>\nfloat w=fract((vW.x+vW.z*.8+vW.y*1.3)*.06-T*.25);diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.8))*(.85+.6*smoothstep(.8,.96,w)*(1.-smoothstep(.96,1.,w)));');};
const egne=new Set([...Object.values(M),mark,crane,ring,lid,...tT,sunL,sunL.target,hemi]),byen=scene.children.filter(o=>!egne.has(o)),moerk=new THREE.Color(0x0b1d38),mSp=M.ghost.material;
function gennemlys(on){byen.forEach(o=>o.visible=!on);scene.background=on?moerk:null;for(const k of['b','x','y','z'])M[k].material=on?mLys:svcM;M.ghost.material=on?mGlans:mSp;}
const LEN={};for(const k of SVC)LEN[k]=[E.reduce((a,e)=>a+(e.s===k?e.len||0:0),0),E.reduce((a,e)=>a+(e.s===k),0)];
/* ---------- solen over København ---------- */
const DAYS=[[12,21,1],[3,21,1],[6,21,2]],LAT=55.69*Math.PI/180,LON=12.6;
function sunAt(d,min){const[m,dd,tz]=DAYS[d],n=Math.floor(275*m/9)-Math.floor((m+9)/12)*2+dd-30,g=2*Math.PI/365*(n-1+(min/60-tz-12)/24);
 const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const h=((min+eq+4*LON-60*tz)/4-180)*Math.PI/180,sa=Math.sin(LAT)*Math.sin(de)+Math.cos(LAT)*Math.cos(de)*Math.cos(h),al=Math.asin(sa),az=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(LAT)-Math.tan(de)*Math.cos(LAT))+Math.PI;return{al,az,v:V(Math.sin(az)*Math.cos(al),Math.sin(al),-Math.cos(az)*Math.cos(al))};}
const span=DAYS.map((_,d)=>{let a=0,b=0;for(let m=180;m<1400;m++){const u=sunAt(d,m).al>-.0145;if(u&&!a)a=m;if(u)b=m;}return[a,b];});
const hm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}${L==='da'?'.':':'}${String(Math.round(m)%60).padStart(2,'0')}`;
const hit=(o,d,b,max)=>{let a=1e-4,c=max;for(let i=0;i<3;i++){const p=i===0?o.x:i===1?o.y:o.z,q=i===0?d.x:i===1?d.y:d.z,l=b[i*2],h=b[i*2+1];if(Math.abs(q)<1e-9){if(p<l||p>h)return 0;continue;}let u=(l-p)/q,v=(h-p)/q;if(u>v)[u,v]=[v,u];a=Math.max(a,u);c=Math.min(c,v);if(a>c)return 0;}return a;};
function sunHours(p,d){let n=0;const o=p.clone().add(V(0,.15,0));for(let m=span[d][0];m<=span[d][1];m+=5){const s=sunAt(d,m);if(s.al<.01)continue;if(!AABB.some(b=>hit(o,s.v,b,900)))n+=5;}return n;}
let sunMin=0,envWait=0;
function setSun(d,min,now){const s=sunAt(d,min),h=clamp(Math.sin(s.al),0,1),lo=1-clamp((s.al*57.3-2)/22,0,1);SU.sun.value.copy(s.v);
 sunL.position.copy(s.v).multiplyScalar(300).add(sunL.target.position);if(s.v.y<.05)sunL.position.y=Math.max(sunL.position.y,22);sunL.color.set(0xfff6e8).lerp(tmpC.set(0xff9a4a),lo*.85);sunL.intensity=mix(1.1,3.7,Math.pow(clamp(s.al*57.3/30,0,1),.6))*clamp((s.al*57.3+1)/3,0,1);
 SU.top.value.set(0x5b9ac9).lerp(tmpC.set(0x4f6f9c),lo*.8);SU.hor.value.set(0xcfe2ec).lerp(tmpC.set(0xf0c39a),lo*.85);SU.glow.value.set(0xfff0d0).lerp(tmpC.set(0xff8a3c),lo);scene.fog.color.copy(SU.hor.value);hemi.intensity=mix(1.15,.6,lo);
 if(now)envUpdate();else envWait=2;shadow=true;}

/* ================= kamera ================= */
const wide=()=>innerWidth>820,fly={on:false,t:0,d:1,p0:V(0,0,0),p1:V(0,0,0),t0:V(0,0,0),t1:V(0,0,0)};
function go(p,tg,s=1.5){fly.p0.copy(cam.position);fly.t0.copy(ctl.target);fly.t1.copy(tg);const d=p.clone().sub(tg);if(!wide())d.multiplyScalar(innerWidth<innerHeight?1.55:1.1);fly.p1.copy(tg).add(d);fly.t=0;fly.d=still?.01:s;fly.on=true;idle=false;}
const VIEW={byg:[V(-104,64,122),V(0,27,0)],lag:[V(-92,58,112),V(0,29,0)],ins:()=>VIEW.ror(),etage:()=>{if(S.lo)return[V(-112,52+S.lv*52,146+S.lv*50),V(0,29+S.lv*32,0)];const y=F[S.f].y;return wide()?[V(-34,y+62,66),V(-4,y-4,4)]:[V(-52,y+34,40),V(-21,y-1,-4)];},ror:()=>wide()?[V(66,54,92),V(-4,31,-4)]:[V(-66,56,72),V(-21,31,-5)],sol:[V(-84,112,104),V(0,14,0)],snit:()=>S.cut===2?[V(118,46,58),V(0,27,0)]:S.cut===3?[V(-56,96,78),V(0,cutAt()*.8,0)]:[V(-52,40,128),V(0,26,0)]};
let idle=!still;ctl.addEventListener('start',()=>{idle=false;fly.on=false;$('hint').classList.add('off');});
function view(s){const v=VIEW[S.tab],a=typeof v==='function'?v():v;go(a[0],a[1],s);}

/* ================= panel ================= */
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;};
const rng=(id,min,max,step,v,lab)=>`<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${lab}">`;
const segs=(id,l,on)=>`<div class="seg" id="${id}" role="group">${l.map((x,i)=>`<button type="button" data-i="${x[0]}" aria-pressed="${x[0]==on}">${x[1]}</button>`).join('')}</div>`;
function press(id,v){$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==v));}
const fill=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');
const fName=f=>f===0?t().kld:f===1?t().stue:t().sal(f-1);
const tradeP=s=>{let a=0,b=0;for(const e of E){if(e.s!==s)continue;b++;if(e.st+.9<=S.week)a++;}return a/b;};
function status(){const w=S.week;if(w>=WEEKS)return t().klar;let top=-1;for(let f=0;f<NF;f++)if((f<3?[2,9,13][f]:17+(f-3)*2.2)<=w)top=f;if(top<0)return t().grav;if(w<53)return t().stoeb(fName(top));if(w<62)return t().luk;return t().ind;}
const P={
 byg(){return`<div class="line"><button type="button" class="play" id="pl"></button><div class="grow"><div class="big"><b id="wk"></b><span id="ws"></span></div>${rng('wr',0,WEEKS,.1,S.week,t().uge)}</div></div><div class="bars" id="bars">${['bet','fac','ind','inst'].map(k=>`<div><span>${t().fag[k]}</span><i><em data-k="${k}"></em></i></div>`).join('')}</div>`;},
 lag(){return`<div class="lays" id="ly">${Object.keys(S.lay).map(k=>`<button type="button" data-k="${k}" aria-pressed="${!!S.lay[k]}" style="--c:${{bet:'#a9a69c',fac:'#b5573a',ind:'#c79b69',vand:'#2277d8',vent:'#35b6a4',el:'#f0a51e',spr:'#e2352b'}[k]}"><i></i><span>${t().fag[k]}</span><small>${num(QTY[k][0])} ${k==='spr'?t().dyser:QTY[k][1]}</small></button>`).join('')}</div><div class="two"><button type="button" class="txt" id="csv">${t().csvk}</button><button type="button" class="txt" id="gem">${t().ifc}</button></div><p style="margin:0;font-size:14px;color:var(--mute)">${t().maen}</p>`;},
 etage(){const vs=segs('fo',[[0,t().til],[1,t().kun],[3,t().loft],[2,t().plan]],S.lo?3:S.d2?2:S.only?1:0);if(S.lo)return`<div><div class="big"><b>${t().alleE}</b><span>${t().etn(NF)}</span></div>${rng('lr',0,1,.01,S.lv,t().loft)}</div>${vs}`;return`<div class="line"><button type="button" class="rnd" id="fd" aria-label="${t().ned}">↓</button><div class="grow"><div class="big"><b id="fn"></b><span id="fi"></span></div>${rng('fr',1,NF-1,1,S.f,t().etage)}</div><button type="button" class="rnd" id="fu" aria-label="${t().op}">↑</button></div>${vs}`;},
 ins(){return`<div class="chips" id="sy" role="group">${['alle',...SVC].map(k=>`<button type="button" data-i="${k}" aria-pressed="${S.sys===k}">${k==='alle'?t().alle:`<i style="background:${{vand:'#2277d8',vent:'#35b6a4',el:'#f0a51e',spr:'#e2352b'}[k]}"></i>${t().fag[k]}`}</button>`).join('')}</div><div class="big"><b id="sm"></b><span id="si"></span></div>`;},
 ror(){return`<div class="big"><b id="cn"></b><span id="ci"></span></div><div class="cl" id="cl"></div>`;},
 sol(){const[a,b]=span[S.day];return`<div class="line"><div class="grow"><div class="big"><b id="sk"></b><span id="sh"></span></div>${rng('sr',a,b,5,S.min,t().tid)}</div></div>${segs('sd',t().dage.map((x,i)=>[i,x]),S.day)}<p class="sun"><i></i><span id="su"></span></p>`;},
 snit(){return`${segs('ck',t().snit.map((x,i)=>[i,x]),S.cut)}<div class="cw" id="cw"><span id="ct"></span>${rng('cr',0,1,.002,S.cv[S.cut]||.5,t().flyt)}</div>`;}};
const U={
 byg(){const r=$('wr');if(document.activeElement!==r||S.play)r.value=S.week;fill(r);$('wk').textContent=S.week>=WEEKS?t().faerdig:`${t().uge} ${Math.max(1,Math.ceil(S.week))}`;$('ws').textContent=status();$('pl').textContent=S.play?t().pause:t().spil;$('bars').querySelectorAll('em').forEach(e=>{const k=e.dataset.k;e.style.width=100*(k==='inst'?SVC.reduce((a,s)=>a+tradeP(s),0)/4:tradeP(k))+'%';});},
 lag(){},
 ins(){const l=S.sys==='alle'?SVC:[S.sys];press('sy',S.sys);$('sm').textContent=t().mled(num(l.reduce((a,k)=>a+LEN[k][0],0)));$('si').textContent=t().dled(num(l.reduce((a,k)=>a+LEN[k][1],0)));},
 etage(){if(S.lo){fill($('lr'));return;}$('fr').value=S.f;fill($('fr'));$('fn').textContent=fName(S.f);$('fi').textContent=S.f<3?t().erhv(num((PX*2)*(PZ1-PZ0))):t().bolig(8,num(12*D/2-12));press('fo',S.d2?2:S.only?1:0);if(S.d2)plan();},
 ror(){$('cn').textContent=CL.length?t().fundet(CL.length):t().ingen;$('ci').textContent=CL.length?t().ftxt:t().rettet(CL0);
  $('cl').innerHTML=GR.map((g,i)=>{const l=CL.filter(c=>c.a.grp===g||c.b.grp===g);const done=!l.length;return`<div class="ci${sel===i?' on':''}${done?' ok':''}"><button type="button" data-v="${i}"><b>${t().taarn} ${g.w.n}, ${fName(g.f)}</b><span>${done?t().fri:t().ram(t().led[g.s],l.length)}</span></button>${done?'<em>✓</em>':`<button type="button" class="fix" data-x="${i}">${t().ret(Math.round(g.up*100))}</button>`}</div>`;}).join('');},
 sol(){fill($('sr'));const s=sunAt(S.day,S.min);$('sk').textContent=(L==='da'?'kl. ':'')+hm(S.min);$('sh').textContent=t().sol(Math.max(0,Math.round(s.al*57.3)),t().hjoerne[Math.round(s.az/(Math.PI/4))%8]);const h=sunHours(S.pt,S.day);$('su').textContent=t().timer(Math.floor(h/60),h%60);},
 snit(){press('ck',S.cut);$('cw').hidden=!S.cut;if(!S.cut)return;const r=$('cr');r.value=S.cv[S.cut];fill(r);const v=cutAt();$('ct').textContent=S.cut===3?t().over(num(v,1)):t().midt(num(Math.abs(v),1));}};
function refresh(){U[S.tab]();}
function panel(){$('body').innerHTML=P[S.tab]();$('ttl').textContent=t().om[S.tab];refresh();}
function tab(k,first){if(S.tab===k&&!first)return;S.tab=k;S.play=false;sel=-1;document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.t===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&!first)b.scrollIntoView({block:'nearest',inline:'center',behavior:still?'auto':'smooth'});});$('body').setAttribute('aria-labelledby','t-'+k);
 document.body.dataset.v=k;gennemlys(k==='ins');ring.visible=k==='sol';if(k==='sol'&&!S.min)S.min=k==='sol'?Math.round((span[S.day][0]+span[S.day][1])/2/5)*5:0;light();if(k==='sol')ring.position.copy(S.pt);panel();if(!first)view();to2();touch();}
function light(){S.tab==='sol'?setSun(S.day,S.min):setSun(2,S.tab==='snit'||S.tab==='ror'?660:570);}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');b&&tab(b.dataset.t);});
$('tabs').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const i=(TABS.indexOf(S.tab)+(L==='ar'?-d:d)+TABS.length)%TABS.length;tab(TABS[i]);$('t-'+TABS[i]).focus();});
$('body').addEventListener('input',e=>{const r=e.target,v=+r.value;fill(r);if(r.id==='wr'){S.week=v;S.play=false;touch();U.byg();}if(r.id==='fr'){floor(v);}if(r.id==='lr'){S.lv=v;touch();}if(r.id==='sr'){S.min=v;setSun(S.day,v);U.sol();}if(r.id==='cr'){S.cv[S.cut]=v;touch();U.snit();}});
function floor(v){S.f=clamp(v,1,NF-1);U.etage();const y=F[S.f].y,dy=y-(fly.on?fly.t1.y:ctl.target.y);const p=(fly.on?fly.p1:cam.position).clone(),g=(fly.on?fly.t1:ctl.target).clone();p.y+=dy;g.y+=dy;fly.p0.copy(cam.position);fly.t0.copy(ctl.target);fly.p1.copy(p);fly.t1.copy(g);fly.t=0;fly.d=still?.01:.7;fly.on=true;}
$('body').addEventListener('change',e=>{if(e.target.id==='lr')view(.9);});
$('body').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.id,p=b.parentElement.id;
 if(id==='pl'){if(S.play)S.play=false;else{if(S.week>=WEEKS)S.week=0;S.play=true;}touch();U.byg();}
 else if(p==='ly'){S.lay[b.dataset.k]^=1;b.setAttribute('aria-pressed',!!S.lay[b.dataset.k]);touch();}
 else if(id==='csv')csv();else if(id==='fd')floor(S.f-1);else if(id==='fu')floor(S.f+1);else if(id==='gem')gem();else if(p==='sy'){S.sys=b.dataset.i;U.ins();touch();}
 else if(p==='fo'&&(b.dataset.i==3||S.lo)){const i=+b.dataset.i;S.lo=i===3;S.d2=i===2;S.only=i===1;if(!S.lo)ex=0;panel();to2();$('fo').querySelector('[aria-pressed=true]').focus();if(S.d2)P2.fit();else view(1.1);touch();}
 else if(p==='fo'){S.d2=b.dataset.i==2;if(!S.d2)S.only=b.dataset.i==1;to2();U.etage();if(S.d2)P2.fit();}
 else if(p==='sd'){const[a,c]=span[S.day],k=(S.min-a)/(c-a);S.day=+b.dataset.i;const[u,v]=span[S.day];S.min=Math.round(mix(u,v,k)/5)*5;setSun(S.day,S.min);panel();}
 else if(p==='ck'){S.cut=+b.dataset.i;U.snit();view(1.2);touch();}
 else if(b.dataset.v){show(+b.dataset.v);}else if(b.dataset.x){fix(+b.dataset.x);}});
function show(i){sel=i;const g=GR[i],c=CL.find(c=>c.a.grp===g||c.b.grp===g),p=c?V(...c.p):V(g.w.x+5,F[g.f].y+3,g.w.z+g.q*5.5);go(p.clone().add(V(g.w.n==='A'?-6.5:6.5,3.6,g.q*9.5)),p,1.6);U.ror();touch();}
function fix(i){show(i);const g=GR[i];g.to=-g.up;g.fixed=true;}
function csv(){const r=[[t().ch[0],t().ch[1],t().ch[2]]];for(const k in QTY)r.push([t().fag[k],num(QTY[k][0],k==='spr'?0:1).replace(/[.\s](?=\d{3})/g,L==='da'?'':'$&').replace(/,(?=\d{3}(\D|$))/g,L==='da'?',':''),k==='spr'?t().dyser:QTY[k][1]]);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+r.map(x=>x.join(';')).join('\r\n')],{type:'text/csv'}));a.download='maagekaj-maengder.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
/* ---------- 2D-plan: snit 1,2 m over gulvet, med ledningerne under loftet ovenpå ---------- */
const P2=Plan($('plan'),{m:(v,s)=>(s&&v>=1?num(v):num(v,2))+' m',pad:()=>{const p=$('panel').getBoundingClientRect();return innerWidth>820?(L==='ar'?[90,p.width+40,76,30]:[90,30,76,p.width+40]):[84,14,innerHeight-p.top+14,14];},tap:()=>$('hint').classList.add('off')});
let pk='';function plan(){const k=S.f+'|'+CL.length;if(pk===k)return;const same=pk&&F[S.f].h===F[pk.split('|')[0]].h&&(S.f<3)===(pk.split('|')[0]<3);pk=k;const y=F[S.f].y+1.5,p={};for(const q of['gulv','moeb','let_','vaeg','glas',...SVC])p[q]=new Path2D();const snap=[];
 for(const e of E){if(e.f!==S.f||e.s==='jord')continue;const b=e.b,re=q=>p[q].rect(b[0],b[4],b[1]-b[0],b[5]-b[4]);if(isS(e.s)){if(b[2]<ROOF)re(e.s);continue;}if(b[2]<y&&b[3]>y){re(e.gl?'glas':e.s==='ind'?'let_':'vaeg');if(e.s==='bet')snap.push([b[0],b[4]],[b[1],b[4]],[b[1],b[5]],[b[0],b[5]]);}else if(b[3]<=y&&b[3]>F[S.f].y-.2)re(e.k==='daek'||e.k==='gulv'?'gulv':e.s==='ind'?'moeb':'gulv');}
 const x=S.f<3?PX+.6:33.8;P2.set({b:[-x,x,S.f<3?PZ0-.6:-14,S.f<3?PZ1+.6:6],snap,marks:CL.filter(c=>c.a.f===S.f).map(c=>[c.p[0],c.p[2]]),lag:[{p:p.gulv,fill:'#fff'},{p:p.moeb,fill:'#d9d4c8'},{p:p.vand,fill:'#2277d8',a:.8},{p:p.vent,fill:'#35b6a4',a:.7},{p:p.el,fill:'#f0a51e',a:.8},{p:p.spr,fill:'#e2352b',a:.8},{p:p.let_,fill:'#8f979b'},{p:p.vaeg,fill:'#1c2226'},{p:p.glas,fill:'#7fb4c8',stroke:'#3f7e96',w:1}]},same);}
function to2(){const o=S.tab==='etage'&&!!S.d2;if(o)plan();P2.show(o);$('hint').textContent=o?t().maalh:t().hint;if(o)$('hint').classList.toggle('off',!!P2.A);}
/* gem hele Mågekaj som IFC – med de rettelser, der er lavet */
function gem(){const N1={vand:'Vandrør',vent:'Ventilationskanal',el:'Kabelbakke',spr:'Sprinklerrør'},cls=e=>{const b=e.b,w=b[1]-b[0],h=b[3]-b[2],d=b[5]-b[4];if(e.s==='vand')return['IfcPipeSegment',N1.vand,'RIGIDSEGMENT'];if(e.s==='spr')return e.k==='dyse'?['IfcFireSuppressionTerminal','Sprinklerdyse','SPRINKLER']:['IfcPipeSegment',N1.spr,'RIGIDSEGMENT'];if(e.s==='vent')return['IfcDuctSegment',N1.vent,'RIGIDSEGMENT'];if(e.s==='el')return['IfcCableCarrierSegment',N1.el,'CABLETRAYSEGMENT'];
  if(e.s==='bet')return e.k==='daek'||h<.6?['IfcSlab','Dæk','FLOOR']:w<.7&&d<.7?['IfcColumn','Søjle','COLUMN']:['IfcWall','Bærende væg','SOLIDWALL'];if(e.s==='fac')return e.gl?['IfcWindow','Glas','']:['IfcCovering','Facade','CLADDING'];return e.k==='gulv'?['IfcCovering','Gulv','FLOORING']:e.up?['IfcWall','Skillevæg','PARTITIONING']:['IfcFurniture','Inventar',''];};
 hent(toIFC({name:'Mågekaj',storeys:F.map((f,i)=>({n:i===0?'Kælder':i===1?'Stuen':(i-1)+'. sal',y:f.y})),items:E.filter(e=>e.s!=='jord').map(e=>{const[c,nm,pre]=cls(e),b=e.b.slice();b[2]+=e.dy;b[3]+=e.dy;const k=e.c.clone().convertLinearToSRGB();return{cls:c,nm:e.w?nm+', tårn '+e.w.n:nm,tr:e.s,st:e.f,g:e.g,b,c:[k.r,k.g,k.b],a:e.gl?.5:1,pre};})}),'maagekaj.ifc');}
/* tryk på byen for at måle soltimer */
let dn=null;R.domElement.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];});R.domElement.addEventListener('pointerup',e=>{if(!dn||S.tab!=='sol'||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const d=V((e.clientX/innerWidth)*2-1,1-(e.clientY/innerHeight)*2,.5).unproject(cam).sub(cam.position).normalize(),o=cam.position;let best=d.y<0?-o.y/d.y:1e9;for(const b of AABB){const h=hit(o,d,b,2000);if(h&&h<best)best=h;}if(best>900)return;const p=o.clone().addScaledVector(d,best-.05);S.pt.copy(p);ring.position.copy(p);U.sol();$('hint').classList.add('off');});

/* sprog og menu */
function lang(l){L=l;try{localStorage.setItem('maagekaj-lang',l);}catch(e){}document.documentElement.lang=l;$('ui').dir=l==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]:not([role=tab])').forEach(e=>{const v=t()[e.dataset.t];if(v)e.textContent=v;});document.querySelectorAll('[data-l]').forEach(e=>e.href=$('vb').dataset.fil+'#'+(e.dataset.h||'fil=1')+'&l='+l);bygninger($('vb'),l,'taarn');to2();$('tabs').innerHTML=TABS.map(k=>`<button type="button" role="tab" id="t-${k}" data-t="${k}" aria-controls="body" aria-selected="${S.tab===k}" tabindex="${S.tab===k?0:-1}">${t().tabs[k]}</button>`).join('');$('tabs').setAttribute('aria-label',t().visn);$('gl').setAttribute('aria-label',t().desc);$('mb').setAttribute('aria-label',t().menu);press('lang',l);panel();}
$('lang').addEventListener('click',e=>{const b=e.target.closest('button');b&&lang(b.dataset.i);});
const menu=o=>{$('menu').hidden=!o;$('mb').setAttribute('aria-expanded',o);};$('mb').onclick=()=>menu($('menu').hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('menu').hidden){menu(false);$('mb').focus();}});R.domElement.addEventListener('pointerdown',()=>menu(false));
skift($('vb'),k=>{location.href=$('vb').dataset.fil+'#'+(k==='fil'||k==='nyt'?k+'=1':'b='+k+'&v='+(S.tab==='byg'?'tid':S.tab))+'&l='+L;});
$('home').onclick=()=>S.tab==='etage'&&S.d2?P2.fit():view();

/* ================= løkke ================= */
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;const p=$('panel').offsetHeight||180;if(wide())cam.setViewOffset(w,h,-Math.round(Math.min(150,w*.08)),0,w,h);else cam.setViewOffset(w,h,0,Math.round(p*.42),w,h);cam.updateProjectionMatrix();}
addEventListener('resize',size);new ResizeObserver(size).observe($('panel'));
const tempo=window.waslaTempo?waslaTempo(R,{max:Math.min(devicePixelRatio||1,coarse?1.6:1.75),min:.8,el:R.domElement,set:()=>size()}):()=>true;
let last=0,ui=0;
function step(dt,now){let act=false;
 if(S.play){S.week=Math.min(WEEKS,S.week+dt*(WEEKS/17));if(S.week>=WEEKS)S.play=false;touch();act=true;if((ui+=dt)>.07||!S.play){ui=0;U.byg();}}
 const et=S.tab==='etage';for(let f=0;f<NF;f++){const g=et&&!S.lo&&(f>S.f||(S.only&&f!==S.f))?0:1;if(fv[f]!==g){const s=still?1:dt*3.2;fv[f]=g>fv[f]?Math.min(g,fv[f]+s):Math.max(g,fv[f]-s);touch();act=true;}}
 {const m=et&&S.lo?S.lv:0;if(!et||!S.lo){if(ex){ex=0;touch();}}else if(ex!==m){ex=still||Math.abs(ex-m)<.004?m:mix(ex,m,1-Math.exp(-dt*7));touch();act=true;}}
 for(const g of GR)if(g.now!==g.to){const s=dt*.22;g.now=still?g.to:Math.max(g.to,g.now-s);for(const e of g.els)e.dy=g.now;if(g.now===g.to){CL=clashes();S.tab==='ror'&&U.ror();}touch();act=true;}
 if(fly.on){fly.t=Math.min(1,fly.t+dt/fly.d);const k=ease(fly.t);cam.position.lerpVectors(fly.p0,fly.p1,k);ctl.target.lerpVectors(fly.t0,fly.t1,k);if(fly.t>=1)fly.on=false;act=true;}
 if(idle){const a=dt*.035,p=cam.position,c=ctl.target,x=p.x-c.x,z=p.z-c.z;p.x=c.x+x*Math.cos(a)+z*Math.sin(a);p.z=c.z-x*Math.sin(a)+z*Math.cos(a);act=true;}
 ctl.update();if(cam.position.y<2)cam.position.y=2;WU.T.value=still?0:now/1000;
 if(crane.visible){crane.userData.jib.rotation.y=still?.6:.6+Math.sin(now/5200)*1.1;const l=20+12*Math.sin(now/3100);crane.userData.wire.scale.y=l;crane.userData.last.position.y=-l;}
 if(dirty)build();if(envWait&&!--envWait)envUpdate();return act;}
let sh=0;function draw(){if(shadow||(crane.visible&&++sh%3===0)){R.shadowMap.needsUpdate=true;shadow=false;}R.render(scene,cam);}
let moved=0;ctl.addEventListener('change',()=>moved=performance.now());
function loop(now){requestAnimationFrame(loop);if(document.hidden||!$('plan').hidden)return;const dt=Math.min(.05,(now-last)/1000||.016);const busy=S.play||(S.tab==='ins'&&!still)||fly.on||idle||dirty||now-moved<300;if(!tempo(now,busy)&&!busy)return;last=now;step(dt,now);draw();}

S.week=WEEKS;setSun(2,570,true);const q0=TABS.includes(Q.get('v'))?Q.get('v'):'byg';S.tab=q0;S.min=Math.round((span[0][0]+span[0][1])/2/5)*5;lang(L);tab(q0,true);size();
{const v=VIEW[q0],a=typeof v==='function'?v():v,d=a[0].clone().sub(a[1]).multiplyScalar(wide()?1:innerWidth<innerHeight?1.55:1.1);cam.position.copy(a[1]).add(d);ctl.target.copy(a[1]);ctl.update();}
build();await waslaVarm(R,scene,cam,THREE);draw();document.body.classList.add('klar');requestAnimationFrame(n=>{last=n;loop(n);});
/* første gang: byggeriet rejser sig af sig selv */
if(!still&&q0==='byg'&&!Q.has('stil')){S.week=0;touch();setTimeout(()=>{if(S.tab==='byg'&&!S.play&&S.week===0){S.play=true;U.byg();}},500);U.byg();}
if(Q.has('stil')){idle=false;window.__b={S,E,GR,cam,ctl,fly,go,tab,build,touch,step,draw,clashes,QTY,sunAt,span,sunHours,V,R,fv,fix,get CL(){return CL;}};}
