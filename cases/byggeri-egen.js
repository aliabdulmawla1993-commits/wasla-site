/* Brugerens egen bygning: et lille projekt (vægge, døre, trapper, møbler, ledninger) bliver til bygningsdele.
   Projekt: {v:1,navn,tag,farve,n,skjul:[],et:[{h,el:[]}]}. Mål i meter, planen er (x,z), y er op.
   el: v væg {a,b,t,y} · o åbning {v,s,b,h,u,d} · t trappe {p,r,b} · s søjle {p,b} · j bjælke {a,b,w,h} · m møbel {m,p,r} · r ledning {tr,a,b,y,d} · l lodret ledning {tr,p,d} */
import {Net,finish,cutY} from './byggeri-regn.js?v=1';
const h=x=>[(x>>16&255)/255,(x>>8&255)/255,(x&255)/255];
const F={beton:h(0xc3c1ba),hvid:h(0xf3f0ea),glas:h(0x9fc3d0),trae:h(0xc79b69),seng:h(0xe8ddcf),sofa:h(0x3f6b74),tag:h(0x5b5f63),moerk:h(0x3b4147)},SF={vand:h(0x2277d8),vent:h(0x35b6a4),el:h(0xf0a51e),spr:h(0xe2352b)};
export const DAEK=.22,FARVER=['#b9654a','#d9c7a0','#e9e6df','#6b7f88','#3f4a50','#9aa886'];
/* møbler: [bredde, dybde, dele[x,z,b,d,y0,y1,farve]] set oppefra, midten er (0,0) */
export const MOEB={seng:[1.8,2.1,[[0,0,1.8,2.1,0,.5,'seng'],[0,-.98,1.8,.12,.5,1,'trae']]],enkelt:[.95,2.05,[[0,0,.95,2.05,0,.5,'seng'],[0,-.96,.95,.1,.5,.9,'trae']]],sofa:[2.2,.9,[[0,.1,2.2,.7,0,.42,'sofa'],[0,-.35,2.2,.2,0,.8,'sofa']]],bord:[1.8,1.9,[[0,0,1.8,.9,.7,.75,'trae'],[-.5,-.7,.45,.45,0,.46,'moerk'],[.5,-.7,.45,.45,0,.46,'moerk'],[-.5,.7,.45,.45,0,.46,'moerk'],[.5,.7,.45,.45,0,.46,'moerk']]],skriv:[1.6,1.4,[[0,-.3,1.6,.8,.7,.74,'trae'],[0,.4,.5,.5,0,.48,'sofa']]],
 koekken:[2.4,.6,[[0,0,2.4,.6,0,.9,'hvid'],[0,0,2.4,.62,.9,.94,'moerk']]],skab:[1.2,.6,[[0,0,1.2,.6,0,2.1,'hvid']]],toilet:[.4,.65,[[0,.05,.38,.55,0,.42,'hvid'],[0,-.26,.4,.14,0,.85,'hvid']],1],vask:[.6,.5,[[0,0,.6,.5,.7,.87,'hvid']],1],bruser:[.9,.9,[[0,0,.9,.9,0,.06,'hvid']],1]};
export const LED={vent:{d:.3,f:.25,cls:'IfcDuctSegment',nm:'Kanal',pre:'RIGIDSEGMENT'},el:{d:.2,f:.49,cls:'IfcCableCarrierSegment',nm:'Kabelbakke',pre:'CABLETRAYSEGMENT'},spr:{d:.05,f:.62,cls:'IfcPipeSegment',nm:'Sprinklerrør',pre:'RIGIDSEGMENT'},vand:{d:.05,f:.76,cls:'IfcPipeSegment',nm:'Vandrør',pre:'RIGIDSEGMENT'}};
export const TRIN=16,LOEB=4.2;
export const nyt=(navn='')=>({v:1,navn,tag:'flad',farve:FARVER[0],n:1,skjul:[],et:[{h:3,el:[]}]});
export const tom=P=>!P.skjul.length&&P.et.every(e=>!e.el.length);

/* ---------- plangeometri ---------- */
const near=(p,q,d=.02)=>Math.abs(p[0]-q[0])<d&&Math.abs(p[1]-q[1])<d;
export const laengde=v=>Math.hypot(v.b[0]-v.a[0],v.b[1]-v.a[1]);
export const paaVaeg=(v,s)=>{const l=laengde(v)||1;return[v.a[0]+(v.b[0]-v.a[0])*s/l,v.a[1]+(v.b[1]-v.a[1])*s/l];};
/* afstand fra punkt til linjestykke og hvor langt henne */
export function til(p,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1e-9,s=Math.max(0,Math.min(l,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l)),q=[a[0]+dx*s/l,a[1]+dz*s/l];return{d:Math.hypot(p[0]-q[0],p[1]-q[1]),s,q};}
export function stribe(a,b,t,e0=0,e1=0){const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-9,ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l,nx=-uz*t/2,nz=ux*t/2,A=[a[0]-ux*e0,a[1]-uz*e0],B=[b[0]+ux*e1,b[1]+uz*e1];return[[A[0]+nx,A[1]+nz],[B[0]+nx,B[1]+nz],[B[0]-nx,B[1]-nz],[A[0]-nx,A[1]-nz]];}
export const drej=(p,r,q)=>{const c=Math.cos(r),s=Math.sin(r);return[q[0]+p[0]*c-p[1]*s,q[1]+p[0]*s+p[1]*c];};
export const kasse=(p,r,x,z,b,d)=>[[x-b/2,z-d/2],[x+b/2,z-d/2],[x+b/2,z+d/2],[x-b/2,z+d/2]].map(q=>drej(q,r,p));
export const areal=l=>{let s=0;for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length];s+=a[0]*b[1]-b[0]*a[1];}return s/2;};
export function indeni(p,l){let c=false;for(let i=0,j=l.length-1;i<l.length;j=i++){const a=l[i],b=l[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
/* alle lukkede felter i et net af vægge. ude: felter udefra (omrids), inde: rum. Hver kant husker vægtykkelsen */
export function felter(vaegge){const N=[],node=p=>{let i=N.findIndex(q=>near(p,q));if(i<0){i=N.length;N.push([p[0],p[1]]);}return i;},K=new Map();
 const pts=vaegge.map(v=>[v.a,v.b]);for(const v of vaegge){const l=laengde(v);if(l<.05)continue;const s=[0,l];for(let j=0;j<vaegge.length;j++){const w=vaegge[j];if(w===v)continue;for(const p of pts[j]){const q=til(p,v.a,v.b);if(q.d<.03)s.push(q.s);}
   const d1=[v.b[0]-v.a[0],v.b[1]-v.a[1]],d2=[w.b[0]-w.a[0],w.b[1]-w.a[1]],k=d1[0]*d2[1]-d1[1]*d2[0];if(Math.abs(k)>1e-6){const u=((w.a[0]-v.a[0])*d2[1]-(w.a[1]-v.a[1])*d2[0])/k,o=((w.a[0]-v.a[0])*d1[1]-(w.a[1]-v.a[1])*d1[0])/k;if(u>0&&u<1&&o>0&&o<1)s.push(u*l);}}
  s.sort((a,b)=>a-b);let f=node(paaVaeg(v,s[0]));for(let i=1;i<s.length;i++){if(s[i]-s[i-1]<.02)continue;const g=node(paaVaeg(v,s[i]));if(g!==f){K.set(f+','+g,v.t);K.set(g+','+f,v.t);}f=g;}}
 const A=N.map(()=>new Set());for(const k of K.keys()){const[a,b]=k.split(',').map(Number);A[a].add(b);}
 for(let go=true;go;){go=false;A.forEach((s,i)=>{if(s.size===1){const j=[...s][0];s.clear();A[j].delete(i);go=true;}});}
 const S=A.map((s,i)=>[...s].sort((p,q)=>Math.atan2(N[p][1]-N[i][1],N[p][0]-N[i][0])-Math.atan2(N[q][1]-N[i][1],N[q][0]-N[i][0]))),set=new Set(),ude=[],inde=[];
 for(let i=0;i<N.length;i++)for(const j of S[i]){if(set.has(i+','+j))continue;const l=[],t=[];let a=i,b=j;for(let n=0;n<4000&&!set.has(a+','+b);n++){set.add(a+','+b);l.push(N[a]);t.push(K.get(a+','+b));const s=S[b],c=s[(s.indexOf(a)-1+s.length)%s.length];a=b;b=c;}
  const ar=areal(l);if(Math.abs(ar)<.05)continue;(ar>0?inde:ude).push({l,t,ar:Math.abs(ar)});}
 for(const o of ude){o.l.reverse();o.t.reverse();o.t.push(o.t.shift());}
 return{ude,inde};}
/* skub hver kant udad (d>0) eller indad; l skal have positivt areal */
export function skub(l,d){const n=l.length,o=[];const D=i=>typeof d==='number'?d:d[i];for(let i=0;i<n;i++){const p=l[(i-1+n)%n],q=l[i],r=l[(i+1)%n],e=(a,b,k)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-9,u=[(b[0]-a[0])/L,(b[1]-a[1])/L];return{u,p:[a[0]+u[1]*k,a[1]-u[0]*k]};},A=e(p,q,D((i-1+n)%n)),B=e(q,r,D(i)),k=A.u[0]*B.u[1]-A.u[1]*B.u[0];
  if(Math.abs(k)<1e-4){o.push([q[0]+B.u[1]*D(i),q[1]-B.u[0]*D(i)]);continue;}const s=((B.p[0]-A.p[0])*B.u[1]-(B.p[1]-A.p[1])*B.u[0])/k;o.push([A.p[0]+A.u[0]*s,A.p[1]+A.u[1]*s]);}return o;}
const ret=l=>l.filter((p,i)=>{const a=l[(i-1+l.length)%l.length],b=l[(i+1)%l.length];return Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))>1e-3;});
export const omrids=el=>felter(el.filter(e=>e.k==='v'&&e.y)).ude.map(o=>({...o,l:o.l}));
export const rum=el=>felter(el.filter(e=>e.k==='v')).inde.map(r=>{const l=skub(r.l,r.t.map(x=>-x/2));return{l,ar:Math.abs(areal(l))};}).filter(r=>r.ar>.4);

/* ---------- højder ---------- */
export function etager(P,base){if(base)return base.st.map((s,i)=>{const g=cutY(base,i)-1.2,n=base.st[i+1],y=Number.isFinite(g)?g:s.y;return{y,ys:y,yt:n?Math.max(y+2,n.y):y+2.6};});let y=0;return P.et.map(e=>{const r={y,ys:y+DAEK,yt:y+e.h};y+=e.h;return r;});}

/* ---------- byg modellen ---------- */
/* tri(kontur,huller) giver trekanter som indeks i alle punkter efter hinanden */
export function bygEgen(P,base,tri){const N=new Net(),items=[],H=etager(P,base);
 const start=(cls,tr,st,nm,c,o)=>{const it={cls,tr,st,nm,c,...o};delete it.src;items.push(it);N.start({cls,nm,tr,st,len:o.len||0,src:o.src});return it;};
 const flade=(cls,tr,st,nm,c,pts,y0,y1,o={})=>{const hul=o.hul||[],v=[],f=[],alle=[pts,...hul],n=alle.reduce((a,l)=>a+l.length,0),flat=alle.flat();for(const y of[y0,y1])for(const p of flat)v.push(p[0],y,p[1]);
  const T=pts.length===4&&!hul.length?[[0,1,2],[0,2,3]]:tri(pts,hul);for(const[a,b,k]of T){const s=(flat[b][0]-flat[a][0])*(flat[k][1]-flat[a][1])-(flat[b][1]-flat[a][1])*(flat[k][0]-flat[a][0]);s<0?f.push(n+a,n+b,n+k,a,k,b):f.push(n+a,n+k,n+b,a,b,k);}
  let at=0;alle.forEach((l,q)=>{const pos=areal(l)>0!==q>0;for(let i=0;i<l.length;i++){const a=at+i,b=at+(i+1)%l.length;pos?f.push(a,n+b,b,a,n+a,n+b):f.push(a,b,n+b,a,n+b,n+a);}at+=l.length;});
  const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);start(cls,tr,st,nm,c,{...o,g:'q',pts,hul,b:[Math.min(...xs),Math.max(...xs),y0,y1,Math.min(...zs),Math.max(...zs)]});N.raw(v,f,c,o.a);N.stop();};
 const net=(cls,tr,st,nm,c,v,f,o={})=>{start(cls,tr,st,nm,c,{...o,g:'m',v,f});N.raw(v,f,c,o.a);N.stop();};
 /* stang mellem to punkter i rummet */
 const roer=(cls,tr,st,nm,c,a,b,d,o)=>{const n=10,D=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...D)||1e-9,u=D.map(x=>x/l),q=Math.abs(u[1])>.9?[1,0,0]:[0,1,0],X=(p,r)=>[p[1]*r[2]-p[2]*r[1],p[2]*r[0]-p[0]*r[2],p[0]*r[1]-p[1]*r[0]];let e=X(u,q);const k=Math.hypot(...e);e=e.map(x=>x/k);const g=X(u,e),v=[],f=[];
  for(const p of[a,b])for(let i=0;i<n;i++){const w=i/n*Math.PI*2,C=Math.cos(w)*d/2,S=Math.sin(w)*d/2;v.push(p[0]+e[0]*C+g[0]*S,p[1]+e[1]*C+g[1]*S,p[2]+e[2]*C+g[2]*S);}for(let i=0;i<n;i++){const j=(i+1)%n;f.push(i,j,n+j,i,n+j,n+i);if(i>1)f.push(0,i,i-1,n,n+i-1,n+i);}net(cls,tr,st,nm,c,v,f,{...o,len:l});};
 const FC=h(parseInt((P.farve||FARVER[0]).slice(1),16)),O=P.et.map(e=>base?[]:omrids(e.el));
 P.et.forEach((E,f)=>{const L=H[f];if(!L)return;const V=E.el.filter(e=>e.k==='v');
  /* gulv: etagens eget omrids og taget over etagen nedenunder. Trapper nedefra skærer hul */
  if(!base){const hul=f?P.et[f-1].el.filter(e=>e.k==='t').map(e=>kasse(e.p,e.r,0,0,e.b+.1,LOEB+.1)):[],lag=[...O[f],...(f?O[f-1].filter(o=>!O[f].some(q=>Math.abs(q.ar-o.ar)<.05&&near(q.l[0],o.l[0],.05)||q.ar===o.ar)):[])];
   for(const o of lag){const l=ret(o.l);if(l.length<3)continue;const i=skub(l,-.02);flade('IfcSlab','bet',f,f?'Dæk':'Terrændæk',F.beton,i,L.y,L.ys,{hul:hul.filter(q=>q.every(p=>indeni(p,i))),pre:f?'FLOOR':'BASESLAB'});}}
  for(const e of E.el){const src=f+':'+e.i;
   if(e.k==='v'){const l=laengde(e);if(l<.05)continue;const deler=p=>V.some(w=>w!==e&&(near(w.a,p)||near(w.b,p))),x0=deler(e.a)?e.t/2:0,x1=deler(e.b)?e.t/2:0,y0=e.y?L.y:L.ys,yt=L.yt,cls='IfcWall',tr=e.y?'bet':'ind',c=e.y?FC:F.hvid,nm=e.y?'Ydervæg':'Skillevæg',o={src,pre:e.y?'SOLIDWALL':'PARTITIONING'};
    const hul=E.el.filter(q=>q.k==='o'&&q.v===e.i).map(q=>({q,s0:Math.max(0,q.s-q.b/2),s1:Math.min(l,q.s+q.b/2)})).filter(q=>q.s1>q.s0+.05).sort((a,b)=>a.s0-b.s0);let at=-x0;
    const del=(s0,s1,a,b)=>{if(s1-s0<.005||b-a<.005)return;const p=k=>[e.a[0]+(e.b[0]-e.a[0])*k/l,e.a[1]+(e.b[1]-e.a[1])*k/l];flade(cls,tr,f,nm,c,stribe(p(s0),p(s1),e.t),a,b,o);};
    for(const{q,s0,s1}of hul){if(s0<at)continue;const lo=q.d?L.ys:Math.min(L.ys+q.u,yt-.3),hi=Math.min(yt-.05,lo+q.h);del(at,s0,y0,yt);del(s0,s1,y0,lo);del(s0,s1,hi,yt);const a=paaVaeg(e,s0),b=paaVaeg(e,s1),s2='o'+src;
     if(q.d)flade('IfcDoor','fac',f,'Dør',F.trae,stribe(a,b,.06),lo,hi,{src:f+':'+q.i});else flade('IfcWindow','fac',f,'Vindue',F.glas,stribe(a,b,.05),lo,hi,{a:.5,src:f+':'+q.i});at=s1;}
    del(at,l+x1,y0,yt);}
   else if(e.k==='s')flade('IfcColumn','bet',f,'Søjle',F.beton,kasse(e.p,0,0,0,e.b,e.b),L.ys,L.yt,{src,pre:'COLUMN'});
   else if(e.k==='j')flade('IfcBeam','bet',f,'Bjælke',F.beton,stribe(e.a,e.b,e.w),L.yt-e.h,L.yt,{src,pre:'BEAM',len:laengde(e)});
   else if(e.k==='t'){const op=(base?L.yt+DAEK:L.yt+DAEK)-L.ys,s=op/TRIN,d=LOEB/TRIN;for(let i=0;i<TRIN;i++)flade('IfcStairFlight','bet',f,'Trappe',F.trae,kasse(e.p,e.r,0,LOEB/2-(i+.5)*d,e.b,d+.01),L.ys+Math.max(0,(i-1)*s),L.ys+(i+1)*s,{src});}
   else if(e.k==='m'){const m=MOEB[e.m];if(m)for(const[x,z,b,d,y0,y1,c]of m[2])flade(m[3]?'IfcSanitaryTerminal':'IfcFurniture',m[3]?'vand':'ind',f,NAVNE[e.m],F[c],kasse(e.p,e.r,x,z,b,d),L.ys+y0,L.ys+y1,{src});}
   else if(e.k==='r'){const q=LED[e.tr],y=Math.min(L.ys+e.y,L.yt-.03),l=laengde(e);if(l<.02)continue;if(e.tr==='vent'||e.tr==='el'){const hh=e.tr==='el'?.06:Math.max(.1,e.d*.8);flade(q.cls,e.tr,f,q.nm,SF[e.tr],stribe(e.a,e.b,e.d,e.d/2,e.d/2),y-hh/2,y+hh/2,{src,pre:q.pre,len:l});}else roer(q.cls,e.tr,f,q.nm,SF[e.tr],[e.a[0],y,e.a[1]],[e.b[0],y,e.b[1]],e.d,{src,pre:q.pre});}
   else if(e.k==='l'){const q=LED[e.tr];if(e.tr==='vent'||e.tr==='el')flade(q.cls,e.tr,f,q.nm,SF[e.tr],kasse(e.p,0,0,0,e.d,e.tr==='el'?.06:e.d),L.y,L.yt,{src,pre:q.pre,len:L.yt-L.y});else roer(q.cls,e.tr,f,q.nm,SF[e.tr],[e.p[0],L.y,e.p[1]],[e.p[0],L.yt,e.p[1]],e.d,{src,pre:q.pre});}}});
 /* tag */
 if(!base){const f=P.et.length-1,top=H[f].yt;for(const o of O[f]){const l=ret(o.l);if(l.length<3)continue;const sad=P.tag==='sadel'&&l.length===4&&[0,1].every(i=>{const a=l[i],b=l[i+1],c=l[(i+2)%4];return Math.abs((b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]))<.02*o.ar;});
   if(P.tag==='ingen')continue;if(!sad){flade('IfcRoof','bet',f,'Tag',F.beton,skub(l,.2),top,top+.3,{pre:'FLAT_ROOF'});continue;}
   flade('IfcSlab','bet',f,'Loft',F.trae,skub(l,-.02),top,top+.2,{pre:'ROOF'});
   const lg=i=>Math.hypot(l[(i+1)%4][0]-l[i][0],l[(i+1)%4][1]-l[i][1]),i0=lg(0)>=lg(1)?0:1,X=lg(i0)/2,Z=lg(1-i0)/2+.17,r=Math.atan2(l[(i0+1)%4][1]-l[i0][1],l[(i0+1)%4][0]-l[i0][0]),c=[(l[0][0]+l[2][0])/2,(l[0][1]+l[2][1])/2],k=.7,rk=Z*k,u=.5,th=.28;
   const prisme=(pr,x0,x1,cls,nm,col,o)=>{const n=pr.length,v=[],g=[];for(const x of[x0,x1])for(const p of pr){const w=drej([x,p[0]],r,c);v.push(w[0],p[1],w[1]);}const w=areal(pr)>0,T=(a,b,d)=>w?g.push(a,b,d):g.push(a,d,b);for(let i=1;i<n-1;i++){T(0,i,i+1);T(n,n+i+1,n+i);}for(let i=0;i<n;i++){const j=(i+1)%n;T(i,n+i,n+j);T(i,n+j,j);}net(cls,'bet',f,nm,col,v,g,o);};
   for(const s of[-1,1])prisme([[0,top+rk],[s*(Z+u),top-u*k],[s*(Z+u),top-u*k+th],[0,top+rk+th]],-X-.55,X+.55,'IfcRoof','Tagflade',F.tag,{pre:'GABLE_ROOF'});for(const s of[-1,1])prisme([[-Z,top],[Z,top],[0,top+rk]],s*X-.17,s*X+.17,'IfcWall','Gavl',FC,{pre:'SOLIDWALL'});}}
 if(!items.length&&!base){N.start({cls:'IfcSite',nm:'Grund',tr:'jord',st:0});N.box([-8,8,-.1,-.05,-6,6],F.beton);N.stop();}
 const st=base?base.st:P.et.map((_,f)=>({n:f?`${f}. sal`:'Stuen',f,y:H[f].y})),M=N.done(P.navn||'Bygning',st);M.items=items;if(!base)return M;
 return saml(base,M,new Set(P.skjul));}
const NAVNE={seng:'Dobbeltseng',enkelt:'Enkeltseng',sofa:'Sofa',bord:'Spisebord',skriv:'Skrivebord',koekken:'Køkken',skab:'Skab',toilet:'Toilet',vask:'Håndvask',bruser:'Bruser'};

/* læg det tegnede oven i en eksisterende bygning, uden de dele der er slettet */
function saml(A,B,ud){const el=[],part=[],nr=new Map();A.el.forEach((e,i)=>{if(ud.has(i))return;nr.set(i,el.length);el.push({...e,nr:i});});for(const p of A.part)if(nr.has(p.e))part.push({...p,e:nr.get(p.e)});
 const n=A.idx.length,k=A.pos.length/3,m=el.length;for(const e of B.el)el.push({...e,i0:e.i0+n,i1:e.i1+n});for(const p of B.part)part.push({...p,e:p.e+m,i0:p.i0+n,i1:p.i1+n});
 const pos=new Float32Array(A.pos.length+B.pos.length),idx=new Uint32Array(n+B.idx.length);pos.set(A.pos);pos.set(B.pos,A.pos.length);idx.set(A.idx);for(let i=0;i<B.idx.length;i++)idx[n+i]=B.idx[i]+k;
 const M={name:A.name,st:A.st,el,part,pos,idx};M.items=A.items?[...A.items.filter((_,i)=>!ud.has(i)),...B.items]:null;M.nye=B.items;M.fra=m;return M;}
/* bygningsdele fra en åbnet fil som trekantsnet, så det hele kan gemmes igen */
export function tilItems(M){if(M.items)return M.items;const c=new Map();for(const p of M.part)if(!c.has(p.e))c.set(p.e,p);const o=[];M.el.forEach((e,i)=>{if(e.i1<=e.i0)return;if(M.fra!==undefined&&i>=M.fra)return;const v=[],f=[],at=new Map();for(let j=e.i0;j<e.i1;j++){const k=M.idx[j];let n=at.get(k);if(n===undefined){n=v.length/3;at.set(k,n);v.push(M.pos[k*3],M.pos[k*3+1],M.pos[k*3+2]);}f.push(n);}const p=c.get(i)||{c:F.beton,a:1};o.push({cls:e.cls,tr:e.tr,st:Math.max(0,e.st),nm:e.nm,g:'m',v,f,b:e.b,c:p.c,a:p.a});});return[...o,...(M.nye||[])];}

/* ---------- hurtige starter ---------- */
const id=P=>P.n++;
export function kasseHus(P,{l,b,n,h:hh,tag}){P.tag=tag;P.et=[];const x=l/2,z=b/2,H=[[-x,-z],[x,-z],[x,z],[-x,z]];for(let f=0;f<n;f++){const el=[],V=[];for(let i=0;i<4;i++){const v={i:id(P),k:'v',a:H[i],b:H[(i+1)%4],t:.35,y:1};el.push(v);V.push(v);}
  V.forEach((v,i)=>{const L=laengde(v),m=Math.max(1,Math.floor((L-.6)/3)),d=L/m;for(let q=0;q<m;q++){const s=(q+.5)*d;if(!f&&i===2&&q===m>>1){el.push({i:id(P),k:'o',v:v.i,s,b:1,h:2.1,u:0,d:1});continue;}if(L>1.8)el.push({i:id(P),k:'o',v:v.i,s,b:Math.min(1.5,d-.7),h:Math.min(1.3,hh-1.5),u:.9,d:0});}});
  if(f<n-1&&l>6&&b>5.2)el.push({i:id(P),k:'t',p:[-x+1.1,Math.max(-z+LOEB/2+.45,0)],r:0,b:1});P.et.push({h:hh,el});}return P;}
/* læg føringer midt i bygningen og grene ud til siderne, hver installation i sin egen højde */
/* flere bygninger på samme etage får hver sin føring */
export const autoLed=(P,f,base,hoejde)=>omrids(P.et[f].el).reduce((n,om)=>n+led1(P,f,om,hoejde),0);
function led1(P,f,om,hoejde){const el=P.et[f].el,l=skub(om.l,-.6);let B;if(l){const xs=l.map(p=>p[0]),zs=l.map(p=>p[1]);B=[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)];}else return 0;
 const lang=B[1]-B[0]>=B[3]-B[2],[u0,u1,v0,v1]=lang?B:[B[2],B[3],B[0],B[1]],pt=(u,v)=>lang?[u,v]:[v,u],mid=(v0+v1)/2,inde=(u,v)=>indeni(pt(u,v),l);let n=0;const put=(tr,a,b,d)=>{el.push({i:id(P),k:'r',tr,a,b,y:+(hoejde-LED[tr].f).toFixed(2),d});n++;};
 const plads={vent:[0,.3,.16],el:[.45,.2,.12],spr:[-.4,.06,.04],vand:[-.62,.05,.04]};for(const tr in plads){const[o,D,g]=plads[tr],v=mid+o;let s=null,e=null;for(let u=u0;u<=u1+1e-6;u+=.1)if(inde(u,v)){if(s===null)s=u;e=u;}if(s===null||e-s<1)continue;put(tr,pt(s,v),pt(e,v),D);
  const m=Math.max(1,Math.round((e-s)/4)),skift={vent:0,el:.5,spr:-.5,vand:.9}[tr];for(let i=0;i<m;i++){const u=s+(i+.5)*(e-s)/m+skift;if(u>e)continue;for(const q of[-1,1]){let w=v;while(inde(u,w+q*.1))w+=q*.1;if(Math.abs(w-v)>.6)put(tr,pt(u,v),pt(u,w),g);}}}
 return n;}
/* ny etage: ydervægge, vinduer og søjler gentages */
export function nyEtage(P){const o=P.et[P.et.length-1],m=new Map(),el=[];for(const e of o.el)if(e.k==='v'&&e.y||e.k==='s'){const c=JSON.parse(JSON.stringify(e));c.i=id(P);m.set(e.i,c.i);el.push(c);}for(const e of o.el)if(e.k==='o'&&m.has(e.v)){const c={...e,i:id(P),v:m.get(e.v)};if(c.d)Object.assign(c,{d:0,h:Math.min(1.3,o.h-1.5),u:.9});el.push(c);}P.et.push({h:o.h,el});}
/* tjek en åbnet projektfil, så en ødelagt fil ikke vælter siden */
export function laes(o){if(!o||o.v!==1||!Array.isArray(o.et)||!o.et.length||o.et.length>60)return null;const n=x=>typeof x==='number'&&isFinite(x)&&Math.abs(x)<5000,p=q=>Array.isArray(q)&&q.length===2&&q.every(n),P=nyt(String(o.navn||'').slice(0,80));if(['flad','sadel','ingen'].includes(o.tag))P.tag=o.tag;if(/^#[0-9a-f]{6}$/i.test(o.farve))P.farve=o.farve;let top=1;const set=new Set();
 P.et=o.et.map(e=>({h:n(e.h)?Math.min(12,Math.max(2.2,e.h)):3,el:(Array.isArray(e.el)?e.el.slice(0,8000):[]).filter(q=>q&&Number.isInteger(q.i)&&q.i>=0&&q.i<1e9&&!set.has(q.i)&&({v:()=>p(q.a)&&p(q.b)&&n(q.t),o:()=>Number.isInteger(q.v)&&n(q.s)&&n(q.b)&&n(q.h)&&n(q.u),t:()=>p(q.p)&&n(q.r)&&n(q.b),s:()=>p(q.p)&&n(q.b),j:()=>p(q.a)&&p(q.b)&&n(q.w)&&n(q.h),m:()=>p(q.p)&&n(q.r)&&Object.hasOwn(MOEB,q.m),r:()=>p(q.a)&&p(q.b)&&n(q.y)&&n(q.d)&&Object.hasOwn(LED,q.tr),l:()=>p(q.p)&&n(q.d)&&Object.hasOwn(LED,q.tr)}[q.k]||(()=>false))()).filter(q=>{if(set.has(q.i))return false;set.add(q.i);top=Math.max(top,q.i+1);return true;})}));
 if(top>1e6){/* høje numre: tæl forfra */const m=new Map();top=1;for(const e of P.et)for(const q of e.el)m.set(q.i,top++);for(const e of P.et)e.el=e.el.map(q=>({...q,i:m.get(q.i),...(q.k==='o'?{v:m.get(q.v)??-1}:{})}));}
 P.n=top;return P;}
