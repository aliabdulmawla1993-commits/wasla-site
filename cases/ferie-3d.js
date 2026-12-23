/* Solvig – ferieø i 3D. Alt er tegnet i kode: ingen eksterne modeller eller billeder. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const $=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const coarse=matchMedia('(pointer:coarse)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};

/* ---------- tekster ---------- */
const T={da:{back:'Alle cases',day:'Dag',eve:'Solnedgang',night:'Nat',arr:'Ankomst',nights:'Nætter',by:'Demo fra',stages:['Øen','Villaen','Værelset','Udsigten','Terrassen'],
 facts:v=>`Villa ${v.no} · ${v.m2} m² · ${v.pers} personer`,total:n=>`i alt for ${n} ${n===1?'nat':'nætter'}`,per:'pr. nat',full:'Optaget på de datoer',next:d=>`Vis ledig fra ${d}`,book:'Book villaen',find:'Find ledige datoer',
 hint:'Træk for at se dig omkring. Rul for at gå videre.',dh:'Sådan ser bookingen ud',rows:['Villa','Ankomst','Afrejse','Nætter','I alt'],
 demo:'Solvig er en opdigtet ferieø, og der er ikke booket noget. På jeres side kobler vi jeres egne rum, priser, kalender og betaling på.',call:'Ring 60 48 44 70',write:'Skriv til Wasla',prev:'Forrige villa',nxt:'Næste villa',less:'Færre nætter',more:'Flere nætter',close:'Luk',pin:(v,f)=>`Villa ${v.no}, ${v.n}${f?', optaget':''}`,rail:'Gå gennem villaen',
 types:{s:['Strandvilla','Trin direkte ned i sandet. Palmerne giver skygge om eftermiddagen.'],l:['Lagunevilla','På pæle over det lave, turkise vand med stige ned til lagunen.'],h:['Horisontvilla','Yderst på broen med egen pool og frit udsyn til havet.']}},
en:{back:'All cases',day:'Day',eve:'Sunset',night:'Night',arr:'Arrival',nights:'Nights',by:'Demo by',stages:['Island','Villa','Room','View','Terrace'],
 facts:v=>`Villa ${v.no} · ${v.m2} m² · sleeps ${v.pers}`,total:n=>`total for ${n} night${n===1?'':'s'}`,per:'per night',full:'Taken on those dates',next:d=>`Show free from ${d}`,book:'Book this villa',find:'Find free dates',
 hint:'Drag to look around. Scroll to move on.',dh:'This is what booking looks like',rows:['Villa','Arrival','Departure','Nights','Total'],
 demo:'Solvig is a made-up island, and nothing has been booked. On your site we connect your own rooms, prices, calendar and payment.',call:'Call +45 60 48 44 70',write:'Write to Wasla',prev:'Previous villa',nxt:'Next villa',less:'Fewer nights',more:'More nights',close:'Close',pin:(v,f)=>`Villa ${v.no}, ${v.n}${f?', taken':''}`,rail:'Walk through the villa',
 types:{s:['Beach villa','Steps straight down to the sand. The palms give shade in the afternoon.'],l:['Lagoon villa','On stilts above the shallow turquoise water, with a ladder down to the lagoon.'],h:['Horizon villa','At the end of the jetty, with a private pool and open sea ahead.']}}};
let L='da';try{L=localStorage.getItem('solvig-lang')==='en'?'en':'da';}catch(e){}
const t=()=>T[L];

/* ---------- øens form ---------- */
const coast=a=>64+13*Math.sin(2*a+.5)+6*Math.sin(3*a+2.2)+2.5*Math.sin(7*a+1);
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(0,1,x-i),v=sm(0,1,y-j);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v);};
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+9,y*2.1)*.3+noise(x*4.3,y*4.3+5)*.15;
const ISL=[[-150,-105,17],[135,-128,12],[-178,40,9]];
function H(x,z){const d=Math.hypot(x,z),a=Math.atan2(z,x);
 const e=(d,s)=>d<0?Math.min(-d*.13,1.5)+sm(8,34,-d)*s*(.55+fbm(x*.035,z*.035)*.95)
  :d<10?-d*.12:-1.2-sm(10,95,d)*2.1-fbm(x*.03,z*.03)*.9*sm(10,30,d);
 let h=e(d-coast(a),7.5);
 for(const[ix,iz,r]of ISL){const q=Math.hypot(x-ix,z-iz)-r*(1+.18*Math.sin(3*Math.atan2(z-iz,x-ix)+ix));if(q<34)h=q<0?e(q,2.6):mix(e(q,2.6),h,sm(4,34,q));}
 const rr=205+9*Math.sin(a*5)+6*Math.sin(a*11+1);            /* rev, derefter dybt hav */
 h+=Math.exp(-Math.pow((d-rr)/9,2))*2.7;if(d>rr+6)h=mix(h,-42,sm(rr+6,rr+75,d));return h;}

/* ---------- villaer ---------- */
const VIL=[],add=(k,a,r,m2,pers,pr)=>{const x=Math.cos(a)*r,z=Math.sin(a)*r;VIL.push({k,a,x,z,m2,pers,pr,y:k==='s'?1.55:2.05,ry:Math.atan2(Math.cos(a),Math.sin(a))});};
const RAD=Math.PI/180,JR=108,VR=123;
for(const g of[204,176])add('s',g*RAD,coast(g*RAD)-13,64,2,2450);
for(const g of[143,128,113,98,83])add('l',g*RAD,VR,72,3,3250);
for(const g of[66,50,34])add('h',g*RAD,VR+1,96,4,4650);
for(const g of[10,-16])add('s',g*RAD,coast(g*RAD)-13,64,2,2450);
VIL.forEach((v,i)=>{v.no=i+1;v.q=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),v.ry);v.w=p=>p.clone().applyQuaternion(v.q).add(V(v.x,v.y,v.z));});

/* ---------- renderer ---------- */
let R;
try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});}
catch(e){window.waslaNoGL&&waslaNoGL({img:'/media/fallback/ferie-3d.webp',title:'Solvig – ferievilla i 3D',text:'Gæsten flyver ned over øen, går ind i villaen og ser udsigten, før der bookes.',links:[]});throw e;}
const PRMAX=Math.min(devicePixelRatio||1,coarse?1.5:1.6);let PR=PRMAX;R.setPixelRatio(PR);
R.toneMapping=THREE.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.12,4000);
scene.fog=new THREE.Fog(0xcfe9ee,600,3400);

/* ---------- teksturer ---------- */
function tex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;if(rep)x.repeat.set(rep,rep);x.colorSpace=THREE.SRGBColorSpace;return x;}
const planks=(base,gap)=>tex(512,512,(g,w,h)=>{for(let i=0;i<8;i++){const l=base[2]+rnd()*9-4;g.fillStyle=`hsl(${base[0]+rnd()*6-3} ${base[1]}% ${l}%)`;g.fillRect(0,i*64,w,64);
  for(let k=0;k<46;k++){g.strokeStyle=`hsla(${base[0]} ${base[1]}% ${l-14+rnd()*24}% / .2)`;g.lineWidth=.6+rnd()*1.6;const y=i*64+rnd()*64,b=rnd()*5;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+b,w*.7,y-b,w,y);g.stroke();}
  g.fillStyle=gap;g.fillRect(0,i*64,w,3);}});
const tDeck=planks([31,30,62],'rgba(50,34,22,.75)'),tWall=planks([27,42,52],'rgba(60,34,18,.45)');
const tThatch=tex(256,256,(g,w,h)=>{g.fillStyle='#a58a5e';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.strokeStyle=`hsla(${34+rnd()*9} ${26+rnd()*18}% ${26+rnd()*44}% / .55)`;g.lineWidth=.6+rnd()*1.4;const x=rnd()*w,y=rnd()*h,l=12+rnd()*30;for(const o of[0,-h]){g.beginPath();g.moveTo(x,y+o);g.lineTo(x+rnd()*5-2.5,y+l+o);g.stroke();}}for(let i=0;i<4;i++){const q=g.createLinearGradient(0,i*64,0,i*64+64);q.addColorStop(0,'rgba(60,40,18,0)');q.addColorStop(1,'rgba(60,40,18,.38)');g.fillStyle=q;g.fillRect(0,i*64,w,64);}});
const tSand=tex(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const s=205+rnd()*50|0;g.fillStyle=`rgba(${s},${s-6},${s-16},.5)`;g.fillRect(rnd()*w,rnd()*h,1.6,1.6);}});
const tCloth=tex(128,128,(g,w,h)=>{g.fillStyle='#f7f5ef';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){g.fillStyle=`rgba(120,110,90,${.04+rnd()*.05})`;g.fillRect(i,0,1,h);g.fillRect(0,i,w,1);}});
const tRug=tex(256,256,(g,w,h)=>{g.fillStyle='#e6dcc6';g.fillRect(0,0,w,h);g.fillStyle='#1c6b77';for(let i=0;i<6;i++)for(let j=0;j<6;j++)if((i+j)%2){g.beginPath();g.ellipse(i*w/6+21,j*h/6+21,8,17,(i%2?1:-1)*.6,0,7);g.fill();}g.strokeStyle='#1c6b77';g.lineWidth=7;g.strokeRect(9,9,w-18,h-18);});
/* bølge-normaler */
const tN=(()=>{const n=256,hh=new Float32Array(n*n),w=[];for(let i=0;i<34;i++){const a=rnd()*6.283,f=2+Math.floor(rnd()*rnd()*20);w.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),rnd()*6.283,1/(2+f*.8)]);}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0;for(const q of w)s+=Math.sin((q[0]*x+q[1]*y)/n*6.28318+q[2])*q[3];hh[y*n+x]=s;}
 const d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=hh[y*n+(x+1)%n]-hh[y*n+(x+n-1)%n],dy=hh[((y+1)%n)*n+x]-hh[((y+n-1)%n)*n+x],i=(y*n+x)*4;d[i]=128+clamp(dx*160,-127,127);d[i+1]=128+clamp(dy*160,-127,127);d[i+2]=128+clamp(hh[y*n+x]*60,-127,127);d[i+3]=255;}
 const x=new THREE.DataTexture(d,n,n);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.magFilter=THREE.LinearFilter;x.minFilter=THREE.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=8;x.needsUpdate=true;return x;})();

/* ---------- materialer ---------- */
const S=(o)=>new THREE.MeshStandardMaterial({roughness:.85,envMapIntensity:.35,...o});
const M={deck:S({map:tDeck}),wall:S({map:tWall,roughness:.7}),thatch:S({map:tThatch,roughness:1,side:2}),dark:S({color:0x4a3527}),white:S({map:tCloth}),teal:S({color:0x1c6b77}),coral:S({color:0xe4633f}),tile:S({color:0x57c9cb,roughness:.3}),
 glass:new THREE.MeshStandardMaterial({color:0xcfeef2,roughness:.04,metalness:.1,transparent:true,opacity:.17,depthWrite:false,envMapIntensity:1.6}),
 lamp:new THREE.MeshStandardMaterial({color:0xfff1d6,emissive:0xffb765,emissiveIntensity:.25}),rug:S({map:tRug,roughness:1}),leaf:S({color:0x3e7d3a,side:2,roughness:.6}),pot:S({color:0xf0ebe0}),
 pool:new THREE.MeshStandardMaterial({color:0x0fb4c6,roughness:.22,metalness:.05,transparent:true,opacity:.72,normalMap:tN,normalScale:new THREE.Vector2(.07,.07),envMapIntensity:1.3})};

/* ---------- byg én villa pr. type og gentag den ---------- */
function build(k){const P={};const put=(m,g)=>{(P[m]??=[]).push(g.index?g.toNonIndexed():g);};
 const box=(m,x0,x1,y0,y1,z0,z1,s=1.6,turn)=>{const w=x1-x0,h=y1-y0,d=z1-z0,g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let i=0;i<4;i++){const a=u.getX(f*4+i)*D[f][0]/s,b=u.getY(f*4+i)*D[f][1]/s;turn?u.setXY(f*4+i,b,a):u.setXY(f*4+i,a,b);}g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);put(m,g);};
 const cyl=(m,x,z,y0,y1,r,r2=r,n=10)=>{const g=new THREE.CylinderGeometry(r2,r,y1-y0,n);g.translate(x,(y0+y1)/2,z);put(m,g);};
 const soft=(m,x,y,z,w,h,d,p=.35)=>{const g=new THREE.SphereGeometry(1,18,12),a=g.attributes.position,e=v=>Math.sign(v)*Math.pow(Math.abs(v),p);for(let i=0;i<a.count;i++)a.setXYZ(i,e(a.getX(i))*w/2,e(a.getY(i))*h/2,e(a.getZ(i))*d/2);g.computeVertexNormals();g.translate(x,y,z);put(m,g);};
 const water=k!=='s',big=k==='h',W=big?5.4:4.6,F=big?8.2:6.6,DW=W+1.5;
 /* gulv, terrasse, pool */
 box('deck',-W,W,-.24,0,-7,0,1.7);
 const px0=big?1.1:99,px1=big?5.9:99,pz0=2.4,pz1=6.9;
 if(big){box('deck',-DW,px0,-.24,0,0,F,1.7);box('deck',px1,DW,-.24,0,0,F,1.7);box('deck',px0,px1,-.24,0,0,pz0,1.7);box('deck',px0,px1,-.24,0,pz1,F,1.7);
  box('tile',px0,px1,-1.5,-1.4,pz0,pz1);box('tile',px0-.06,px0,-1.5,.03,pz0,pz1);box('tile',px1,px1+.06,-1.5,.03,pz0,pz1);box('tile',px0,px1,-1.5,.03,pz0-.06,pz0);box('tile',px0,px1,-1.5,.03,pz1,pz1+.06);
  const g=new THREE.PlaneGeometry(px1-px0,pz1-pz0);g.rotateX(-Math.PI/2);g.translate((px0+px1)/2,-.09,(pz0+pz1)/2);put('pool',g);}
 else box('deck',-DW,DW,-.24,0,0,F,1.7);
 if(water){for(const x of[-W+.3,0,W-.3])for(const z of[-6.6,-3.3,.2])cyl('dark',x,z,-7,-.2,.15);for(const x of[-DW+.3,0,DW-.3])cyl('dark',x,F-.4,-7,-.2,.14);
  box('dark',-DW,DW,-.42,-.24,F-.2,F);box('dark',-DW,DW,-.42,-.24,0,.2);
  for(const x of[-DW+.6,-DW+1.3])cyl('dark',x,F+.05,-2.6,.95,.035,.035,8);for(let y=-2;y<.1;y+=.36)box('deck',-DW+.6,-DW+1.3,y,y+.05,F-.02,F+.14);
  box('deck',-.85,.85,-.22,0,-14.2,-7,1.7,1);for(const z of[-9,-12])for(const x of[-.7,.7])cyl('dark',x,z,-7,-.2,.1);}
 else{box('dark',-W+.2,W-.2,-1.4,-.2,-6.8,F-.4);for(let i=0;i<4;i++)box('deck',-1.6,1.6,-.24-i*.26,-.1-i*.26,F+i*.36,F+.42+i*.36,1.7);}
 /* vægge og glas */
 const Y=2.75;box('wall',-W,W,0,Y,-7,-6.82);
 for(const s of[-1,1]){const a=s<0?-W:W-.18,b=a+.18;box('wall',a,b,0,Y,-7,-4.6);box('wall',a,b,0,.55,-4.6,-2);box('wall',a,b,2.3,Y,-4.6,-2);box('wall',a,b,0,Y,-2,0);box('glass',a+.07,b-.07,.55,2.3,-4.6,-2);
  box('dark',s<0?-W:W-.2,s<0?-W+.2:W,0,Y,-.2,0);box('dark',s*2.35-.06,s*2.35+.06,0,Y,-.13,-.01);
  const x0=s<0?-W+.2:2.41,x1=s<0?-2.41:W-.2;box('glass',x0,x1,.05,Y-.05,-.09,-.05);
  /* gardin */const g=new THREE.PlaneGeometry(.75,Y-.1,30,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*42)*.055);g.computeVertexNormals();g.translate(s*2.05,Y/2,-.36);const b2=g.clone();b2.index.array.reverse();b2.computeVertexNormals();put('white',g);put('white',b2);}
 box('dark',-W,W,Y,Y+.2,-.22,.02);box('dark',-W,W,Y,Y+.2,-7,-6.8);
 /* stråtag: valm med udhæng */
 const roof=(m,ox,z0,z1,y0,yt,rx,s)=>{const zc=(z0+z1)/2,A=[-ox,y0,z0],B=[ox,y0,z0],C=[ox,y0,z1],D=[-ox,y0,z1],E=[-rx,yt,zc],G=[rx,yt,zc],p=[],u=[];const f=(...q)=>{const a=V(...q[0]),e=V(...q[1]).sub(a).normalize(),n=V().crossVectors(e,V(...q[q.length-1]).sub(a)).normalize(),g=V().crossVectors(n,e);for(const i of q.length===4?[0,1,2,0,2,3]:[0,1,2]){p.push(...q[i]);const d=V(...q[i]).sub(a);u.push(d.dot(e)/s,d.dot(g)/s);}};
  f(D,C,G,E);f(B,A,E,G);f(C,B,G);f(A,D,E);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();return put(m,g);};
 const top=big?6.5:6.1;roof('thatch',W+1.05,-8,1.75,Y+.02,top,1.7,2.1);roof('thatch',W+1.12,-8.07,1.82,Y-.16,top-.26,1.7,2.1);
 box('thatch',-1.95,1.95,top-.16,top+.14,-3.4,-2.85,2);
 roof('wallIn',W+.02,-7,0,Y+.12,top-.62,1.6,1.7);
 for(const x of[-W+.9,-W/2+.3,0,W/2-.3,W-.9])box('dark',x-.05,x+.05,Y+.02,Y+.16,-6.9,-.1);
 for(const s of[-1,1])cyl('dark',s*(W+.55),1.35,0,Y+.1,.09);box('dark',-W-.7,W+.7,Y-.02,Y+.12,1.27,1.43);
 /* værelse */
 box('dark',-1.25,1.25,.12,.32,-6.6,-4.15);box('wall',-2.3,2.3,.1,1.35,-6.81,-6.68,1.4);soft('white',0,.52,-5.4,2.25,.46,2.45,.22);soft('teal',0,.6,-4.72,2.33,.37,.95,.25);
 for(const s of[-1,1]){soft('white',s*.55,.86,-6.25,.86,.3,.52,.55);box('dark',s*1.72-.28,s*1.72+.28,.28,.5,-6.6,-6.1);cyl('pot',s*1.72,-6.36,.5,.72,.07,.05);const g=new THREE.CylinderGeometry(.12,.18,.26,18,1);g.translate(s*1.72,.86,-6.36);put('lamp',g);}
 soft('coral',.18,.84,-5.98,.55,.26,.34,.55);
 {const g=new THREE.TorusGeometry(.46,.05,10,40);g.translate(0,2.02,-6.76);put('dark',g);const q=new THREE.CircleGeometry(.44,40);q.translate(0,2.02,-6.79);put('rug',q);}
 {const g=new THREE.PlaneGeometry(3.6,2.3);g.rotateX(-Math.PI/2);g.translate(0,.012,-2.7);put('rug',g);}
 {const g=new THREE.SphereGeometry(.34,24,16);g.scale(1,.72,1);g.translate(0,2.62,-2.9);put('lamp',g);cyl('dark',0,-2.9,2.84,top-.7,.012,.012,5);}
 soft('white',-W+1.15,.42,-2.2,1,.34,.95,.35);soft('white',-W+.72,.8,-2.2,.28,.75,.95,.4);for(const s of[-1,1])soft('white',-W+1.12,.55,-2.2+s*.5,.95,.38,.18,.4);soft('coral',-W+.95,.76,-2.2,.18,.4,.45,.5);
 const plant=(x,z,h)=>{cyl('pot',x,z,0,.44,.2,.27,16);for(let i=0;i<13;i++){const a=i*2.4,l=h*(.6+rnd()*.5),g=new THREE.PlaneGeometry(.2,l,2,5),p=g.attributes.position;for(let j=0;j<p.count;j++){const v=p.getY(j)/l+.5,w=Math.sin(Math.PI*clamp(v*.92+.06,0,1));p.setXYZ(j,p.getX(j)*w,v*l*(1-.22*v),v*v*l*.62+Math.abs(p.getX(j))*.2);}g.rotateY(a);g.translate(x,.4,z);g.computeVertexNormals();put('leaf',g);}};
 plant(W-.75,-.95,1.25);plant(-DW+.7,.9,1.05);
 /* terrasse */
 const lounge=(x,z)=>{box('dark',x-.36,x+.36,.2,.28,z-.75,z+1.15);for(const a of[-.32,.32])for(const b of[-.6,1])box('dark',x+a-.03,x+a+.03,0,.22,z+b-.03,z+b+.03);soft('white',x,.35,z+.42,.7,.15,1.45,.2);const g=new THREE.BoxGeometry(.7,.13,.85);g.rotateX(.85);g.translate(x,.62,z-.6);put('white',g);soft('coral',x,.86,z-.72,.44,.2,.16,.5);};
 const lz=big?4.2:3.4;lounge(-DW+1.5,lz);lounge(-DW+3.1,lz);cyl('dark',-DW+2.3,lz-.7,0,2.55,.03);{const g=new THREE.ConeGeometry(1.55,.5,10,1,true);g.translate(-DW+2.3,2.5,lz-.7);put('white',g);const q=g.clone();q.index.array.reverse();q.computeVertexNormals();put('white',q);}
 cyl('wall',-DW+2.3,lz+.25,0,.42,.22,.24,18);cyl('coral',-DW+2.36,lz+.2,.42,.56,.035,.045,10);
 if(!big){box('dark',2.5,3.9,.66,.72,3,4.2);cyl('dark',3.2,3.6,0,.66,.07);for(const s of[-1,1]){soft('white',3.2+s*1.1,.42,3.6,.55,.16,.55,.35);box('dark',3.2+s*1.1-.24,3.2+s*1.1+.24,.28,.36,3.36,3.84);for(const a of[-.2,.2])for(const b of[-.2,.2])cyl('dark',3.2+s*1.1+a,3.6+b,0,.3,.02,.02,6);box('dark',3.2+s*1.36-.03,3.2+s*1.36+.03,.3,.95,3.36,3.84);}}
 for(const s of[-1,1]){box('dark',s*(DW-.2)-.07,s*(DW-.2)+.07,0,.5,F-.28,F-.14);const g=new THREE.BoxGeometry(.2,.24,.2);g.translate(s*(DW-.2),.6,F-.21);put('lamp',g);}
 return P;}
M.wallIn=S({map:tWall,roughness:.7,side:2});
const vm=new THREE.Matrix4();
for(const k of'slh'){const L2=VIL.filter(v=>v.k===k),P=build(k);for(const m in P){const g=mergeGeometries(P[m].map(x=>{for(const n in x.attributes)if(!['position','normal','uv'].includes(n))x.deleteAttribute(n);return x;}));const im=new THREE.InstancedMesh(g,M[m],L2.length);L2.forEach((v,i)=>{vm.compose(V(v.x,v.y,v.z),v.q,V(1,1,1));im.setMatrixAt(i,vm);});im.castShadow=!['glass','pool','lamp'].includes(m);im.receiveShadow=m!=='glass';im.renderOrder=m==='glass'?5:m==='pool'?4:0;im.frustumCulled=false;scene.add(im);}}

/* ---------- bro ---------- */
{const p=[],u=[],ix=[],quad=(a,b,c,d,ua,ub)=>{const n=p.length/3;p.push(...a,...b,...c,...d);u.push(0,ua,1.6,ua,1.6,ub,0,ub);ix.push(n,n+1,n+2,n,n+2,n+3);};
 const y=2.03,strip=(f,n)=>{let len=0,A=f(0);for(let i=1;i<=n;i++){const B=f(i/n),l=Math.hypot(B[0][0]-A[0][0],B[0][2]-A[0][2])/1.7;quad(A[1],A[0],B[0],B[1],len,len+l);const dn=q=>[q[0],q[1]-.3,q[2]];quad(A[0],dn(A[0]),dn(B[0]),B[0],0,1);quad(dn(A[1]),A[1],B[1],dn(B[1]),0,1);A=B;len+=l;}};
 const a0=147*RAD,a1=31*RAD,am=90*RAD;strip(q=>{const a=mix(a0,a1,q),c=Math.cos(a),s=Math.sin(a);return[[c*(JR+1.3),y,s*(JR+1.3)],[c*(JR-1.3),y,s*(JR-1.3)]];},130);
 const rs=coast(am)-9;strip(q=>{const r=mix(rs,JR,q),yy=mix(1.35,y-.01,sm(0,.35,q));return[[1.4,yy,r],[-1.4,yy,r]];},24);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();const m=new THREE.Mesh(g,S({map:tDeck,side:2}));m.castShadow=m.receiveShadow=true;scene.add(m);
 const st=[],lp=[];for(let i=0;i<=44;i++){const a=mix(a0,a1,i/44);for(const o of[-1.1,1.1])st.push([Math.cos(a)*(JR+o),Math.sin(a)*(JR+o)]);if(i%2===0)lp.push([Math.cos(a)*(JR-1.15),Math.sin(a)*(JR-1.15)]);}for(let r=coast(am);r<JR-2;r+=4.5){st.push([1.2,r],[-1.2,r]);lp.push([-1.25,r]);}
 const inst=(g,m,l,y)=>{const im=new THREE.InstancedMesh(g,m,l.length);l.forEach((q,i)=>im.setMatrixAt(i,vm.makeTranslation(q[0],y,q[1])));im.castShadow=m!==M.lamp;im.frustumCulled=false;scene.add(im);};
 inst(new THREE.CylinderGeometry(.13,.13,8,7),M.dark,st,-2.2);inst(new THREE.CylinderGeometry(.05,.05,.8,6),M.dark,lp,2.4);inst(new THREE.BoxGeometry(.2,.24,.2),M.lamp,lp,2.9);window.__lp=lp;}

/* ---------- øen ---------- */
{const cS=new THREE.Color(0xf3e3c1),cW=new THREE.Color(0xcdb688),cG=new THREE.Color(0x6f9a4a),cD=new THREE.Color(0x3f6f36),c=new THREE.Color();
 const land=(cx,cz,s,n)=>{const g=new THREE.PlaneGeometry(s,s,n,n);g.rotateX(-Math.PI/2);g.translate(cx,0,cz);const p=g.attributes.position,co=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=H(x,z);p.setY(i,Math.max(h,-5));
   const gr=sm(1.45,2.3,h+(fbm(x*.09,z*.09)-.5)*1.3);c.copy(cW).lerp(cS,sm(.02,.35,h)).lerp(cG,gr).lerp(cD,gr*sm(.35,.7,fbm(x*.06+4,z*.06)));co.set([c.r,c.g,c.b],i*3);}
  g.setAttribute('color',new THREE.BufferAttribute(co,3));const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/5,p.getZ(i)/5);g.computeVertexNormals();const m=new THREE.Mesh(g,S({vertexColors:true,map:tSand,roughness:1}));m.receiveShadow=true;scene.add(m);};
 land(0,0,196,coarse?150:210);for(const[x,z,r]of ISL)land(x,z,r*3.2,44);
 /* palmer */
 const frond=(()=>{const L=[];for(let f=0;f<11;f++){const a=f/11*6.283+rnd()*.3,up=.35+rnd()*.5,len=3+rnd()*.7,pt=s=>[s*len*.93,up*s*2-s*s*(1.7+up*.9)],p=[],N=11;
   for(let i=0;i<N;i++){const s=i/N,s2=(i+1.12)/N,[x,y]=pt(s),[x2,y2]=pt(s2),w=Math.sin(Math.PI*Math.min(1,s*.86+.13))*.82;for(const d of[-1,1]){const tip=[x+w*.72,y-.26*w-.05,d*w];p.push(x,y,0,x2,y2,0,...tip);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<n.count;i++)if(n.getY(i)<0)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));g.rotateY(a);L.push(g);}return mergeGeometries(L);})();
 const trunk=(()=>{const c=new THREE.CatmullRomCurve3([V(0,-.6,0),V(.25,2.2,0),V(.8,4.7,0),V(1.5,6.8,0)]),g=new THREE.TubeGeometry(c,9,.17,6);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=1.35-.6*clamp(y/7,0,1),q=c.getPoint(clamp((y+.6)/7.4,0,1));p.setX(i,q.x+(p.getX(i)-q.x)*k);p.setZ(i,p.getZ(i)*k);}return g;})();frond.translate(1.5,6.8,0);
 const near=(x,z,r)=>VIL.some(v=>{const q=V(x-v.x,0,z-v.z).applyQuaternion(v.q.clone().invert());return Math.abs(q.x)<7+r&&q.z>-9-r&&q.z<(v.k==='s'?34:10)+r;})||(Math.abs(x)<3+r&&z>40);
 const PA=[],BU=[],try1=(n,f,l,r,lo)=>{let k=0;while(l.length<n&&k++<n*30){const[x,z]=f(),h=H(x,z);if(h<lo||near(x,z,r))continue;l.push([x,h,z]);}};
 const disk=()=>{const a=rnd()*6.283,r=Math.sqrt(rnd())*84;return[Math.cos(a)*r,Math.sin(a)*r];},rim=()=>{const a=rnd()*6.283,r=coast(a)-7-rnd()*15;return[Math.cos(a)*r,Math.sin(a)*r];};
 const n1=coarse?210:340;try1(n1*.45|0,rim,PA,1,1);try1(n1,disk,PA,1,1.6);
 for(const[ix,iz,r]of ISL){const l=[];try1(r*1.5|0,()=>{const a=rnd()*6.283,q=Math.sqrt(rnd())*r*.8;return[ix+Math.cos(a)*q,iz+Math.sin(a)*q];},l,0,.9);PA.push(...l);}
 try1(coarse?620:1050,disk,BU,1.6,1.9);
 const q=new THREE.Quaternion(),e=new THREE.Euler(),mk=(g,m,l,f)=>{const im=new THREE.InstancedMesh(g,m,l.length);l.forEach((o,i)=>{const[s,sy,tilt]=f(o,i);e.set(tilt,hash(o[0],o[2])*6.283,0);im.setMatrixAt(i,vm.compose(V(...o),q.setFromEuler(e),V(s,sy,s)));im.setColorAt(i,c.setHSL(.27+hash(o[2],o[0])*.055,.5+hash(i,3)*.2,.22+hash(o[0],i)*.13));});im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;scene.add(im);return im;};
 const ps=(o,i)=>{const s=.72+hash(o[0],o[2]+1)*.62;return[s,s*(.85+hash(o[2],2)*.4),(hash(i,9)-.5)*.16];};
 mk(frond,S({side:2,roughness:.6}),PA,ps);const tr=mk(trunk,S({roughness:1}),PA,ps);for(let i=0;i<PA.length;i++)tr.setColorAt(i,c.setHSL(.085,.24,.4+hash(i,1)*.14));
 const bg=(()=>{const p=[],n=[];for(let i=0;i<120;i++){const y=1-1.25*(i+.5)/120,a=i*2.39996,q=Math.sqrt(1-y*y),d=V(Math.cos(a)*q,y,Math.sin(a)*q),k=.78+rnd()*.34,c=d.clone().multiply(V(k,k*.8,k)),t1=V(rnd()-.5,rnd()-.2,rnd()-.5).normalize(),t2=V().crossVectors(d,t1).normalize(),w=.13+rnd()*.07,l=.3+rnd()*.16;
  const A=c.clone().addScaledVector(t1,-l*.5),B=c.clone().addScaledVector(t2,w),D=c.clone().addScaledVector(t2,-w),E=c.clone().addScaledVector(t1,l*.7).addScaledVector(d,.08);for(const v of[A,B,E,A,E,D]){p.push(v.x,v.y,v.z);n.push(d.x,Math.abs(d.y)*.7+.3,d.z);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return g;})();mk(bg,S({roughness:.9,side:2}),BU,o=>{const s=.9+hash(o[0],o[2])*1.5;return[s,s*(.7+hash(o[2],7)*.7),0];});}

/* ---------- vand ---------- */
const SZ=440,HN=coarse?384:512;
const hTex=(()=>{const d=new Uint16Array(HN*HN*4),f=THREE.DataUtils.toHalfFloat,sh=new Float32Array(HN*HN),lt=new Float32Array(HN*HN),px=SZ/HN;
 const blot=(A,x,z,r,k)=>{const cx=(x+SZ/2)/px,cz=(z+SZ/2)/px,R2=r/px;for(let j=Math.max(0,cz-R2|0);j<Math.min(HN,cz+R2+1);j++)for(let i=Math.max(0,cx-R2|0);i<Math.min(HN,cx+R2+1);i++){const q=Math.hypot(i-cx,j-cz)/R2;if(q<1)A[j*HN+i]+=k*(1-q)*(1-q);}};
 for(const v of VIL)if(v.k!=='s')for(let x=-5;x<=5;x+=1.2)for(let z=-6;z<=7;z+=1.2){const w=v.w(V(x,0,z));blot(sh,w.x-1.2,w.z+.4,2.2,.16);}
 for(const v of VIL)if(v.k!=='s'){const w=v.w(V(0,0,8));blot(lt,w.x,w.z,17,1);}for(const q of window.__lp)blot(lt,q[0],q[1],6,.35);
 for(let j=0;j<HN;j++)for(let i=0;i<HN;i++){const x=(i+.5)*px-SZ/2,z=(j+.5)*px-SZ/2,h=H(x,z),k=(j*HN+i)*4;const co=sm(.52,.68,fbm(x*.055+20,z*.055))*sm(-1.3,-2.2,h);d[k]=f(h);d[k+1]=f(Math.min(1,sh[j*HN+i]));d[k+2]=f(co);d[k+3]=f(Math.min(1.2,lt[j*HN+i]));}
 const x=new THREE.DataTexture(d,HN,HN,THREE.RGBAFormat,THREE.HalfFloatType);x.magFilter=x.minFilter=THREE.LinearFilter;x.needsUpdate=true;return x;})();
const U={uT:{value:0},uH:{value:hTex},uN:{value:tN},uSun:{value:V(0,1,0)},uSunC:{value:new THREE.Color()},uZ:{value:new THREE.Color()},uHz:{value:new THREE.Color()},uLit:{value:1},uNight:{value:0},uTint:{value:new THREE.Color(1,1,1)}};
const sea=new THREE.Mesh(new THREE.RingGeometry(.01,3600,96,40).rotateX(-Math.PI/2),new THREE.ShaderMaterial({uniforms:U,transparent:true,
 vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:`uniform float uT,uLit,uNight;uniform sampler2D uH,uN;uniform vec3 uSun,uSunC,uZ,uHz,uTint;varying vec3 w;
 void main(){vec2 p=w.xz;vec2 q=p/${SZ.toFixed(1)}+.5;float edge=smoothstep(.5,.47,max(abs(q.x-.5),abs(q.y-.5)));vec4 b=texture2D(uH,clamp(q,0.,1.));float h=mix(-42.,b.r,edge);float d=max(0.,-h);
 vec3 a1=texture2D(uN,p*.021+uT*vec2(.006,.004)).xyz-.5,a2=texture2D(uN,p*.067+uT*vec2(-.013,.009)).xyz-.5,a3=texture2D(uN,p*.23+uT*vec2(.02,-.026)).xyz-.5;
 vec3 v=cameraPosition-w;float D=length(v);v/=D;float near=1./(1.+D*.006);vec2 s=(a1.xy*.55+a2.xy*.6+a3.xy*.45*near)*mix(.42,.62,smoothstep(2.,20.,d));vec3 n=normalize(vec3(-s.x,1.,-s.y));
 float dd=d+a1.z*.35;vec3 c=mix(vec3(.80,.93,.80),vec3(.075,.74,.70),smoothstep(0.,1.3,dd));c=mix(c,vec3(.004,.42,.54),smoothstep(1.4,4.2,dd));c=mix(c,vec3(.002,.075,.22),smoothstep(4.,24.,dd));
 c=mix(c,vec3(.01,.25,.30),b.b*edge*.62);
 float ca=pow(clamp(1.-abs(a2.z+a3.z*.8)*1.9,0.,1.),7.);c+=ca*.11*near*smoothstep(3.6,.4,d)*vec3(1.,1.,.85);
 c*=1.-b.g*edge*.5;c*=uTint*uLit;
 vec3 r=reflect(-v,n);r.y=abs(r.y);float F=.02+.72*pow(1.-max(dot(n,v),0.),4.5);vec3 sky=mix(uHz,uZ,pow(r.y,.5));c=mix(c,sky,F);
 float sp=max(dot(r,uSun),0.);c+=uSunC*(pow(sp,700.)*5.+pow(sp,90.)*.16);
 c+=vec3(1.,.62,.28)*b.a*edge*uNight*(.12+max(0.,a2.z+a3.z)*.45);
 float wv=sin(d*9.+uT*.9+a1.z*9.)*.5+.5;float fo=smoothstep(.34,.04,d)*(.45+.55*wv)*smoothstep(.2,-.12,a2.z-.1);float rf=edge*smoothstep(172.,196.,length(p))*smoothstep(1.7,.5,d)*smoothstep(-.12,.22,a2.z+a1.z);
 c=mix(c,vec3(1.)*mix(.95,.16,uNight)*uTint,clamp(fo+rf,0.,.9));
 c=mix(c,uHz,smoothstep(500.,3000.,D));
 float al=mix(1.,smoothstep(-.02,.75,d)*.86+.1,step(d,2.)*(1.-F));if(h>.06)discard;gl_FragColor=vec4(c,clamp(al+fo,0.,1.));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));sea.renderOrder=2;scene.add(sea);

/* ---------- himmel ---------- */
const skyM=new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position*3400.+cameraPosition*step(.5,1.),1.);}`,
 fragmentShader:`uniform vec3 uSun,uSunC,uZ,uHz,uTint;uniform float uNight,uT;uniform sampler2D uN;varying vec3 d;
 float ha(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*no(p);p=p*2.03+7.;a*=.5;}return s;}
 void main(){vec3 r=normalize(d);float y=max(r.y,0.);vec3 c=mix(uHz,uZ,pow(y,.5));float s=max(dot(r,uSun),0.);
 c+=uSunC*(pow(s,8.)*.10+pow(s,60.)*.22+smoothstep(.9994,.9997,s)*7.);
 if(r.y>.01){vec2 q=r.xz/(r.y+.16)*1.7+uT*.004;float k=fb(q);float cl=smoothstep(.5,.78,k)*smoothstep(.01,.13,r.y)*(1.-uNight*.75);float li=clamp((k-fb(q+uSun.xz*.22))*2.6+.72,0.,1.);c=mix(c,mix(uZ*.55+uHz*.42,vec3(1.04)*uTint,li),cl*.86);
  vec2 g=r.xz/(1.+r.y)*170.;vec2 f=fract(g)-.5;float st=step(.955,ha(floor(g)))*smoothstep(.22,0.,length(f));c+=st*uNight*(.35+ha(floor(g)+3.))*smoothstep(.02,.25,r.y);}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(1,48,24),skyM);sky.frustumCulled=false;sky.renderOrder=-1;scene.add(sky);

/* ---------- lys ---------- */
const sun=new THREE.DirectionalLight(0xffffff,3),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1),pIn=new THREE.PointLight(0xffb46b,0,15,1.6),pOut=new THREE.PointLight(0xffb46b,0,16,1.7);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;scene.add(sun,sun.target,hemi,pIn,pOut);
const C=h=>new THREE.Color(h);
const MODE=[{z:C(0x0f63bd),h:C(0xa9dcec),sd:V(-.42,.74,.52),sc:C(0xffefcf),si:3.9,hs:C(0xdff2ff),hg:C(0xd8cda8),hi:1.05,lit:1,ni:0,ti:C(0xffffff),lamp:.25,pin:5,ex:.92},
 {z:C(0x4a5f9c),h:C(0xffb184),sd:V(-.2,.12,.98),sc:C(0xff9a52),si:2.9,hs:C(0xc9b3d6),hg:C(0xd99e78),hi:1.0,lit:.66,ni:.3,ti:C(0xffd2b4),lamp:1.6,pin:16,ex:.95},
 {z:C(0x050d26),h:C(0x1b3357),sd:V(-.35,.5,.8),sc:C(0xa9c3ff),si:.5,hs:C(0x54709f),hg:C(0x24344f),hi:.5,lit:.13,ni:1,ti:C(0x8fb0dd),lamp:3.2,pin:30,ex:1.12}];
MODE.forEach(m=>m.sd.normalize());
const cur={...MODE[0]};for(const k in cur)if(cur[k].clone)cur[k]=cur[k].clone();
let mode=0,mT=1,from=null;const pm=new THREE.PMREMGenerator(R),envS=new THREE.Scene();envS.add(new THREE.Mesh(sky.geometry,skyM));let envRT=null;envS.children[0].frustumCulled=false;
function env(){const e=pm.fromScene(envS,0,.1,5000);scene.environment=e.texture;envRT&&envRT.dispose();envRT=e;}
function applyLight(){U.uZ.value.copy(cur.z);U.uHz.value.copy(cur.h);U.uSun.value.copy(cur.sd).normalize();U.uSunC.value.copy(cur.sc).multiplyScalar(cur.si/3.9);U.uLit.value=cur.lit;U.uNight.value=cur.ni;U.uTint.value.copy(cur.ti);scene.fog.color.copy(cur.h);sun.color.copy(cur.sc);sun.intensity=cur.si;hemi.color.copy(cur.hs);hemi.groundColor.copy(cur.hg);hemi.intensity=cur.hi;M.lamp.emissiveIntensity=cur.lamp;pIn.intensity=cur.pin;pOut.intensity=cur.ni*18;M.pool.emissive.setRGB(.02,.5,.55);M.pool.emissiveIntensity=cur.ni*.75;R.toneMappingExposure=cur.ex;}
function setMode(i){mode=i;from={};for(const k in cur)from[k]=cur[k].clone?cur[k].clone():cur[k];mT=still?1:0;if(still)lerpMode(1);for(const b of $('tod').children)b.setAttribute('aria-pressed',b.dataset.m==i);}
function lerpMode(q){const m=MODE[mode];for(const k in cur)cur[k].isColor||cur[k].isVector3?cur[k].copy(from[k]).lerp(m[k],q):cur[k]=mix(from[k],m[k],q);applyLight();if(q===1)env();shadowFor(true);}
let shKey='';
function shadowFor(force){const near=pT>.45,k=near?'v'+sel:'o';if(k===shKey&&!force)return;shKey=k;const v=VIL[sel],c=near?V(v.x,1.5,v.z):V(0,0,18),r=near?17:138,s=sun.shadow.camera;sun.target.position.copy(c);sun.position.copy(c).addScaledVector(U.uSun.value,near?70:320);s.left=s.bottom=-r;s.right=s.top=r;s.near=1;s.far=near?150:640;s.updateProjectionMatrix();sun.shadow.normalBias=near?.03:.35;sun.shadow.bias=near?-.0004:-.0012;sun.target.updateMatrixWorld();R.shadowMap.needsUpdate=true;}

/* ---------- kamera: 0 øen · 1 villaen · 2 værelset · 3 udsigten · 4 terrassen ---------- */
let sel=5,prevSel=5,swT=1,p=0,pT=0,az=.12,el=.36,zoom=1,lx=0,ly=0,lxT=0,lyT=0,auto=!still;
const mL=new THREE.Matrix4(),UP=V(0,1,0),look=(a,b)=>new THREE.Quaternion().setFromRotationMatrix(mL.lookAt(a,b,UP));
const portrait=()=>innerWidth/innerHeight<.85;
function pose(s,v){const W=v.k==='h'?5.4:4.6,big=v.k==='h';
 if(s===0){const d=(portrait()?345:276)*zoom,t=V(0,2,portrait()?30:26),q=V(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d).add(t);return[q,look(q,t),portrait()?46:42];}
 const L=s===1?(portrait()?[[8,8.2,30],[0,1.2,0],50]:[[11,6.6,20],[.4,1.1,0],44]):s===2?[[.55,1.62,.9],[-.05,1.05,-6.4],portrait()?76:62]:s===3?[[W-1.7,1.58,-6.1],[-.7,1.02,4],portrait()?80:70]:[[big?.7:1.1,1.68,.35],[-1.3,big?.55:.7,9],portrait()?78:70];
 const a=v.w(V(...L[0])),b=v.w(V(...L[1]));return[a,look(a,b),L[2]];}
const qa=new THREE.Quaternion(),pa=V();let fov=42;
function camAt(x,v){const i=Math.min(3,Math.floor(x)),f=x-i,e=sm(0,1,f),A=pose(i,v),B=pose(i+1,v);
 if(i===0){const h=Math.pow(1-e,1.6);pa.lerpVectors(B[0],A[0],h);pa.y=mix(B[0].y,A[0].y,Math.pow(1-e,1.25));qa.slerpQuaternions(A[1],B[1],e);}
 else if(i===1){const m=v.w(V(3.2,3,10));pa.set(0,0,0).addScaledVector(A[0],(1-e)*(1-e)).addScaledVector(m,2*e*(1-e)).addScaledVector(B[0],e*e);qa.slerpQuaternions(A[1],B[1],e);}
 else if(i===2){const m=v.w(V(2.2,1.6,-1.6));pa.set(0,0,0).addScaledVector(A[0],(1-e)*(1-e)).addScaledVector(m,2*e*(1-e)).addScaledVector(B[0],e*e);qa.slerpQuaternions(A[1],B[1],sm(.12,1,e));}
 else{const m=v.w(V(1.7,1.62,-2.4));pa.set(0,0,0).addScaledVector(A[0],(1-e)*(1-e)).addScaledVector(m,2*e*(1-e)).addScaledVector(B[0],e*e);qa.slerpQuaternions(A[1],B[1],e);}
 fov=mix(A[2],B[2],e);return[pa.clone(),qa.clone()];}
const eu=new THREE.Euler(0,0,0,'YXZ');
function camera(dt){p+=(pT-p)*(still?1:1-Math.exp(-dt*(pT===0||p<1?2.1:2.7)));if(Math.abs(pT-p)<.0006)p=pT;
 let[a,q]=camAt(p,VIL[sel]);
 if(swT<1){swT=Math.min(1,swT+dt/(still?.001:1.9));const e=sm(0,1,swT),[a0,q0]=camAt(p,VIL[prevSel]);const lift=Math.sin(Math.PI*e)*sm(.4,1,p)*(8+a.distanceTo(a0)*.16);a.lerpVectors(a0,a,e);a.y+=lift;q=q0.slerp(q,e);if(swT===1)shadowFor();}
 const k=1-Math.exp(-dt*9);lx+=(lxT-lx)*k;ly+=(lyT-ly)*k;const w=sm(.55,1,p);
 cam.position.copy(a);eu.setFromQuaternion(q);eu.y+=lx*w;eu.x=clamp(eu.x+ly*w,-1.2,1.1);eu.z=0;cam.quaternion.setFromEuler(eu);
 if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix();}}
function go(s){pT=clamp(s,0,4);lxT=lyT=0;document.body.classList.add('moved');auto=false;rail();shadowLater();if(s===0)zoom=1;}
let shT=0;function shadowLater(){clearTimeout(shT);shT=setTimeout(()=>shadowFor(),still?0:pT>0?260:900);}
function lights(){const v=VIL[sel];pIn.position.copy(v.w(V(0,2.3,-3)));pOut.position.copy(v.w(V(0,2.2,3.4)));}
function pick(i,fly){i=(i+VIL.length)%VIL.length;if(i!==sel){prevSel=sel;sel=i;swT=p<.02||still?1:0;lights();shKey='';shadowLater();}lxT=lyT=0;ui();if(fly&&pT===0)go(1);}

/* ---------- styring ---------- */
const cv=$('gl');let dr=null,pt=new Map(),pd=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);dr={x:e.clientX,y:e.clientY,m:0};cv.classList.add('drag');auto=false;if(pt.size===2){const[a,b]=[...pt.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1]);}});
cv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;pt.set(e.pointerId,[e.clientX,e.clientY]);
 if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pT===0){zoom=clamp(zoom*pd/d,.55,1.25);}pd=d;return;}
 const dx=e.clientX-dr.x,dy=e.clientY-dr.y;dr.x=e.clientX;dr.y=e.clientY;dr.m+=Math.abs(dx)+Math.abs(dy);if(dr.m>12)document.body.classList.add('moved');
 if(pT===0){az-=dx*.0025;el=clamp(el+dy*.0025,.16,1.15);}else{const k=.0022*cam.fov/45*1.4;lxT+=dx*k;lyT=clamp(lyT+dy*k,-.9,.9);if(pT===1){lxT=clamp(lxT,-.7,.7);}}});
const up=e=>{pt.delete(e.pointerId);if(!pt.size)cv.classList.remove('drag');};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
let wa=0,wl=0;cv.addEventListener('wheel',e=>{e.preventDefault();const n=performance.now();if(n-wl<650)return;wa=n-(cv._w||0)>250?0:wa;cv._w=n;wa+=e.deltaY*(e.deltaMode?30:1);if(Math.abs(wa)>45){wl=n;go(Math.round(pT)+(wa>0?1:-1));wa=0;}},{passive:false});
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[.14,0],ArrowRight:[-.14,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(k){e.preventDefault();auto=false;if(pT===0){az-=k[0];el=clamp(el+k[1],.16,1.15);}else{lxT+=k[0];lyT=clamp(lyT+k[1],-.9,.9);}}else if(e.key==='Enter')go(Math.round(pT)+1);else if(e.key==='Escape')go(0);});

/* ---------- booking (demo) ---------- */
const DAY=864e5,iso=d=>new Date(d-new Date(d).getTimezoneOffset()*6e4).toISOString().slice(0,10),mid=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12).getTime();};
const today=mid(iso(Date.now()));let start=today+DAY*35,nights=7;
const taken=(v,d)=>hash(v.no*3.7,Math.floor((Math.round(d/DAY)+v.no*2)/9)*1.3)<.13;
const free=(v,s,n)=>{for(let i=0;i<n;i++)if(taken(v,s+i*DAY))return false;return true;};
const nextFree=(v,s,n)=>{for(let i=1;i<400;i++)if(free(v,s+i*DAY,n))return s+i*DAY;return s;};
const kr=n=>L==='da'?n.toLocaleString('da-DK')+' kr.':'DKK '+n.toLocaleString('en-GB'),dt=(d,y)=>new Date(d).toLocaleDateString(L==='da'?'da-DK':'en-GB',{day:'numeric',month:'long',...(y?{year:'numeric'}:{})});
const PIN=VIL.map((v,i)=>{const b=document.createElement('button');b.type='button';b.className='pin';b.textContent=v.no;b.onclick=()=>pick(i,true);$('pins').append(b);return b;});
function rail(){[...$('rail').children].forEach((b,i)=>i===Math.round(pT)?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));$('pins').classList.toggle('off',pT>0);}
function ui(){const v=VIL[sel],x=t(),ok=free(v,start,nights);for(const w of VIL)w.n=x.types[w.k][0];
 $('vn').textContent=v.n;$('vf').textContent=x.facts(v);$('vd').textContent=x.types[v.k][1];$('nn').textContent=nights;$('date').value=iso(start);
 $('sum').className='sum'+(ok?'':' no');$('tot').textContent=ok?kr(v.pr*nights):x.full;$('pn').textContent=ok?x.total(nights):'';$('cta').textContent=ok?x.book:x.next(dt(nextFree(v,start,nights)));
 PIN.forEach((b,i)=>{const f=!free(VIL[i],start,nights);b.classList.toggle('full',f);b.setAttribute('aria-pressed',i===sel);b.setAttribute('aria-label',x.pin(VIL[i],f));});}
function lang(){const x=t();document.documentElement.lang=L;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=x[e.dataset.t]);$('lb').textContent=L==='da'?'EN':'DA';$('lb').setAttribute('aria-label',L==='da'?'Switch to English':'Skift til dansk');$('hint').textContent=x.hint;
 $('rail').setAttribute('aria-label',x.rail);$('rail').replaceChildren(...x.stages.map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=()=>go(i);return b;}));
 for(const[i,k]of[['prev','prev'],['next','nxt'],['nm','less'],['np','more'],['dx','close']])$(i).setAttribute('aria-label',x[k]);rail();ui();}
$('lb').onclick=()=>{L=L==='da'?'en':'da';try{localStorage.setItem('solvig-lang',L);}catch(e){}lang();};
$('prev').onclick=()=>pick(sel-1);$('next').onclick=()=>pick(sel+1);$('nm').onclick=()=>{nights=Math.max(1,nights-1);ui();};$('np').onclick=()=>{nights=Math.min(28,nights+1);ui();};
if(!free(VIL[sel],start,nights))start=nextFree(VIL[sel],start,nights);
$('date').min=iso(today+DAY);$('date').max=iso(today+DAY*540);$('date').onchange=e=>{if(e.target.value)start=clamp(mid(e.target.value),today+DAY,today+DAY*540);ui();};
for(const b of $('tod').children)b.onclick=()=>setMode(+b.dataset.m);
$('cta').onclick=()=>{const v=VIL[sel],x=t();if(!free(v,start,nights)){start=nextFree(v,start,nights);return ui();}
 $('dh').textContent=x.dh;$('dd').replaceChildren(...[`${v.no} · ${v.n}`,dt(start,1),dt(start+nights*DAY,1),nights,kr(v.pr*nights)].flatMap((s,i)=>{const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=x.rows[i];b.textContent=s;return[a,b];}));$('dlg').showModal();};
$('dx').onclick=()=>$('dlg').close();$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close();});

/* ---------- løkke ---------- */
function resize(){const w=innerWidth,h=innerHeight;R.setPixelRatio(PR);R.setSize(w,h,false);cam.aspect=w/h;
 if(w>760)cam.setViewOffset(w,h,-Math.min(170,w*.065),0,w,h);else cam.setViewOffset(w,h,0,h*.1,w,h);cam.updateProjectionMatrix();}
addEventListener('resize',resize);
const tv=V();function pins(){if(pT>0&&p>.3)return;cam.updateMatrixWorld();const w=innerWidth,h=innerHeight;VIL.forEach((v,i)=>{tv.set(v.x,v.y+8,v.z).project(cam);PIN[i].style.transform=`translate(${(tv.x+1)/2*w}px,${(1-tv.y)/2*h}px) translate(-50%,-100%)`;PIN[i].style.display=tv.z<1?'':'none';});}
let last=0,acc=0,cnt=0,wait=1.5,T0=0;
function perf(dt){if((wait-=dt)>0)return;acc+=dt;if(++cnt<30)return;const ms=acc/cnt*1000;acc=cnt=0;if(ms>24&&PR>.7){PR=Math.max(.7,PR-.2);resize();wait=.6;}else if(ms<12&&PR<PRMAX){PR=Math.min(PRMAX,PR+.15);resize();wait=3;}}
function step(dt,skip){if(!still)T0+=dt;U.uT.value=T0;M.pool.normalMap.offset.set(0,0);if(auto&&pT===0)az+=dt*.022;if(mT<1){mT=Math.min(1,mT+dt/1.6);lerpMode(sm(0,1,mT));}camera(dt);sea.position.set(0,0,0);pins();if(!skip)R.render(scene,cam);}
function frame(n){requestAnimationFrame(frame);if(document.hidden){last=0;return;}const d=last?Math.min((n-last)/1000,.1):.016;last=n;perf(d);step(d);}
applyLight();env();resize();lang();lights();shadowFor(true);
window.SOLVIG={go,pick,setMode,step,jump(s,i,m){auto=false;if(i!=null){sel=prevSel=i;swT=1;lights();ui();}if(m!=null){setMode(m);mT=1;lerpMode(1);}pT=p=s;lx=ly=lxT=lyT=0;shKey='';shadowFor(true);rail();step(.001);},info:()=>R.info.render,get p(){return p}};
step(.016);$('load').classList.add('done');
if(!window.SOLVIG_STOP)requestAnimationFrame(frame);window.SOLVIG_OK=true;
