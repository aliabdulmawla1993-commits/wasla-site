/* Tegnebordet: brugeren tegner vægge, døre, trapper, møbler og ledninger på planen med mus eller finger.
   o: {pad(),rul(),dirty(live),valgt(),sig(kode),T()} – siden selv står for paneler og 3D */
import {til,paaVaeg,laengde,stribe,kasse,drej,indeni,rum,omrids,skub,MOEB,LED,LOEB,TRIN,DAEK} from './byggeri-egen.js?v=2';
const SF={vand:'#2277d8',vent:'#35b6a4',el:'#f0a51e',spr:'#e2352b'},R1=x=>Math.round(x*1000)/1000,INK='#1c2226',GUL='#ffd21f';
export function Tegner(cv,o){const g=cv.getContext('2d');let P=null,f=0,k=40,ox=0,oy=0,on=false,q=0,bund=null,H=2.78,tool='vaelg',sel=null,A=null,mus=null,drag=null,hint=null,skjul=null,maal=null,akse=null;const opt={tr:'vent',m:'seng',rumY:1,lod:false},pts=new Map();let mv=0,pd=0,dn=null,touch=false,mel=null;
 const el=()=>(P.et[f]||P.et[P.et.length-1]).el,find=i=>el().find(e=>e.i===i),W=p=>[p[0]*k+ox,p[1]*k+oy],I=(x,y)=>[(x-ox)/k,(y-oy)/k],ask=()=>{if(!q&&on)q=requestAnimationFrame(()=>{q=0;draw();});};
 const under=()=>o.under();
 /* ---------- hægt fast på hjørner, vægge, akser og gitter ---------- */
 function fang(p,fra,ud=[]){akse=null;const r=(touch?18:12)/k;let b=null,m=r;const E=el(),kn=[];for(const e of E){if(ud.includes(e.i))continue;if(e.k==='v'||e.k==='j'||e.k==='r')kn.push(e.a,e.b);if(e.k==='l'||e.k==='s')kn.push(e.p);}if(bund)for(const s of bund.snap)if(Math.abs(s[0]-p[0])<r&&Math.abs(s[1]-p[1])<r)kn.push(s);
  for(const n of kn){const d=Math.hypot(n[0]-p[0],n[1]-p[1]);if(d<m){m=d;b=n;}}if(b)return{p:[b[0],b[1]],h:1};
  let w=null;m=r*.8;for(const e of E){if(e.k!=='v'||ud.includes(e.i))continue;const t=til(p,e.a,e.b);if(t.d<m){m=t.d;w=t.q;}}
  const st=k>90?.05:.1,G=x=>Math.round(x/st)*st;
  if(fra){let dx=p[0]-fra[0],dz=p[1]-fra[1];const l=Math.hypot(dx,dz),a=Math.atan2(dz,dx),n=Math.round(a/(Math.PI/4))*Math.PI/4;if(l>.1&&Math.abs(a-n)<.13){let L=G(l);const u=[Math.cos(n),Math.sin(n)];for(const c of kn)for(const i of[0,1])if(Math.abs(u[i])>.5){const s=(c[i]-fra[i])/u[i];if(Math.abs(s-l)<r*.7){L=s;akse=c;}}if(w){const s=(w[0]-fra[0])*u[0]+(w[1]-fra[1])*u[1];if(Math.abs(s-l)<r)return{p:[fra[0]+u[0]*s,fra[1]+u[1]*s],h:1};}return{p:[fra[0]+u[0]*L,fra[1]+u[1]*L],ret:1};}}
  if(w)return{p:w,h:1};const z=[G(p[0]),G(p[1])];for(const c of kn)for(const i of[0,1])if(Math.abs(c[i]-p[i])<r*.5){z[i]=c[i];akse=c;}return{p:z};}
 const flader=e=>{if(e.k==='v')return[stribe(e.a,e.b,e.t)];if(e.k==='j')return[stribe(e.a,e.b,e.w)];if(e.k==='r')return[stribe(e.a,e.b,Math.max(e.d,.1))];if(e.k==='s')return[kasse(e.p,0,0,0,e.b,e.b)];if(e.k==='l')return[kasse(e.p,0,0,0,Math.max(e.d,.2),Math.max(e.d,.2))];if(e.k==='t')return[kasse(e.p,e.r,0,0,e.b,LOEB)];if(e.k==='m'){const m=MOEB[e.m];return[kasse(e.p,e.r,0,0,m[0],m[1])];}const v=find(e.v);if(!v)return[];return[stribe(paaVaeg(v,e.s-e.b/2),paaVaeg(v,e.s+e.b/2),v.t+.06)];};
 function ram(p){const E=el(),r=(touch?14:7)/k,ord={o:0,l:1,r:2,m:3,s:4,t:5,j:6,v:7};let b=null,s=99;for(const e of E){for(const l of flader(e)){const d=indeni(p,l)?0:Math.min(...l.map((a,i)=>til(p,a,l[(i+1)%l.length]).d));if(d<r){const w=ord[e.k]+d/r;if(w<s){s=w;b=e;}}}}return b;}
 const greb=e=>e&&(e.k==='v'||e.k==='j'||e.k==='r')?[e.a,e.b]:[];
 /* hvor kan åbningen sidde? */
 function aabning(p,b,i){let w=null,m=(touch?34:26)/k+.2;for(const e of el()){if(e.k!=='v')continue;const t=til(p,e.a,e.b);if(t.d<m){m=t.d;w={v:e,s:t.s};}}if(!w)return null;const l=laengde(w.v);if(l<b+.1)return{...w,nej:1};let s=Math.max(b/2+.05,Math.min(l-b/2-.05,Math.round(w.s*20)/20));if(Math.abs(s-l/2)<.12)s=l/2;const nej=el().some(e=>e.k==='o'&&e.i!==i&&e.v===w.v.i&&Math.abs(e.s-s)<(e.b+b)/2+.02);return{v:w.v,s,nej};}
 /* ---------- tegn ---------- */
 const sti=(l,luk=1)=>{g.beginPath();l.forEach((p,i)=>{const[x,y]=W(p);i?g.lineTo(x,y):g.moveTo(x,y);});if(luk)g.closePath();},fyld=(l,c,a=1)=>{sti(l);g.globalAlpha=a;g.fillStyle=c;g.fill();g.globalAlpha=1;},kant=(l,c,w=1.5,luk=1)=>{sti(l,luk);g.strokeStyle=c;g.lineWidth=w;g.stroke();};
 const skilt=(x,y,s,c=INK,t='#fff')=>{g.font='700 13px Barlow,system-ui,sans-serif';const w=g.measureText(s).width+14;g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x-w/2,y-12,w,24,5):g.rect(x-w/2,y-12,w,24);g.fill();g.fillStyle=t;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+1);g.textBaseline='alphabetic';};
 const maalpaa=(a,b,c)=>{const A=W(a),B=W(b),l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.05)return;let nx=-(B[1]-A[1]),ny=B[0]-A[0];const n=Math.hypot(nx,ny)||1;nx/=n;ny/=n;if(ny>0||(ny===0&&nx>0)){nx=-nx;ny=-ny;}skilt((A[0]+B[0])/2+nx*24,(A[1]+B[1])/2+ny*20,o.m(l),c);};
 function draw(){const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!P)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);}g.setTransform(d,0,0,d,0,0);g.fillStyle='#f4f5f3';g.fillRect(0,0,w,h);
  const E=el(),U=under();
  if(U&&U.b){g.save();g.translate(ox+U.x*k,oy+U.z*k);g.rotate(U.r);const s=U.s*k;g.globalAlpha=U.a;g.imageSmoothingQuality='high';g.drawImage(U.b,-U.b.width/2*s,-U.b.height/2*s,U.b.width*s,U.b.height*s);g.restore();}
  /* gitter */
  for(const[s,c]of[[1,'rgba(28,34,38,.09)'],[5,'rgba(28,34,38,.17)']]){if(s*k<9)continue;g.beginPath();for(let x=ox%(s*k);x<w;x+=s*k){g.moveTo(Math.round(x)+.5,0);g.lineTo(Math.round(x)+.5,h);}for(let y=oy%(s*k);y<h;y+=s*k){g.moveTo(0,Math.round(y)+.5);g.lineTo(w,Math.round(y)+.5);}g.strokeStyle=c;g.lineWidth=1;g.stroke();}
  if(bund){g.setTransform(d*k,0,0,d*k,d*ox,d*oy);for(const l of bund.lag){if(l.fill){g.globalAlpha=(l.a||1)*.55;g.fillStyle=l.fill;g.fill(l.p,l.r||'nonzero');}if(l.stroke){g.strokeStyle=l.stroke;g.lineWidth=(l.w||1)/k;g.stroke(l.p);}g.globalAlpha=1;}g.setTransform(d,0,0,d,0,0);}
  else if(f)for(const e of P.et[f-1].el){if(e.k==='v')fyld(stribe(e.a,e.b,e.t),'#1c2226',.1);if(e.k==='t')kant(kasse(e.p,e.r,0,0,e.b,LOEB),'#9aa3a6',1.5);}
  /* rum med areal */
  const Rm=drag?drag.rum||[]:rum(E);for(const r of Rm)fyld(r.l,'#fff',U?.35:.9);
  for(const e of E)if(e.k==='t'){const l=kasse(e.p,e.r,0,0,e.b,LOEB);fyld(l,'#efe3d3');kant(l,INK,1.4);g.beginPath();for(let i=1;i<TRIN;i++){const z=LOEB/2-i*LOEB/TRIN,a=W(drej([-e.b/2,z],e.r,e.p)),b=W(drej([e.b/2,z],e.r,e.p));g.moveTo(...a);g.lineTo(...b);}g.lineWidth=1;g.strokeStyle='#8a7a63';g.stroke();const a=W(drej([0,LOEB/2-.2],e.r,e.p)),b=W(drej([0,-LOEB/2+.25],e.r,e.p)),t=Math.atan2(b[1]-a[1],b[0]-a[0]);g.beginPath();g.moveTo(...a);g.lineTo(...b);for(const s of[-1,1]){g.moveTo(...b);g.lineTo(b[0]-9*Math.cos(t+s*.5),b[1]-9*Math.sin(t+s*.5));}g.lineWidth=2;g.strokeStyle=INK;g.stroke();}
   else if(e.k==='m'){const m=MOEB[e.m];for(const[x,z,b,c]of m[2]){const l=kasse(e.p,e.r,x,z,b,c);fyld(l,m[3]?'#e3eef0':'#efe6d9');kant(l,'#6d6253',1.2);}}
  for(const e of E)if(e.k==='v'){const l=stribe(e.a,e.b,e.t,...ender(e,E));fyld(l,e.y?INK:'#6d777c');}
  for(const e of E)if(e.k==='o'){const v=find(e.v);if(!v)continue;tegnO(v,e.s,e.b,e.d,1);}
  for(const e of E)if(e.k==='s'){fyld(kasse(e.p,0,0,0,e.b,e.b),INK);}else if(e.k==='j'){kant(stribe(e.a,e.b,e.w),INK,1.4);kant([e.a,e.b],INK,1,0);}else if(e.k==='r')fyld(stribe(e.a,e.b,Math.max(e.d,2.5/k)),SF[e.tr],.85);else if(e.k==='l'){const[x,y]=W(e.p),r=Math.max(6,e.d*k/2);g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=3;g.strokeStyle=SF[e.tr];g.stroke();g.beginPath();g.moveTo(x-r*.6,y-r*.6);g.lineTo(x+r*.6,y+r*.6);g.moveTo(x+r*.6,y-r*.6);g.lineTo(x-r*.6,y+r*.6);g.lineWidth=1.5;g.stroke();}
  for(const r of Rm){if(Math.sqrt(r.ar)*k<56)continue;const c=midt(r.l),[x,y]=W(c);g.font='700 14px Barlow,system-ui,sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.9)';g.strokeText(o.m2(r.ar),x,y+5);g.fillStyle='#46515a';g.fillText(o.m2(r.ar),x,y+5);}
  /* det markerede */
  const s=sel!==null&&find(sel);if(s){for(const l of flader(s)){fyld(l,GUL,.45);kant(l,'#a88400',2);}if(s.k==='v'||s.k==='r'||s.k==='j')maalpaa(s.a,s.b);if(s.k==='o'){const v=find(s.v);if(v){const a=paaVaeg(v,s.s-s.b/2),b=paaVaeg(v,s.s+s.b/2);maalpaa(v.a,a,'#596369');maalpaa(b,v.b,'#596369');}}if(tool==='vaelg')for(const p of greb(s)){const[x,y]=W(p);g.beginPath();g.arc(x,y,touch?11:8,0,7);g.fillStyle=GUL;g.fill();g.lineWidth=2.5;g.strokeStyle=INK;g.stroke();}}
  /* det, der er ved at blive tegnet */
  if(mus&&!drag||A){const p=mus&&mus.p;if(A&&p){if(tool==='rum'){const l=[[A[0],A[1]],[p[0],A[1]],[p[0],p[1]],[A[0],p[1]]];fyld(l,GUL,.25);kant(l,INK,3);maalpaa(l[0],l[1]);maalpaa(l[1],l[2]);}else if(tool==='maal'){kant([A,p],'#b8301c',2.5,0);}else{const t=tool==='yder'?.35:tool==='skille'?.12:tool==='bjaelke'?.3:Math.max(LED[opt.tr].d,.05);fyld(stribe(A,p,t),tool==='led'?SF[opt.tr]:INK,.55);maalpaa(A,p);}}
   if(p&&(tool==='doer'||tool==='vindue')){const b=tool==='doer'?.9:1.2,a=aabning(mus.r,b);if(a&&!a.nej)tegnO(a.v,a.s,b,tool==='doer',.6);}
   else if(p&&tool==='trappe'){const l=kasse(p,opt.r||0,0,0,1,LOEB);fyld(l,GUL,.35);kant(l,INK,1.5);}else if(p&&tool==='moebel'){const m=MOEB[opt.m],l=kasse(p,opt.r||0,0,0,m[0],m[1]);fyld(l,GUL,.35);kant(l,INK,1.5);}else if(p&&tool==='soejle'){fyld(kasse(p,0,0,0,.3,.3),INK,.5);}
   else if(p&&tool!=='vaelg'&&tool!=='flytu'){if(akse){const a=W(akse),b=W(p);g.setLineDash([5,5]);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineWidth=1.2;g.strokeStyle='#1b5fd1';g.stroke();g.setLineDash([]);}const[x,y]=W(p);g.beginPath();g.arc(x,y,mus.h?8:5,0,7);g.fillStyle=mus.h?GUL:'#fff';g.fill();g.lineWidth=2;g.strokeStyle=INK;g.stroke();}}
  if(maal){kant(maal,'#b8301c',2.5,0);for(const p of maal){const[x,y]=W(p);g.beginPath();g.arc(x,y,6,0,7);g.fillStyle='#b8301c';g.fill();}}
  /* målestok */
  const st=[.5,1,2,5,10,20,50].find(s=>s*k>60)||50,p=o.pad(),x1=w-p[1]-14,y=h-p[2]-14;g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(x1-st*k,y-6);g.lineTo(x1-st*k,y);g.lineTo(x1,y);g.lineTo(x1,y-6);g.stroke();g.fillStyle=INK;g.font='700 13px Barlow,system-ui,sans-serif';g.textAlign='center';g.fillText(o.m(st,1),x1-st*k/2,y-9);}
 const ender=(e,E)=>[e.a,e.b].map(p=>E.some(w=>w!==e&&w.k==='v'&&[w.a,w.b].some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<.02))?e.t/2:0);
 const midt=l=>{let a=0,x=0,y=0;for(let i=0;i<l.length;i++){const p=l[i],q=l[(i+1)%l.length],c=p[0]*q[1]-q[0]*p[1];a+=c;x+=(p[0]+q[0])*c;y+=(p[1]+q[1])*c;}const c=[x/3/a,y/3/a];return indeni(c,l)?c:l[0].map((v,i)=>(v+l[1][i]+l[2][i])/3);};
 function tegnO(v,s,b,doer,al){const p=paaVaeg(v,s-b/2),q=paaVaeg(v,s+b/2);g.globalAlpha=al;fyld(stribe(p,q,v.t+.02),'#fff',al);g.globalAlpha=al;if(doer){const l=stribe(p,q,v.t),n=[(l[0][0]-l[3][0])/v.t,(l[0][1]-l[3][1])/v.t],c=W(p),e=W([p[0]+n[0]*b,p[1]+n[1]*b]),z=W(q),a0=Math.atan2(e[1]-c[1],e[0]-c[0]),a1=Math.atan2(z[1]-c[1],z[0]-c[0]);g.beginPath();g.moveTo(...e);g.lineTo(...c);g.lineWidth=2.5;g.strokeStyle='#9b6a35';g.stroke();let dl=a1-a0;while(dl>Math.PI)dl-=2*Math.PI;while(dl<-Math.PI)dl+=2*Math.PI;g.beginPath();g.arc(c[0],c[1],b*k,a0,a0+dl,dl<0);g.lineWidth=1.2;g.stroke();}else{kant(stribe(p,q,v.t),'#3f7e96',1.4);kant([p,q],'#3f7e96',2.5,0);}g.globalAlpha=1;}
 /* ---------- handlinger ---------- */
 const ny=e=>{e.i=P.n++;el().push(e);return e;},faerdig=()=>o.dirty();
 function linje(a,b){if(Math.hypot(a[0]-b[0],a[1]-b[1])<.1)return null;a=a.map(R1);b=b.map(R1);if(tool==='yder'||tool==='skille'){const y=tool==='yder'?1:0;if(findes(a,b)){return null;}return ny({k:'v',a,b,t:y?.35:.12,y});}if(tool==='bjaelke')return ny({k:'j',a,b,w:.3,h:.4});if(tool==='led')return ny({k:'r',tr:opt.tr,a,b,y:R1(H-LED[opt.tr].f),d:LED[opt.tr].d});}
 const findes=(a,b)=>el().some(e=>e.k==='v'&&til(a,e.a,e.b).d<.02&&til(b,e.a,e.b).d<.02);
 function rumtegn(a,b){if(Math.abs(a[0]-b[0])<.3||Math.abs(a[1]-b[1])<.3)return;const l=[[a[0],a[1]],[b[0],a[1]],[b[0],b[1]],[a[0],b[1]]].map(p=>p.map(R1)),y=opt.rumY;let n=0;for(let i=0;i<4;i++)if(!findes(l[i],l[(i+1)%4])){ny({k:'v',a:l[i],b:l[(i+1)%4],t:y?.35:.12,y});n++;}if(n)faerdig();}
 function tryk(p,r){/* ét tryk med det valgte værktøj */
  if(tool==='vaelg'){const e=ram(r);vaelg(e?e.i:null);return;}
  if(tool==='slet'){const e=ram(r);if(e)slet(e.i);return;}
  if(tool==='doer'||tool==='vindue'){const d=tool==='doer',b=d?.9:1.2,a=aabning(r,b);if(!a)return o.sig('vaeg');if(a.nej)return o.sig('plads');const e=ny({k:'o',v:a.v.i,s:R1(a.s),b,h:d?2.1:Math.max(.5,Math.min(1.2,H-1.2)),u:d?0:.9,d:d?1:0});sel=e.i;faerdig();return o.valgt();}
  if(tool==='trappe'||tool==='moebel'||tool==='soejle'){const e=ny(tool==='trappe'?{k:'t',p:p.map(R1),r:opt.r||0,b:1}:tool==='soejle'?{k:'s',p:p.map(R1),b:.3}:{k:'m',m:opt.m,p:p.map(R1),r:opt.r||0});sel=e.i;faerdig();return o.valgt();}
  if(tool==='led'&&opt.lod){const e=ny({k:'l',tr:opt.tr,p:p.map(R1),d:opt.tr==='vent'?.4:opt.tr==='el'?.25:.1});sel=e.i;faerdig();return o.valgt();}
  if(tool==='maal'){if(!A){A=p;maal=null;}else{maal=[A,p];A=null;o.maalt(Math.hypot(maal[0][0]-p[0],maal[0][1]-p[1]));}return;}
  if(tool==='flytu')return;
  if(!A){A=p;return;}
  if(tool==='rum'){rumtegn(A,p);A=null;return;}
  if(Math.hypot(A[0]-p[0],A[1]-p[1])<.1){A=null;return;}const e=linje(A,p);if(e)faerdig();A=p;const n=el().filter(w=>w!==e&&w.k===(e&&e.k)&&[w.a,w.b].some(z=>Math.hypot(z[0]-p[0],z[1]-p[1])<.02)).length;if(n&&tool!=='led')A=null;}
 function vaelg(i){sel=i;ask();o.valgt();}
 function slet(i=sel){const e=find(i);if(!e)return;P.et[f].el=el().filter(q=>q!==e&&!(e.k==='v'&&q.k==='o'&&q.v===e.i));sel=null;faerdig();o.valgt();}
 function drejE(){const e=find(sel);if(e&&'r'in e&&typeof e.r==='number'){e.r=(e.r+Math.PI/2)%(Math.PI*2);faerdig();}else{opt.r=((opt.r||0)+Math.PI/2)%(Math.PI*2);}ask();}
 /* ---------- mus og fingre ---------- */
 const zoom=(z,x,y)=>{const n=Math.min(400,Math.max(3,k*z));z=n/k;ox=x-(x-ox)*z;oy=y-(y-oy)*z;k=n;ask();};
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014),e.offsetX,e.offsetY);},{passive:false});/* ellers sluger telefonen det næste tryk efter et hurtigt træk */for(const n of['touchstart','touchmove'])cv.addEventListener(n,e=>e.cancelable&&e.preventDefault(),{passive:false});cv.addEventListener('contextmenu',e=>e.preventDefault());
 const XY=e=>[e.offsetX,e.offsetY],linjer=()=>['yder','skille','bjaelke','rum','maal'].includes(tool)||tool==='led'&&!opt.lod;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);touch=e.pointerType!=='mouse';pts.set(e.pointerId,XY(e));if(pts.size>1){if(drag&&drag.start){fortryd();}drag=null;mv=99;dn=null;mus=null;const[a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1]);return ask();}
  mv=0;const r=I(...XY(e));dn={r,knap:e.button,A0:A};if(e.button)return;
  if(tool==='vaelg'){const s=find(sel),gr=greb(s).findIndex(p=>Math.hypot(...W(p).map((v,i)=>v-XY(e)[i]))<(touch?24:13));if(gr>=0){drag={k:'ende',e:s,n:gr?'b':'a',fra:s[gr?'b':'a'].slice()};klar();return;}const h=ram(r);if(h&&h.i===sel){drag={k:'flyt',e:h,r};klar();}else if(h&&!touch){vaelg(h.i);drag={k:'flyt',e:h,r};klar();}}
  else if(tool==='flytu'&&under())drag={k:'under',r,x:under().x,z:under().z};
  else if(linjer()&&!A){const s=fang(r);dn.p=s.p;}});
 let foer=null;function klar(){foer=JSON.stringify(P);drag.start=1;drag.rum=rum(el());const e=drag.e;drag.o=JSON.parse(JSON.stringify(e));/* vægge i samme hjørne følger med */
  drag.med=[];if(e.k==='v'){for(const w of el())if(w!==e&&w.k==='v')for(const n of['a','b'])for(const m of drag.k==='ende'?[drag.n]:['a','b'])if(Math.hypot(w[n][0]-e[m][0],w[n][1]-e[m][1])<.02)drag.med.push([w,n,m]);}}
 function fortryd(){if(foer){const X=JSON.parse(foer);P.et=X.et;foer=null;}}
 cv.addEventListener('pointermove',e=>{const a=XY(e),r=I(...a),p=pts.get(e.pointerId);if(!p){if(e.pointerType==='mouse'){const s=fang(r,A&&tool!=='rum'?A:null);mus={p:s.p,h:s.h,r};mark(r);ask();}return;}
  const dx=a[0]-p[0],dy=a[1]-p[1];pts.set(e.pointerId,a);if(pts.size===2){const[u,v]=[...pts.values()],d=Math.hypot(u[0]-v[0],u[1]-v[1]);ox+=dx/2;oy+=dy/2;if(pd)zoom(d/pd,(u[0]+v[0])/2,(u[1]+v[1])/2);pd=d;ask();return;}
  mv+=Math.hypot(dx,dy);if(mv<(touch?9:4)||!dn)return;
  if(drag){flyt(r);ask();return;}
  if(dn.knap||tool==='vaelg'||tool==='slet'||!linjer()&&!touch){ox+=dx;oy+=dy;ask();return;}
  if(linjer()){if(!A)A=dn.p||fang(dn.r).p;const s=fang(r,tool==='rum'?null:A);mus={p:s.p,h:s.h,r};dn.traek=1;ask();return;}
  const s=fang(r);mus={p:s.p,h:s.h,r};ask();});
 function flyt(r){const D=drag,e=D.e;if(D.k==='under'){const U=under();U.x=D.x+r[0]-D.r[0];U.z=D.z+r[1]-D.r[1];return;}D.ny=1;
  if(D.k==='ende'){const an=e[D.n==='a'?'b':'a'],s=fang(r,an,[e.i,...D.med.map(m=>m[0].i)]);e[D.n]=s.p.map(R1);for(const[w,n]of D.med)w[n]=e[D.n].slice();mus={p:s.p,h:s.h,r};return;}
  const dx=r[0]-D.r[0],dz=r[1]-D.r[1],st=.05,G=x=>Math.round(x/st)*st;
  if(e.k==='v'||e.k==='j'||e.k==='r'){let u=[dx,dz];if(e.k==='v'&&D.med.length){const l=laengde(D.o)||1,n=[-(D.o.b[1]-D.o.a[1])/l,(D.o.b[0]-D.o.a[0])/l],s=G(dx*n[0]+dz*n[1]);u=[n[0]*s,n[1]*s];}else u=u.map(G);for(const n of['a','b'])e[n]=[R1(D.o[n][0]+u[0]),R1(D.o[n][1]+u[1])];for(const[w,n,m]of D.med)w[n]=e[m].slice();}
  else if(e.k==='o'){const a=aabning(r,e.b,e.i);if(a&&!a.nej){e.v=a.v.i;e.s=R1(a.s);}}
  else{const s=e.k==='s'||e.k==='l'?fang([D.o.p[0]+dx,D.o.p[1]+dz],null,[e.i]).p:[G(D.o.p[0]+dx),G(D.o.p[1]+dz)];e.p=s.map(R1);}}
 const slut=e=>{if(!pts.delete(e.pointerId))return;const up=e.type==='pointerup',r=I(...XY(e));if(pts.size){pd=0;return;}const d=dn;dn=null;
  if(drag){const D=drag;drag=null;if(D.ny){if(!up)fortryd();rens();faerdig();}else if(D.k==='under'&&up)faerdig();else if(up&&D.e&&mv<(touch?9:4)&&D.e.i!==sel)vaelg(D.e.i);foer=null;ask();return;}
  if(!d||!up||d.knap){if(!up)A=d?d.A0:A;ask();return;}
  if(d.traek){const p=mus.p;if(tool==='rum')rumtegn(A,p);else if(tool==='maal'){tryk(p,r);mus=null;return ask();}else if(linje(A,p))faerdig();A=null;if(touch)mus=null;return ask();}
  if(mv>=(touch?9:4)&&(tool==='vaelg'||tool==='slet'||!touch))return ask();
  const s=fang(r,A&&tool!=='rum'?A:null);if(touch)mus=linjer()&&!A?{p:s.p,h:s.h,r}:null;tryk(s.p,r);ask();};
 cv.addEventListener('pointerup',slut);cv.addEventListener('pointercancel',slut);cv.addEventListener('pointerleave',()=>{if(!pts.size){mus=null;ask();}});
 function rens(){/* åbninger, der ikke længere kan være i væggen */for(const e of el())if(e.k==='o'){const v=find(e.v);if(!v)continue;const l=laengde(v);e.b=Math.min(e.b,Math.max(.4,R1(l-.1)));e.s=R1(Math.max(e.b/2+.05,Math.min(l-e.b/2-.05,e.s)));}P.et[f].el=el().filter(e=>e.k!=='v'||laengde(e)>.05);P.et[f].el=el().filter(e=>e.k!=='o'||find(e.v));}
 const mark=r=>{let c='crosshair';if(tool==='vaelg'){const s=find(sel);c=greb(s).some(p=>Math.hypot(p[0]-r[0],p[1]-r[1])*k<13)?'grab':ram(r)?'move':'default';}else if(tool==='flytu')c='move';else if(tool==='slet')c=ram(r)?'pointer':'default';cv.style.cursor=c;};
 function fit(){if(!P)return;const B=[1/0,-1/0,1/0,-1/0],G=(x,z)=>{B[0]=Math.min(B[0],x);B[1]=Math.max(B[1],x);B[2]=Math.min(B[2],z);B[3]=Math.max(B[3],z);};for(const e of P.et)for(const q of e.el)if(q.k!=='o'){if(q.a){G(...q.a);G(...q.b);}else G(...q.p);}if(bund){G(bund.b[0],bund.b[2]);G(bund.b[1],bund.b[3]);}const U=under();if(U&&U.b){const w=U.b.width*U.s/2,h=U.b.height*U.s/2,t=Math.abs(Math.sin(U.r))>.5;G(U.x-(t?h:w),U.z-(t?w:h));G(U.x+(t?h:w),U.z+(t?w:h));}if(!(B[0]<=B[1]))B.splice(0,4,-7,7,-5,5);const p=o.pad(),w=cv.clientWidth-p[1]-p[3],h=cv.clientHeight-p[0]-p[2],bw=Math.max(4,B[1]-B[0]),bh=Math.max(4,B[3]-B[2]);k=Math.min(400,Math.max(3,Math.min(w/bw,h/bh)*.86));ox=p[3]+w/2-(B[0]+B[1])/2*k;oy=p[0]+h/2-(B[2]+B[3])/2*k;ask();}
 new ResizeObserver(()=>ask()).observe(cv);
 return{opt,fit,draw,ask,slet,drej:drejE,rens,vaelg,zoom:z=>{const p=o.pad();zoom(z,p[3]+(cv.clientWidth-p[1]-p[3])/2,p[0]+(cv.clientHeight-p[0]-p[2])/2);},
  saet(p,e,b,h){const samme=p===P&&e===f;P=p;f=e;bund=b;H=h;if(!samme){A=null;maal=null;mus=null;drag=null;}if(sel!==null&&!find(sel))sel=null;ask();},
  vis(v){on=v;cv.hidden=!v;if(v)ask();},tool(t){tool=t;A=null;maal=null;mus=null;if(t!=='vaelg')sel=null;cv.style.cursor=t==='vaelg'?'default':'crosshair';ask();},get t(){return tool;},get sel(){return sel===null||!P?null:find(sel)||null;},set sel(i){sel=i;ask();},
  esc(){if(A||maal){A=null;maal=null;ask();return true;}if(sel!==null){vaelg(null);return true;}return false;},get maal(){return maal;},maalSlut(){maal=null;A=null;ask();},W,get k(){return k;}};}

/* ---------- tegning lagt under: billede, PDF eller DXF ---------- */
const lerred=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;};
export async function billede(fil){const b=await createImageBitmap(fil,{imageOrientation:'from-image'}),s=Math.min(1,2600/Math.max(b.width,b.height)),c=lerred(b.width*s,b.height*s),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);b.close();return{b:c,s:20/c.width};}
let pdfjs=null;export async function pdf(fil){if(!pdfjs){pdfjs=await import('/lib/pdf410.js');pdfjs.GlobalWorkerOptions.workerSrc=new URL('/lib/pdf410.worker.js',import.meta.url).href;}const d=await pdfjs.getDocument({data:new Uint8Array(await fil.arrayBuffer()),isEvalSupported:false}).promise;return d;}
/* side n i målestok 1:maal. 1 punkt er 1/72 tomme på papiret */
export async function pdfSide(d,n,maal){const p=await d.getPage(n),v=p.getViewport({scale:1}),z=Math.min(4,3200/Math.max(v.width,v.height)),q=p.getViewport({scale:z}),c=lerred(q.width,q.height),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await p.render({canvasContext:g,viewport:q}).promise;return{b:c,s:.0254/72*maal/z,pz:z};}
/* DXF: linjer, polylinjer, cirkler og buer. Enheden står i filen; ellers gættes mm eller m */
export function dxf(txt){const r=txt.split(/\r\n|\r|\n/),S=[],par=[];for(let i=0;i+1<r.length;i+=2)par.push([+r[i].trim(),r[i+1].trim()]);let en=0,iE=false,blok=false;for(let i=0;i<par.length;i++)if(par[i][1]==='$INSUNITS'&&par[i+1])en=+par[i+1][1];
 const flush=e=>{if(!e)return;const x=e.x,y=e.y;if(e.t==='LINE'&&x.length>0&&e.x1!==undefined)S.push([[x[0],y[0]],[e.x1,e.y1]]);else if(e.t==='LWPOLYLINE'||e.t==='POLYLINE'){const l=x.map((v,i)=>[v,y[i]]);if(e.f&1&&l.length>2)l.push(l[0]);if(l.length>1)S.push(l);}else if((e.t==='CIRCLE'||e.t==='ARC')&&e.r){const a=e.t==='ARC'?e.a0*Math.PI/180:0;let b=e.t==='ARC'?e.a1*Math.PI/180:Math.PI*2;if(b<a)b+=Math.PI*2;const l=[];for(let i=0;i<=24;i++){const w=a+(b-a)*i/24;l.push([x[0]+e.r*Math.cos(w),y[0]+e.r*Math.sin(w)]);}S.push(l);}};
 let e=null,pl=null;for(const[c,v]of par){if(c===0){if(v==='VERTEX'&&pl){flush(null);e={t:'VERTEX',x:[],y:[]};continue;}if(e&&e.t==='VERTEX'&&pl){pl.x.push(...e.x);pl.y.push(...e.y);}if(v==='SEQEND'&&pl){flush(pl);pl=null;e=null;continue;}if(e&&e!==pl&&e.t!=='VERTEX'&&iE)flush(e);e=null;if(v==='SECTION'||v==='ENDSEC')iE=false;else if(iE&&['LINE','LWPOLYLINE','POLYLINE','CIRCLE','ARC'].includes(v)){e={t:v,x:[],y:[],f:0};if(v==='POLYLINE')pl=e;}continue;}
  if(c===2&&v==='ENTITIES'){iE=true;continue;}if(!e)continue;const n=parseFloat(v);if(c===10&&!(e===pl))e.x.push(n);else if(c===20&&!(e===pl))e.y.push(n);else if(c===11)e.x1=n;else if(c===21)e.y1=n;else if(c===40)e.r=n;else if(c===50)e.a0=n;else if(c===51)e.a1=n;else if(c===70)e.f=n|0;}
 if(e&&iE)flush(e);const alle=S.filter(l=>l.every(p=>isFinite(p[0])&&isFinite(p[1])));if(!alle.length)return null;const B=[1/0,-1/0,1/0,-1/0];for(const l of alle)for(const p of l){B[0]=Math.min(B[0],p[0]);B[1]=Math.max(B[1],p[0]);B[2]=Math.min(B[2],p[1]);B[3]=Math.max(B[3],p[1]);}
 const w=B[1]-B[0]||1,h=B[3]-B[2]||1,m={1:.0254,2:.3048,4:.001,5:.01,6:1}[en]||(Math.max(w,h)>500?.001:1),z=3000/Math.max(w,h),c=lerred(w*z+40,h*z+40),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#26323a';g.lineWidth=2;g.beginPath();for(const l of alle)l.forEach((p,i)=>{const x=(p[0]-B[0])*z+20,y=(B[3]-p[1])*z+20;i?g.lineTo(x,y):g.moveTo(x,y);});g.stroke();return{b:c,s:m/z};}
