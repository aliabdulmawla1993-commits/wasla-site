/* Åbn jeres egen bygning: IFC-filer og seks eksempler i 3D og 2D med lag, etager, kollisioner og snit. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {T} from './byggeri-fil-tekst.js?v=5';
import {SVC,TR,clashes,amounts,loops,cutY} from './byggeri-regn.js?v=1';
import {TYPER,byg as hus} from './byggeri-huse.js?v=1';
import {bygninger,skift} from './byggeri-valg.js?v=1';
import {Plan} from './byggeri-plan.js?v=1';
import {toIFC,hent} from './byggeri-gem.js?v=1';
const $=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const coarse=matchMedia('(pointer:coarse)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let L='da';try{L=localStorage.getItem('maagekaj-lang')||L;}catch(e){}const Q=new URLSearchParams(location.hash.slice(1));if(T[Q.get('l')])L=Q.get('l');if(!T[L])L='da';const t=()=>T[L];
const loc=()=>L==='da'?'da-DK':L==='en'?'en-GB':'ar-EG-u-nu-latn',num=(n,d=0)=>n.toLocaleString(loc(),{maximumFractionDigits:d,minimumFractionDigits:d});
const FARVE={bet:'#a9a69c',fac:'#b5573a',ind:'#c79b69',vand:'#2277d8',vent:'#35b6a4',el:'#f0a51e',spr:'#e2352b',andet:'#7d6f9c',jord:'#8b9a6b'},KEYS=[...TR,'jord'];

let R;try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});}
catch(e){window.waslaNoGL&&waslaNoGL({img:'/media/fallback/byggeri-fil.webp',title:t().h1,text:t().desc,links:[]});throw e;}
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.2,3000);scene.background=new THREE.Color(0xd3e4ec);scene.fog=new THREE.Fog(0xd3e4ec,200,900);
const ctl=new OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.maxPolarAngle=1.55;ctl.rotateSpeed=.6;ctl.zoomSpeed=.9;ctl.screenSpacePanning=true;
const sun=new THREE.DirectionalLight(0xfff3e0,3.1);sun.castShadow=true;sun.shadow.mapSize.set(coarse?1536:2560,coarse?1536:2560);sun.shadow.bias=-.0005;sun.shadow.normalBias=.06;const hemi=new THREE.HemisphereLight(0xf2f7ff,0xb9ab97,1.5);scene.add(sun,sun.target,hemi);
const grund=new THREE.Mesh(new THREE.CircleGeometry(1,64).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0xc9cdc4,roughness:1}));grund.receiveShadow=true;scene.add(grund);
/* snitfladen farves på bagsiden af det, der er skåret */
const plane=new THREE.Plane(V(0,0,-1),0),CAP={value:0},CAPC={value:new THREE.Color()};
const mat=o=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide,roughness:.8,shadowSide:THREE.DoubleSide,clipShadows:true,...o});m.onBeforeCompile=s=>{s.uniforms.uCap=CAP;s.uniforms.uCapC=CAPC;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uCap;uniform vec3 uCapC;').replace('#include <dithering_fragment>','#include <dithering_fragment>\nif(uCap>.5&&!gl_FrontFacing)gl_FragColor=vec4(uCapC,gl_FragColor.a);');};return m;};
const mFast=mat({}),mGlas=mat({transparent:true,opacity:.42,depthWrite:false,roughness:.15}),mSpoeg=mat({transparent:true,opacity:.12,depthWrite:false});R.localClippingEnabled=true;const clip=l=>{for(const m of[mFast,mGlas])m.clippingPlanes=l;};clip([]);
const mValg=new THREE.MeshBasicMaterial({color:0xffc400,transparent:true,opacity:.85,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),mRoed=new THREE.MeshBasicMaterial({color:0xe0123f,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
/* gennemlyst: bygningen som glas, ledningerne lyser */
const mGlans=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:'varying vec3 v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);v=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 v;void main(){vec3 n=normalize(cross(dFdx(v),dFdy(v)));float f=1.-abs(dot(n,normalize(v)));gl_FragColor=vec4(.36,.68,1.,.018+.085*f*f);\n#include <colorspace_fragment>\n}'});
const TID={value:0},mLys=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false,fog:false});mLys.onBeforeCompile=s=>{s.uniforms.uT=TID;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float uT;').replace('#include <color_fragment>','#include <color_fragment>\nfloat w=fract((vW.x+vW.z*.8+vW.y*1.3)*.06-uT*.25);diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.8))*(.85+.6*smoothstep(.8,.96,w)*(1.-smoothstep(.96,1.,w)));');};
const mark=new THREE.InstancedMesh(new THREE.SphereGeometry(1,16,10),new THREE.MeshBasicMaterial({color:0xff2d55,transparent:true,opacity:.5,depthTest:false,depthWrite:false}),2000);mark.frustumCulled=false;mark.count=0;mark.renderOrder=5;scene.add(mark);

/* grund omkring eksemplerne: plæne, fliser, vej og træer. Egne filer vises uden */
const plads=new THREE.Group();scene.add(plads);
function anlaeg(){plads.children.slice().forEach(o=>{o.geometry.dispose();plads.remove(o);});plads.visible=!S.fil;if(S.fil)return;let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647,W=(BB[1]-BB[0])/2,D=(BB[5]-BB[4])/2,cx=(BB[0]+BB[1])/2,cz=(BB[4]+BB[5])/2,m=clamp(maal*.42,7,18),y=grund.position.y;
 const fl=(x0,x1,z0,z1,h,c)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:c,roughness:1}));o.position.set(cx+(x0+x1)/2,y+h,cz+(z0+z1)/2);o.receiveShadow=true;plads.add(o);};
 const X=W+m,Z=D+m,g=clamp(m*.22,1.6,3.2),v0=Z+1.5,v1=v0+6.5;fl(-X,X,-Z,Z,.015,0x93a874);fl(-W-g,W+g,-D-g,D+g,.03,0xc9c2b4);fl(-1.6,1.6,D,v0,.035,0xc9c2b4);fl(-X-30,X+30,v0-1.5,v0,.03,0xbdb8ac);fl(-X-30,X+30,v0,v1,.02,0x6b7074);fl(-X-30,X+30,v1,v1+1.5,.03,0xbdb8ac);for(let x=-X-28;x<X+28;x+=7)fl(x,x+2.6,(v0+v1)/2-.07,(v0+v1)/2+.07,.04,0xe9e6dc);
 const T=[],af=clamp(m*.5,3.5,7);for(let x=-X+2;x<=X-2;x+=af)for(const q of[-1,1]){if(q>0&&(Math.abs(x)<3||maal<14))continue;T.push([x+rn(),q*(Z-1.8)+rn()]);}for(let z=-Z+2+af;z<Z-3;z+=af)for(const q of[-1,1])T.push([q*(X-1.8)+rn(),z+rn()]);
 const kr=new THREE.IcosahedronGeometry(1,2);{const a=kr.attributes;for(let i=0;i<a.position.count;i++){const px=a.position.getX(i),py=a.position.getY(i),pz=a.position.getZ(i),k=1+.17*Math.sin(px*5+py*3)*Math.cos(pz*6+py*4);a.position.setXYZ(i,px*k,py*k*1.15,pz*k);a.normal.setXYZ(i,px,py+.2,pz);}}
 const d=new THREE.Object3D(),c=new THREE.Color(),k=new THREE.InstancedMesh(kr,new THREE.MeshStandardMaterial({roughness:1}),T.length),st=new THREE.InstancedMesh(new THREE.CylinderGeometry(.13,.18,1,7).translate(0,.5,0),new THREE.MeshStandardMaterial({color:0x7a6450,roughness:1}),T.length);
 T.forEach((p,i)=>{const h=clamp(maal*.05,1.1,1.75)*(.85+rn()*.35);d.position.set(cx+p[0],y+h*2.5,cz+p[1]);d.rotation.y=i;d.scale.setScalar(h);d.updateMatrix();k.setMatrixAt(i,d.matrix);k.setColorAt(i,c.set([0x6f8f4c,0x7f9c57,0x5f8146][i%3]));d.position.y=y;d.scale.set(h*.8,h*2,h*.8);d.updateMatrix();st.setMatrixAt(i,d.matrix);});for(const o of[k,st]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;plads.add(o);}}

/* ================= tilstand ================= */
let M=null,CL=[],AM=null,grp=new THREE.Group(),hi=new THREE.Group(),BB=[0,1,0,1,0,1],sel=-1,pick=-1,shadow=true,draw1=true,fejl='',job=null,maal=1;scene.add(grp,hi);
const ror_=e=>SVC.includes(e.tr)&&!(e.tr==='vand'&&/Terminal/.test(e.cls)); /* ledninger, ikke toiletter og vaske */
const S={tab:'byg',type:'kontor',fil:'',lay:{},f:0,vis:0,cut:1,cv:{1:.5,2:.5,3:.5},uge:0,spil:false,sys:'alle',day:0,min:0,loft:.6},TABS=['byg','tid','lag','etage','ins','ror','sol','snit'],synlige=()=>S.tab==='byg'||S.fil?TABS:TABS.slice(1);let UGER=1,EH=3,ex=0;
const sName=i=>{const s=M.st[i];return s.f!==undefined?t().etg(s.f):s.n||t().unavn(i);},eName=e=>t().navne[e.nm]||e.nm||e.cls.replace(/^Ifc/,'').replace(/([a-z])([A-Z])/g,'$1 $2');
const mName=()=>S.fil||t().typer[S.type];

function load(m,cl){for(const g of[grp,hi]){g.children.slice().forEach(o=>{o.geometry.dispose();g.remove(o);});}M=m;CL=cl;AM=amounts(M);sel=pick=-1;S.f=0;KEYS.forEach(k=>S.lay[k]=k!=='jord');
 /* fælles punkter og farver, ét indeks pr. etage og lag */
 const pos=new THREE.BufferAttribute(M.pos,3),col=new Uint8Array(M.pos.length),tc=new THREE.Color(),G=new Map();
 for(const p of M.part){const e=M.el[p.e];if(ror_(e))tc.set(FARVE[e.tr]);else tc.setRGB(p.c[0],p.c[1],p.c[2],THREE.SRGBColorSpace);const r=tc.r*255,g=tc.g*255,b=tc.b*255;for(let i=p.i0;i<p.i1;i++){const o=M.idx[i]*3;col[o]=r;col[o+1]=g;col[o+2]=b;}
  const gl=p.a<.93&&!SVC.includes(e.tr),k=e.st+'|'+e.tr+'|'+(gl?1:0);let q=G.get(k);if(!q)G.set(k,q={st:e.st,tr:e.tr,gl,l:[],n:0});q.l.push(p);q.n+=p.i1-p.i0;}
 const ca=new THREE.BufferAttribute(col,3,true),B=[1/0,-1/0,1/0,-1/0,1/0,-1/0];for(const e of M.el)if(e.tr!=='jord')for(let i=0;i<3;i++){B[i*2]=Math.min(B[i*2],e.b[i*2]);B[i*2+1]=Math.max(B[i*2+1],e.b[i*2+1]);}BB=B[0]<B[1]?B:M.el[0].b.slice();
 const c=V((BB[0]+BB[1])/2,(BB[2]+BB[3])/2,(BB[4]+BB[5])/2),r=Math.hypot(BB[1]-BB[0],BB[3]-BB[2],BB[5]-BB[4])/2;maal=r;
 for(const q of G.values()){const ix=new Uint32Array(q.n);let o=0;const mx=p=>{const b=M.el[p.e].b;return(b[0]+b[1])/2;};q.l.sort((a,b)=>mx(a)-mx(b));q.t=q.l.map(mx);q.c=[];for(const p of q.l){ix.set(M.idx.subarray(p.i0,p.i1),o);o+=p.i1-p.i0;q.c.push(o);}const g=new THREE.BufferGeometry();g.setAttribute('position',pos);g.setAttribute('color',ca);g.setIndex(new THREE.BufferAttribute(ix,1));g.boundingSphere=new THREE.Sphere(c.clone(),r*20);const o3=new THREE.Mesh(g,q.gl?mGlas:mFast);o3.frustumCulled=false;o3.castShadow=!q.gl;o3.receiveShadow=true;o3.renderOrder=q.gl?2:0;o3.userData=q;grp.add(o3);q.l=null;}
 /* rækkefølge på pladsen: råhus nedefra, så facade, installationer og til sidst indretning. Regnet ud fra etagerne, ikke en rigtig tidsplan */
 {const n=M.st.length,p=clamp(40/n,2,5),K={bet:0,andet:0,fac:2,vent:2.4,vand:2.7,spr:2.9,el:3.1,ind:4.2};UGER=Math.ceil((n+5.3)*p);EH=n>1?(M.st[n-1].y-M.st[0].y)/(n-1):3;S.uge=UGER;S.spil=false;const kx=e=>(e.b[0]+e.b[1])/2,wx=Math.max(1,BB[1]-BB[0]);for(const o of grp.children){const q=o.userData;q.t.sort((a,b)=>a-b);q.t=q.t.map(x=>(q.st+(K[q.tr]??0)+(x-BB[0])/wx*.98)*p);}}
 M.basis=BB[2];grund.position.set(c.x,Math.min(BB[2],0)-.06,c.z);grund.scale.setScalar(r*9);scene.fog.near=r*5;scene.fog.far=r*10;cam.near=Math.max(.05,r/300);cam.far=r*40;ctl.minDistance=Math.max(.5,r*.02);ctl.maxDistance=r*7;
 sun.position.set(c.x-r*2.1,c.y+r*2,c.z+r*.9);sun.target.position.copy(c);const sc=sun.shadow.camera;sc.left=sc.bottom=-r*1.25;sc.right=sc.top=r*1.25;sc.near=r*.2;sc.far=r*6;sc.updateProjectionMatrix();sun.shadow.normalBias=clamp(r*.002,.02,.2);
 S.cut=1;ex=0;planKey='';$('mn').textContent=mName();anlaeg();show();panel();size();view(.01);}
/* hvad er synligt lige nu */
const antal=q=>{let a=0,b=q.t.length;while(a<b){const m=(a+b)>>1;q.t[m]<=S.uge?a=m+1:b=m;}return a;};
function show(){if(!M)return;const tb=S.tab,ror=tb==='ror',ins=tb==='ins',alt=tb==='etage'&&S.vis===3;if(!alt)ex=0;for(const o of grp.children){const q=o.userData;let v=true,m=q.gl?mGlas:mFast;if(tb==='lag')v=S.lay[q.tr];else if(q.tr==='jord')v=false;
  if(ror){if(q.tr==='bet')m=mSpoeg;else v=SVC.includes(q.tr);if(sel>=0&&CL[sel])v=v&&q.st===CL[sel].st;}const na=tb==='tid'&&S.uge<UGER?antal(q):q.c.length;o.geometry.setDrawRange(0,na?q.c[na-1]:0);if(!na)v=false;o.position.y=q.st*ex*EH;if(ins){if(SVC.includes(q.tr)){m=mLys;v=S.sys==='alle'||S.sys===q.tr;}else{m=mGlans;v=q.tr!=='jord'&&q.tr!=='ind';}}
  if(tb==='etage'&&!alt){v=v&&(S.vis===1?q.st===S.f:q.st<=S.f);if(q.st===S.f&&/IfcRoof/.test(q.tr))v=false;}o.visible=v;o.material=m;o.castShadow=v&&m===mFast;}
 const l=ror?CL:[],d=new THREE.Object3D(),k=clamp(maal*.012,.12,.6);mark.count=l.length;l.forEach((c,i)=>{d.position.set(...c.p);d.scale.setScalar(sel>=0?.08:k);d.updateMatrix();mark.setMatrixAt(i,d.matrix);});mark.instanceMatrix.needsUpdate=true;
 const cut=tb==='snit'&&S.cut;let low=tb==='etage'&&!alt;CAP.value=cut||low?1:0;cut?CAPC.value.setRGB(.80,.27,.16):CAPC.value.setRGB(.17,.2,.22);clip([]);
 if(cut){const v=cutAt();if(S.cut===1)plane.setComponents(0,0,-1,v);else if(S.cut===2)plane.setComponents(-1,0,0,v);else plane.setComponents(0,-1,0,v);clip([plane]);}
 else if(low){const y=(S.f<M.st.length-1?Math.min(M.st[S.f+1].y,cutY(M,S.f)+3):BB[3])-.45,h=Math.max(cutY(M,S.f)+.6,Math.min(y,cutY(M,S.f)+1.1));plane.setComponents(0,-1,0,h);clip([plane]);}
 const p2=tb==='etage'&&S.vis===2;if(p2)plan();P2.show(p2);$('hint').textContent=p2?t().hint2:t().hint;$('hint').classList.toggle('off',p2?!!P2.A:seen);vejr();light();shadow=draw1=true;}
/* ---------- solen over København, nord er øverst på planen ---------- */
const DAYS=[[12,21,1],[3,21,1],[6,21,2]],LAT=55.69*Math.PI/180,LON=12.6,tc2=new THREE.Color();
function sunAt(d,min){const[m,dd,tz]=DAYS[d],n=Math.floor(275*m/9)-Math.floor((m+9)/12)*2+dd-30,g=2*Math.PI/365*(n-1+(min/60-tz-12)/24);
 const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const h=((min+eq+4*LON-60*tz)/4-180)*Math.PI/180,al=Math.asin(Math.sin(LAT)*Math.sin(de)+Math.cos(LAT)*Math.cos(de)*Math.cos(h)),az=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(LAT)-Math.tan(de)*Math.cos(LAT))+Math.PI;return{al,az,v:V(Math.sin(az)*Math.cos(al),Math.sin(al),-Math.cos(az)*Math.cos(al))};}
const span=DAYS.map((_,d)=>{let a=0,b=0;for(let m=180;m<1400;m++){const u=sunAt(d,m).al>-.0145;if(u&&!a)a=m;if(u)b=m;}return[Math.ceil(a/5)*5,Math.floor(b/5)*5];});S.min=Math.round((span[0][0]+span[0][1])/10)*5;
const hm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}${L==='da'?'.':':'}${String(m%60).padStart(2,'0')}`;
/* lys, himmel og jord følger visningen */
function vejr(){const r=maal,c=sun.target.position,sol=S.tab==='sol',ins=S.tab==='ins',sc=sun.shadow.camera,k=sol?3.2:1.25;let bg=tc2.set(0xd3e4ec);
 if(sol){const s=sunAt(S.day,S.min),g=s.al*57.3,lo=1-clamp(g/14,0,1),v=s.v.clone();v.y=Math.max(v.y,.035);sun.position.copy(c).addScaledVector(v.normalize(),r*5);sun.color.set(0xfff3e0).lerp(new THREE.Color(0xff9448),lo*.8);sun.intensity=mix(1.5,3.8,Math.sqrt(clamp(g/30,0,1)))*clamp((g+1.5)/4,.15,1);hemi.intensity=mix(1.5,1.05,lo);bg.lerp(new THREE.Color(0xf0c7a0),lo*.8);}
 else{sun.position.set(c.x-r*2.1,c.y+r*2,c.z+r*.9);sun.color.set(0xfff3e0);sun.intensity=3.1;hemi.intensity=1.5;}
 if(ins)bg.set(0x0b1d38);scene.background.copy(bg);scene.fog.color.copy(bg);grund.visible=!ins;plads.visible=!S.fil&&!ins&&S.tab!=='ror'&&S.tab!=='snit'&&!(S.tab==='etage'&&S.vis===1);sc.left=sc.bottom=-r*k;sc.right=sc.top=r*k;sc.far=r*11;sc.updateProjectionMatrix();}
const cutAt=()=>{const a={1:[4,5],2:[0,1],3:[2,3]}[S.cut];return mix(BB[a[0]]-.05,BB[a[1]]+.05,S.cv[S.cut]);};
/* markér dele */
function light(){hi.children.slice().forEach(o=>{o.geometry.dispose();hi.remove(o);});const add=(i,m)=>{const e=M.el[i],g=new THREE.BufferGeometry();g.setAttribute('position',grp.children[0].geometry.attributes.position);g.setIndex(new THREE.BufferAttribute(M.idx.slice(e.i0,e.i1),1));const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=4;o.position.y=e.st*ex*EH;hi.add(o);};
 if(S.tab==='ror'&&sel>=0&&CL[sel]){add(CL[sel].a,mRoed);add(CL[sel].b,mValg);}else if(pick>=0)add(pick,mValg);draw1=true;
 const e=pick>=0&&S.tab!=='ror'&&S.tab!=='ins'&&M.el[pick];$('pick').hidden=!e;if(e){$('pn').textContent=eName(e);$('ps').textContent=`${t().fag[e.tr]}, ${sName(e.st)}`+(e.len>.05?`, ${num(e.len,1)} m`:'');}}

/* ---------- 2D-plan ---------- */
const wide=()=>innerWidth>820;let planKey='';
const P2=Plan($('pl'),{m:(v,s)=>(s&&v>=1?num(v):num(v,2))+' m',pad:()=>{const p=$('panel').getBoundingClientRect();return wide()?(L==='ar'?[90,p.width+40,76,30]:[90,30,76,p.width+40]):[84,14,innerHeight-p.top+14,14];},tap:()=>$('hint').classList.add('off')});
function plan(){const key=S.f+'|'+S.type+S.fil+M.el.length;if(planKey===key)return;planKey=key;const y=cutY(M,S.f),pr={gulv:new Path2D(),moeb:new Path2D(),glas:new Path2D(),vaeg:new Path2D(),let_:new Path2D(),aaben:new Path2D()},sv={};SVC.forEach(k=>sv[k]=new Path2D());const snap=[],B=[1/0,-1/0,1/0,-1/0],P=M.pos,I=M.idx;
 const ned=(p,e)=>{for(let i=e.i0;i<e.i1;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ax=P[a],az=P[a+2],bx=P[b],bz=P[b+2],cx=P[c],cz=P[c+2],s=(bx-ax)*(cz-az)-(bz-az)*(cx-ax);if(Math.abs(s)<1e-7)continue;p.moveTo(ax,az);if(s>0){p.lineTo(bx,bz);p.lineTo(cx,cz);}else{p.lineTo(cx,cz);p.lineTo(bx,bz);}p.closePath();}};
 const grow=e=>{B[0]=Math.min(B[0],e.b[0]);B[1]=Math.max(B[1],e.b[1]);B[2]=Math.min(B[2],e.b[4]);B[3]=Math.max(B[3],e.b[5]);};
 for(const e of M.el){if(e.tr==='jord')continue;const paa=e.st===S.f,sk=e.b[2]<y&&e.b[3]>y;if(!paa&&!sk)continue;
  if(ror_(e)){if(paa)ned(sv[e.tr],e);continue;}
  if(sk){grow(e);const q=/Window|Door|Plate/.test(e.cls)?pr.glas:e.tr==='ind'||SVC.includes(e.tr)?pr.let_:pr.vaeg;for(const o of loops(M,e,y)){if(o.l.length<2)continue;const p=o.shut&&o.l.length>2?q:pr.aaben;p.moveTo(...o.l[0]);for(let i=1;i<o.l.length;i++)p.lineTo(...o.l[i]);if(o.shut)p.closePath();if(snap.length<6000&&q!==pr.let_)snap.push(...o.l);}}
  else if(paa&&e.b[3]<=y){if(/Slab|Footing/.test(e.cls)||/FLOOR/.test(e.cls)){ned(pr.gulv,e);grow(e);}else if(!/Covering|Beam/.test(e.cls))ned(pr.moeb,e);}}
 const lag=[{p:pr.gulv,fill:'#fff'},{p:pr.moeb,fill:'#d9d4c8'},...SVC.map(k=>({p:sv[k],fill:FARVE[k],a:.75})),{p:pr.let_,fill:'#8f979b',r:'evenodd'},{p:pr.vaeg,fill:'#1c2226',r:'evenodd'},{p:pr.glas,fill:'#7fb4c8',r:'evenodd',stroke:'#3f7e96',w:1},{p:pr.aaben,stroke:'#1c2226',w:1.4}];
 if(!(B[0]<B[1]))B.splice(0,4,BB[0],BB[1],BB[4],BB[5]);P2.set({b:B,lag,snap,marks:CL.filter(c=>c.st===S.f).map(c=>[c.p[0],c.p[2]])});}

/* ================= kamera ================= */
const fly={on:false,t:0,d:1,p0:V(0,0,0),p1:V(0,0,0),t0:V(0,0,0),t1:V(0,0,0)};let idle=!still&&!Q.has('stil');
function go(p,tg,s){fly.p0.copy(cam.position);fly.t0.copy(ctl.target);fly.p1.copy(p);fly.t1.copy(tg);fly.t=0;fly.d=still?.01:s;fly.on=true;}
function view(s=1.2){const alt=S.tab==='etage'&&S.vis===3,lo=S.tab==='etage'&&!alt?M.st[S.f].y:BB[2],hi2=alt?BB[3]+(M.st.length-1)*S.loft*EH:S.tab==='etage'?lo+3:BB[3],c=V((BB[0]+BB[1])/2,(lo+hi2)/2,(BB[4]+BB[5])/2),d={etage:alt?V(-.8,.34,.95):V(-.35,1.25,.8),tid:V(-.8,.5,.95),ins:V(-.62,.42,1),sol:V(-.75,.75,.95),ror:V(.62,.5,.9),snit:S.cut===2?V(1,.32,.42):S.cut===3?V(-.4,1.2,.8):V(-.32,.3,1),lag:V(-.75,.5,.95),byg:V(-.8,.42,.95)}[S.tab].clone().normalize();
 /* find den afstand, hvor hele bygningen er i billedet */
 const w=innerWidth,h=innerHeight,p=$('panel').offsetHeight,bw=wide()?w-$('panel').offsetWidth-60:w,bh=wide()?h-90:h-p-90,tv=Math.tan(cam.fov*Math.PI/360),r=V().crossVectors(V(0,1,0),d).normalize(),u=V().crossVectors(d,r);let D=0;
 for(const x of[BB[0],BB[1]])for(const y of[lo,hi2])for(const z of[BB[4],BB[5]]){const q=V(x,y,z).sub(c),z0=q.dot(d);D=Math.max(D,z0+Math.abs(q.dot(r))/(tv*bw/h),z0+Math.abs(q.dot(u))/(tv*bh/h));}
 go(c.clone().addScaledVector(d,D*1.06),c,s);if(s<.05){fly.on=false;cam.position.copy(fly.p1);ctl.target.copy(c);ctl.update();}}
let seen=false;ctl.addEventListener('start',()=>{idle=false;fly.on=false;seen=true;$('hint').classList.add('off');});

/* ================= panel ================= */
const rng=(id,min,max,step,v,lab)=>`<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${lab}">`,segs=(id,l,on)=>`<div class="seg" id="${id}" role="group">${l.map(x=>`<button type="button" data-i="${x[0]}" aria-pressed="${x[0]==on}">${x[1]}</button>`).join('')}</div>`,fill=r=>r.style.setProperty('--p',(r.max>r.min?(r.value-r.min)/(r.max-r.min)*100:100)+'%'),press=(id,v)=>$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==v));
const P={
 byg(){if(job)return`<div class="wait"><div class="big"><b id="jt"></b><span>${esc(job.navn)}</span></div><i><em id="jp"></em></i><button type="button" class="txt" id="stop">${t().stop}</button></div>`;
  return`<button type="button" class="open" id="aabn">${t().aabn}</button><p class="priv">${t().priv}</p>${fejl?`<p class="err" role="alert">${t().fejl[fejl]}</p>`:''}${S.fil?`<div class="big"><b>${esc(mName())}</b><span>${t().info(num(M.st.length),num(M.el.length))}</span></div><button type="button" class="txt" id="csv">${t().csv}</button>`:`<p class="priv" style="margin:0">${t().prog}</p>`}`;},
 tid(){return`<div class="line"><button type="button" class="play" id="spil"></button><div class="grow"><div class="big"><b id="wk"></b><span id="ws"></span></div>${rng('wr',0,UGER,.1,S.uge,t().uge)}</div></div><div class="bars">${['bet','fac','ind','inst'].map(k=>`<div><span>${k==='inst'?t().inst:t().fag[k]}</span><i><em data-k="${k}"></em></i></div>`).join('')}</div><p class="priv" style="margin:0">${t().tidn}</p>`;},
 ins(){const l=SVC.filter(k=>AM.tr[k]);if(!l.length)return`<div class="big"><b>${t().uden}</b></div>`;return`<div class="chips" id="sy" role="group">${['alle',...l].map(k=>`<button type="button" data-i="${k}" aria-pressed="${S.sys===k}">${k==='alle'?t().alle:`<i style="background:${FARVE[k]}"></i>${t().fag[k]}`}</button>`).join('')}</div><div class="big"><b id="sm"></b><span id="si"></span></div>`;},
 sol(){const[a,b]=span[S.day];return`<div class="big"><b id="sk"></b><span id="sh"></span></div>${rng('sr',a,b,5,S.min,t().klok)}${segs('sd',t().dage.map((x,i)=>[i,x]),S.day)}<p class="priv" style="margin:0">${t().nord}</p>`;},
 lag(){return`<div class="lays" id="ly">${KEYS.filter(k=>AM.tr[k]).map(k=>{const a=AM.tr[k];return`<button type="button" data-k="${k}" aria-pressed="${!!S.lay[k]}" style="--c:${FARVE[k]}"><i></i><span>${t().fag[k]}</span><small>${a.len>1?num(a.len)+' m':num(a.n)+' '+t().dele}</small></button>`;}).join('')}</div><div class="two"><button type="button" class="txt" id="csv">${t().csv}</button>${M.items?`<button type="button" class="txt" id="gem">${t().ifc}</button>`:''}</div>`;},
 etage(){const vs=segs('fo',[[0,t().til],[1,t().kun],[3,t().loft],[2,t().plan]],S.vis);if(S.vis===3)return`<div><div class="big"><b>${t().alleE}</b><span>${t().etn(num(M.st.length))}</span></div>${rng('lr',0,1,.01,S.loft,t().loft)}</div>${vs}`;return`<div class="line"><button type="button" class="rnd" id="fd" aria-label="${t().ned}">↓</button><div class="grow"><div class="big"><b id="fn"></b><span id="fi"></span></div>${rng('fr',0,M.st.length-1,1,S.f,t().etage)}</div><button type="button" class="rnd" id="fu" aria-label="${t().op}">↑</button></div>${vs}`;},
 ror(){const har=M.el.some(ror_);if(!har)return`<div class="big"><b>${t().uden}</b></div><p class="priv" style="margin:0">${t().udtxt}</p>`;if(!CL.length)return`<div class="big"><b>${t().ingen}</b></div><p class="priv" style="margin:0">${t().ingtxt}</p>`;
  return`<div class="big"><b>${t().fundet(num(CL.length))}</b><span>${CL.length>=2000?t().mange:t().ftxt}</span></div><div class="cl" id="cl">${CL.slice(0,300).map((c,i)=>{const a=M.el[c.a],b=M.el[c.b];return`<div class="ci${sel===i?' on':''}"><button type="button" data-v="${i}"><b>${esc(eName(a))} × ${esc(eName(b))}</b><span>${esc(sName(c.st))}, ${t().ov(num(c.o*100,c.o<.1?1:0))}</span></button></div>`;}).join('')}</div><button type="button" class="txt" id="rap">${t().rap}</button>`;},
 snit(){return`${segs('ck',t().snit.map((x,i)=>[i,x]),S.cut)}<div class="cw" id="cw"><span id="ct"></span>${rng('cr',0,1,.002,S.cv[S.cut]||.5,t().flyt)}</div>`;}};
const U={byg(){},lag(){},ror(){},
 tid(){const r=$('wr');r.value=S.uge;fill(r);const w=S.uge,D={},K={};for(const o of grp.children){const q=o.userData,k=SVC.includes(q.tr)?'inst':q.tr;K[k]=(K[k]||0)+q.t.length;D[k]=(D[k]||0)+antal(q);}
  let top=-1;for(const o of grp.children)if(o.userData.tr==='bet'&&o.userData.t[0]<=w&&w>0)top=Math.max(top,o.userData.st);const fuld=k=>!K[k]||D[k]>=K[k];$('spil').textContent=S.spil?t().pause:t().spil;$('wk').textContent=`${t().uge} ${num(Math.min(UGER,Math.max(1,Math.ceil(w))))}`;$('ws').textContent=w>=UGER?t().klar:top<0?t().start:!fuld('bet')?t().raa(sName(top)):!fuld('fac')?t().fac:!fuld('inst')?t().insm:t().indr;
  document.querySelectorAll('.bars em').forEach(e=>e.style.width=(w>=UGER?100:K[e.dataset.k]?D[e.dataset.k]/K[e.dataset.k]*100:0)+'%');},
 ins(){if(!$('sy'))return;const l=S.sys==='alle'?SVC:[S.sys];press('sy',S.sys);$('sm').textContent=t().mled(num(l.reduce((a,k)=>a+(AM.tr[k]?AM.tr[k].len:0),0)));$('si').textContent=t().dled(num(l.reduce((a,k)=>a+(AM.tr[k]?AM.tr[k].n:0),0)));},
 sol(){const s=sunAt(S.day,S.min),r=$('sr');r.value=S.min;fill(r);$('sk').textContent=hm(S.min);$('sh').textContent=t().sol(Math.max(0,Math.round(s.al*57.3)),t().hj[Math.round(s.az/(Math.PI/4))%8]);press('sd',S.day);},
 etage(){if(S.vis===3){fill($('lr'));press('fo',3);return;}const r=$('fr');r.value=S.f;r.disabled=M.st.length<2;fill(r);$('fn').textContent=sName(S.f);$('fi').textContent=t().iet(num(M.el.reduce((a,e)=>a+(e.st===S.f),0)));press('fo',S.vis);},snit(){press('ck',S.cut);$('cw').hidden=!S.cut;if(!S.cut)return;const r=$('cr');r.value=S.cv[S.cut];fill(r);const v=cutAt();$('ct').textContent=S.cut===3?t().over(num(v,1)):t().midt(num(Math.abs(v-(S.cut===1?BB[4]+BB[5]:BB[0]+BB[1])/2),1));}};
function faner(){$('tabs').innerHTML=synlige().map(k=>`<button type="button" role="tab" id="t-${k}" data-t="${k}" aria-controls="body" aria-selected="${S.tab===k}" tabindex="${S.tab===k?0:-1}">${t().tabs[k]}</button>`).join('');}
function panel(){if(!M&&!job)return;if($('tabs').children.length!==synlige().length)faner();$('mn').textContent=S.tab==='byg'&&!S.fil?t().nm:mName();$('h1').textContent=S.tab==='byg'?t().h1:t().h1b;$('vb').value=$('vb').dataset.nu=S.tab==='byg'||S.fil?'fil':S.type;adr();$('body').innerHTML=P[S.tab]();$('ttl').textContent=t().om[S.tab];M&&U[S.tab]();prog();}
function prog(){if(!job||!$('jt'))return;$('jt').textContent=t().trin[job.k];$('jp').style.width=[4,16,20+60*job.f,84+15*job.f][job.k]+'%';}
function tab(k){if(job&&k!=='byg')return;if(S.tab===k)return;S.tab=k;S.spil=false;idle=false;faner();pick=-1;sel=-1;if(k!=='byg')fejl='';if(k==='etage'&&!S.f){S.f=Math.max(0,M.st.findIndex(s=>s.y>-.5));}document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.t===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on)b.scrollIntoView({block:'nearest',inline:'center',behavior:still?'auto':'smooth'});});$('body').setAttribute('aria-labelledby','t-'+k);document.body.dataset.v=k;panel();size();show();view();}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');b&&tab(b.dataset.t);});
$('tabs').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const l=synlige(),n=l.length,i=(l.indexOf(S.tab)+(L==='ar'?-d:d)+n)%n;tab(l[i]);$('t-'+l[i]).focus();});
$('body').addEventListener('input',e=>{const r=e.target,v=+r.value;fill(r);if(r.id==='fr')floor(v);if(r.id==='wr'){S.uge=v;S.spil=false;U.tid();show();}if(r.id==='lr'){S.loft=v;draw1=true;}if(r.id==='sr'){S.min=v;U.sol();show();}if(r.id==='cr'){S.cv[S.cut]=v;U.snit();show();}});
function floor(v){v=clamp(v,0,M.st.length-1);const dy=M.st[v].y-M.st[S.f].y;S.f=v;pick=-1;U.etage();show();const p=(fly.on?fly.p1:cam.position).clone(),g=(fly.on?fly.t1:ctl.target).clone();p.y+=dy;g.y+=dy;go(p,g,.5);}
$('body').addEventListener('change',e=>{if(e.target.id==='lr')view(.9);});
$('body').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.id,p=b.parentElement.id;
 if(id==='aabn')$('fil').click();else if(id==='stop')stop();else if(id==='csv')csv();else if(id==='gem')hent(toIFC({name:'Eksempel '+T.da.typer[S.type],storeys:M.st,items:M.items}),`eksempel-${S.type}.ifc`);else if(id==='rap')rapport();
 else if(id==='spil'){S.spil=!S.spil;if(S.spil&&S.uge>=UGER)S.uge=0;U.tid();show();}else if(p==='sy'){S.sys=b.dataset.i;U.ins();show();}else if(p==='sd'){const[a,c]=span[S.day],k=(S.min-a)/(c-a);S.day=+b.dataset.i;const[u,v]=span[S.day];S.min=Math.round(mix(u,v,k)/5)*5;panel();show();}
 else if(p==='ly'){S.lay[b.dataset.k]=!S.lay[b.dataset.k];b.setAttribute('aria-pressed',S.lay[b.dataset.k]);if(pick>=0&&!S.lay[M.el[pick].tr])pick=-1;show();}
 else if(id==='fd')floor(S.f-1);else if(id==='fu')floor(S.f+1);else if(p==='fo'){const gl=S.vis;S.vis=+b.dataset.i;if(gl===3||S.vis===3){panel();$('fo').querySelector('[aria-pressed=true]').focus();view(1);}else U.etage();show();if(S.vis===2)P2.fit();}
 else if(p==='ck'){S.cut=+b.dataset.i;U.snit();show();view(1);}else if(b.dataset.v)near(+b.dataset.v);});
function near(i){sel=i;const c=CL[i],p=V(...c.p);document.querySelectorAll('.ci').forEach((d,j)=>d.classList.toggle('on',j===i));const out=V(p.x-(BB[0]+BB[1])/2,0,p.z-(BB[4]+BB[5])/2);out.lengthSq()<.5?out.set(-.5,0,1):out.normalize();const d=clamp(maal*.16,2.2,9)*(wide()?1:1.5);S.tab==='ror'&&go(p.clone().add(V(out.x*d*.7+d*.3,d*.95,out.z*d*.7+d*.25)),p,1.4);idle=false;show();}
const tal=(n,d)=>{const s=n.toFixed(d);return L==='da'?s.replace('.',','):s;},gemCsv=(r,f)=>{const q=x=>/[;"\n]/.test(x)?`"${x.replace(/"/g,'""')}"`:/^[=+@-]/.test(x)&&isNaN(+x.replace(',','.'))?"'"+x:x;hent('\ufeff'+r.map(x=>x.map(y=>q(String(y))).join(';')).join('\r\n'),f,'text/csv');},fnavn=()=>(S.fil||S.type).replace(/\.ifc$/i,'').replace(/[^\p{L}\p{N}_-]+/gu,'-');
function csv(){gemCsv([t().ch,...AM.rows.map(r=>[t().fag[r.tr],r.cls.replace(/^Ifc/,''),r.n,r.len?tal(r.len,1):'',tal(r.vol,2)]),[t().vejl]],fnavn()+'-maengder.csv');}
function rapport(){gemCsv([t().kh,...CL.map((c,i)=>{const a=M.el[c.a],b=M.el[c.b];return[i+1,sName(c.st),eName(a),t().fag[a.tr],eName(b),t().fag[b.tr],tal(c.o*100,1)];}),[t().vejl]],fnavn()+'-kollisioner.csv');}

/* ================= filer ================= */
function eks(k){S.type=k;S.fil='';fejl='';const m=hus(k);load(m,clashes(m));}
/* adressen følger med, så siden kan deles og genindlæses */
function adr(){if(Q.has('stil'))return;try{history.replaceState(null,'','#'+(S.tab==='byg'||S.fil?'fil=1':'b='+S.type+'&v='+S.tab)+'&l='+L);}catch(e){}}
function start(){if(!still&&S.tab==='tid'&&!Q.has('stil')){S.uge=0;S.spil=true;U.tid();show();}}
function vaelg(k){if(k==='taarn'){location.href=$('vb').dataset.taarn+'#v='+(S.tab==='tid'||S.tab==='byg'?'byg':S.tab)+'&l='+L;return;}if(k==='fil')return tab('byg');stop();if(S.tab==='byg'){eks(k);tab('tid');}else eks(k);start();}
skift($('vb'),vaelg);$('egen').onclick=()=>tab('byg');
function stop(){if(!job)return;job.w.terminate();job=null;panel();}
async function aabn(f){if(!f)return;stop();fejl='';if(S.tab!=='byg')tab('byg');if(f.size>(coarse?120:400)*1e6){fejl='stor';return panel();}
 const w=new Worker(new URL('./byggeri-ifc.js?v=1',import.meta.url),{type:'module'}),j=job={w,navn:f.name,k:0,f:0};panel();
 const slut=k=>{if(job!==j)return;w.terminate();job=null;fejl=k;panel();};
 w.onerror=()=>slut('laes');w.onmessage=e=>{if(job!==j)return;const d=e.data;if(d.k==='trin'){j.k=d.v[0];j.f=d.v[1];prog();}else if(d.k==='fejl')slut(d.v);else if(d.k==='klar'){w.terminate();job=null;S.fil=f.name.replace(/\.ifc$/i,'');idle=false;try{load(d.M,d.CL);}catch(x){console.error(x);S.fil='';fejl='stor';eksRet();}}};
 try{const b=await f.arrayBuffer();if(job===j)w.postMessage({buf:b},[b]);}catch(e){slut('stor');}}
function eksRet(){const k=fejl,m=hus(S.type);load(m,clashes(m));fejl=k;panel();}
/* telefoner gråner ukendte filtyper ud */if(coarse)$('fil').removeAttribute('accept');$('fil').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';aabn(f);});
let dc=0;addEventListener('dragenter',e=>{e.preventDefault();dc++;$('drop').hidden=false;});addEventListener('dragleave',()=>{if(--dc<=0){dc=0;$('drop').hidden=true;}});addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();dc=0;$('drop').hidden=true;aabn(e.dataTransfer.files[0]);});

/* ---------- tryk på en del ---------- */
function ray(o,d){let best=1/0,hit=-1;const P=M.pos,I=M.idx,vis=new Set();for(const g of grp.children)if(g.visible)vis.add(g.userData.st+'|'+g.userData.tr);const cl=mFast.clippingPlanes[0],q=V();
 for(let n=0;n<M.el.length;n++){const e=M.el[n];if(!vis.has(e.st+'|'+e.tr))continue;const b=e.b;let a=0,c=best;for(let i=0;i<3&&a<=c;i++){const oo=o.getComponent(i),dd=d.getComponent(i)||1e-12;let u=(b[i*2]-1e-4-oo)/dd,v=(b[i*2+1]+1e-4-oo)/dd;if(u>v)[u,v]=[v,u];if(u>a)a=u;if(v<c)c=v;}if(a>c)continue;
  for(let i=e.i0;i<e.i1;i+=3){const A=I[i]*3,B=I[i+1]*3,C=I[i+2]*3,e1x=P[B]-P[A],e1y=P[B+1]-P[A+1],e1z=P[B+2]-P[A+2],e2x=P[C]-P[A],e2y=P[C+1]-P[A+1],e2z=P[C+2]-P[A+2],hx=d.y*e2z-d.z*e2y,hy=d.z*e2x-d.x*e2z,hz=d.x*e2y-d.y*e2x,det=e1x*hx+e1y*hy+e1z*hz;if(Math.abs(det)<1e-12)continue;const f=1/det,sx=o.x-P[A],sy=o.y-P[A+1],sz=o.z-P[A+2],u=f*(sx*hx+sy*hy+sz*hz);if(u<0||u>1)continue;const qx=sy*e1z-sz*e1y,qy=sz*e1x-sx*e1z,qz=sx*e1y-sy*e1x,v=f*(d.x*qx+d.y*qy+d.z*qz);if(v<0||u+v>1)continue;const w=f*(e2x*qx+e2y*qy+e2z*qz);if(w>1e-4&&w<best){if(cl&&cl.distanceToPoint(q.copy(o).addScaledVector(d,w))<0)continue;best=w;hit=n;}}}return hit;}
let dn=null;R.domElement.addEventListener('pointerdown',e=>{menu(false);dn=[e.clientX,e.clientY];});R.domElement.addEventListener('pointerup',e=>{if(!dn||!M||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const d=V((e.clientX/innerWidth)*2-1,1-(e.clientY/innerHeight)*2,.5).unproject(cam).sub(cam.position).normalize();
 if(S.tab==='ror'){let b=-1,m=22;const q=V();CL.forEach((c,i)=>{q.set(...c.p).project(cam);const r=Math.hypot((q.x+1)/2*innerWidth-e.clientX,(1-q.y)/2*innerHeight-e.clientY);if(q.z<1&&r<m){m=r;b=i;}});if(b>=0){near(b);const c=$('cl')&&$('cl').children[b];c&&c.scrollIntoView({block:'nearest'});}return;}
 if(S.tab==='ins'||S.tab==='tid'||ex>0)return;const n=ray(cam.position,d);pick=n===pick?-1:n;light();});
$('px').onclick=()=>{pick=-1;light();};

/* sprog og menu */
function lang(l){L=l;try{localStorage.setItem('maagekaj-lang',l);}catch(e){}document.documentElement.lang=l;$('ui').dir=l==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]:not([role=tab])').forEach(e=>{const v=t()[e.dataset.t];if(v)e.textContent=v;});$('til').href=$('vb').dataset.taarn+'#l='+l;bygninger($('vb'),l,S.tab==='byg'||S.fil?'fil':S.type);faner();$('tabs').setAttribute('aria-label',t().visn);$('gl').setAttribute('aria-label',t().desc);$('pl').setAttribute('aria-label',t().plan);$('mb').setAttribute('aria-label',t().menu);$('home').setAttribute('aria-label',t().home);$('home').title=t().home;$('px').setAttribute('aria-label',t().luk);press('lang',l);if(M){$('mn').textContent=mName();panel();show();}}
$('lang').addEventListener('click',e=>{const b=e.target.closest('button');b&&lang(b.dataset.i);});
const menu=o=>{$('menu').hidden=!o;$('mb').setAttribute('aria-expanded',o);};$('mb').onclick=()=>menu($('menu').hidden);addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('menu').hidden){menu(false);$('mb').focus();}else if(pick>=0){pick=-1;light();}}});$('pl').addEventListener('pointerdown',()=>menu(false));
$('home').onclick=()=>{S.tab==='etage'&&S.vis===2?P2.fit():view();};

/* ================= løkke ================= */
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;const p=$('panel').offsetHeight||180;if(wide())cam.setViewOffset(w,h,Math.round((L==='ar'?1:-1)*($('panel').offsetWidth+22)/2),0,w,h);else cam.setViewOffset(w,h,0,Math.round((p-74)*.5),w,h);cam.updateProjectionMatrix();draw1=true;}
addEventListener('resize',size);new ResizeObserver(size).observe($('panel'));
const tempo=window.waslaTempo?waslaTempo(R,{max:Math.min(devicePixelRatio||1,coarse?1.6:1.75),min:.7,el:R.domElement,set:()=>size()}):()=>true;
let last=0,moved=0;ctl.addEventListener('change',()=>moved=performance.now());
let ui=0;
function step(dt){if(S.spil&&M){S.uge=Math.min(UGER,S.uge+dt*UGER/16);if(S.uge>=UGER)S.spil=false;if((ui+=dt)>.08||!S.spil){ui=0;U.tid();show();}}
 if(M&&S.tab==='etage'&&S.vis===3&&Math.abs(ex-S.loft)>1e-4){ex=still||Math.abs(ex-S.loft)<.004?S.loft:mix(ex,S.loft,1-Math.exp(-dt*7));for(const o of grp.children)o.position.y=o.userData.st*ex*EH;shadow=draw1=true;}
 TID.value=still?0:performance.now()/1000;if(fly.on){fly.t=Math.min(1,fly.t+dt/fly.d);const k=ease(fly.t);cam.position.lerpVectors(fly.p0,fly.p1,k);ctl.target.lerpVectors(fly.t0,fly.t1,k);if(fly.t>=1)fly.on=false;}
 if(idle&&S.tab==='byg'&&!job){const a=dt*.05,p=cam.position,c=ctl.target,x=p.x-c.x,z=p.z-c.z;p.x=c.x+x*Math.cos(a)+z*Math.sin(a);p.z=c.z-x*Math.sin(a)+z*Math.cos(a);}ctl.update();if(M&&cam.position.y<grund.position.y+.3)cam.position.y=grund.position.y+.3;}
function draw(){if(shadow){R.shadowMap.needsUpdate=true;shadow=false;}R.render(scene,cam);draw1=false;}
function loop(now){requestAnimationFrame(loop);if(document.hidden||!M||!$('pl').hidden)return;const dt=Math.min(.05,(now-last)/1000||.016),busy=S.spil||(S.tab==='ins'&&!still)||fly.on||(idle&&S.tab==='byg')||draw1||now-moved<300;if(!tempo(now,busy)&&!busy)return;last=now;step(dt);if(busy)draw();}
if(TYPER[Q.get('b')])S.type=Q.get('b');{const v=Q.has('fil')?'byg':TABS.includes(Q.get('v'))?Q.get('v'):'tid';document.body.dataset.v=v;size();lang(L);eks(S.type);if(v!=='byg')tab(v);view(.01);if(!Q.has('v'))start();}draw();document.body.classList.add('klar');requestAnimationFrame(n=>{last=n;loop(n);});
if(Q.has('stil'))window.__f={S,cam,ctl,fly,step,draw,show,view,tab,near,floor,aabn,P2,R,ray,V,get M(){return M;},get CL(){return CL;},get job(){return job;},get pick(){return pick;}};
