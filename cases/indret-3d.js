/* Målfast – et foto bliver til plantegning og 3D-model, som man kan flytte rundt i.
   Alt kører i browseren: ingen tjeneste, ingen løbende udgift, og fotoet forlader aldrig enheden.
   Mål i cm. x mod højre, z ud mod kameraet, bagvæggen (N) er z=0. r er grader mod uret set oppefra. */
import * as THREE from 'three';
import {lysLoekke,lysSkygge} from '/lib/lys.js?v=1';lysLoekke(THREE);lysSkygge(THREE);
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {TING,byg,mat,alleMat,udeMat,UDE} from './indret-ting.js?v=1';
import {T,NAVN,forstaa} from './indret-ord.js?v=2';
const $=i=>document.getElementById(i),V=(x,y,z)=>new THREE.Vector3(x,y,z),cl=(x,a,b)=>Math.min(b,Math.max(a,x)),R=Math.PI/180,rnd=Math.random;
const Q=new URLSearchParams(location.search),grov=matchMedia('(pointer:coarse)').matches,rolig=matchMedia('(prefers-reduced-motion: reduce)').matches,smal=()=>innerWidth<900;
let L='da';try{L=localStorage.getItem('maalfast-l')||L}catch(e){}if(T[Q.get('l')])L=Q.get('l');if(!T[L])L='da';
const t=()=>T[L],navn=i=>i.n||NAVN[L][i.t],VAEG=['N','E','S','W'];

/* ---------- rummene ---------- */
const o=(t,wa,p,w,h,y)=>({t,wa,p,w,h,y});
const RUM={
 foto:{w:389,d:540,h:250,vaeg:'#e9e6e0',gulv:'moerk',foto:{src:'/media/px/9565782-1400.webp',W:1400,H:933,x0:308,y0:108,x1:1230,y1:700,vx:741,vy:376,f:1200},ting:[
  o('vindue','E',140,190,205,20),o('aabning','W',262,220,222,0),
  {t:'hjsofa',x:138,z:75,r:0,w:250,d:142,h:93,c:'#a5a6a8'},{t:'sofabord',x:187,z:142,w:105,d:58,h:44},{t:'potte',x:187,z:138,y:44,w:20,d:20,h:27},{t:'taeppe',x:188,z:222,w:300,d:200,c:'#e6e2d8'},
  {t:'reol',x:326,z:17,w:100,d:31,h:123},{t:'puf',x:327,z:108,w:78,d:58,h:38,c:'#9a5a48'},{t:'soejle',x:277,z:120,w:22,d:22,h:250},{t:'laenestol',x:262,z:372,r:180,c:'#b98452'},
  {t:'hylde',wa:'N',p:192,y:169,w:276,d:20,h:3},{t:'billede',wa:'N',p:141,y:173,w:41,h:55},{t:'billede',wa:'N',p:263,y:173,w:35,h:46,c:'#d9b98c'},{t:'haengeplante',wa:'N',p:86,y:92,w:52,d:26,h:114},{t:'potte',x:352,z:18,y:123,w:30,d:26,h:48,c:'#f1efe9'}]},
 /* Vesterlys: samme rum, mål og farver som i tårnet (cases/bolig-3d.html). Den buede facade er rettet ud. */
 v_tv:{w:860,d:630,h:270,vaeg:'#ece6da',gulv:'sild',ting:[o('vindue','S',430,780,245,3),o('vindue','W',300,480,245,3),o('aabning','N',570,190,235,0),
  {t:'koekken',x:828,z:245,r:-90,w:390,c:'#39483f'},{t:'koekkenoe',x:625,z:255,r:-90,w:250,d:95,c:'#efeeea'},{t:'barstol',x:548,z:180,r:90,c:'#b98a5c'},{t:'barstol',x:548,z:255,r:90,c:'#b98a5c'},{t:'barstol',x:548,z:330,r:90,c:'#b98a5c'},{t:'pendel',x:625,z:190,w:26,d:26,h:75},{t:'pendel',x:625,z:320,w:26,d:26,h:75},
  {t:'spisebord',x:365,z:475,w:210,d:95,c:'#6f4a30'},{t:'stol',x:299,z:405,c:'#5c6e70'},{t:'stol',x:365,z:405,c:'#5c6e70'},{t:'stol',x:431,z:405,c:'#5c6e70'},{t:'stol',x:299,z:545,r:180,c:'#cdbfa8'},{t:'stol',x:365,z:545,r:180,c:'#cdbfa8'},{t:'stol',x:431,z:545,r:180,c:'#cdbfa8'},{t:'pendel',x:365,z:475,w:60,d:60,h:72,c:'#efe9dc'},
  {t:'hjsofa',x:210,z:82,w:315,d:160,h:82,c:'#7f959b'},{t:'taeppe',x:235,z:215,w:330,d:250,c:'#e6ddcf'},{t:'rundbord',x:262,z:200,w:92,d:92,h:36,c:'#d3c4ab'},{t:'sidebord',x:350,z:262,w:56,d:56,h:46,c:'#6f4a30'},{t:'laenestol',x:80,z:340,r:129,c:'#d8c9ae'},{t:'plante',x:110,z:500,w:75,d:75,h:190,c:'#cfc6b6'},{t:'gulvlampe',x:28,z:205},{t:'billede',wa:'N',p:205,y:112,w:150,h:100}]},
 v_mf:{w:380,d:770,h:270,vaeg:'#ece6da',gulv:'moerk',ting:[o('vindue','S',190,344,245,3),o('aabning','E',190,300,240,0),
  {t:'koekken',x:31,z:180,r:90,w:310,c:'#c79a68'},{t:'rundbord',x:262,z:300,w:104,d:104,c:'#d3c4ab'},{t:'stol',x:303,z:359,r:-146,c:'#c9b79c'},{t:'stol',x:293,z:235,r:-25,c:'#c9b79c'},{t:'stol',x:190,z:306,r:95,c:'#c9b79c'},{t:'pendel',x:262,z:300,w:40,d:40,h:95,c:'#a5502f'},
  {t:'sofa',x:48,z:565,r:90,w:215,c:'#a5502f'},{t:'taeppe',x:185,z:565,w:200,d:270,c:'#e2d3bf'},{t:'rundbord',x:180,z:565,w:80,d:80,h:34,c:'#efeeea'},{t:'tvbord',x:358,z:565,r:-90,w:170,d:40},{t:'tv',wa:'E',p:565,y:75,w:125},{t:'plante',x:42,z:726,w:60,d:60,h:150,c:'#c67b5c'},{t:'billede',wa:'W',p:565,y:117,w:85,h:110},{t:'gulvlampe',x:30,z:425}]},
 v_th:{w:540,d:710,h:270,vaeg:'#ece6da',gulv:'sild',ting:[o('vindue','S',270,504,245,3),o('aabning','N',285,180,235,0),o('doer','E',648,85,208,0),
  {t:'koekken',x:31,z:208,r:90,w:350,c:'#e8e2d6'},{t:'spisebord',x:270,z:220,r:90,w:210,d:95},{t:'stol',x:201,z:154,r:90,c:'#cdbfa8'},{t:'stol',x:201,z:220,r:90,c:'#c98f3a'},{t:'stol',x:201,z:286,r:90,c:'#cdbfa8'},{t:'stol',x:339,z:154,r:-90,c:'#c98f3a'},{t:'stol',x:339,z:220,r:-90,c:'#cdbfa8'},{t:'stol',x:339,z:286,r:-90,c:'#cdbfa8'},{t:'pendel',x:270,z:165,w:38,d:38,h:95,c:'#e8e2d6'},{t:'pendel',x:270,z:275,w:38,d:38,h:95,c:'#e8e2d6'},
  {t:'sofa',x:240,z:448,w:270,d:96,c:'#d6c8b0'},{t:'taeppe',x:250,z:580,w:310,d:210,c:'#e3d9c6'},{t:'rundbord',x:240,z:588,w:100,d:100,h:34},{t:'tvbord',x:519,z:505,r:-90,w:175,d:40},{t:'tv',wa:'E',p:505,y:75,w:140,h:80},{t:'laenestol',x:62,z:625,r:115,c:'#7d8f6a'},{t:'gulvlampe',x:50,z:500},{t:'plante',x:492,z:60,h:170,c:'#d8cfc0'},{t:'billede',wa:'E',p:200,y:112,w:90,h:115}]},
 v_ph:{w:840,d:820,h:295,vaeg:'#ece6da',gulv:'flise',ting:[o('vindue','S',420,760,275,3),o('vindue','W',430,560,275,3),o('aabning','E',560,480,275,0),
  {t:'koekken',x:525,z:32,w:590,c:'#6f4a30'},{t:'koekkenoe',x:500,z:245,w:330,d:110,c:'#efeeea'},{t:'barstol',x:365,z:330,r:180,c:'#c9b79c'},{t:'barstol',x:455,z:330,r:180,c:'#c9b79c'},{t:'barstol',x:545,z:330,r:180,c:'#c9b79c'},{t:'barstol',x:635,z:330,r:180,c:'#c9b79c'},{t:'pendel',x:390,z:245,w:28,d:28,h:95},{t:'pendel',x:500,z:245,w:28,d:28,h:95},{t:'pendel',x:610,z:245,w:28,d:28,h:95},
  {t:'pejs',x:725,z:525,r:-90,w:250,d:55,h:295,c:'#d9cbb4'},{t:'hjsofa',x:330,z:515,w:400,d:220,h:80,c:'#e3d7c3'},{t:'taeppe',x:330,z:620,w:470,d:380,c:'#e6ddcf'},{t:'rundbord',x:385,z:655,w:124,d:124,h:32,c:'#efeeea'},{t:'sidebord',x:480,z:715,w:60,d:60,h:42,c:'#6f4a30'},{t:'laenestol',x:105,z:725,r:137,c:'#8c3b2e'},{t:'plante',x:70,z:440,w:75,d:75,h:210,c:'#cfc6b6'},{t:'gulvlampe',x:140,z:320}]},
 v_sove:{w:410,d:570,h:270,vaeg:'#a9bcc4',gulv:'sild',ting:[o('vindue','E',280,500,245,3),o('doer','W',115,85,208,0),{t:'seng',x:104,z:340,r:90,w:180,d:205,h:110,c:'#5b7178'},{t:'natbord',x:21,z:464,r:90,c:'#6f4a30'},{t:'natbord',x:21,z:216,r:90,c:'#6f4a30'},{t:'bordlampe',x:21,z:464,y:50},{t:'taeppe',x:160,z:340,w:220,d:290,c:'#e6ddcf'},{t:'skab',x:215,z:31,w:375,h:250,c:'#d5cfc4'},{t:'laenestol',x:318,z:478,r:-134,c:'#c9b79c'},{t:'gulvlampe',x:372,z:378},{t:'billede',wa:'W',p:340,y:140,w:130,h:62}]},
 solhav:{w:912,d:900,h:560,vaeg:'#eeedea',gulv:'flise',foto:{src:'/media/villa/stue-1920.webp',W:1200,H:620,x0:65,y0:49,x1:637,y1:400,vx:430,vy:306,f:545},ting:[
  o('vindue','E',430,820,520,18),o('doer','N',355,112,240,0),{t:'lameller',wa:'N',p:688,y:0,w:318,h:560,c:'#5d5a56'},{t:'tv',wa:'N',p:702,y:62,w:160,h:90},{t:'spejl',wa:'N',p:232,y:0,w:90,h:245,c:'#8a5a35'},
  {t:'sofa',x:490,z:500,r:90,w:330,d:105,h:78,c:'#75706c'},{t:'sofa',x:795,z:385,r:-90,w:400,d:110,h:78,c:'#75706c'},{t:'sidebord',x:640,z:110,c:'#8a5a35'},{t:'sofabord',x:845,z:660,w:120,d:110,h:42,c:'#a8683a'},
  {t:'pendel',x:560,z:220,w:32,h:210,c:'#5d6466'},{t:'pendel',x:640,z:250,w:32,h:290,c:'#5d6466'},{t:'pendel',x:700,z:210,w:32,h:170,c:'#5d6466'}]},
 hus07:{w:700,d:600,h:320,vaeg:'#e9e5dc',gulv:'eg',ting:[o('vindue','S',250,420,290,8),o('aabning','E',380,200,250,0),{t:'sofa',x:340,z:150,w:300,d:100,c:'#8a7e70'},{t:'laenestol',x:130,z:270,r:90,c:'#8a7e70'},{t:'sofabord',x:340,z:285,w:140,d:80},{t:'taeppe',x:340,z:255,w:420,d:300,c:'#b7a78d'},{t:'reol',x:20,z:430,r:90,w:240,d:36,h:220,c:'#b98a5a'},{t:'lameller',wa:'N',p:350,y:0,w:500,h:320},{t:'gulvlampe',x:540,z:110},{t:'plante',x:630,z:530,h:170}]},
 tom:{w:400,d:500,h:250,vaeg:'#eeebe5',gulv:'eg',ting:[o('vindue','N',200,180,130,90),o('doer','S',320,85,208,0)]}
};
function etage(){const m=cl(+Q.get('m2')||82,40,200),r=cl(+Q.get('rum')||3,1,6),a=m*(r<3?.42:.34)*1e4,w=Math.round(Math.sqrt(a*1.3)/10)*10,d=Math.round(a/w/10)*10;
 return{w,d,h:260,vaeg:'#eeebe5',gulv:'sild',id:(Q.get('id')||'').replace(/[^A-Z0-9]/gi,'').slice(0,5),ting:[o('vindue','N',Math.round(w*.5),Math.round(w*.55),225,8),o('doer','S',w-90,90,208,0),{t:'sofa',x:62,z:Math.round(d*.42),r:90,c:'#8fa5a0'},{t:'sofabord',x:165,z:Math.round(d*.42),r:90},{t:'taeppe',x:170,z:Math.round(d*.42),w:230,d:250},{t:'tvbord',x:w-23,z:Math.round(d*.42),w:140,r:-90},{t:'tv',wa:'E',p:Math.round(d*.42),y:75},{t:'plante',x:w-32,z:32,w:50,d:50}]}}

/* ---------- tilstand ---------- */
let S,valgt=null,nr=1,fort=[],frem=[],noegle='foto',billeder=[];
const vk=i=>TING[i.t].on,paaVaeg=i=>vk(i)==='vaeg'||vk(i)==='hul';
function fyld(i){const d=TING[i.t],r={id:nr++,t:i.t,w:i.w||d.w,d:i.d||d.d,h:i.h||d.h,y:i.y??d.y??0,c:i.c||d.c};if(i.n)r.n=String(i.n).slice(0,34);if(paaVaeg(i)){r.wa=VAEG.includes(i.wa)?i.wa:'N';r.p=i.p??100}else{r.x=i.x??100;r.z=i.z??100;r.r=i.r||0}return r}
function rum(k){const p=k==='etage'?etage():RUM[k]||RUM.foto;return{k,w:p.w,d:p.d,h:p.h,vaeg:p.vaeg,gulv:p.gulv,id:p.id,foto:p.foto,stil:0,lys:0,ting:p.ting.map(fyld)}}
const kopi=()=>JSON.stringify(S,(k,v)=>k==='foto'?undefined:v);
function gem(){fort.push(kopi());if(fort.length>80)fort.shift();frem=[]}
function hent(s){const f=S.foto;S=JSON.parse(s);S.foto=f;if(!S.ting.some(i=>i===valgt||i.id===valgt))valgt=null;alt()}
const fortryd=()=>{if(fort.length){frem.push(kopi());hent(fort.pop())}},gentag=()=>{if(frem.length){fort.push(kopi());hent(frem.pop())}};
const find=id=>S.ting.find(i=>i.id===id),nu=()=>find(valgt);
let gt;function lagr(){clearTimeout(gt);gt=setTimeout(()=>{try{if(S.k!=='eget'&&fort.length)localStorage.setItem('maalfast-'+noegle,kopi())}catch(e){}},400)}

/* ---------- geometri ---------- */
const vl=wa=>wa==='N'||wa==='S'?S.w:S.d;
function pos(i){if(!paaVaeg(i)){const loft=vk(i)==='loft';return{x:i.x,z:i.z,y:loft?S.h-i.h:i.y,r:i.r}}
 return i.wa==='N'?{x:i.p,z:0,y:i.y,r:0}:i.wa==='S'?{x:i.p,z:S.d,y:i.y,r:180}:i.wa==='E'?{x:S.w,z:i.p,y:i.y,r:-90}:{x:0,z:i.p,y:i.y,r:90}}
function halv(i){const a=i.r*R,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return[(i.w*c+i.d*s)/2,(i.w*s+i.d*c)/2]}
function hold(i,suge){
 if(paaVaeg(i)){const l=vl(i.wa);i.w=Math.min(i.w,l-4);i.h=Math.min(i.h,S.h-(vk(i)==='hul'?2:0));i.p=Math.round(cl(i.p,i.w/2+2,l-i.w/2-2));i.y=Math.round(cl(i.y,0,Math.max(0,S.h-i.h)));return}
 const[a,b]=halv(i),flad=i.t==='taeppe';let m=flad?0:1;
 if(suge&&!flad&&vk(i)!=='loft'){if(i.x-a<14)i.x=a+m;else if(S.w-i.x-a<14)i.x=S.w-a-m;if(i.z-b<14)i.z=b+m;else if(S.d-i.z-b<14)i.z=S.d-b-m}
 i.x=a*2>S.w?S.w/2:cl(i.x,a,S.w-a);i.z=b*2>S.d?S.d/2:cl(i.z,b,S.d-b);i.x=Math.round(i.x);i.z=Math.round(i.z)}
function hjoerner(i,m=0){const p=pos(i),a=p.r*R,c=Math.cos(a),s=Math.sin(a),w=i.w/2-m,d=i.d/2-m,z0=paaVaeg(i)?m:-d,z1=paaVaeg(i)?i.d-m:d;return[[-w,z0],[w,z0],[w,z1],[-w,z1]].map(([x,z])=>[p.x+x*c+z*s,p.z-x*s+z*c])}
/* hjørnesofaen er to klodser, så et sofabord kan stå i hjørnet */
function dele(i,m=0){if(i.t!=='hjsofa')return[hjoerner(i,m)];const p=pos(i),a=p.r*R,c=Math.cos(a),s=Math.sin(a),D=Math.min(98,i.d*.66),cw=Math.min(102,i.w*.42),f=(x0,z0,x1,z1)=>[[x0+m,z0+m],[x1-m,z0+m],[x1-m,z1-m],[x0+m,z1-m]].map(([x,z])=>[p.x+x*c+z*s,p.z-x*s+z*c]);return[f(-i.w/2,-i.d/2,i.w/2,-i.d/2+D),f(-i.w/2,-i.d/2,-i.w/2+cw,i.d/2)]}
const stoed=(A,B,m=0)=>dele(A,m).some(a=>dele(B,m).some(b=>rammer(a,b)));
function rammer(A,B){for(const P of[A,B])for(let k=0;k<2;k++){const nx=P[k+1][1]-P[k][1],nz=P[k][0]-P[k+1][0];let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const[x,z]of A){const q=x*nx+z*nz;a0=Math.min(a0,q);a1=Math.max(a1,q)}for(const[x,z]of B){const q=x*nx+z*nz;b0=Math.min(b0,q);b1=Math.max(b1,q)}if(a1<=b0||b1<=a0)return false}return true}
const SID=new Set(['stol','kontorstol','barstol','puf']),BORD=new Set(['spisebord','rundbord','skrivebord','koekkenoe','sofabord']);
function tjek(){const f=[],roed=new Set(),X=S.ting.filter(i=>i.t!=='taeppe'&&vk(i)!=='hul'&&i.t!=='gardin');
 for(const i of X){if(!paaVaeg(i)){const[a,b]=halv(i);if(a*2>S.w+1||b*2>S.d+1){f.push(t().ud(navn(i)));roed.add(i.id)}}}
 for(let a=0;a<X.length;a++)for(let b=a+1;b<X.length;b++){const A=X[a],B=X[b];if(SID.has(A.t)&&BORD.has(B.t)||SID.has(B.t)&&BORD.has(A.t))continue;const pa=pos(A).y,pb=pos(B).y;if(pa+A.h<=pb+3||pb+B.h<=pa+3)continue;if(A.t==='lameller'||B.t==='lameller'||paaVaeg(A)&&paaVaeg(B))continue;
  if(stoed(A,B,2.5)){const[q,r]=B.id===valgt?[B,A]:[A,B];f.push(t().ram(navn(q),navn(r)));roed.add(A.id);roed.add(B.id)}}
 for(const h of S.ting)if(vk(h)==='hul'&&h.t!=='vindue'){const z={...h,d:h.t==='doer'?Math.min(h.w,80):45},H=hjoerner(z,3);for(const i of X)if(!paaVaeg(i)&&vk(i)!=='loft'&&i.y<150&&dele(i,2).some(q=>rammer(H,q))){f.push(t().spaer(navn(i),navn(h)));roed.add(i.id)}}
 return{f,roed}}

/* ---------- 3D ---------- */
const kan=(()=>{try{const c=document.createElement('canvas');return!!(c.getContext('webgl2'))}catch(e){return false}})();
if(!kan){waslaNoGL({img:'/media/case/indret-3d.jpg',title:T.da.h1,text:T.da.lead,links:[['Alle boligdemoer','/cases/maegler.html']]});throw new Error('WebGL mangler')}
const scene=new THREE.Scene(),GL=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true,preserveDrawingBuffer:false});
GL.toneMapping=THREE.ACESFilmicToneMapping;GL.shadowMap.enabled=true;GL.shadowMap.type=THREE.PCFSoftShadowMap;GL.shadowMap.autoUpdate=false;GL.setClearColor(0,0);
const cam=new THREE.PerspectiveCamera(38,1,.05,80);
{const p=new THREE.PMREMGenerator(GL);scene.environment=p.fromScene(new RoomEnvironment(GL),.04).texture;p.dispose()}
const hemi=new THREE.HemisphereLight(0xffffff,0xb9b3a6,1.1),sol=new THREE.DirectionalLight(0xfff4e2,2.1);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);sol.shadow.bias=-.0004;sol.shadow.normalBias=.02;sol.shadow.radius=5;scene.add(hemi,sol,sol.target);
const lamper=[0,1,2].map(()=>{const l=new THREE.PointLight(0xffbe78,0,0,1.5);scene.add(l);return l}),bagI=[new THREE.Color('#dcdbd4'),new THREE.Color('#3b322a')];
const skal=new THREE.Group(),mob=new THREE.Group(),pynt=new THREE.Group();scene.add(skal,mob,pynt);
/* skæremåtten: 10 cm fine streger, 1 m tykke, så alt kan aflæses */
let maatte;{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.fillStyle='#17503f';g.fillRect(0,0,1024,1024);g.strokeStyle='rgba(222,240,190,.17)';g.lineWidth=1.5;for(let i=1;i<10;i++){const q=i*102.4;g.beginPath();g.moveTo(q,0);g.lineTo(q,1024);g.moveTo(0,q);g.lineTo(1024,q);g.stroke()}g.strokeStyle='rgba(228,244,196,.5)';g.lineWidth=5;g.strokeRect(0,0,1024,1024);
 const x=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace;x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=GL.capabilities.getMaxAnisotropy();x.repeat.set(60,60);maatte=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({map:x,roughness:.95,envMapIntensity:.25}));maatte.rotation.x=-Math.PI/2;maatte.position.y=-.105;maatte.receiveShadow=true;scene.add(maatte);scene.fog=new THREE.Fog(0x17503f,16,34)}

/* gulve */
const lærred=(W,H,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;f(c.getContext('2d'),W,H);const x=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace;x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;return x};
let fr=5;const f1=()=>(fr=(fr*16807)%2147483647)/2147483647;
function planke(g,x,y,w,h,hue,s,l){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=`hsl(${hue+f1()*5},${s}%,${l+f1()*9}%)`;g.fillRect(x,y,w,h);for(let i=0;i<16;i++){g.strokeStyle=`rgba(50,25,5,${f1()*.1})`;g.lineWidth=.6+f1()*2;const q=y+f1()*h;g.beginPath();g.moveTo(x,q);g.bezierCurveTo(x+w*.3,q+4,x+w*.6,q-4,x+w,q+f1()*4);g.stroke()}g.strokeStyle='rgba(30,14,4,.4)';g.lineWidth=1.6;g.strokeRect(x,y,w,h);g.restore()}
const GULVE={eg:[2.4,.5,()=>lærred(1024,1024,g=>{for(let r=0;r<16;r++){let x=-f1()*500;while(x<1024){const w=380+f1()*330;planke(g,x,r*64,w,64,33,40,60);x+=w}}})],moerk:[2.4,.38,()=>lærred(1024,1024,g=>{for(let r=0;r<16;r++){let x=-f1()*500;while(x<1024){const w=380+f1()*330;planke(g,x,r*64,w,64,18,38,19);x+=w}}})],
 sild:[.8,.45,()=>{/* stave på 1 × 4, mønstret går op for hver 8. stav */const x=lærred(1024,1024,g=>{const u=128,n=4;for(let y=-8;y<16;y++)for(let k=-2;k<3;k++)planke(g,(y+8*k)*u,y*u,n*u,u,33,38,58);for(let q=-8;q<16;q++)for(let k=-2;k<3;k++){g.save();g.translate((q+1)*u,(q-7+8*k)*u);g.rotate(Math.PI/2);planke(g,0,0,n*u,u,33,38,54);g.restore()}});x.rotation=Math.PI/4;return x}],
 flise:[1.2,.16,()=>lærred(1024,1024,g=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=`hsl(40,5%,${67+f1()*4}%)`;g.fillRect(i*512,j*512,512,512);g.save();g.beginPath();g.rect(i*512,j*512,512,512);g.clip();for(let k=0;k<13;k++){g.strokeStyle=`rgba(90,90,95,${.04+f1()*.12})`;g.lineWidth=.8+f1()*3.4;let x=i*512+f1()*512,y=j*512+f1()*512;g.beginPath();g.moveTo(x,y);for(let q=0;q<7;q++){x+=f1()*110-30;y+=f1()*110-45;g.lineTo(x,y)}g.stroke()}g.restore()}g.strokeStyle='rgba(120,120,118,.75)';g.lineWidth=4;for(const q of[0,512,1024]){g.beginPath();g.moveTo(q,0);g.lineTo(q,1024);g.moveTo(0,q);g.lineTo(1024,q);g.stroke()}})],
 beton:[3,.6,()=>lærred(512,512,g=>{g.fillStyle='#b3b2ae';g.fillRect(0,0,512,512);for(let i=0;i<300;i++){const x=f1()*512,y=f1()*512,r=20+f1()*70,a=g.createRadialGradient(x,y,0,x,y,r),v=f1()>.5?255:70;a.addColorStop(0,`rgba(${v},${v},${v},.045)`);a.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=a;for(const ox of[-512,0,512])for(const oy of[-512,0,512]){g.setTransform(1,0,0,1,ox,oy);g.fillRect(x-r,y-r,2*r,2*r)}g.setTransform(1,0,0,1,0,0)}})],
 uld:[.8,1,()=>lærred(256,256,g=>{g.fillStyle='#b8b2a6';g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const v=150+f1()*70|0;g.fillStyle=`rgba(${v},${v-5},${v-14},.6)`;g.fillRect(f1()*256,f1()*256,2,2)}})]};
const gm={};function gulvMat(k){if(gm[k])return gm[k];const[m,r,f]=GULVE[k]||GULVE.eg,x=f();x.repeat.set(1/m,1/m);return gm[k]=new THREE.MeshStandardMaterial({map:x,roughness:r,envMapIntensity:.55})}
const hvid=new THREE.MeshStandardMaterial({color:'#efefea',roughness:.92,envMapIntensity:.35}),hvidV=new THREE.MeshStandardMaterial({color:'#e2e5e1',roughness:.95,envMapIntensity:.35}),hvidG=new THREE.MeshStandardMaterial({color:'#f4f4f0',roughness:.95,envMapIntensity:.3}),hvidH=new THREE.MeshStandardMaterial({color:'#6f8d92',roughness:.7,envMapIntensity:.4});
const vaegM=new THREE.MeshStandardMaterial({roughness:.93,envMapIntensity:.35}),loftM=new THREE.MeshStandardMaterial({color:'#f6f5f1',roughness:.95,envMapIntensity:.3}),kantM=new THREE.MeshStandardMaterial({color:'#f4f3ee',roughness:.8,envMapIntensity:.3});

let vaegge={},loftet;
function byggSkal(){
 skal.traverse(q=>q.geometry&&q.geometry.dispose());skal.clear();vaegge={};const W=S.w/100,D=S.d/100,H=S.h/100,tk=.1,hv=S.stil===1;vaegM.color.set(S.vaeg);
 const g=new THREE.PlaneGeometry(W+.2,D+.2),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(W+.2),uv.getY(i)*(D+.2));
 const gu=new THREE.Mesh(g,hv?hvidG:gulvMat(S.gulv));gu.rotation.x=-Math.PI/2;gu.position.set(W/2,0,D/2);gu.receiveShadow=true;gu.userData.gulv=1;skal.add(gu);
 const pl=new THREE.Mesh(new THREE.BoxGeometry(W+.2,.1,D+.2),hvidV);pl.position.set(W/2,-.051,D/2);pl.castShadow=true;skal.add(pl);
 loftet=new THREE.Mesh(new THREE.BoxGeometry(W+.2,.05,D+.2),hv?hvidV:loftM);loftet.position.set(W/2,H+.025,D/2);loftet.castShadow=true;skal.add(loftet);
 for(const wa of VAEG){const G=new THREE.Group(),l=vl(wa)/100,hor=wa==='N'||wa==='S';vaegge[wa]=G;skal.add(G);
  const stk=(a,b,y0,y1,m,u=0,tyk=tk)=>{if(b-a<.004||y1-y0<.004)return;const e=wa==='E'||wa==='W',q=new THREE.Mesh(new THREE.BoxGeometry(hor?b-a:tyk,y1-y0,hor?tyk:b-a),m),c=(a+b)/2,ud=tk/2-u;q.position.set(hor?c:wa==='E'?W+ud:-ud,(y0+y1)/2,hor?wa==='S'?D+ud:-ud:c);q.castShadow=q.receiveShadow=true;G.add(q)};
  const M=hv?hvidV:vaegM,K=hv?hvidV:kantM,hul=S.ting.filter(i=>i.wa===wa&&vk(i)==='hul').sort((a,b)=>a.p-b.p);let x=wa==='N'||wa==='S'?-.1:0;const slut=wa==='N'||wa==='S'?l+.1:l;
  for(const i of hul){const a=Math.max(x,(i.p-i.w/2)/100),b=(i.p+i.w/2)/100;if(b<=a)continue;stk(x,a,0,H,M);stk(a,b,0,i.y/100,M);stk(a,b,(i.y+i.h)/100,H,M);if(i.y>8)stk(a,b,0,.08,K,.056,.012);stk(Math.max(x,0),a,0,.08,K,.056,.012);x=b}
  stk(x,slut,0,H,M);stk(Math.max(x,0),l,0,.08,K,.056,.012)}
}
function saetStil(G){const hv=S.stil===1;G.traverse(q=>{if(!q.isMesh)return;const m=q.userData.m;q.material=!hv||m.userData.slags==='glas'?m:m===udeMat?hvidH:hvid})}
function stil(i){const p=pos(i),g=i.G;g.position.set(p.x/100,p.y/100,p.z/100);g.rotation.y=p.r*R}
const cache=new Map();
function saetTing(){const levende=new Set();
 for(const i of S.ting){const k=[i.t,i.w,i.d,i.h,i.c].join();let g=cache.get(i.id);if(!g||g.userData.k!==k){if(g){mob.remove(g);g.traverse(q=>q.geometry&&q!==0&&q.geometry.dispose())}g=byg(i);g.userData.k=k;g.userData.id=i.id;cache.set(i.id,g);mob.add(g);g.traverse(q=>q.userData.id=i.id)}Object.defineProperty(i,'G',{value:g,configurable:true,enumerable:false,writable:true});saetStil(g);stil(i);levende.add(i.id)}
 for(const[id,g]of cache)if(!levende.has(id)){mob.remove(g);g.traverse(q=>q.geometry&&q.geometry.dispose());cache.delete(id)}}

/* ---------- kamera ---------- */
const bane={a:.62,p:.95,r:9,m:V(0,0,0),tr:0};let visn='hus',oje={p:V(0,1.6,0),a:0,p2:0,fov:62},flyt=null,ks={p:V(0,5,9),q:new THREE.Quaternion(),fov:38,ox:0,oy:0};
const hj=new THREE.PerspectiveCamera();
function stoer(){return[GL.domElement.clientWidth||1,GL.domElement.clientHeight||1]}
function maalKam(v=visn){const[cw,ch]=stoer(),a=cw/ch;
 if(v==='foto'&&S.foto){const f=S.foto,k=Math.min(cw/f.W,ch/f.H),FW=cw/k,FH=ch/k,s=(f.y1-f.y0)/S.h,D=f.f/s/100;return{p:V((f.vx-f.x0)/s/100,(f.y1-f.vy)/s/100,D),q:new THREE.Quaternion(),fov:2*Math.atan(FH/2/f.f)/R,ox:.5-(f.vx+(FW-f.W)/2)/FW,oy:.5-(f.vy+(FH-f.H)/2)/FH}}
 if(v==='oje'||v==='hjo'){hj.position.copy(oje.p);hj.rotation.set(oje.p2,oje.a,0,'YXZ');return{p:oje.p.clone(),q:hj.quaternion.clone(),fov:a<1?Math.min(88,oje.fov*1.3):oje.fov,ox:0,oy:0}}
 const pol=v==='top'?.001:bane.p,az=v==='top'?0:bane.a,r=bane.r,fov=v==='top'?26:36;hj.position.set(bane.m.x+r*Math.sin(pol)*Math.sin(az),bane.m.y+r*Math.cos(pol),bane.m.z+r*Math.sin(pol)*Math.cos(az));hj.up.set(0,1,0);if(v==='top')hj.rotation.set(-Math.PI/2,0,0);else hj.lookAt(bane.m);return{p:hj.position.clone(),q:hj.quaternion.clone(),fov,ox:0,oy:0}}
function tilpas(){const[cw,ch]=stoer(),a=cw/ch,W=S.w/100,D=S.d/100,H=S.h/100;bane.m.set(W/2,visn==='top'?0:H*.3,D/2);const f=(visn==='top'?26:36)*R/2;
 if(visn==='top')bane.r=Math.max((D/2+.55)/Math.tan(f),(W/2+.5)/Math.tan(f)/a)+.2;else{const rad=Math.hypot(W,D)/2;bane.r=Math.max((rad*.8+H*.42)/Math.tan(f),rad*1.02/Math.tan(f)/a)*1.06}bane.b=bane.r;scene.fog.near=bane.r+7;scene.fog.far=bane.r*1.6+24;bane.min=1.2;bane.max=bane.r*2.2}
function saetOje(v){const W=S.w/100,D=S.d/100;oje.fov=v==='hjo'?64:62;if(v==='hjo'){/* det hjørne, hvor der er mest fri plads foran kameraet */let b=null;for(const[x,z,k]of[[1,1,0],[0,1,.25],[1,0,.5],[0,0,.6]]){const X=x*S.w,Z=z*S.d,u=S.ting.reduce((a,i)=>paaVaeg(i)||i.y+i.h<95||vk(i)==='loft'?a:Math.min(a,Math.hypot(i.x-X,i.z-Z)-Math.min(...halv(i))),160)/160-k;if(!b||u>b.u)b={u,x,z}}
 const sx=b.x?1:-1,sz=b.z?1:-1;oje.p.set(W/2+sx*(W/2-.3),Math.min(2.1,S.h/100-.25),D/2+sz*(D/2-.3));const m=V(W/2-sx*W*.18,.55,D/2-sz*D*.22);oje.a=Math.atan2(oje.p.x-m.x,oje.p.z-m.z);oje.p2=Math.atan2(m.y-oje.p.y,Math.hypot(oje.p.x-m.x,oje.p.z-m.z))}else{oje.p.set(W*.56,1.55,D-.3);oje.a=.12;oje.p2=-.1}}
function brug(k){cam.position.copy(k.p);cam.quaternion.copy(k.q);cam.fov=k.fov;const[w,h]=stoer();cam.aspect=w/h;if(k.ox||k.oy)cam.setViewOffset(w,h,k.ox*w,k.oy*h,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix();ks=k;synlig()}
function synlig(){const p=cam.position,W=S.w/100,D=S.d/100,H=S.h/100,m=.06;const inde=p.x>-m&&p.x<W+m&&p.z>-m&&p.z<D+m;loftet.visible=inde&&p.y<H;const iR=inde&&visn!=='foto'&&!intro&&p.y<H;scene.background=iR?bagI[S.lys]:null;maatte.visible=!iR&&!(visn==='foto'&&S.foto);const s={N:p.z>-m,S:p.z<D+m,E:p.x<W+m,W:p.x>-m};if(!inde&&p.y>H*3.2&&visn==='top')for(const k of VAEG)s[k]=true;for(const k of VAEG)vaegge[k].visible=s[k];for(const i of S.ting)if(i.G)i.G.visible=paaVaeg(i)?s[i.wa]:!(vk(i)==='loft'&&visn==='top')}
const blod=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function gaaTil(v,tid=900){if(v==='foto'&&!S.foto)v='hus';const gl=visn;visn=v;if((v==='oje'||v==='hjo'))saetOje(v);if(v==='top'||v==='hus'&&(gl!=='hus'||!bane.max))tilpas();const fra=ks,til=maalKam();
 document.body.dataset.v=v;for(const b of $('visn').children)b.setAttribute('aria-pressed',b.dataset.v===v);$('hint').textContent=v==='oje'||v==='hjo'?t().hj_oje:grov?t().hj_m:t().hj_d;
 if(rolig||!tid){flyt=null;brug(til)}else flyt={fra,til:()=>maalKam(),t0:performance.now(),tid};blandFoto();maler=1}
let blanding=.6;function blandFoto(){const f=visn==='foto'&&S.foto;$('fo').style.opacity=f?1:0;$('gl').style.opacity=f?blanding:1;$('gl').style.clipPath=f?fotoKlip():'';const vis=!f;$('mixb').hidden=!f}
function fotoKlip(){const f=S.foto,[cw,ch]=stoer(),k=Math.min(cw/f.W,ch/f.H);return`inset(${(ch-f.H*k)/2}px ${(cw-f.W*k)/2}px)`}
function placerFoto(){const f=S.foto;if(!f){$('fo').removeAttribute('src');return}if($('fo').getAttribute('src')!==f.src)$('fo').src=f.src;}

/* ---------- lys og tegning ---------- */
function lys(){const a=S.lys===1;udeMat.map=a?UDE.aften:UDE.dag;hemi.intensity=a?.62:S.stil?.8:1.05;hemi.color.set(a?0xffe3c2:0xffffff);sol.color.set(a?0xffc890:0xfff4e2);sol.intensity=a?.9:S.stil?2.5:2.1;const lp=S.ting.filter(i=>['gulvlampe','bordlampe','pendel'].includes(i.t));lamper.forEach((l,q)=>{const i=a&&lp[q];l.intensity=i?3.2:0;if(i){const p=pos(i);l.position.set(p.x/100,(p.y+(i.t==='pendel'?-8:i.h+6))/100,p.z/100)}});scene.traverse(q=>{if(q.isMesh&&q.material.envMapIntensity!=null&&q.userData.m)q.material.envMapIntensity=a?.12:.5});for(const m of alleMat.values())if(m.userData.lampe)m.emissiveIntensity=a?2.6:.35;
 for(const m of[vaegM,loftM,kantM,hvid,hvidV,hvidG,...Object.values(gm)])m.envMapIntensity=a?.1:.36;GL.toneMappingExposure=a?.95:.92;
 const W=S.w/100,D=S.d/100,r=Math.hypot(W,D)/2+.6,c=sol.shadow.camera;sol.target.position.set(W/2,0,D/2);sol.position.set(W/2+r*.5,r*2.1+2,D/2+r*.75);Object.assign(c,{left:-r,right:r,top:r,bottom:-r,near:.5,far:r*4+6});c.updateProjectionMatrix();GL.shadowMap.needsUpdate=true}
let maler=1,skarp=Math.min(devicePixelRatio||1,grov?1.75:2);
function str(){const[w,h]=stoer();GL.setPixelRatio(skarp);GL.setSize(w,h,false);if(S&&bane.b&&(visn==='hus'||visn==='top')&&!flyt){const k=bane.r/bane.b;tilpas();bane.r*=k}if(!flyt)brug(maalKam());blandFoto();maler=1}
let arbejder=false;
function tik(nuT){requestAnimationFrame(tik);if(document.hidden||arbejder)return;if(flyt){const u=cl((nuT-flyt.t0)/flyt.tid,0,1),e=blod(u),A=flyt.fra,B=flyt.til();brug({p:A.p.clone().lerp(B.p,e),q:A.q.clone().slerp(B.q,e),fov:A.fov+(B.fov-A.fov)*e,ox:A.ox+(B.ox-A.ox)*e,oy:A.oy+(B.oy-A.oy)*e});if(u>=1){const f=flyt;flyt=null;brug(maalKam());f.ok&&f.ok()}maler=1}
 if(!maler)return;maler=0;GL.render(scene,cam);maerker()}
/* nyt udsyn uden animation */
const frisk=()=>{if(!flyt)brug(maalKam());maler=1};

/* ---------- markering og mål ---------- */
const gulM=new THREE.LineBasicMaterial({color:0xffd400,depthTest:false,transparent:true}),roedM=new THREE.LineBasicMaterial({color:0xff4a36,depthTest:false,transparent:true});let mrk=[];
function linje(p,m){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(p),m);l.renderOrder=9;pynt.add(l)}
function markering(roed){pynt.traverse(q=>q.geometry&&q.geometry.dispose());pynt.clear();mrk=[];const y=.03;for(const i of S.ting)if(roed.has(i.id)&&i.id!==valgt){const h=hjoerner(i).map(([x,z])=>V(x/100,y,z/100));linje([...h,h[0]],roedM)}
 const i=nu();if(!i)return;const p=pos(i),m=roed.has(i.id)?roedM:gulM;
 if(paaVaeg(i)){const c=(a,b)=>{const q=i.wa==='N'||i.wa==='S';return V((q?a:p.x+(i.wa==='E'?-3:3))/100,b/100,(q?p.z+(i.wa==='S'?-3:3):a)/100)},a=i.p-i.w/2,b=i.p+i.w/2;linje([c(a,i.y),c(b,i.y),c(b,i.y+i.h),c(a,i.y+i.h),c(a,i.y)],m);
  if(a>4){linje([c(0,i.y+i.h/2),c(a,i.y+i.h/2)],gulM);mrk.push([c(a/2,i.y+i.h/2),Math.round(a)])}if(vl(i.wa)-b>4){linje([c(b,i.y+i.h/2),c(vl(i.wa),i.y+i.h/2)],gulM);mrk.push([c((b+vl(i.wa))/2,i.y+i.h/2),Math.round(vl(i.wa)-b)])}if(i.y>4){linje([c(i.p,0),c(i.p,i.y)],gulM);mrk.push([c(i.p,i.y/2),Math.round(i.y)])}return}
 const h=hjoerner(i).map(([x,z])=>V(x/100,y,z/100));linje([...h,h[0]],m);const[a,b]=halv(i),vx=i.x-a,ex=S.w-i.x-a,nz=i.z-b,sz=S.d-i.z-b,q=(x0,z0,x1,z1,v)=>{if(v<3)return;linje([V(x0/100,y,z0/100),V(x1/100,y,z1/100)],gulM);mrk.push([V((x0+x1)/200,y,(z0+z1)/200),Math.round(v)])};
 vx<ex?q(0,i.z,vx,i.z,vx):q(i.x+a,i.z,S.w,i.z,ex);nz<sz?q(i.x,0,i.x,nz,nz):q(i.x,i.z+b,i.x,S.d,sz)}
const mv=V(0,0,0);function maerker(){const e=$('maerk'),[w,h]=stoer();while(e.children.length<mrk.length)e.append(document.createElement('span'));[...e.children].forEach((s,k)=>{const m=mrk[k];if(!m||flyt||visn==='foto'&&blanding<.05){s.hidden=true;return}mv.copy(m[0]).project(cam);s.hidden=mv.z>1||Math.abs(mv.x)>1||Math.abs(mv.y)>1;s.textContent=m[1]+' '+t().cm;s.style.transform=`translate(${((mv.x+1)/2*w).toFixed(1)}px,${((1-mv.y)/2*h).toFixed(1)}px) translate(-50%,-50%)`})}

/* ---------- plantegning ---------- */
const X=(n,a={},...b)=>`<${n}${Object.entries(a).map(([k,v])=>` ${k}="${v}"`).join('')}>${b.join('')}</${n}>`;
const H=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function symbol(i){const w=i.w,d=i.d,a=-w/2,b=-d/2,r=(x,y,W,H,q=3)=>`<rect x="${x}" y="${y}" width="${Math.max(1,W)}" height="${Math.max(1,H)}" rx="${q}"/>`,k=TING[i.t].g;
 switch(i.t){case'sofa':return r(a,b,w,d,8)+r(a+14,b+20,w-28,d-22,5)+`<path d="M0 ${b+20}V${d/2-2}"/>`;case'hjsofa':{const D=Math.min(98,d*.66),c=Math.min(102,w*.42);return`<path d="M${a+6} ${b}H${-a-6}Q${-a} ${b} ${-a} ${b+6}V${b+D}H${a+c}V${-b}H${a}V${b+6}Q${a} ${b} ${a+6} ${b}Z"/><path d="M${a+17} ${b+20}H${-a-17}V${b+D}M${a+c} ${b+20}V${b+D}"/>`}
 case'laenestol':return r(a,b,w,d,12)+r(a+11,b+17,w-22,d-20,7);case'stol':case'kontorstol':case'barstol':return r(a,b+6,w,d-6,9)+r(a+2,b,w-4,9,4);case'seng':case'enkeltseng':case'barneseng':return r(a,b,w,d,4)+(w>120?r(a+10,b+14,w/2-15,40,8)+r(5,b+14,w/2-15,40,8):r(a+10,b+14,w-20,36,8))+`<path d="M${a} ${b+68}H${-a}"/>`;
 case'rundbord':case'sidebord':case'gulvlampe':case'bordlampe':case'pendel':return`<ellipse rx="${w/2}" ry="${d/2}"/>`+(TING[i.t].g==='lys'?`<path d="M${a*.7} 0H${-a*.7}M0 ${b*.7}V${-b*.7}"/>`:'');case'plante':case'potte':{let s=`<circle r="${Math.min(w,d)*.2}"/>`;for(let q=0;q<8;q++)s+=`<path d="M0 0Q${w*.2} ${-w*.13} ${w*.48} 0Q${w*.2} ${w*.13} 0 0" transform="rotate(${q*45})"/>`;return s}
 case'taeppe':return r(a,b,w,d,1)+r(a+8,b+8,w-16,d-16,1);case'tvbord':case'kommode':case'reol':case'natbord':case'skab':return r(a,b,w,d,1)+`<path d="M${a} ${b}L${-a} ${-b}${i.t==='natbord'?'':`M${-a} ${b}L${a} ${-b}`}"/>`;case'koekken':return r(a,b,w,d,1)+`<circle cx="${a+w*.36-12}" cy="-8" r="7"/><circle cx="${a+w*.36+12}" cy="-8" r="9"/><circle cx="${a+w*.36-12}" cy="13" r="9"/><circle cx="${a+w*.36+12}" cy="13" r="7"/>`+r(a+w*.72,b+14,42,34,4);case'koekkenoe':return r(a,b,w,d,2);
 case'toilet':return r(a,b,w,17,4)+`<ellipse cy="8" rx="${w*.45}" ry="${d*.32}"/>`;case'badekar':return r(a,b,w,d,6)+r(a+7,b+7,w-14,d-14,d*.4);case'bruser':return r(a,b,w,d,2)+`<path d="M${a} ${b}L${-a} ${-b}M${-a} ${b}L${a} ${-b}"/><circle r="6"/>`;case'vask':return r(a,b,w,d,3)+`<ellipse rx="${w*.28}" ry="${d*.28}" cy="3"/>`;case'soejle':return`<g class="fuld">${r(a,b,w,d,3)}</g>`;case'kasse':return r(a,b,w,d,2)}
 return r(a,b,w,d,3)}
function plan(kunBillede,roed=new Set()){const W=S.w,D=S.d,tk=10,m=52;let s='';
 s+=X('rect',{x:0,y:0,width:W,height:D,class:'pg'});const lag=[...S.ting].filter(i=>!paaVaeg(i)).sort((a,b)=>(a.t==='taeppe'?0:1)-(b.t==='taeppe'?0:1)||pos(a).y-pos(b).y);
 for(const i of lag)s+=`<g class="pt${i.id===valgt&&!kunBillede?' on':''}${roed.has(i.id)&&!kunBillede?' ro':''}${i.t==='taeppe'?' ta':''}" data-id="${i.id}" transform="translate(${i.x} ${i.z}) rotate(${-i.r})">${symbol(i)}</g>`;
 s+=`<path class="pv" fill-rule="evenodd" d="M${-tk} ${-tk}H${W+tk}V${D+tk}H${-tk}ZM0 0V${D}H${W}V0Z"/>`;
 for(const i of S.ting.filter(paaVaeg)){const p=pos(i),w=i.w,on=i.id===valgt&&!kunBillede?' on':'';let g;if(vk(i)==='hul'){g=`<rect class="hu" x="${-w/2}" y="${-tk-.6}" width="${w}" height="${tk+1.2}"/>`;if(i.t==='vindue')g+=`<path d="M${-w/2} ${-tk}H${w/2}M${-w/2} ${-tk/2}H${w/2}M${-w/2} 0H${w/2}"/>`;else if(i.t==='doer')g+=`<path d="M${-w/2} 0V${w}A${w} ${w} 0 0 0 ${w/2} 0"/>`;else g+=`<path stroke-dasharray="7 6" d="M${-w/2} ${-tk}H${w/2}M${-w/2} 0H${w/2}"/>`;g+=`<rect class="gr" x="${-w/2}" y="-24" width="${w}" height="44"/>`}else g=`<rect class="wl" x="${-w/2}" y="0" width="${w}" height="${cl(i.d,4,9)}"/><rect class="gr" x="${-w/2}" y="-8" width="${w}" height="30"/>`;
  s+=`<g class="pt vg${on}" data-id="${i.id}" transform="translate(${p.x} ${p.z}) rotate(${-p.r})">${g}</g>`}
 const f=Math.max(W,D)/560*(kunBillede?17:22),me=v=>(v/100).toLocaleString(L==='ar'?'en':L==='en'?'en':'da-DK',{minimumFractionDigits:2})+' m';
 s+=`<g class="md" font-size="${f}"><path d="M0 ${-m*.62}H${W}M0 ${-m*.62-7}v14M${W} ${-m*.62-7}v14M${-m*.62} 0V${D}M${-m*.62-7} 0h14M${-m*.62-7} ${D}h14"/><text x="${W/2}" y="${-m*.62-8}" text-anchor="middle">${me(W)}</text><text transform="translate(${-m*.62-8} ${D/2}) rotate(-90)" text-anchor="middle">${me(D)}</text></g>`;
 const i=nu();if(i&&!kunBillede&&!paaVaeg(i)){const[a,b]=halv(i),q=[];const vx=i.x-a,ex=W-i.x-a,nz=i.z-b,sz=D-i.z-b;const l=(x0,y0,x1,y1,v)=>v>12&&q.push(`<path d="M${x0} ${y0}L${x1} ${y1}"/><text x="${(x0+x1)/2}" y="${(y0+y1)/2-4}" font-size="${f}" text-anchor="middle">${Math.round(v)}</text>`);l(0,i.z,vx,i.z,vx);l(i.x+a,i.z,W,i.z,ex);l(i.x,0,i.x,nz,nz);l(i.x,i.z+b,i.x,D,sz);s+=`<g class="af">${q.join('')}</g>`}
 return{s,vb:`${-m-f} ${-m-f} ${W+m*1.4+f} ${D+m*1.4+f}`}}
function tegnPlan(roed){const p=plan(false,roed),e=$('plan');e.setAttribute('viewBox',p.vb);e.innerHTML=p.s;$('m2').textContent=(S.w*S.d/1e4).toLocaleString(L==='da'?'da-DK':'en',{maximumFractionDigits:1})+' m²'}

/* ---------- opdater alt ---------- */
let sidsteS='';
function alt(let3){const k=[S.w,S.d,S.h,S.vaeg,S.gulv,S.stil,...S.ting.filter(i=>vk(i)==='hul').map(i=>[i.wa,i.p,i.w,i.h,i.y])].join();if(k!==sidsteS){sidsteS=k;byggSkal()}
 saetTing();lys();const{f,roed}=tjek();tegnPlan(roed);markering(roed);synlig();blandFoto();if(!flyt)brug(maalKam());maler=1;
 const st=$('stat');st.textContent=f.length?f[0]+(f.length>1?` (+${f.length-1})`:''):t().frit;st.dataset.f=f.length?1:0;$('und').disabled=!fort.length;$('red').disabled=!frem.length;
 if(!let3){liste();inspekt();rumPanel()}lagr()}
function flytning(){const i=nu();if(!i)return;if(vk(i)==='hul'){alt(1);opdFelter();return}stil(i);const{f,roed}=tjek();tegnPlan(roed);markering(roed);GL.shadowMap.needsUpdate=true;const st=$('stat');st.textContent=f.length?f[0]:t().frit;st.dataset.f=f.length?1:0;synlig();maler=1}

/* ---------- panel: målliste, inspektør, rum ---------- */
const ml=i=>paaVaeg(i)||vk(i)==='loft'?`${i.w} × ${i.h}`:i.t==='taeppe'?`${i.w} × ${i.d}`:`${i.w} × ${i.d} × ${i.h}`;
function liste(){$('lst').innerHTML=S.ting.map(i=>`<li><button type="button" data-id="${i.id}"${i.id===valgt?' class="on"':''}><i style="background:${H(i.c)}"></i><span>${H(navn(i))}</span><b dir="ltr">${ml(i)}</b></button></li>`).join('')}
$('lst').onclick=e=>{const b=e.target.closest('[data-id]');if(b)vaelg(+b.dataset.id)};
function vaelg(id){valgt=id;const{roed}=tjek();tegnPlan(roed);markering(roed);liste();inspekt();maler=1}
const PAL=['#f6f5f1','#d3c4ab','#a5a6a8','#4a4e50','#262829','#c79a68','#6f4a30','#b5653c','#a4553f','#c99a35','#5f8064','#a9b8a2','#8fa5b3','#46698c','#d9aea6'],VP=['#f6f5f1','#eeebe5','#e3ddd0','#d3c4ab','#a9b8a2','#8ea39a','#aac4d3','#8fa5b3','#d9aea6','#c98f73','#5b6f64','#3d4a55'];
const prik=(P,nu)=>P.map(c=>`<button type="button" data-c="${c}" aria-label="${c}" aria-pressed="${c===nu}" style="--c:${c}"></button>`).join('')+`<label style="--c:${H(nu)}" title="${t().farve}"><input type="color" value="${/^#[0-9a-f]{6}$/i.test(nu)?nu:'#ffffff'}" aria-label="${t().farve}"></label>`;
function inspekt(){const i=nu(),e=$('ins');document.body.classList.toggle('har',!!i);e.hidden=!i;if(!i)return;$('inn').textContent=navn(i);const d=TING[i.t],hul=vk(i)==='hul',F=[['w','b']];if(!paaVaeg(i))F.push(['d','d']);if(i.t!=='taeppe')F.push(['h','h']);if(paaVaeg(i)||['bordlampe','potte'].includes(i.t))F.push(['y','y']);
 $('inf').innerHTML=F.map(([k,n])=>`<label><span>${t()[n]}</span><input type="number" inputmode="numeric" data-k="${k}" min="${k==='y'?0:3}" max="1500" value="${i[k]}"></label>`).join('');$('inf').style.setProperty('--n',F.length);$('inc').innerHTML=prik(PAL,i.c);$('inc').hidden=['tv'].includes(i.t);$('rl').hidden=$('rr').hidden=paaVaeg(i)}
function opdFelter(){const i=nu();if(i)for(const f of $('inf').querySelectorAll('input'))if(f!==document.activeElement)f.value=i[f.dataset.k]}
$('inf').addEventListener('change',e=>{const i=nu(),k=e.target.dataset.k;if(!i||!k)return;const v=Math.round(+e.target.value);if(!isFinite(v))return;gem();i[k]=cl(v,k==='y'?0:3,k==='h'||k==='y'?S.h:1500);hold(i);alt(1);liste();e.target.value=i[k]});
$('inf').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
function farveVaelger(el,saet){el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){gem();saet(b.dataset.c);alt()}});let g=0;el.addEventListener('input',e=>{if(e.target.type!=='color')return;if(!g){gem();g=1}saet(e.target.value);e.target.parentNode.style.setProperty('--c',e.target.value);alt(1)});el.addEventListener('change',e=>{if(e.target.type==='color'){g=0;alt()}})}
farveVaelger($('inc'),c=>{const i=nu();if(i)i.c=c});farveVaelger($('vf'),c=>S.vaeg=c);
const drej=g=>{const i=nu();if(!i||paaVaeg(i))return;gem();i.r=((i.r+g+540)%360)-180;hold(i);alt()};
function slet(){if(!nu())return;gem();S.ting=S.ting.filter(i=>i.id!==valgt);valgt=null;alt()}
function dub(){const i=nu();if(!i)return;if(fuld())return;gem();const k={...i,id:nr++};if(paaVaeg(i))k.p+=i.w+10;else{const[a]=halv(i);k.x+=k.x+a*3+10<S.w?a*2+8:-(a*2+8)}hold(k);S.ting.push(k);valgt=k.id;alt()}
$('rl').onclick=()=>drej(15);$('rr').onclick=()=>drej(-15);$('dub').onclick=dub;$('slet').onclick=slet;$('inx').onclick=()=>vaelg(null);$('und').onclick=fortryd;$('red').onclick=gentag;
function rumPanel(){for(const f of $('rm').querySelectorAll('input'))if(f!==document.activeElement)f.value=S[f.dataset.k];$('vf').innerHTML=prik(VP,S.vaeg);for(const b of $('gv').children)b.setAttribute('aria-pressed',b.dataset.g===S.gulv);for(const[id,k]of[['stl','stil'],['lsl','lys']])for(const b of $(id).children)b.setAttribute('aria-pressed',+b.dataset.v===S[k])}
$('rm').addEventListener('change',e=>{const k=e.target.dataset.k,v=Math.round(+e.target.value);if(!k||!isFinite(v))return;gem();rumMaal({[k]:v});alt()});
function rumMaal(m){const w0=S.w,d0=S.d;if(m.w)S.w=cl(m.w,120,1500);if(m.d)S.d=cl(m.d,120,1500);if(m.h)S.h=cl(m.h,200,700);for(const i of S.ting){if(paaVaeg(i)){const g=i.wa==='N'||i.wa==='S'?w0:d0;if(g-i.p-i.w/2<g*.25&&i.p>g/2)i.p+=vl(i.wa)-g}else{const[a,b]=halv(i);if(w0-i.x-a<25&&i.x>w0/2)i.x+=S.w-w0;if(d0-i.z-b<25&&i.z>d0/2)i.z+=S.d-d0}hold(i)}if(S.foto){S.foto=null;placerFoto();knapper();if(visn==='foto')gaaTil('hus')}tilpas()}
$('gv').onclick=e=>{const b=e.target.closest('[data-g]');if(b){gem();S.gulv=b.dataset.g;alt()}};$('stl').onclick=e=>{const b=e.target.closest('[data-v]');if(b){S.stil=+b.dataset.v;sidsteS='';alt()}};$('lsl').onclick=e=>{const b=e.target.closest('[data-v]');if(b){S.lys=+b.dataset.v;alt()}};
$('nul').onclick=()=>{if(S.k==='eget'){gem();S.ting=[];valgt=null;return alt()}try{localStorage.removeItem('maalfast-'+noegle)}catch(e){}aabn(noegle,true)};$('tom').onclick=()=>{gem();S.ting=S.ting.filter(i=>vk(i)==='hul'||i.t==='soejle');valgt=null;alt()};

/* ---------- tilføj ---------- */
const fuld=()=>S.ting.length>=80&&(toast(t().r_fuld),true);
function katalog(){const G={};for(const[k,d]of Object.entries(TING))if(k!=='kasse')(G[d.g]=G[d.g]||[]).push(k);$('kat').innerHTML=Object.entries(G).map(([g,l])=>`<h3>${t()['g_'+g]}</h3><div class="kg">${l.map(k=>{const d=TING[k],i={...d,t:k,r:0},v=d.on==='vaeg'||d.on==='hul',m=Math.max(d.w,v?d.h:d.d)*1.12;let s;if(k==='doer')s=`<rect x="${-d.w/2}" y="${-d.h/2}" width="${d.w}" height="${d.h}"/><circle cx="${d.w*.34}" cy="8" r="5"/>`;else if(k==='vindue')s=`<rect x="-60" y="-65" width="120" height="130"/><path d="M0 -65V65"/>`;else if(k==='haengeplante')s=`<path d="M-22 -55H22L15 -28H-15ZM-14 -28Q-26 10 -16 42M0 -28V58M14 -28Q24 0 15 26"/>`;else if(k==='gardin')s=`<path d="M-105 -117H105M-95 -117V117H-50Q-62 0 -50 -117M95 -117V117H50Q62 0 50 -117"/>`;else if(k==='lameller')s=Array.from({length:9},(_,q)=>`<rect x="${-100+q*23}" y="-110" width="14" height="220"/>`).join('');else if(v)s=`<rect x="${-d.w/2}" y="${-Math.max(d.h,8)/2}" width="${d.w}" height="${Math.max(d.h,8)}" rx="3"/>`;else s=symbol(i);return`<button type="button" data-t="${k}"><svg viewBox="${-m/2} ${-m/2} ${m} ${m}" aria-hidden="true"><g stroke-width="${m/46}">${s}</g></svg><span>${NAVN[L][k]}</span></button>`}).join('')}</div>`).join('')}
$('kat').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||fuld())return;gem();const i=ind(b.dataset.t,{});valgt=i.id;alt();if(smal())fane('');toast(t().r_add(navn(i),ml(i)+' '+t().cm))};
/* find en ledig plads: prøv alle steder i rummet og vælg det nærmeste, der ikke rammer noget */
function ledig(i,oenske){const andre=S.ting.filter(q=>q!==i&&q.id!==i.id);
 if(paaVaeg(i)){let b=null;for(const wa of oenske.wa?[oenske.wa]:VAEG){for(let p=i.w/2+4;p<=vl(wa)-i.w/2-4;p+=8){const fri=andre.every(q=>q.wa!==wa||q.t==='lameller'||i.t==='lameller'||i.t==='gardin'&&q.t==='vindue'||Math.abs(q.p-p)>=(q.w+i.w)/2+3||q.y>=i.y+i.h||i.y>=q.y+q.h);const bag=vk(i)==='hul'?0:andre.some(q=>{if(paaVaeg(q)||q.t==='taeppe'||q.y+q.h<i.y+4)return false;const[a,c]=halv(q),h=wa==='N'||wa==='S',u=wa==='N'?q.z-c:wa==='S'?S.d-q.z-c:wa==='W'?q.x-a:S.w-q.x-a;return u<20&&Math.abs((h?q.x:q.z)-p)<(h?a:c)+i.w/2});const s=Math.abs(p-(oenske.p??vl(wa)/2))+(fri?0:900)+(bag?500:0)+(oenske.wa?0:VAEG.indexOf(wa)*60);if(!b||s<b.s)b={s,wa,p}}}if(b){i.wa=b.wa;i.p=b.p}return hold(i)}
 if(i.t==='taeppe'||vk(i)==='loft'){i.x=oenske.x??S.w/2;i.z=oenske.z??S.d/2;return hold(i)}
 const saet=S.ting.includes(i);if(!saet)S.ting.push(i);let b=null;const v=S.ting;for(const r of oenske.r!=null?[oenske.r]:[0,90,-90,180]){i.r=r;const[a,c]=halv(i);if(a*2>S.w||c*2>S.d)continue;for(let x=a+1;x<=S.w-a;x+=9)for(let z=c+1;z<=S.d-c;z+=9){i.x=x;i.z=z;let s=Math.hypot(x-(oenske.x??S.w/2),z-(oenske.z??S.d/2))+(oenske.lige&&r?90:0);if(oenske.vaeg){const u=r===0?z-c:r===180?S.d-z-c:r===90?x-a:S.w-x-a;s+=u*3}if(oenske.x!=null){const m=Math.atan2(oenske.x-x,oenske.z-z)/R;s+=oenske.vend?Math.abs(((m-r+540)%360)-180)*.35:0}if(oenske.side){const a=oenske.side.r*R,dz=(x-oenske.x)*Math.sin(a)+(z-oenske.z)*Math.cos(a);if(dz>oenske.side.d*.1)s+=dz*1.6}if(b&&s>=b.s)continue;const H0=dele(i,1);const ok=v.every(q=>q===i||q.t==='taeppe'||paaVaeg(q)&&vk(q)!=='hul'||vk(q)==='loft'||q.y>=i.h||q.t==='vindue'||!(vk(q)==='hul'?[hjoerner({...q,d:80})]:dele(q,1)).some(a=>H0.some(b=>rammer(a,b))));if(!ok)s+=1200;if(!b||s<b.s)b={s,x,z,r}}}
 if(!saet)S.ting.pop();if(b){i.x=b.x;i.z=b.z;i.r=b.r}else{i.x=S.w/2;i.z=S.d/2;i.r=0}hold(i,true)}
const MOD_VAEG=new Set(['sofa','hjsofa','reol','kommode','skab','tvbord','koekken','koeleskab','toilet','vask','bruser','badekar','seng','enkeltseng','natbord','skrivebord','klaver','barneseng','pejs']);
function ind(ty,m,sted){const d=TING[ty],i=fyld({t:ty,...m});const til=sted&&sted.t&&S.ting.find(q=>q.t===sted.t)||sted&&sted.t==='sofa'&&S.ting.find(q=>q.t==='hjsofa')||sted&&sted.t==='spisebord'&&S.ting.find(q=>q.t==='rundbord')||null;const oe={vaeg:MOD_VAEG.has(ty)};if(S.foto){oe.z=S.d*.3;oe.lige=1}
 if(ty==='bordlampe'||ty==='potte'){const b=til||S.ting.find(q=>['sidebord','natbord','kommode','tvbord','skrivebord','sofabord','spisebord'].includes(q.t)&&!S.ting.some(u=>u!==q&&u.y>5&&Math.hypot((u.x??-999)-q.x,(u.z??-999)-q.z)<20));if(b&&!paaVaeg(b)){i.x=b.x;i.z=b.z;i.y=b.h;S.ting.push(i);return i}i.y=0}
 if(til){const p=pos(til);oe.x=p.x;oe.z=p.z;oe.vend=!MOD_VAEG.has(ty);if(!paaVaeg(til)&&['gulvlampe','plante','sidebord','natbord','reol','kommode'].includes(ty)&&(til.t==='sofa'||til.t==='hjsofa'||til.t==='seng'||til.t==='enkeltseng'))oe.side={r:til.r,d:til.d};if(paaVaeg(i)){if(paaVaeg(til)){oe.wa=til.wa;oe.p=til.p}else{const u={N:til.z,S:S.d-til.z,W:til.x,E:S.w-til.x};oe.wa=VAEG.reduce((a,b)=>u[b]<u[a]?b:a);oe.p=oe.wa==='N'||oe.wa==='S'?til.x:til.z}if(sted.k==='over'){i.y=Math.max(i.y,til.y+til.h+18);if(i.y+i.h>S.h)i.h=Math.max(20,S.h-i.y-8)}if(ty==='gardin'&&til.t==='vindue'){i.w=til.w+40;i.h=Math.min(S.h-6,til.y+til.h+14);i.y=2;i.wa=til.wa;i.p=til.p;hold(i);S.ting.push(i);return i}}
  else if(sted.k==='foran'){const a=p.r*R;oe.x+=Math.sin(a)*(til.d/2+i.d/2+40);oe.z+=Math.cos(a)*(til.d/2+i.d/2+40)}}
 if(sted&&sted.hj){let bedst=null;for(const x of[0,S.w])for(const z of[0,S.d]){const u=S.ting.reduce((s,q)=>paaVaeg(q)?s:Math.min(s,Math.hypot(q.x-x,q.z-z)-Math.min(...halv(q))),999);if(!bedst||u>bedst.u)bedst={u,x,z}}oe.x=bedst.x;oe.z=bedst.z;oe.vaeg=false}
 if(sted&&sted.mi){oe.x=S.w/2;oe.z=S.d/2;oe.vaeg=false}if(sted&&sted.si){if(paaVaeg(i))oe.wa=sted.si;else{oe.x=sted.si==='W'?0:sted.si==='E'?S.w:S.w/2;oe.z=sted.si==='N'?0:S.d/2;oe.r={W:90,E:-90,N:0}[sted.si]}}
 ledig(i,oe);S.ting.push(i);return i}

/* ---------- skriv, hvad du vil ---------- */
const maalT=()=>`${S.w} × ${S.d} ${t().cm}`;
function sig(raa){const H=forstaa(raa.slice(0,220));if(!H.length)return;const foer=kopi();let ud=[],rettet=false,nyVisning=false;
 const hvilken=(ty)=>{const v=nu(),l=S.ting.filter(i=>i.t===ty||ty==='sofa'&&i.t==='hjsofa'||ty==='spisebord'&&i.t==='rundbord'||ty==='plante'&&(i.t==='potte'||i.t==='haengeplante')||ty==='gulvlampe'&&(i.t==='bordlampe'||i.t==='pendel')||ty==='stol'&&i.t==='laenestol');return v&&l.includes(v)?v:l.find(i=>i.t===ty)||l[0]};
 for(const h of H){const N=k=>NAVN[L][k];
  if(h.gør==='nej'){ud.push(t().r_nej);continue}
  if(h.gør==='vaeg'){S.vaeg=h.v;ud.push(t().r_wall);rettet=true;continue}if(h.gør==='gulv'){S.gulv=h.v;ud.push(t().r_floor);rettet=true;continue}
  if(h.gør==='rum'){rumMaal(h.maal);ud.push(t().r_room(maalT()));rettet=true;continue}
  if(h.gør==='ukendt'){if(fuld())break;const m=h.maal,i=ind('kasse',{n:h.navn[0].toUpperCase()+h.navn.slice(1),...(m.w?{w:m.w}:{}),...(m.d?{d:m.d}:{}),...(m.h?{h:Math.min(m.h,S.h)}:{}),...(h.farve?{c:h.farve}:{})},h.sted);valgt=i.id;ud.push(t().r_box(i.n,ml(i)+' '+t().cm));rettet=true;continue}
  if(h.gør==='ny'){for(let a=0;a<h.antal;a++){if(fuld())break;const m={},q=h.maal,d=TING[h.ting],v=d.on==='vaeg'||d.on==='hul';if(q.w)m.w=q.w;if(q.d)m[v&&q.kryds&&!q.h?'h':'d']=q.d;if(q.h)m.h=q.h;if(q.w&&!q.d&&['rundbord','sidebord','puf'].includes(h.ting))m.d=q.w;if(h.skala)for(const k of['w','h'])if(!m[k])m[k]=Math.round(d[k]*h.skala);if(h.farve)m.c=h.farve;for(const k in m)if(k!=='c')m[k]=cl(m[k],3,k==='h'?S.h:1500);const i=ind(h.ting,m,h.sted);valgt=i.id;if(!a)ud.push(t().r_add((h.antal>1?h.antal+' × ':'')+navn(i),ml(i)+' '+t().cm))}rettet=true;continue}
  if(h.gør==='slet'&&h.alle){const n0=S.ting.length;S.ting=S.ting.filter(i=>i.t!==h.ting);if(S.ting.length<n0){valgt=null;ud.push(t().r_del(N(h.ting)));rettet=true}else ud.push(t().r_find(N(h.ting)));continue}
  const i=hvilken(h.ting);if(!i){if(h.gør==='ret'&&(h.farve||h.maal.w)){const j=ind(h.ting,{...(h.maal.w?{w:h.maal.w}:{}),...(h.farve?{c:h.farve}:{})});valgt=j.id;ud.push(t().r_add(navn(j),ml(j)+' '+t().cm));rettet=true}else ud.push(t().r_find(N(h.ting)));continue}
  if(h.gør==='slet'){S.ting=S.ting.filter(q=>q!==i);if(valgt===i.id)valgt=null;ud.push(t().r_del(navn(i)));rettet=true;continue}valgt=i.id;rettet=true;
  if(h.gør==='drej'){if(!paaVaeg(i))i.r=((i.r+h.v+540)%360)-180;hold(i);ud.push(t().r_mv(navn(i)));continue}
  if(h.gør==='flyt'){S.ting=S.ting.filter(q=>q!==i);const j=ind(i.t,{...i},h.sted||{});j.id=i.id;valgt=i.id;ud.push(t().r_mv(navn(i)));continue}
  if(h.farve){i.c=h.farve;ud.push(t().r_col(navn(i)))}const q=h.maal;if(h.bredere){i.w=Math.round(i.w*h.bredere);if(!paaVaeg(i)&&i.t!=='sofa')i.d=Math.round(i.d*h.bredere)}for(const k of['w','d','h'])if(q[k])i[k]=cl(q[k],3,k==='h'?S.h:1500);if(q.w||q.d||q.h||h.bredere||!h.farve){hold(i,true);ud.push(t().r_dim(navn(i),ml(i)+' '+t().cm))}}
 if(rettet){fort.push(foer);frem=[]}alt();if(visn==='foto'&&rettet)gaaTil('hus');toast(ud.join('. ').replace(/\.\. /g,'. '))}
$('sigf').onsubmit=e=>{e.preventDefault();const v=$('sig').value.trim();if(!v)return $('sig').focus();sig(v);$('sig').value='';if(grov)$('sig').blur()};
$('eks').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.eget!=null)egetStart();else sig(b.textContent)};
let tt;function toast(s){const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),Math.max(2600,s.length*62))}

/* ---------- mus og finger ---------- */
const straale=new THREE.Raycaster(),pk=new THREE.Vector2(),plG=new THREE.Plane(),hit=V(0,0,0);
function sigt(e){const b=GL.domElement.getBoundingClientRect();pk.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);straale.setFromCamera(pk,cam)}
function ramt(e){sigt(e);const l=straale.intersectObjects([...mob.children.filter(g=>g.visible),...VAEG.filter(k=>vaegge[k].visible).map(k=>vaegge[k])],true);for(const h of l){if(h.object.userData.id!=null)return{i:find(h.object.userData.id),p:h.point};return null}return null}
const NORM={N:V(0,0,1),S:V(0,0,-1),E:V(-1,0,0),W:V(1,0,0)};
function vaegPunkt(){let b=null;for(const wa of VAEG){const n=NORM[wa];if(straale.ray.direction.dot(n)>=-.02)continue;plG.setFromNormalAndCoplanarPoint(n,V(wa==='E'?S.w/100:0,0,wa==='S'?S.d/100:0));const q=straale.ray.intersectPlane(plG,hit);if(!q)continue;const p=(wa==='N'||wa==='S'?q.x:q.z)*100,y=q.y*100,ud=Math.max(0,-p,p-vl(wa))+Math.max(0,-y,y-S.h);const s=ud*100+q.distanceTo(cam.position);if(!b||s<b.s)b={s,wa,p,y}}return b}
const fing=new Map();let g=null;
const el=GL.domElement;
el.addEventListener('pointerdown',e=>{if(flyt&&!intro)flyt=null;if(intro)return introSlut();el.focus({preventScroll:true});el.setPointerCapture(e.pointerId);fing.set(e.pointerId,[e.clientX,e.clientY]);
 if(fing.size===2){if(g&&g.i&&g.gemt)alt();const[a,b]=[...fing.values()];g={k:'knib',d:Math.hypot(a[0]-b[0],a[1]-b[1]),r:bane.r,f:oje.fov,m:[(a[0]+b[0])/2,(a[1]+b[1])/2]};return}
 if(fing.size>2)return;const r=e.button===2||e.shiftKey?null:ramt(e);g={k:'drej',x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,r,hojre:e.button===2};
 if(r&&r.i&&(e.pointerType==='mouse'||r.i.id===valgt)){const i=r.i;g.k='ting';g.i=i;if(paaVaeg(i)){const v=vaegPunkt();g.dp=v?i.p-v.p:0;g.dy=v?i.y-v.y:0}else{g.h=visn==='foto'||r.p.y<.02?0:r.p.y;if(vk(i)==='loft')g.h=S.h/100-.02;plG.set(V(0,1,0),-g.h);straale.ray.intersectPlane(plG,hit);g.dp=i.x-hit.x*100;g.dz=i.z-hit.z*100}}});
el.addEventListener('pointermove',e=>{if(!fing.has(e.pointerId)){if(e.pointerType==='mouse'&&!intro){const r=ramt(e);el.style.cursor=r&&r.i?'move':'grab'}return}fing.set(e.pointerId,[e.clientX,e.clientY]);if(!g)return;
 if(g.k==='knib'&&fing.size>=2){const[a,b]=[...fing.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];zoom(g.d/Math.max(20,d),g);if(visn==='hus')bane.a-=(m[0]-g.m[0])*.006;g.m=m;frisk();return}
 const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.rykket&&Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<(e.pointerType==='mouse'?3:8))return;g.rykket=1;g.x=e.clientX;g.y=e.clientY;
 if(g.k==='ting'){const i=g.i;if(!g.gemt){gem();g.gemt=1;if(valgt!==i.id)vaelg(i.id)}sigt(e);if(paaVaeg(i)){const v=vaegPunkt();if(v){i.wa=v.wa;i.p=Math.round((v.p+g.dp)/5)*5;if(vk(i)!=='hul'||i.t==='vindue')i.y=Math.round((v.y+g.dy)/5)*5}}else{plG.set(V(0,1,0),-g.h);if(!straale.ray.intersectPlane(plG,hit))return;i.x=Math.round((hit.x*100+g.dp)/5)*5;i.z=Math.round((hit.z*100+g.dz)/5)*5}hold(i,true);flytning();opdFelter();return}
 if(visn==='foto')return;if(visn==='top')return;
 if(visn==='hus'){bane.a-=dx*.0062;bane.p=cl(bane.p-dy*.005,.12,1.5)}else{const k=cam.fov*R/el.clientHeight;oje.a-=dx*k;oje.p2=cl(oje.p2-dy*k,-1.2,1)}frisk()});
function op(e){if(!fing.delete(e.pointerId))return;if(!g)return;const h=g;if(fing.size)return void(g=null);g=null;if(h.k==='knib')return;if(h.gemt)return alt();if(h.rykket||e.type==='pointercancel')return;
 if(h.r&&h.r.i)return vaelg(h.r.i.id);if(valgt)return vaelg(null);if(visn==='oje'||visn==='hjo'){sigt(e);plG.set(V(0,1,0),0);if(straale.ray.intersectPlane(plG,hit)&&hit.x>0&&hit.z>0&&hit.x<S.w/100&&hit.z<S.d/100){const fra=ks;oje.p.set(cl(hit.x,.25,S.w/100-.25),1.55,cl(hit.z,.25,S.d/100-.25));oje.p2*=.4;if(rolig)frisk();else flyt={fra,til:()=>maalKam(),t0:performance.now(),tid:800}}}}
el.addEventListener('pointerup',op);el.addEventListener('pointercancel',op);el.addEventListener('contextmenu',e=>e.preventDefault());
function zoom(k,b){if(visn==='hus'||visn==='top')bane.r=cl((b?b.r:bane.r)*k,bane.min||1,bane.max||40);else if(visn!=='foto')oje.fov=cl((b?b.f:oje.fov)*k,28,80)}
el.addEventListener('wheel',e=>{e.preventDefault();if(intro)return;zoom(Math.exp(e.deltaY*.0011));frisk()},{passive:false});
/* plantegningen */
const pl=$('plan');let pg=null;const pp=e=>{const m=pl.getScreenCTM().inverse(),q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[q.x,q.y]};
pl.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-id]');if(intro)introSlut();if(!b){if(valgt)vaelg(null);return}const i=find(+b.dataset.id);if(!i)return;pl.setPointerCapture(e.pointerId);const[x,z]=pp(e);if(valgt!==i.id)vaelg(i.id);pg={i,x,z,ox:i.x,oz:i.z,op:i.p};e.preventDefault()});
pl.addEventListener('pointermove',e=>{if(!pg)return;const[x,z]=pp(e),i=pg.i;if(!pg.g){if(Math.hypot(x-pg.x,z-pg.z)<4)return;gem();pg.g=1}if(paaVaeg(i)){const u={N:z,S:S.d-z,W:x,E:S.w-x},n=VAEG.reduce((a,b)=>u[b]<u[a]-(a===i.wa?25:0)?b:a,i.wa);if(n!==i.wa){i.wa=n;pg.op=n==='N'||n==='S'?x:z;pg.x=x;pg.z=z}i.p=Math.round((pg.op+(i.wa==='N'||i.wa==='S'?x-pg.x:z-pg.z))/5)*5}else{i.x=Math.round((pg.ox+x-pg.x)/5)*5;i.z=Math.round((pg.oz+z-pg.z)/5)*5}hold(i,true);flytning();opdFelter()});
for(const n of['pointerup','pointercancel'])pl.addEventListener(n,()=>{const p=pg;pg=null;if(p&&p.g)alt()});
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||document.querySelector('dialog[open]')||!$('fw').hidden)return;const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();return e.shiftKey?gentag():fortryd()}if((e.ctrlKey||e.metaKey)&&k==='y'){e.preventDefault();return gentag()}if(e.ctrlKey||e.metaKey||e.altKey)return;if(k==='escape')return intro?introSlut():vaelg(null);const i=nu();if(!i)return;if(k==='delete'||k==='backspace'){e.preventDefault();return slet()}if(k==='r')return drej(e.shiftKey?-15:15);
 const d={arrowleft:[-5,0],arrowright:[5,0],arrowup:[0,-5],arrowdown:[0,5]}[k];if(d&&(e.target===el||e.target===document.body)){e.preventDefault();gem();if(paaVaeg(i)){i.p+=d[0];if(vk(i)!=='hul')i.y-=d[1];else if(i.wa==='E'||i.wa==='W')i.p+=d[1]}else{i.x+=d[0];i.z+=d[1]}hold(i);alt()}});

/* ---------- færdigt billede ----------
   Lyset kommer fra mange tilfældige punkter: loft, vinduer og lamper. Hvert billede får nye punkter, og gennemsnittet giver bløde skygger og mørke hjørner. */
const kvad=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),kvS=new THREE.Scene(),kvC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);kvS.add(kvad);kvad.frustumCulled=false;
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const laegM=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'uniform sampler2D a,b;uniform float k;varying vec2 u;void main(){gl_FragColor=mix(texture2D(a,u),min(texture2D(b,u),vec4(24.)),k);}',uniforms:{a:{value:null},b:{value:null},k:{value:1}},depthTest:false,depthWrite:false});
const visM=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:`uniform sampler2D a;uniform float e;varying vec2 u;vec3 f(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}void main(){vec3 c=texture2D(a,u).rgb*e/.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=f(c);c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c;c=clamp(c,0.,1.);float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,1.06);gl_FragColor=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)),1.);}`,uniforms:{a:{value:null},e:{value:1}},depthTest:false,depthWrite:false});
const pause=()=>new Promise(r=>{let f=0;const d=()=>{if(!f){f=1;r()}};requestAnimationFrame(d);setTimeout(d,90)});
let stop=false;
async function regn(W,Ho,N,frem,tomt){arbejder=true;stop=false;const gemK={hv:hemi.visible,sv:sol.visible,fog:scene.fog,env:scene.environment,tm:GL.toneMapping,pr:GL.getPixelRatio(),mv:maatte.visible,vis:mob.children.map(g=>g.visible)};
 const mk=dyb=>new THREE.WebGLRenderTarget(W,Ho,{type:THREE.HalfFloatType,depthBuffer:dyb,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter}),rt=mk(true);let A=mk(false),B=mk(false);
 const af=S.lys===1,w=S.w/100,d=S.d/100,h=S.h/100,m2=w*d,inde=loftet.visible;hemi.visible=true;const hI=hemi.intensity;hemi.intensity=af?.05:.16;const lpI=lamper.map(l=>l.intensity);lamper.forEach(l=>l.intensity=0);const bg=scene.background;scene.background=null;maatte.visible=!inde;sol.visible=false;pynt.visible=false;GL.toneMapping=THREE.NoToneMapping;
 if(tomt)for(const i of S.ting)if(vk(i)!=='hul'&&i.t!=='soejle'&&i.G)i.G.visible=false;
 const P=n=>{const l=new THREE.PointLight(0xffffff,1,0,n);l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.bias=-.002;l.shadow.normalBias=.03;l.shadow.camera.near=.04;l.shadow.camera.far=22;l.shadow.radius=2.5;scene.add(l);return l},loftL=P(1.2),vinL=P(1.6),rumL=P(.7),solL=new THREE.DirectionalLight(0xfff0d8,0);solL.castShadow=true;solL.shadow.mapSize.set(2048,2048);solL.shadow.bias=-.0006;solL.shadow.normalBias=.015;scene.add(solL,solL.target);
 const vin=S.ting.filter(i=>i.t==='vindue'),lam=S.ting.filter(i=>['gulvlampe','bordlampe','pendel'].includes(i.t)&&i.G&&i.G.visible),env=new Map();for(const m of[...alleMat.values(),vaegM,loftM,kantM,hvid,hvidV,hvidG,hvidH,...Object.values(gm)]){env.set(m,m.envMapIntensity);m.envMapIntensity=m.envMapIntensity*(af?.3:.4)}
 const eks=GL.toneMappingExposure,W0=cam.view?{...cam.view}:null,[cw,ch]=stoer();GL.shadowMap.autoUpdate=false;let n=0;
 /* solstråle ind ad det bedste vindue */
 const sv=vin.filter(i=>i.w*i.h>9000).sort((a,b)=>b.w*b.h-a.w*a.h)[0];const synl=VAEG.map(k=>vaegge[k].visible);
 try{for(;n<N&&!stop;n++){
  const sk=(a,b)=>a+rnd()*(b-a);loftL.position.set(sk(.12,w-.12),h-.12-rnd()*.1,sk(.12,d-.12));loftL.color.set(af?0xffdcb0:0xfffaf0);loftL.intensity=(af?.42:.62)*(1.4+Math.sqrt(m2)*.75);
  if(af?lam.length:vin.length){if(af){const i=lam[n%lam.length],p=pos(i);vinL.position.set(p.x/100+sk(-.06,.06),(p.y+(i.t==='pendel'?-6:i.h*.97+4))/100,p.z/100+sk(-.06,.06));vinL.color.set(0xffbe78);vinL.intensity=lam.length*3.2}else{const i=vin[n%vin.length],p=pos(i),a=p.r*R,s=sk(-.46,.46)*i.w/100,u=.2+rnd()*.12;vinL.position.set(p.x/100+Math.cos(a)*s+Math.sin(a)*u,(i.y+i.h*sk(.12,.94))/100,p.z/100-Math.sin(a)*s+Math.cos(a)*u);vinL.color.set(0xeaf3ff);vinL.intensity=cl(vin.reduce((q,i)=>q+i.w*i.h/1e4,0),1,9)*1.25}}else vinL.intensity=0;
  rumL.position.set(sk(.2,w-.2),sk(.5,h-.3),sk(.2,d-.2));rumL.color.set(S.stil?0xffffff:S.vaeg).lerp(new THREE.Color(0xffffff),.35);rumL.intensity=(af?.14:.32)*(1+Math.sqrt(m2)*.35);
  if(sv&&!af){const p=pos(sv),a=p.r*R+.55,el=.62,r=9;solL.target.position.set(p.x/100,sv.y/100+sv.h/200,p.z/100);solL.position.set(p.x/100-Math.sin(a)*Math.cos(el)*r+sk(-.12,.12),sv.y/100+sv.h/200+Math.sin(el)*r+sk(-.12,.12),p.z/100-Math.cos(a)*Math.cos(el)*r+sk(-.12,.12));const c=solL.shadow.camera,q=Math.hypot(w,d)+.5;Object.assign(c,{left:-q,right:q,top:q,bottom:-q,near:.5,far:r+q*2});c.updateProjectionMatrix();solL.intensity=3;solL.target.updateMatrixWorld()}else solL.intensity=0;
  /* skygger: alle vægge og loftet kaster skygge, også dem kameraet kigger igennem */
  for(const k of VAEG)vaegge[k].visible=true;const lv=loftet.visible;const vv=S.ting.map(i=>i.G.visible);S.ting.forEach(i=>{if(i.t==='vindue')i.G.visible=false});if(inde)loftet.visible=true;
  GL.shadowMap.needsUpdate=true;
  GL.setRenderTarget(rt);GL.setClearColor(inde?(af?0x3b322a:0xdcdbd4):af?0x0b241d:0x17503f,1);cam.setViewOffset(cw,ch,(W0?W0.offsetX:0)+(rnd()-.5)*cw/W,(W0?W0.offsetY:0)+(rnd()-.5)*ch/Ho,cw,ch);
  if(!inde){/* set udefra: skyggerne tegnes uden de skjulte vægge */VAEG.forEach((k,q)=>vaegge[k].visible=synl[q]);loftet.visible=false}else VAEG.forEach(k=>vaegge[k].visible=true);
  S.ting.forEach((i,q)=>i.G.visible=vv[q]);S.ting.forEach(i=>{if(i.t==='vindue')i.G.traverse(q=>{if(q.isMesh)q.castShadow=false})});
  GL.clear();GL.render(scene,cam);
  laegM.uniforms.a.value=A.texture;laegM.uniforms.b.value=rt.texture;laegM.uniforms.k.value=1/(n+1);kvad.material=laegM;GL.setRenderTarget(B);GL.render(kvS,kvC);[A,B]=[B,A];
  if(n%2===1||n===N-1){if(frem)frem(Math.round((n+1)/N*100));GL.setRenderTarget(null);kvad.material=visM;visM.uniforms.a.value=A.texture;visM.uniforms.e.value=af?1.45:.98;GL.render(kvS,kvC);await pause()}}
  /* hent færdigt billede */
  const ud=new THREE.WebGLRenderTarget(W,Ho,{depthBuffer:false});kvad.material=visM;visM.uniforms.a.value=A.texture;GL.setRenderTarget(ud);GL.render(kvS,kvC);const px=new Uint8Array(W*Ho*4);GL.readRenderTargetPixels(ud,0,0,W,Ho,px);ud.dispose();
  const c=document.createElement('canvas');c.width=W;c.height=Ho;const g=c.getContext('2d'),im=g.createImageData(W,Ho);for(let y=0;y<Ho;y++)im.data.set(px.subarray((Ho-1-y)*W*4,(Ho-y)*W*4),y*W*4);for(let i=3;i<im.data.length;i+=4)im.data[i]=255;g.putImageData(im,0,0);return c}
 finally{GL.setRenderTarget(null);for(const l of[loftL,vinL,rumL,solL]){scene.remove(l);l.dispose&&l.dispose()}scene.remove(solL.target);rt.dispose();A.dispose();B.dispose();lamper.forEach((l,q)=>l.intensity=lpI[q]);scene.background=bg;for(const[m,v]of env)m.envMapIntensity=v;hemi.intensity=hI;sol.visible=true;pynt.visible=true;GL.toneMapping=gemK.tm;GL.setClearColor(0,0);mob.children.forEach((g,q)=>g.visible=gemK.vis[q]);arbejder=false;lys();brug(maalKam());maler=1}}
function maerke(c){const g=c.getContext('2d'),s=Math.max(13,c.width/62);g.save();g.font=`600 ${s}px "Barlow Condensed",sans-serif`;g.fillStyle='rgba(255,255,255,.86)';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=s*.5;g.textAlign='right';g.fillText('wasla.dk',c.width-s,c.height-s);g.restore();return c}
let nuB=null,snit=.5;
async function lavBillede(){if(arbejder||flyt)return;if(visn==='foto')blanding=1,$('mix').value=1,blandFoto();vaelg(null);const[cw,ch]=stoer(),lang=grov?1280:1680;let W=lang,Ho=Math.round(lang*ch/cw);if(ch>cw){Ho=lang;W=Math.round(lang*cw/ch)}const N=grov?36:56,k=$('lav');document.body.classList.add('regner');k.disabled=true;
 const f=visn==='foto'?S.foto:null;let ut=null,c;try{const fr=p=>{$('lavt').textContent=t().laver(p)};fr(0);await pause();c=await regn(W,Ho,Math.max(4,+Q.get('n')||N),fr);if(!stop)ut=await regn(W,Ho,Math.max(3,Math.round((+Q.get('n')||N)/3)),null,true)}catch(e){console.error(e)}finally{document.body.classList.remove('regner');k.disabled=false;$('lavt').textContent=t().lav;blandFoto()}
 if(!c)return;let fo=null;if(f){fo=document.createElement('canvas');fo.width=W;fo.height=Ho;const g=fo.getContext('2d'),q=Math.min(W/f.W,Ho/f.H),im=$('fo');const x=(W-f.W*q)/2,y=(Ho-f.H*q)/2;try{g.drawImage(im,x,y,f.W*q,f.H*q);const skaer=a=>{const b=document.createElement('canvas');b.width=Math.round(f.W*q);b.height=Math.round(f.H*q);b.getContext('2d').drawImage(a,-x,-y);return b};c=skaer(c);if(ut)ut=skaer(ut);fo=skaer(fo)}catch(e){fo=null}}
 const url=a=>a&&a.toDataURL('image/jpeg',.92);billeder.push({ny:url(maerke(c)),tom:url(ut),foto:url(fo),w:c.width,h:c.height});if(billeder.length>8)billeder.shift();visBilleder();visBil(billeder.length-1)}
$('lav').onclick=lavBillede;
function visBilleder(){$('bl').innerHTML=billeder.map((b,i)=>`<button type="button" data-b="${i}" aria-label="${t().version} ${i+1}"><img src="${b.ny}" alt=""><span>${i+1}</span></button>`).join('')}
$('bl').onclick=e=>{const b=e.target.closest('[data-b]');if(b)visBil(+b.dataset.b)};
function visBil(n){nuB=n;const b=billeder[n],V=[];if(b.foto)V.push(['foto',t().s_foto]);if(b.tom)V.push(['tom',t().s_tomt]);billeder.forEach((x,i)=>{if(i!==n&&Math.abs(x.w/x.h-b.w/b.h)<.02)V.push([i,t().version+' '+(i+1)])});V.push(['',t().s_intet]);$('sml').innerHTML=V.map(([v,s])=>`<option value="${v}">${H(s)}</option>`).join('');$('bh').textContent=t().version+' '+(n+1);$('bny').src=b.ny;$('bram').style.aspectRatio=b.w+'/'+b.h;$('bram').style.setProperty('--f',b.w/b.h);smlVis();if(!$('bd').open)$('bd').showModal()}
function smlVis(){const v=$('sml').value,b=billeder[nuB],s=v===''?'':v==='foto'||v==='tom'?b[v]:billeder[+v].ny;$('bgl').hidden=$('bsn').hidden=$('bf').hidden=$('be').hidden=!s;if(s)$('bgl').src=s;saetSnit(.5)}
$('sml').onchange=smlVis;function saetSnit(x){snit=cl(x,0,1);$('bram').style.setProperty('--s',snit*100+'%');$('bsn').setAttribute('aria-valuenow',Math.round(snit*100))}
$('bram').addEventListener('pointerdown',e=>{if($('bsn').hidden)return;const f=q=>{const b=$('bram').getBoundingClientRect();saetSnit((q.clientX-b.left)/b.width)};f(e);$('bram').setPointerCapture(e.pointerId);$('bram').onpointermove=f});for(const n of['pointerup','pointercancel'])$('bram').addEventListener(n,()=>$('bram').onpointermove=null);
$('bsn').onkeydown=e=>{const d={ArrowLeft:-.05,ArrowRight:.05}[e.key];if(d){e.preventDefault();saetSnit(snit+d)}};
function ned(url,n){const a=document.createElement('a');a.href=url;a.download=n;document.body.append(a);a.click();a.remove()}
$('bgem').onclick=()=>ned(billeder[nuB].ny,`maalfast-${nuB+1}.jpg`);

/* ---------- plantegning og målliste ud ---------- */
$('hentp').onclick=()=>{const p=plan(true),[, ,w,h]=p.vb.split(' ').map(Number),k=1600/Math.max(w,h),st='.pg{fill:#fff}.pv{fill:#10302a}.pt{fill:#fff;stroke:#10302a;stroke-width:2;stroke-linejoin:round}.ta{fill:#eef3ee;stroke:#93aaa0}.hu{fill:#fff;stroke:none}.gr{fill:none;stroke:none}.wl{fill:#8fa79c;stroke:none}.fuld{fill:#10302a}.md{fill:#10302a;font-family:sans-serif;font-weight:600}.md path{fill:none;stroke:#10302a;stroke-width:1.6}';
 const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${p.vb}" width="${w*k}" height="${h*k}"><style>${st}</style>${p.s}</svg>`,im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=w*k;c.height=h*k+70;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0);g.fillStyle='#10302a';g.font='600 26px "Barlow Condensed",sans-serif';g.fillText(`${titel()} · ${$('m2').textContent}`,30,c.height-28);g.textAlign='right';g.fillText('wasla.dk',c.width-30,c.height-28);ned(c.toDataURL('image/png'),'plantegning.png')};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)};
async function kopier(s,b){try{await navigator.clipboard.writeText(s)}catch(e){const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast(b)}
$('kop').onclick=()=>kopier(`${titel()} (${maalT()})\n`+S.ting.map(i=>`${navn(i)}: ${ml(i)} ${t().cm}`).join('\n'),t().kop);
const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),u64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
$('del').onclick=()=>{const D={k:S.k,w:S.w,d:S.d,h:S.h,v:S.vaeg,g:S.gulv,s:S.stil,l:S.lys,id:S.id,f:S.foto&&S.k!=='eget'?1:0,t:S.ting.map(i=>paaVaeg(i)?[i.t,i.wa,i.p,0,i.w,i.d,i.h,i.y,i.c,i.n||'']:[i.t,i.x,i.z,i.r,i.w,i.d,i.h,i.y,i.c,i.n||''])};const q=new URLSearchParams({b:S.k==='eget'?'tom':S.k,l:L});const u=location.origin+location.pathname+'?'+q+'#r='+b64(JSON.stringify(D));const b=S.k==='eget'?t().delt+'. '+t().fork:t().delt;if(grov&&navigator.share)navigator.share({title:'Målfast',url:u}).catch(e=>{if(e.name!=='AbortError')kopier(u,b)});else kopier(u,b)};
const tal=(x,a,b,f)=>{x=+x;return isFinite(x)?cl(Math.round(x),a,b):f},FV=c=>/^#[0-9a-f]{6}$/i.test(c)?c:null;
function laesDelt(){const m=/#r=([\w-]+)/.exec(location.hash);if(!m||m[1].length>16000)return null;try{const D=JSON.parse(u64(m[1])),k=RUM[D.k]||D.k==='etage'?D.k:'tom',B=rum(k);B.w=tal(D.w,120,1500,B.w);B.d=tal(D.d,120,1500,B.d);B.h=tal(D.h,200,700,B.h);B.vaeg=FV(D.v)||B.vaeg;B.gulv=GULVE[D.g]?D.g:B.gulv;B.stil=D.s?1:0;B.lys=D.l?1:0;B.id=String(D.id||'').replace(/[^A-Z0-9]/gi,'').slice(0,5);if(!D.f)B.foto=null;
 B.ting=D.t.slice(0,80).filter(a=>Array.isArray(a)&&Object.hasOwn(TING,a[0])).map(a=>{const d=TING[a[0]],v=d.on==='vaeg'||d.on==='hul',i={t:a[0],w:tal(a[4],3,1500,d.w),d:tal(a[5],2,1500,d.d),h:tal(a[6],2,700,d.h),y:tal(a[7],0,700,0),c:FV(a[8])||d.c,n:a[9]?String(a[9]):undefined};return fyld(v?{...i,wa:a[1],p:tal(a[2],0,1500,100)}:{...i,x:tal(a[1],0,1500,100),z:tal(a[2],0,1500,100),r:tal(a[3],-180,180,0)})});return B}catch(e){return null}}

/* ---------- eget foto ---------- */
let W0=null;const fwv=$('fws');
function egetStart(){if(intro)introSlut();$('sd').classList.toggle('pc',!grov);$('sda').hidden=!grov;$('sdb').classList.toggle('g',!grov);if(!$('sd').open)$('sd').showModal();(grov?$('sda'):$('sdb')).focus()}
$('sda').onclick=()=>$('kam').click();$('sdb').onclick=()=>$('fil').click();
function fotoVaelg(fil){if(!fil)return;const u=URL.createObjectURL(fil),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);toast(t().fwerr)};im.onload=()=>{const k=Math.min(1,2000/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);const w=c.width,h=c.height;W0={c,src:c.toDataURL('image/jpeg',.9),W:w,H:h,x0:w*.24,x1:w*.76,y0:h*.2,y1:h*.68,vx:w/2,vy:h*.45,hoej:250,trin:1};fwAabn()};im.src=u}
function fwAabn(){if($('sd').open)$('sd').close();$('fw').hidden=false;$('fwi').src=W0.src;$('fwl').value=W0.hoej;document.body.classList.add('fwon');fwv.setAttribute('viewBox',`0 0 ${W0.W} ${W0.H}`);fwTegn();$('fwok').focus()}
const fwF=()=>+$('fwk').value*Math.max(W0.W,W0.H);
function fwTegn(){const q=W0,sb=fwv.getBoundingClientRect(),s=Math.max(q.W/(sb.width||900),q.H/(sb.height||600)),K=[[q.x0,q.y0],[q.x1,q.y0],[q.x1,q.y1],[q.x0,q.y1]];let h='';const px=(q.y1-q.y0)/q.hoej,D=fwF()/px,ch=(q.y1-q.vy)/px;
 for(let z=0;z<D*.8;z+=50){const y=q.vy+fwF()*ch/(D-z),a=q.vx+(q.x0-q.vx)/px*fwF()/(D-z),b=q.vx+(q.x1-q.vx)/px*fwF()/(D-z);h+=`<path class="g" d="M${a} ${y}H${b}"/>`}
 const br=(q.x1-q.x0)/px;for(let x=50;x<br;x+=50){const X=q.x0+x*px,k=6;h+=`<path class="g" d="M${X} ${q.y1}L${X+(X-q.vx)*k} ${q.y1+(q.y1-q.vy)*k}"/>`}
 for(const[x,y]of K)h+=`<path class="s" d="M${x} ${y}L${x+(x-q.vx)*6} ${y+(y-q.vy)*6}"/>`;h+=`<rect class="b" x="${q.x0}" y="${q.y0}" width="${q.x1-q.x0}" height="${q.y1-q.y0}"/>`;
 K.forEach(([x,y],i)=>h+=`<g data-h="${i}"><circle class="t" cx="${x}" cy="${y}" r="${30*s}"/><circle class="h" cx="${x}" cy="${y}" r="${12*s}"/></g>`);h+=`<g data-h="v"><circle class="t" cx="${q.vx}" cy="${q.vy}" r="${30*s}"/><circle class="v" cx="${q.vx}" cy="${q.vy}" r="${14*s}"/></g>`;fwv.innerHTML=h;fwv.style.setProperty('--s',s);if(document.activeElement!==$('fwb'))$('fwb').value=Math.round(br);if(document.activeElement!==$('fwl'))$('fwl').value=q.hoej;$('fwm').textContent=t().fwm(Math.round(br),Math.round(Math.min(1500,D+20)))}
let fg=null;fwv.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-h]');if(!b)return;fg=b.dataset.h;fwv.setPointerCapture(e.pointerId);e.preventDefault()});
fwv.addEventListener('pointermove',e=>{if(fg==null)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(fwv.getScreenCTM().inverse()),q=W0,m=q.W*.04,x=cl(p.x,-q.W*.3,q.W*1.3),y=cl(p.y,-q.H*.3,q.H*1.2);if(fg==='v'){q.vx=cl(x,q.x0+m/2,q.x1-m/2);q.vy=cl(y,q.y0+m/2,q.y1-m/2)}else{if(fg==='0'||fg==='3')q.x0=Math.min(x,q.x1-m*2);else q.x1=Math.max(x,q.x0+m*2);if(fg==='0'||fg==='1')q.y0=Math.min(y,q.y1-m*2);else q.y1=Math.max(y,q.y0+m*2);q.vx=cl(q.vx,q.x0+m/2,q.x1-m/2);q.vy=cl(q.vy,q.y0+m/2,q.y1-m/2)}fwTegn()});
for(const n of['pointerup','pointercancel'])fwv.addEventListener(n,()=>fg=null);
$('fwl').oninput=()=>{const v=+$('fwl').value;if(v>=180&&v<=700){W0.hoej=v;fwTegn()}};$('fwb').oninput=()=>{const v=+$('fwb').value;if(v>=80&&v<=1500){W0.hoej=cl(Math.round(v/(W0.x1-W0.x0)*(W0.y1-W0.y0)),180,700);fwTegn()}};$('fwk').onchange=fwTegn;addEventListener('resize',()=>{if(!$('fw').hidden)fwTegn()});
const fwLuk=()=>{$('fw').hidden=true;document.body.classList.remove('fwon')};$('fwx').onclick=fwLuk;
function proeve(pkt){const g=W0.c.getContext('2d',{willReadFrequently:true}),l=[];for(const[x,y]of pkt){if(x<0||y<0||x>=W0.W||y>=W0.H)continue;l.push(g.getImageData(x|0,y|0,1,1).data)}if(l.length<8)return null;const m=k=>l.map(p=>p[k]).sort((a,b)=>a-b)[l.length>>1];return'#'+[0,1,2].map(k=>m(k).toString(16).padStart(2,'0')).join('')}
$('fwok').onclick=()=>{const q=W0,px=(q.y1-q.y0)/q.hoej,D=fwF()/px,P=[],G=[];for(let i=0;i<400;i++)P.push([q.x0+rnd()*(q.x1-q.x0),q.y0+(q.y1-q.y0)*(.05+rnd()*.4)]);for(let i=0;i<400;i++){const k=1+rnd()*1.2;G.push([q.vx+(q.x0+rnd()*(q.x1-q.x0)-q.vx)*k,q.vy+(q.y1-q.vy)*(1.04+rnd()*1.2)])}
 const v=proeve(P),gu=proeve(G),hsl={};if(gu)new THREE.Color(gu).getHSL(hsl);const gulv=!gu?'eg':hsl.s<.13?(hsl.l>.6?'flise':'beton'):hsl.l<.36?'moerk':'eg';
 S={k:'eget',w:cl(Math.round((q.x1-q.x0)/px),120,1500),d:cl(Math.round(D+20),200,1500),h:q.hoej,vaeg:v?'#'+new THREE.Color(v).lerp(new THREE.Color('#fff'),.45).getHexString():'#eeebe5',gulv,stil:0,lys:0,foto:{src:q.src,W:q.W,H:q.H,x0:q.x0,y0:q.y0,x1:q.x1,y1:q.y1,vx:q.vx,vy:q.vy,f:fwF()},ting:[]};fwLuk();fort=[];frem=[];valgt=null;noegle='eget';sidsteS='';placerFoto();knapper();blanding=.6;$('mix').value=.6;tilpas();gaaTil('foto',0);alt();fane('ting');toast(t().fwdone)};
for(const n of['fil','kam'])$(n).onchange=e=>{fotoVaelg(e.target.files[0]);e.target.value=''};for(const n of['fob','fob2'])$(n).onclick=()=>$('fil').click();
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();const f=[...(e.dataTransfer?.files||[])].find(f=>/^image\//.test(f.type));if(f)fotoVaelg(f)});

/* ---------- faner, sprog, rumvalg ---------- */
function fane(k){if(k===document.body.dataset.f&&smal())k='';if(!k&&!smal())k='ting';document.body.dataset.f=k;for(const b of $('fan').children)b.setAttribute('aria-selected',b.dataset.f===k);requestAnimationFrame(str)}
$('fan').onclick=e=>{const b=e.target.closest('[data-f]');if(b)fane(b.dataset.f)};
$('visn').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;if(intro)introSlut(true);gaaTil(b.dataset.v)};
$('mix').oninput=e=>{blanding=+e.target.value;blandFoto();maler=1};
const titel=()=>t().P[S.k]+(S.id?' '+S.id:'');
function knapper(){for(const b of $('visn').children)if(b.dataset.v==='foto')b.hidden=!S.foto;const v=['foto','v_tv','v_mf','v_th','v_ph','v_sove','solhav','hus07','tom'];if(S.k==='etage')v.splice(8,0,'etage');if(S.k==='eget')v.unshift('eget');$('rv').innerHTML=v.map(k=>`<option value="${k}"${k===S.k?' selected':''}>${H(k===S.k?titel():t().P[k])}</option>`).join('')+`<option value="nyt">${H(t().fotoB)} …</option>`;$('igen').hidden=!S.foto}
$('rv').onchange=e=>{const v=e.target.value;if(v==='nyt'){e.target.value=S.k;egetStart()}else if(v!=='eget')aabn(v)};
function sprog(){document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>{if(e.dataset.t in t())e.textContent=t()[e.dataset.t]});document.querySelectorAll('[data-a]').forEach(e=>{e.setAttribute('aria-label',t()[e.dataset.a]);e.title=t()[e.dataset.a]});$('sig').placeholder=t().sayph;$('eks').innerHTML=`<button type="button" class="eg" data-eget><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/></svg>${t().fotoB}</button>`+t().eks.map(s=>`<button type="button">${s}</button>`).join('');for(const b of document.querySelectorAll('[data-l]'))b.setAttribute('aria-pressed',b.dataset.l===L);katalog();tilbage()}
$('lang').onclick=$('lan2').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;L=b.dataset.l;try{localStorage.setItem('maalfast-l',L)}catch(x){}sprog();knapper();$('hint').textContent=visn==='oje'||visn==='hjo'?t().hj_oje:grov?t().hj_m:t().hj_d;visBilleder();alt()};
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-luk]'))d.close()});$('cta').onclick=()=>$('cd').showModal();
function aabn(k,frisk0){noegle=k;S=rum(k);if(!frisk0)try{const g=localStorage.getItem('maalfast-'+k);if(g&&k!=='etage'){const f=S.foto,x=JSON.parse(g);if(x&&x.w&&Array.isArray(x.ting)&&x.ting.every(i=>TING[i.t])){S={...x,k,foto:x.w===S.w&&x.h===S.h?f:null};S.ting=S.ting.map(i=>({...i,id:nr++}))}}}catch(e){}
 fort=[];frem=[];valgt=null;sidsteS='';bane.a=.62;bane.p=.92;bane.max=0;placerFoto();knapper();byggSkal();blanding=S.foto?.55:1;$('mix').value=blanding;visn='';gaaTil('hus',0);alt()}

/* ---------- åbningen: foto, opmåling, model ---------- */
let intro=0,it=[];
function introStart(){it.forEach(clearTimeout);it=[];intro=1;valgt=null;markering(new Set());document.body.classList.add('intro');visn='foto';brug(maalKam('foto'));maatte.visible=false;$('gl').style.clipPath=fotoKlip();$('fo').style.opacity=1;$('gl').style.opacity=0;const f=S.foto,[cw,ch]=stoer(),k=Math.min(cw/f.W,ch/f.H),ox=(cw-f.W*k)/2,oy=(ch-f.H*k)/2,p=(x,y)=>`${ox+x*k} ${oy+y*k}`;let s='';
 for(const[x,y]of[[f.x0,f.y0],[f.x1,f.y0],[f.x0,f.y1],[f.x1,f.y1]]){const u=Math.min(...[[x<f.vx?x:f.W-x,Math.abs(x-f.vx)],[y<f.vy?y:f.H-y,Math.abs(y-f.vy)]].map(([a,b])=>a/b));s+=`<path pathLength="1" d="M${p(x,y)}L${p(x+(x-f.vx)*u,y+(y-f.vy)*u)}"/>`}s+=`<path pathLength="1" d="M${p(f.x0,f.y0)}L${p(f.x1,f.y0)}L${p(f.x1,f.y1)}L${p(f.x0,f.y1)}Z"/>`;
 const m=v=>(v/100).toLocaleString(L==='da'?'da-DK':'en',{minimumFractionDigits:2})+' m';s+=`<text x="${ox+(f.x0+f.x1)/2*k}" y="${oy+f.y0*k-12}" text-anchor="middle">${m(S.w)}</text><text x="${ox+f.x0*k+12}" y="${oy+(f.y0+f.y1)/2*k}">${m(S.h)}</text>`;$('il').innerHTML=s;$('il').classList.remove('go');
 const cap=i=>{$('icap').textContent=t()['i'+i];$('icap').dataset.n=i},T=(ms,g)=>it.push(setTimeout(g,ms));cap(1);
 T(1300,()=>{cap(2);$('il').classList.add('go')});T(3500,()=>{cap(3);$('gl').style.transition='opacity 1.1s';$('gl').style.opacity=1;maler=1});T(5600,()=>{cap(4);$('il').innerHTML='';$('fo').style.opacity=0;$('gl').style.transition='';$('gl').style.clipPath='';visn='hus';tilpas();bane.a=.62;bane.p=.92;flyt={fra:ks,til:()=>maalKam(),t0:performance.now(),tid:2600,ok:()=>{it.push(setTimeout(()=>introSlut(),1400))}}})}
function introSlut(stille){it.forEach(clearTimeout);it=[];if(!intro)return;intro=0;document.body.classList.remove('intro');$('il').innerHTML='';$('gl').style.transition='';flyt=null;if(!stille)gaaTil('hus',visn==='hus'?300:900);alt()}
$('spr').onclick=()=>introSlut();$('igen').onclick=()=>{if(smal())fane('');if(S.foto)introStart()};

/* ---------- start ---------- */
const fra=/^(\d{1,2}-(tv|mf|th)|ph)$/.test(Q.get('fra')||'')?Q.get('fra'):null,tilbage=()=>{const b=document.querySelector('.back');if(fra)b.href='/cases/bolig-3d.html#b='+fra+(Q.get('b')==='v_sove'?'&r=sove':'&r=stue')+(L!=='da'?'&l='+L:'')};if(fra)document.querySelector('.back').dataset.t='backT';
sprog();const delt=laesDelt(),k0=RUM[Q.get('b')]||Q.get('b')==='etage'?Q.get('b'):'foto';
document.body.dataset.f=smal()?'':'ting';fane(smal()?'':'ting');if(delt){noegle=delt.k;S=delt;S.ting.forEach(i=>hold(i));placerFoto();knapper();byggSkal();visn='';gaaTil('hus',0);alt()}else aabn(k0);
new ResizeObserver(()=>str()).observe($('scene'));str();
const klar=new Promise(r=>{if(!S.foto)return r();const i=$('fo');if(i.complete&&i.naturalWidth)r();else{i.onload=i.onerror=r;setTimeout(r,4000)}});
await Promise.all([klar,document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]):0]);GL.render(scene,cam);
$('load').classList.add('done');requestAnimationFrame(tik);
if(Q.has('eget')&&!delt)egetStart();else if(S.foto&&!delt&&!rolig&&!Q.has('i')&&!fort.length&&!(()=>{try{return localStorage.getItem('maalfast-'+noegle)}catch(e){}})())introStart();
window.MF={get S(){return S},sig,vaelg,gaaTil,tjek,lavBillede,bane,cam,frisk,fotoVaelg,get visn(){return visn},get intro(){return intro}};
