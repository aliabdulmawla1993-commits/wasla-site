/* Månebugten – et resort i 3D: områder, etager, byggefaser, lag, installationer, sol og snit.
   Alt er tegnet i kode. Antal, arealer, ledningslængder og solhøjde regnes ud fra modellen, ikke skrevet ind. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {T} from './resort-3d-tekst.js?v=1';
const $=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const coarse=matchMedia('(pointer:coarse)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x);},ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let seed=23;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
let L='da';try{L=localStorage.getItem('maagekaj-lang')||L;}catch(e){}
const Q=new URLSearchParams(location.hash.slice(1));if(T[Q.get('l')])L=Q.get('l');if(!T[L])L='da';const t=()=>T[L];
const num=(n,d=0)=>n.toLocaleString(L==='da'?'da-DK':L==='en'?'en-GB':'ar-EG-u-nu-latn',{maximumFractionDigits:d,minimumFractionDigits:d});

let R;try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});}
catch(e){window.waslaNoGL&&waslaNoGL({img:'/media/fallback/resort-3d.webp',title:t().h1,text:t().desc,links:[]});throw e;}
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.95;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.localClippingEnabled=true;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,1,4200);scene.fog=new THREE.Fog(0xcfdfe8,380,1900);
const ctl=new OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.maxPolarAngle=1.5;ctl.minDistance=12;ctl.maxDistance=430;ctl.rotateSpeed=.6;ctl.zoomSpeed=.8;ctl.screenSpacePanning=true;

/* ================= lys, himmel og fælles værdier ================= */
const U0={T:{value:0},nat:{value:0}};
const SU={sun:{value:V(0,1,0)},top:{value:new THREE.Color()},hor:{value:new THREE.Color()},glow:{value:new THREE.Color()},nat:{value:0}};
const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:SU,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform vec3 sun,top,hor,glow;uniform float nat;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(y,.5));float s=max(dot(v,sun),0.);c+=glow*(pow(s,5.)*.3+pow(s,80.)*.5)*(1.-nat)+vec3(1.,.93,.8)*smoothstep(.9992,.9997,s)*3.*(1.-nat);
 if(v.y>.03){vec2 q=v.xz/(v.y+.15)*1.5;q.x*=.55;float k=n(q)*.5+n(q*2.1+7.)*.28+n(q*4.3)*.15+n(q*9.)*.07;c=mix(c,mix(hor,vec3(1.),.45)+glow*.12,smoothstep(.55,.9,k)*.5*(1.-nat*.92)*smoothstep(.05,.3,v.y));
 vec2 g=vec2(atan(v.z,v.x)*90.,v.y*130.);float r=h(floor(g));c+=nat*step(.985,r)*smoothstep(.42,.0,length(fract(g)-.5))*smoothstep(.04,.3,v.y)*fract(r*917.)*.9;}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(3000,32,20),skyM);scene.add(sky);
const envS=new THREE.Scene();envS.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,16),skyM));const envG=new THREE.Mesh(new THREE.CircleGeometry(50,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x7f8a80}));envG.position.y=-1;envS.add(envG);
const pm=new THREE.PMREMGenerator(R);let envRT=null;function envUpdate(){const n=pm.fromScene(envS,0,.1,100);scene.environment=n.texture;envRT&&envRT.dispose();envRT=n;}
const sunL=new THREE.DirectionalLight(0xffffff,3);sunL.castShadow=true;sunL.shadow.mapSize.set(coarse?1536:2560,coarse?1536:2560);Object.assign(sunL.shadow.camera,{left:-140,right:140,top:110,bottom:-100,near:10,far:640});sunL.shadow.bias=-.0004;sunL.shadow.normalBias=.4;sunL.target.position.set(0,6,0);scene.add(sunL,sunL.target);
const hemi=new THREE.HemisphereLight(0xfff4e6,0x9a8f78,.5);scene.add(hemi);
const lamps=[[-14,5,-12],[14,5,-14],[0,6,-3]].map(p=>{const l=new THREE.PointLight(0xffb469,0,58,1.5);l.position.set(...p);scene.add(l);return l;});

/* Hvert materiale har tre udgaver: almindelig, snit (viser snitfladen) og gennemlyst */
const plane=new THREE.Plane(V(0,0,-1),0),planes=[plane];
const hook=(m,f)=>{const o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o&&o.call(m,s,r);f(s);};return m;};
function mat(m,cap,fn,key){m.userData.fn=fn;if(fn)hook(m,fn);m.customProgramCacheKey=()=>key||'std';const c=m.clone();c.onBeforeCompile=()=>{};c.clippingPlanes=planes;c.clipShadows=true;if(fn)hook(c,fn);
 if(cap!=null){c.side=THREE.DoubleSide;c.shadowSide=THREE.DoubleSide;const k=new THREE.Color(cap);hook(c,s=>{s.uniforms.cap={value:k};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 cap;').replace('#include <opaque_fragment>','#include <opaque_fragment>\nif(!gl_FrontFacing)gl_FragColor=vec4(cap,1.);');});}
 c.customProgramCacheKey=()=>(key||'std')+'c'+cap;return{std:m,cut:c};}
const RED=0xd8452a,EARTH=0x5a4431,WOODC=0xe08a3c;
const xray=(c,a,b,cont)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color(c)},a:{value:a},b:{value:b}},
 vertexShader:'varying vec3 n,v;varying float y;void main(){\n#include <beginnormal_vertex>\n#include <defaultnormal_vertex>\n#include <begin_vertex>\n#include <project_vertex>\nn=normalize(transformedNormal);v=-mvPosition.xyz;y=(modelMatrix*vec4(transformed,1.)).y;}',
 fragmentShader:`varying vec3 n,v;varying float y;uniform vec3 c;uniform float a,b;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float k=a+b*f*f;${cont?'float g=abs(fract(y/4.)-.5)*2.;k+=.2*smoothstep(1.-fwidth(y/4.)*3.,1.,g)*step(.4,abs(y));k*=1./(1.+length(v)*.003);':''}gl_FragColor=vec4(c,k);\n#include <colorspace_fragment>\n}`});
const XR={hus:xray(0x7fc4ff,.018,.12),trae:xray(0xffa56a,.05,.13),jord:xray(0x4a9ad8,.0,.03,true),vand:xray(0x49c8ff,.05,.08)};
const parts=[];                               /* alle dele med lag, etage og rækkefølge */
function part(mesh,o){Object.assign(mesh.userData,o);if(o.m)mesh.material=o.m.std;mesh.castShadow=o.sh!==false;mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.userData.n=mesh.isInstancedMesh?mesh.count:1;(o.parent||scene).add(mesh);parts.push(mesh);return mesh;}

/* ================= hotellet: ét halvmånesvøb af ens fag ================= */
const ZC=40,DA=.07,FH=3.7,NF=9,LF=[17,17,15,14,12,10,8,5,3],RT=[17,15,14,12,10,8,6,5,3],CORES=[-10,0,9];
const rf=f=>78+f*1.5,rb=f=>96+f*.9,Y0=.35;
const pol=(r,a,y)=>V(r*Math.sin(a),y,ZC-r*Math.cos(a)),mid=i=>(i+.5)*DA;
const W=(r0,r1,y0,y1,k=1,col=0xffffff)=>{const g=new THREE.BoxGeometry(1,y1-y0,r1-r0),p=g.attributes.position,h=Math.tan(DA/2)*k;for(let i=0;i<p.count;i++){const z=p.getZ(i)-(r0+r1)/2;p.setXYZ(i,Math.sign(p.getX(i))*h*-z,p.getY(i)+(y0+y1)/2,z);}g.computeVertexNormals();return paint(g,col);};
const Bx=(w,h,d,x,y,r,col=0xffffff)=>paint(new THREE.BoxGeometry(w,h,d).translate(x,y,-r),col);
function paint(g,c){g=g.index?g.toNonIndexed():g;const k=new THREE.Color(c),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');return g;}
const M={
 hus:mat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82,envMapIntensity:.7}),RED,s=>{s.uniforms.nat=U0.nat;/* væg, gulv og loft inde i værelserne får lampelys; rum = facadens radius på etagen */
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float rum;varying float vI,vF;').replace('#include <begin_vertex>','#include <begin_vertex>\nvF=rum;vI=-position.z-rum;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float nat;varying float vI,vF;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vF>1.&&vI>.2&&vI<10.6)totalEmissiveRadiance+=vColor*vec3(1.,.4,.09)*nat*(.3+.6*smoothstep(0.,9.,vI));');},'hus'),
 trae:mat(new THREE.MeshStandardMaterial({color:0xb27a4b,roughness:.75,envMapIntensity:.6}),WOODC),
 glas:mat(new THREE.MeshStandardMaterial({color:0x9fc0c8,roughness:.05,metalness:.6,transparent:true,opacity:.24,envMapIntensity:1.4}),null),
 lys:mat(new THREE.MeshStandardMaterial({roughness:.9}),null,s=>{s.uniforms.nat=U0.nat;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float nat;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor*vec3(1.,.42,.1)*nat*1.25*smoothstep(.62,.72,vColor.r);');},'lys'),
 groen:mat(new THREE.MeshStandardMaterial({roughness:1,envMapIntensity:.45}),0x3f5a2c,s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=transformed;\n#ifdef USE_INSTANCING\nvW=(instanceMatrix*vec4(transformed,1.)).xyz;\n#endif');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;float h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*4375.5);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}').replace('#include <color_fragment>','#include <color_fragment>\nfloat fj=1.-smoothstep(120.,420.,length(vViewPosition)),lf=n3(vW*1.7)*.6+n3(vW*4.3)*.4;diffuseColor.rgb*=mix(1.,.45+1.1*lf,fj*.8+.2);').replace('#include <normal_fragment_maps>','normal=normalize(normal+(viewMatrix*vec4(n3(vW*3.1)-.5,n3(vW*3.1+9.)-.5,n3(vW*3.1+17.)-.5,0.)).xyz*1.1*fj);');},'groen'),
 dug:mat(new THREE.MeshStandardMaterial({color:0xf4efe4,roughness:.9,side:THREE.DoubleSide}),null)};
const floors=[],bays=[];
for(let f=0;f<NF;f++){const g=new THREE.Group();scene.add(g);const a=rf(f),b=rb(f),l=[];for(let i=-LF[f];i<RT[f];i++)l.push(i);l.sort((p,q)=>Math.abs(p+.5)-Math.abs(q+.5));
 const F={g,l,y:Y0+f*FH,a,b,rooms:0,area:0,roof:null};floors.push(F);const base=bays.length;l.forEach(i=>bays.push([f,i]));F.base=base;
 F.area=l.length*Math.tan(DA/2)*(b*b-(a-2)*(a-2));F.rooms=l.filter(i=>!CORES.includes(i)&&!(f===0&&Math.abs(i+.5)<3)).length;
 const I=(geo,list,o,tint)=>{const m=new THREE.InstancedMesh(geo,o.m.std,list.length),d=new THREE.Object3D(),c=new THREE.Color();d.position.set(0,F.y,ZC);list.forEach((i,k)=>{d.rotation.y=-mid(i);d.updateMatrix();m.setMatrixAt(k,d.matrix);if(tint)m.setColorAt(k,c.set(tint(i,k)));});return part(m,{f,parent:g,ord:list.map(i=>base+l.indexOf(i)),...o});};
 const hvid=0xece6da,sten=0xcfc6b6,trae=0x9a6a42;
 /* dæk med altankant, skillevæg, bagvæg og møbler */
 const q=[W(a-2.1,b,-.3,0,1.004,hvid),W(a-2.25,a-2.05,-.42,.42,1.01,0xf5f1e8),Bx(.24,FH-.3,b-a+1,-Math.tan(DA/2)*(a+b)/2+.1,(FH-.3)/2,(a+b)/2-.6,hvid),W(b-.3,b,0,FH-.3,1.004,sten)];
 if(f)q.push(W(b-4.1,b-3.95,0,FH-.3,.99,hvid));else q.push(W(b-4.1,b-3.95,0,FH-.3,.99,sten));
 q.push(Bx(2.1,.5,2.2,.9,.27,a+7.4,0xf2ede2),Bx(2.1,.22,.6,.9,.6,a+8.3,0xb9c7c4),Bx(.12,1.2,2.4,2.02,.6,a+7.4,trae),Bx(.8,.42,2,-1.7,.22,a+4,0x54736f),Bx(.75,.72,.75,.9,.37,a+2,trae),Bx(1.7,2.1,.14,-1.2,1.05,a+10.4,trae),Bx(1.5,.4,.7,.2,.4,a-1,0xc9a87f));
 const qg=mergeGeometries(q);qg.setAttribute('rum',new THREE.BufferAttribute(new Float32Array(qg.attributes.position.count).fill(a),1));I(qg,l,{m:M.hus,lag:'hotel',x:XR.hus});
 I(W(a+.15,a+.22,0,FH-.3,.98),l,{m:M.glas,lag:'facade',sh:false,x:null});
 /* gavle */
 for(const e of[-1,1])I(Bx(.22,FH-.3,b-a+1.6,e*(Math.tan(DA/2)*(a+b)/2+(e<0?.16:0)),(FH-.3)/2,(a+b)/2-.7,hvid),[e<0?-LF[f]:RT[f]-1],{m:M.hus,lag:'hotel',x:XR.hus});
 /* bagvæg i værelset, som lyser om aftenen */
 const lit=new Map(l.map(i=>[i,rnd()]));I(W(a+10.6,a+10.7,.02,FH-.32,.96),l,{m:M.lys,lag:'hotel',sh:false,x:null},i=>{const r=lit.get(i);return r<.62?new THREE.Color().setRGB(.78+r*.35,.74+r*.3,.66+r*.25):new THREE.Color().setRGB(.42,.4,.37);});
 I(W(a+.45,a+.52,.02,FH-.32,.42),l.filter(i=>lit.get(i)<.3),{m:M.dug,lag:'facade',sh:false,x:null});
 const sl=[];for(let k=0;k<9;k++)sl.push(new THREE.BoxGeometry(.09,FH-.72,.16).translate(-2.3+k*.3,(FH-.3)/2+.2,-(a-1.3)));const s1=mergeGeometries(sl);I(s1,l.filter((i,k)=>(i*7+f*5+40)%5<2),{m:M.trae,lag:'facade',x:XR.hus});
 /* grønne tage, hvor etagen over er kortere */
 const top=l.filter(i=>f===NF-1||i<-LF[f+1]||i>=RT[f+1]);F.roofs=top.length;
 F.roof=[I(mergeGeometries([W(a-2.1,b,FH-.3,FH,1.004,hvid),W(a-2.25,a-2,FH-.3,FH+.55,1.01,0xf5f1e8),W(b-.3,b,FH,FH+.55,1.004,hvid)]),top,{m:M.hus,lag:'hotel',tag:1,x:XR.hus}),I(W(a-1.4,b-.7,FH,FH+.28,1),top,{m:M.groen,lag:'plan',tag:1,x:null},()=>[0x7d8f4e,0x6f8646,0x8b9a58][Math.floor(rnd()*3)])];
 const bu=new THREE.IcosahedronGeometry(1,1);{const a=bu.attributes;for(let i=0;i<a.position.count;i++)a.normal.setXYZ(i,a.position.getX(i),a.position.getY(i),a.position.getZ(i));}const bl=[];for(const i of top)for(let k=0;k<3;k++)bl.push([i,(rnd()-.5)*4,a+rnd()*(b-a-2),.5+rnd()*.7]);
 {const m=new THREE.InstancedMesh(bu,M.groen.std,bl.length),d=new THREE.Object3D(),c=new THREE.Color();bl.forEach((e,k)=>{const p=pol(e[2],mid(e[0])+e[1]/e[2],F.y+FH+.4);d.position.copy(p);d.scale.set(e[3],e[3]*.85,e[3]);d.rotation.y=k;d.updateMatrix();m.setMatrixAt(k,d.matrix);m.setColorAt(k,c.set([0x5f7a3a,0x73893f,0x8a8f55][k%3]));});F.roof.push(part(m,{f,parent:g,m:M.groen,lag:'plan',tag:1,ord:bl.map(e=>base+l.indexOf(e[0])),x:null}));}}
const NB=bays.length;

/* ================= træskallen ================= */
const CX=0,CZ=-13,LEG=[[-18,-12],[18.5,-16],[1,-24.5]],RL=8.5,R0=1.15;
const rim=a=>1+.09*Math.cos(3*a+.5)+.05*Math.sin(2*a),AX=31,AZ=17.5;
const inside=(x,z)=>{const u=(x-CX)/AX,v=(z-CZ)/AZ;return Math.hypot(u,v)/rim(Math.atan2(v,u));};
const height=(x,z)=>{let k=1;for(const l of LEG){const d=Math.hypot(x-l[0],z-l[1]);k=Math.min(k,1-Math.exp(-Math.pow(Math.max(0,d-R0)/2.5,.8)));}return .3+(10.2+2.4*Math.exp(-((x-4)**2/380+(z+6)**2/120))+.9*Math.sin(x*.09))*k;};
const warp=(x,z)=>{for(const l of LEG){const dx=x-l[0],dz=z-l[1],d=Math.hypot(dx,dz);if(d<RL){const e=R0+(RL-R0)*Math.pow(d/RL,1.75),k=d<1e-4?0:e/d;return[l[0]+dx*k,l[1]+dz*k];}}return[x,z];};
const shell=(u,v)=>{const[x,z]=warp(u,v);return V(x,height(x,z),z);};
let NSTAV=0;
{const segs=[],st=1.15,S2=Math.SQRT1_2;
 for(const q of[-1,1])for(let c=-52;c<=52;c+=1.55){let prev=null,pi=false;for(let s=-52;s<=52;s+=st){const u=CX+(c+s)*S2,v=CZ+q*(s-c)*S2,i=inside(u,v)<1;const p=i?shell(u,v):null;if(i&&pi)segs.push([prev,p,.13,.24]);
   else if(i!==pi&&s>-52){let a=s-st,b=s;for(let k=0;k<9;k++){const m=(a+b)/2,mu=CX+(c+m)*S2,mv=CZ+q*(m-c)*S2;(inside(mu,mv)<1)===pi?a=m:b=m;}const m=(a+b)/2,e=shell(CX+(c+m)*S2,CZ+q*(m-c)*S2);segs.push(i?[e,p,.13,.24]:[prev,e,.13,.24]);}
   prev=p;pi=i;}}
 const ring=(f,n,w,h)=>{for(let i=0;i<n;i++)segs.push([f(i/n*6.28318),f((i+1)/n*6.28318),w,h]);};
 ring(a=>{const r=rim(a);return shell(CX+Math.cos(a)*AX*r,CZ+Math.sin(a)*AZ*r);},140,.34,.4);for(const l of LEG)ring(a=>V(l[0]+Math.cos(a)*R0,.45,l[1]+Math.sin(a)*R0),20,.4,.4);
 const ok=segs.filter(s=>s[0].distanceTo(s[1])>.02);ok.sort((a,b)=>a[0].y+a[0].x*.12-b[0].y-b[0].x*.12);NSTAV=ok.length;
 const m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M.trae.std,ok.length),d=new THREE.Object3D(),c=new THREE.Color();ok.forEach((s,i)=>{d.position.copy(s[0]).add(s[1]).multiplyScalar(.5);d.up.set(0,1,.001);d.lookAt(s[1]);d.scale.set(s[2],s[3],s[0].distanceTo(s[1])+.1);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,c.setScalar(.82+rnd()*.36));});
 part(m,{m:M.trae,lag:'skal',fase:[56,76],x:XR.trae});
 /* dug mellem stavene */
 const N=96,P=[],ix=[],id=new Map();const at=(i,j)=>{const k=i*1000+j;if(!id.has(k)){const p=shell(CX-36+i*72/N,CZ-22+j*44/N);id.set(k,P.length/3);P.push(p.x,p.y+.2,p.z);}return id.get(k);},inn=(i,j)=>inside(CX-36+i*72/N,CZ-22+j*44/N)<.985;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(inn(i,j)&&inn(i+1,j)&&inn(i,j+1)&&inn(i+1,j+1)){const a=at(i,j),b=at(i,j+1),e=at(i+1,j),f=at(i+1,j+1);ix.push(a,b,e,b,f,e);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();
 part(new THREE.Mesh(g,null),{m:mat(new THREE.MeshStandardMaterial({color:0xf3ead8,roughness:.6,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}),null),lag:'skal',fase:[76,77],sh:false,x:null});}

/* ================= grund, bassiner og hav ================= */
const PZ=27,wob=a=>1+.07*Math.cos(3*a)+.05*Math.sin(2*a),poolPt=a=>[50*Math.cos(a)*wob(a),PZ+19.5*Math.sin(a)*(1+.07*Math.sin(2*a))];
const poolQ=(q,o=0)=>{const s=[];for(let i=0;i<=72;i++){const a=-Math.PI/2+Math.PI*i/72,[x,z]=poolPt(a);s.push(new THREE.Vector2(q*Math.max(2.6-o,x+o*Math.cos(a)*1.2),z+o*Math.sin(a)));}return q>0?s:s.reverse();};
const areaP=THREE.ShapeUtils.area(poolQ(1))*2;
const ISL=[[-33,24,3.3],[-20,34,2],[-16,17,1.7],[-41,31,1.6],[-9,38,1.5],[13,36,3.1],[24,20,2.6],[36,30,1.8],[9,16,1.6],[43,24,1.5]];
const noise=(x,z)=>Math.sin(x*.021+1.3)*Math.cos(z*.024+.4)*.5+Math.sin(x*.053+z*.037)*.25+Math.cos(z*.071-x*.045+2.)*.16+Math.sin(x*.13+z*.11)*.07;
const coast=x=>66+Math.pow(Math.max(0,Math.abs(x)-40)/250,1.7)*150+Math.sin(x*.03)*3;
const ground=(x,z)=>{const r=Math.hypot(x,z-ZC),b=-(z-ZC)/r,k=sm(113,330,r)*sm(-.25,.5,b);let y=k*(56+34*noise(x,z)+(x<0?20:0)*sm(.2,.9,b))+k*8*noise(x*3,z*3);const c=coast(x)-z;y=mix(-9,y,sm(-46,6,c));return y;};
const plat=(o=0)=>{const s=[],r=110+o;for(let i=0;i<=90;i++){const a=-1.72+3.44*i/90;s.push([r*Math.sin(a),ZC-r*Math.cos(a)]);}return s.map(p=>new THREE.Vector2(p[0],Math.min(p[1],57)));};
{const gx=coarse?170:240,gz=coarse?120:170,W2=1500,g=new THREE.PlaneGeometry(1,1,gx,gz),p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color(),A=new THREE.Color(0x71794a),B=new THREE.Color(0x4f6236),S=new THREE.Color(0xe2cfa6),K=new THREE.Color(0x9b8a72);
 const st=u=>Math.sign(u)*(Math.abs(u)*.34+Math.pow(Math.abs(u),2.6)*.66);
 for(let i=0;i<p.count;i++){const x=st(p.getX(i)*2)*W2/2,z=-10+st(p.getY(i)*-2)*560;let y=ground(x,z);if(Math.hypot(x/58,(z-PZ)/26)<1.02)y=-3;p.setXYZ(i,x,y,z);
  const sl=Math.abs(ground(x+3,z)-ground(x-3,z))+Math.abs(ground(x,z+3)-ground(x,z-3)),n=noise(x*2.3+9,z*2.1);c.copy(A).lerp(B,clamp(.5+n));c.lerp(K,clamp((sl-5)/6)*.8);const s=sm(26,10,coast(x)-z+n*7);c.lerp(S,s);c.multiplyScalar(.92+rnd()*.12);col.set([c.r,c.g,c.b],i*3);}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const m=mat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:.45}),EARTH);
 part(new THREE.Mesh(g,null),{m,lag:'grund',sh:false,x:XR.jord});
 const u=new THREE.Mesh(new THREE.PlaneGeometry(1500,1120).rotateX(Math.PI/2).translate(0,-34,-10),null);part(u,{m,lag:'grund',sh:false,x:null,kunSnit:1});u.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(12).fill(.4),3));}
{const s=new THREE.Shape(plat());const h=[-1,1].map(q=>new THREE.Path(poolQ(q)));s.holes.push(...h);
 const g=new THREE.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:false,curveSegments:4}).rotateX(Math.PI/2).translate(0,.14,0);
 const m=mat(new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9,envMapIntensity:.5}),0x8a6a4a,s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*4375.5);}').replace('#include <color_fragment>',`#include <color_fragment>
  {vec2 p=vW.xz;float r=length(p-vec2(0.,40.)),a=atan(p.x,40.-p.y);vec3 fl=vec3(.74,.67,.56),gr=vec3(.36,.43,.2),de=vec3(.52,.34,.2);
  vec2 e=vec2(p.x/52.,(p.y-27.)/20.5);float q=length(e),l=length((p-vec2(0.,-13.))/vec2(36.,22.));
  gr*=.85+.3*hh(floor(p*3.))*.5+.12*sin(p.x*.3)*cos(p.y*.27);vec3 c=gr;
  float j=max(step(.47,abs(fract(r/2.4)-.5)),step(.488,abs(fract(a*26.)-.5)));vec3 st=fl*(1.-.14*j)*(.96+.08*hh(floor(vec2(r/2.4,a*26.))));
  c=mix(c,st,step(l,1.));c=mix(c,st,step(abs(r-73.5),2.1)*step(l,9.));c=mix(c,fl*.9,step(abs(p.x),3.)*step(-13.,p.y));
  if(q<1.2&&l>1.)c=de*(.86+.2*hh(vec2(floor(p.x/.22),1.)))*(1.-.35*step(.44,abs(fract(p.x/.22)-.5)));
  if(abs(p.x)<2.7&&p.y>5.)c=de*(.9+.2*hh(vec2(floor(p.y/.3),2.)))*(1.-.35*step(.44,abs(fract(p.y/.3)-.5)));
  if(vW.y<.1)c=vec3(.3,.58,.6);diffuseColor.rgb=c;}`);},'plads');
 part(new THREE.Mesh(g,null),{m,lag:'grund',sh:false,x:XR.jord,fase:[3,4]});
 const bund=mat(new THREE.MeshStandardMaterial({color:0x7fc4c6,roughness:.9}),0x8a6a4a);
 part(new THREE.Mesh(mergeGeometries([-1,1].map(q=>new THREE.ExtrudeGeometry(new THREE.Shape(poolQ(q,.3)),{depth:.5,bevelEnabled:false}).rotateX(Math.PI/2).translate(0,-1.75,0))),null),{m:bund,lag:'grund',sh:false,x:null,fase:[3,4]});
 const vand=mat(new THREE.MeshStandardMaterial({color:0x2fb3bf,roughness:.08,metalness:.05,transparent:true,opacity:.86,envMapIntensity:1}),null,s=>{s.uniforms.T=U0.T;s.uniforms.nat=U0.nat;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
  varying vec3 vW;uniform float T,nat;float ca(vec2 p){float c=1.;vec2 i=p;for(int n=0;n<3;n++){float t=T*.55*(1.-3.5/float(n+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.006),p.y/(cos(i.y+t)/.006)));}c=1.17-pow(c/3.,1.4);return clamp(pow(abs(c),8.),0.,1.);}`)
  .replace('#include <color_fragment>','#include <color_fragment>\nfloat k=ca(mod(vW.xz*.62,6.28318)-250.);diffuseColor.rgb+=vec3(.5,.6,.55)*k*.7;')
  .replace('#include <normal_fragment_maps>','{vec2 p=vW.xz;normal=normalize((viewMatrix*vec4(.03*sin(p.x*1.3+T*1.4)+.02*sin(p.y*2.7-T*2.),1.,.03*cos(p.y*1.1+T*1.1)+.02*cos(p.x*2.3+T*1.7),0.)).xyz);}')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=(vec3(.02,.42,.46)+vec3(.3,.75,.7)*k)*nat*.95;');},'pool');
 const w=part(new THREE.Mesh(mergeGeometries([-1,1].map(q=>new THREE.ShapeGeometry(new THREE.Shape(poolQ(q))).rotateX(Math.PI/2))),null),{m:vand,lag:'pool',sh:false,x:XR.vand,vand:1});
 {const ix=w.geometry.index.array;for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]];const n=w.geometry.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);}
 const hav=new THREE.MeshStandardMaterial({color:0x1b5a68,roughness:.15,metalness:.05,envMapIntensity:1.2,transparent:true,opacity:.93}),hm=mat(hav,null,s=>{s.uniforms.T=U0.T;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vW;uniform float T;vec2 bw(vec2 p,vec2 d,float f,float sp){return d*cos(dot(p,d)*f+T*sp);}
  float co(float x){return 66.+pow(max(0.,abs(x)-40.)/250.,1.7)*150.+sin(x*.03)*3.;}`)
  .replace('#include <color_fragment>','#include <color_fragment>\nfloat dc=vW.z-co(vW.x);diffuseColor.rgb=mix(vec3(.16,.55,.55),diffuseColor.rgb,smoothstep(6.,75.,dc));float br=dc-14.+2.4*sin(vW.x*.11+T*.5)+1.6*sin(T*.8+vW.x*.03);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),(1.-smoothstep(.1,.9,abs(br)))*.6+(1.-smoothstep(.1,.7,abs(br-6.+sin(vW.x*.2))))*.3);')
  .replace('#include <normal_fragment_maps>','{float ds=length(vViewPosition),k=1./(1.+ds*.006);vec2 p=vW.xz;p+=vec2(sin(p.y*.06),cos(p.x*.05))*3.;vec2 g=bw(p,vec2(.2,.98),.32,.9)*.9+bw(p,vec2(-.5,.86),.55,1.2)*.7+bw(p,vec2(.96,-.28),.93,1.7)*.5*k+bw(p,vec2(.2,.98),1.7,2.3)*.4*k+bw(p,vec2(-.9,.4),2.9,3.1)*.3*k*k;normal=normalize((viewMatrix*vec4(-g.x*.05,1.,-g.y*.05,0.)).xyz);}');},'hav');
 part(new THREE.Mesh(new THREE.PlaneGeometry(4000,2400).rotateX(-Math.PI/2).translate(0,-2.1,1215),null),{m:hm,lag:'grund',sh:false,x:null});}

/* ================= planter og løse ting ================= */
const inst=(geo,m,l,fn,o)=>{const k=new THREE.InstancedMesh(geo,m.std,Math.max(1,l.length)),d=new THREE.Object3D(),c=new THREE.Color();l.forEach((a,i)=>{d.rotation.set(0,0,0);d.scale.set(1,1,1);const q=fn(d,a,i);d.updateMatrix();k.setMatrixAt(i,d.matrix);if(q!=null)k.setColorAt(i,c.set(q));});return part(k,{m,...o});};
const paintM=mat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,envMapIntensity:.5,side:THREE.DoubleSide}),null);
{const P=[],leaf=(ox,oy,oz,a,len,dr,w)=>{const n=6,v=[];for(let i=0;i<=n;i++){const u=i/n,r=len*u,y=oy+len*(.34*u-dr*u*u),k=w*Math.sin(Math.PI*Math.min(1,.12+u*.86));v.push([ox+Math.cos(a)*r,y,oz+Math.sin(a)*r,k]);}const p=[];for(let i=0;i<n;i++)for(const s of[-1,1]){const A=v[i],B=v[i+1],nx=-Math.sin(a)*s,nz=Math.cos(a)*s,q=[A.slice(0,3),B.slice(0,3),[B[0]+nx*B[3],B[1]-B[3]*.55,B[2]+nz*B[3]],[A[0]+nx*A[3],A[1]-A[3]*.55,A[2]+nz*A[3]]];p.push(...q[0],...q[1],...q[2],...q[0],...q[2],...q[3]);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return paint(g.clone().setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2)),i4(a));},i4=a=>[0x5f7d36,0x6c8a3c,0x54702f][Math.floor(a*7)%3];
 const st=new THREE.CylinderGeometry(.16,.27,7.4,7,4).translate(0,3.7,0);{const p=st.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+Math.pow(p.getY(i)/7.4,2)*.9);}P.push(paint(st,0x8a6f52));for(let i=0;i<11;i++)P.push(leaf(.9,7.3,0,i*.5712,3.5,.72,.34));for(let i=0;i<7;i++)P.push(leaf(.9,7.4,0,i*.897+.3,2.9,.3,.3));
 const palm=mergeGeometries(P),l=[];for(const s of ISL)for(let k=0;k<(s[2]>2.5?3:1);k++)l.push([s[0]+(rnd()-.5)*s[2]*1.1,s[1]+(rnd()-.5)*s[2]*1.1,.75+rnd()*.35,.6]);
 for(let i=0;i<=26;i++){const a=-1.45+2.9*i/26;if(Math.abs(a)>.42){const p=pol(68+rnd()*2.5,a*.93,0);if(Math.hypot(p.x/56,(p.z-PZ)/24)>1.02)l.push([p.x,p.z,.8+rnd()*.35,.1]);}}
 for(let i=0;i<22;i++){const x=(i-10.5)*9+rnd()*4;if(Math.abs(x)>6)l.push([x,53+rnd()*3,.85+rnd()*.4,.1]);}
 l.sort((a,b)=>Math.abs(a[0])-Math.abs(b[0]));inst(palm,paintM,l,(d,a,i)=>{d.position.set(a[0],a[3],a[1]);d.scale.setScalar(a[2]);d.rotation.y=i*2.4;},{lag:'plan',fase:[84,97],x:null});}
/* skov på bakkerne */
{const g=new THREE.IcosahedronGeometry(1,coarse?1:2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.2*Math.sin(x*5+y*3)*Math.cos(z*6+y*4);p.setXYZ(i,x*k,y*k,z*k);g.attributes.normal.setXYZ(i,x,y+.25,z);}
 const g1=new THREE.IcosahedronGeometry(1,1);{const a=g1.attributes;for(let i=0;i<a.position.count;i++)a.normal.setXYZ(i,a.position.getX(i),a.position.getY(i)+.25,a.position.getZ(i));}
 const near=[],far=[];const want=coarse?3000:7600;let tries=0;while(near.length+far.length<want&&tries++<60000){const a=(rnd()-.5)*4.2,r=116+Math.pow(rnd(),1.35)*440,q=pol(r,a,0),y=ground(q.x,q.z);if(y<.6||coast(q.x)-q.z<24||noise(q.x*1.9+40,q.z*1.9)<-.32+rnd()*.3)continue;(r<165?near:far).push([q.x,y,q.z,1.8+rnd()*2.1+sm(180,420,r)*2.6]);}
 const f=(d,a,i)=>{const cy=i%7===0;d.position.set(a[0],a[1]+a[3]*(cy?1.5:.75),a[2]);d.scale.set(a[3]*(cy?.42:1),a[3]*(cy?1.9:.82),a[3]*(cy?.42:1));d.rotation.y=i;return[0x4d6130,0x5d7139,0x6c7b42,0x45592f,0x7b8549][i%5];};
 inst(g,M.groen,near,f,{lag:'plan',x:null});inst(g1,M.groen,far,f,{lag:'plan',sh:false,x:null});
 const bu=[];for(let i=0;i<170;i++){const a=(rnd()-.5)*2.5,r=rnd()<.5?70.5-rnd()*2:104+rnd()*4,q=pol(r,a,0);if(r<80&&(Math.abs(a)<.45||Math.hypot(q.x/56,(q.z-PZ)/24)<1.05))continue;bu.push([q.x,.1,q.z,.6+rnd()*.8]);}for(const s of ISL)for(let k=0;k<5;k++){const a=rnd()*6.28;bu.push([s[0]+Math.cos(a)*s[2]*.62,.6,s[1]+Math.sin(a)*s[2]*.62,.45+rnd()*.35]);}
 inst(g,M.groen,bu,(d,a,i)=>{d.position.set(a[0],a[1]+a[3]*.5,a[2]);d.scale.set(a[3]*1.2,a[3],a[3]*1.2);d.rotation.y=i;return[0x5f7a3a,0x7a8d45,0x94975b,0x4f6b35][i%4];},{lag:'plan',fase:[80,92],x:null});}
/* øer, lobby, parasoller, liggestole, badebro, teknikhus */
{const sten=mat(new THREE.MeshStandardMaterial({color:0xb9a58a,roughness:.85}),RED);
 inst(new THREE.CylinderGeometry(1,1,2.3,28),sten,ISL,(d,a)=>{d.position.set(a[0],-.58,a[1]);d.scale.set(a[2],1,a[2]);},{lag:'grund',fase:[66,70],x:XR.hus});
 const ls=[],pa=[],q=[0xf3ecdd,0xe9b44c,0xf3ecdd,0xd8653f];
 for(let i=0;i<34;i++){const s=i%2?1:-1,a=s*(.2+Math.floor(i/2)*.062),c=Math.cos(a),x=s*Math.abs(50*wob(a)*c)+s*4.2,z=PZ+19.5*Math.sin(Math.abs(a)*(i%4<2?1:-1));if(Math.abs(x)>30&&z<52&&z>8)ls.push([x,.14,z,s*1.57]);}
 for(let i=0;i<30;i++){const x=(i-14.5)*6.4;if(Math.abs(x)<5)continue;ls.push([x,Math.max(ground(x,66),-1.9)+.05,66,0],[x+1.1,Math.max(ground(x+1.1,66),-1.9)+.05,66,0]);pa.push([x+.5,Math.max(ground(x,65),-1.9),64.6,q[i%4]]);}
 for(let i=0;i<ls.length;i++)if(ls[i][3]&&i%2)pa.push([ls[i][0],.1,ls[i][2]+1.4,q[i%4]]);
 const lo=mergeGeometries([paint(new THREE.BoxGeometry(.7,.12,1.4).translate(0,.36,.2),0xf4efe4),paint(new THREE.BoxGeometry(.7,.1,.75).rotateX(.7).translate(0,.58,-.72),0xf4efe4),paint(new THREE.BoxGeometry(.6,.3,1.5).translate(0,.16,0),0xa87b52)]);
 inst(lo,M.hus,ls,(d,a)=>{d.position.set(a[0],a[1],a[2]);d.rotation.y=a[3]?a[3]:Math.PI;},{lag:'plan',fase:[92,98],x:null});
 inst(new THREE.ConeGeometry(1.7,.6,10,1,true).translate(0,2.5,0),M.dug,pa,(d,a)=>{d.position.set(a[0],a[1],a[2]);return a[3];},{lag:'plan',fase:[92,98],x:null});inst(new THREE.CylinderGeometry(.04,.04,2.6,5).translate(0,1.3,0),M.trae,pa,(d,a)=>{d.position.set(a[0],a[1],a[2]);},{lag:'plan',fase:[92,98],x:null});
 const so=[];for(const c of[[-9,-15],[9.5,-9],[-6,-3.5],[10,-20],[22,-6],[-24,-19]])for(let k=0;k<3;k++){const a=k*2.09+c[0];so.push([c[0]+Math.cos(a)*2.1,c[1]+Math.sin(a)*2.1,-a+Math.PI/2]);}
 inst(mergeGeometries([paint(new THREE.BoxGeometry(2.1,.42,.9).translate(0,.3,0),0xefe7d6),paint(new THREE.BoxGeometry(2.1,.5,.25).translate(0,.62,.42),0xc88b5a)]),M.hus,so,(d,a)=>{d.position.set(a[0],.14,a[1]);d.rotation.y=a[2];},{lag:'hotel',fase:[78,80],x:XR.hus});
 const g=[paint(new THREE.CylinderGeometry(3.4,3.4,1.1,36,1).translate(1,.69,-11),0xb98657),paint(new THREE.CylinderGeometry(3.6,3.6,.12,36).translate(1,1.28,-11),0xf4efe4),paint(new THREE.CylinderGeometry(1.5,1.5,.5,30).translate(-9,.36,-15),0xd9ccb4)];
 for(let i=0;i<9;i++)g.push(paint(new THREE.BoxGeometry(3.4,.18,2.7).translate(0,-1.05,60+i*3),0xa87b52));for(let i=0;i<6;i++)for(const s of[-1.5,1.5])g.push(paint(new THREE.CylinderGeometry(.14,.14,6,6).translate(s,-3.4,62+i*4.6),0x7c5a3c));g.push(paint(new THREE.BoxGeometry(13,.18,7).translate(0,-1.05,88),0xa87b52),paint(new THREE.BoxGeometry(3.2,.16,4).rotateX(.2).translate(0,-.5,58),0xa87b52));
 part(new THREE.Mesh(mergeGeometries(g),null),{m:M.hus,lag:'hotel',fase:[78,80],x:XR.hus});
 const tek=new THREE.Mesh(mergeGeometries([paint(new THREE.BoxGeometry(16,4.4,6).translate(0,2.3,ZC-105.5),0xb8ad9c),paint(new THREE.BoxGeometry(16.6,.3,6.6).translate(0,4.6,ZC-105.5),0xece6da)]),null);part(tek,{m:M.hus,lag:'hotel',fase:[5,6],x:XR.hus});
 /* små lamper langs gangbroen og ringstien */
 const la=[];for(let i=0;i<9;i++)for(const s of[-2.35,2.35])la.push([s,8+i*4.6]);for(let i=0;i<30;i++){const a=-1.15+2.3*i/29,p=pol(71.2,a,0);if(Math.hypot(p.x/56,(p.z-PZ)/24)>1.02)la.push([p.x,p.z]);}
 const lm=mat(new THREE.MeshStandardMaterial({color:0xffe2b0,roughness:.6}),null,s=>{s.uniforms.nat=U0.nat;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float nat;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.7,.36)*nat*6.;');},'lampe');
 inst(new THREE.SphereGeometry(.16,10,8),lm,la,(d,a)=>{d.position.set(a[0],.55,a[1]);},{lag:'hotel',sh:false,fase:[80,84],x:null});}

/* ================= installationer ================= */
const SYS={kol:0x35d0e8,vand:0x4b8dff,afl:0xf08a3c,spr:0xff4a5e,el:0xffe04a,data:0xc08bff},SK=Object.keys(SYS),LEN={};
{const cyl=new THREE.CylinderGeometry(1,1,1,7).rotateX(Math.PI/2).translate(0,0,.5);
 SK.forEach((k,j)=>{const S=[],rad=[.2,.13,.18,.1,.09,.07][j],o=(j-2.5)*.42,yo=FH-.75-(j%2)*.28,add=(...p)=>{for(let i=1;i<p.length;i++)if(p[i-1].distanceTo(p[i])>.05)S.push([p[i-1],p[i]]);};
  const arc=(r,a,b,y)=>{const n=Math.max(1,Math.round(Math.abs(b-a)/DA)),p=[];for(let i=0;i<=n;i++)p.push(pol(r,mix(a,b,i/n),y));add(...p);};
  const yb=-1.2-j*.22,ca=i=>mid(i)+o*.011;
  /* teknikhus → under terræn → skakter → gange → værelser */
  add(V(o*2,2.2,ZC-104),V(o*2,yb,ZC-104),pol(96.2,ca(0),yb));arc(96.2,ca(CORES[0]),ca(CORES[2]),yb);
  for(const c of CORES){let tf=-1;for(let f=0;f<NF;f++)if(c>=-LF[f]&&c<RT[f])tf=f;const y1=floors[tf].y+yo;add(pol(96.2,ca(c),yb),pol(rb(0)-1,ca(c),yb),pol(rb(tf)-1,ca(c),y1));}
  for(const F of floors){const r=F.b-2+o,y=F.y+yo,a0=mid(-F.l.filter(i=>i<0).length)+.012,a1=mid(F.l.filter(i=>i>=0).length-1)+.012;arc(r,a0,a1,y);for(const c of CORES)if(F.l.includes(c))add(pol(mix(rb(0),rb(Math.max(...floors.map((q,i)=>q.l.includes(c)?i:0))),0)+floors.indexOf(F)*.9-1,ca(c),y),pol(r,ca(c),y));
   for(const i of F.l){const a=mid(i)+o*.0085;if(k==='kol'||k==='spr'||k==='el')add(pol(r,a,y),pol(F.a+3,a,y));else add(pol(r,a,y),pol(F.b-6,a,y),pol(F.b-6,a,F.y+.4));}}
  if(k==='vand'||k==='afl'||k==='el'){const x=o*.7;add(pol(96.2,ca(0),yb),V(x,yb,-30),V(x,yb,8));for(const s of[-1,1])add(V(x,yb,10),V(s*18,yb,10+j*.5),V(s*30,yb,26));add(V(x,yb,8),V(x,yb,10));}
  LEN[k]=S.reduce((n,s)=>n+s[0].distanceTo(s[1]),0);
  const m=new THREE.MeshBasicMaterial({color:SYS[k],toneMapped:false,fog:false});hook(m,s=>{s.uniforms.T=U0.T;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(instanceMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float T;').replace('#include <color_fragment>','#include <color_fragment>\nfloat w=fract((length(vW.xz-vec2(0.,40.))*.7-vW.y+abs(vW.x)*.8)*.045+T*.22);diffuseColor.rgb*=.62+.75*smoothstep(.8,.97,w)*(1.-smoothstep(.97,1.,w));');});m.customProgramCacheKey=()=>'ror';
  const I=new THREE.InstancedMesh(cyl,m,S.length),d=new THREE.Object3D();S.forEach((s,i)=>{d.position.copy(s[0]);d.up.set(0,1,.001);d.lookAt(s[1]);d.scale.set(rad,rad,s[0].distanceTo(s[1]));d.updateMatrix();I.setMatrixAt(i,d.matrix);});I.frustumCulled=false;I.visible=false;I.userData.sys=k;scene.add(I);SYS[k]=I;});}

/* ================= kraner og snitplan ================= */
const cranes=new THREE.Group();scene.add(cranes);{const m=new THREE.MeshStandardMaterial({color:0xf2b90f,roughness:.55}),bar=(a,b,s)=>{const d=b.clone().sub(a),l=d.length(),g=new THREE.BoxGeometry(s,s,l);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,0,1),d.normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);return g;};
 const H=56,r=.9,g=[];for(const x of[-r,r])for(const z of[-r,r])g.push(bar(V(x,0,z),V(x,H,z),.22));for(let y=0;y<H;y+=2.8){const u=(y/2.8)%2?1:-1;g.push(bar(V(-r*u,y,r),V(r*u,y+2.8,r),.12),bar(V(r*u,y,-r),V(-r*u,y+2.8,-r),.12),bar(V(r,y,-r*u),V(r,y+2.8,r*u),.12),bar(V(-r,y,r*u),V(-r,y+2.8,-r*u),.12));}
 const j=[bar(V(-14,1.5,0),V(44,1.5,0),.2),bar(V(0,0,0),V(0,7,0),.4),bar(V(0,7,0),V(32,1.5,0),.08),bar(V(0,7,0),V(-13,1.5,0),.08),new THREE.BoxGeometry(4,2.4,2).translate(-12,-.6,0),new THREE.BoxGeometry(1.7,2,1.6).translate(1.4,-1,1.5)];for(const z of[-.8,.8])j.push(bar(V(-14,0,z),V(44,0,z),.18));for(let x=-14;x<44;x+=2.2)for(const z of[-.8,.8])j.push(bar(V(x,0,z),V(x+1.1,1.5,0),.09),bar(V(x+1.1,1.5,0),V(x+2.2,0,z),.09));
 const mg=mergeGeometries(g),jg=mergeGeometries(j);for(const p of[[-38,-58],[42,-54]]){const c=new THREE.Group(),b=new THREE.Mesh(jg,m),w=new THREE.Mesh(new THREE.BoxGeometry(.08,20,.08).translate(26,-10,0),m);b.add(w);b.position.y=H;c.add(new THREE.Mesh(mg,m),b);c.position.set(p[0],0,p[1]);c.traverse(o=>o.castShadow=true);c.userData.b=b;cranes.add(c);}}
const grid=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec3 w;uniform vec3 ax;void main(){vec2 p=ax.x>.5?w.zy:ax.y>.5?w.xz:w.xy;p/=10.;vec2 f=abs(fract(p-.5)-.5)/fwidth(p);float l=1.-min(min(f.x,f.y),1.);gl_FragColor=vec4(1.,.82,.12,l*.5);}',uniforms:{ax:{value:V(0,0,1)}}}));grid.visible=false;grid.renderOrder=9;scene.add(grid);

/* ================= tilstand ================= */
const TABS=['omr','etage','byg','lag','ins','sol','snit'],S={tab:'omr',omr:'alt',f:-1,loft:0,b:100,play:false,lay:{hotel:1,facade:1,skal:1,pool:1,plan:1,grund:1},sys:'alle',day:1,min:0,cut:1,cv:{1:.513,2:.5,3:.42}};
const fy=new Float32Array(NF),fv=new Float32Array(NF).fill(1);let dirty=true,shadow=true;const touch=()=>{dirty=true;shadow=true;};
const CUT={1:[0,-96,96],2:[2,-68,66],3:[1,-1,34]},cutAt=()=>{const c=CUT[S.cut];return c?mix(c[1],c[2],S.cv[S.cut]):0;};
const QT={v:floors.reduce((n,f)=>n+f.rooms,0),e:NF,s:NSTAV,p:Math.round(areaP),t:floors.reduce((n,f)=>n+f.roofs,0)};
const placed=()=>Math.round(NB*clamp((S.b-7)/50));
function build(){const k=S.tab,ins=k==='ins',cut=k==='snit'&&S.cut>0,byg=k==='byg'&&S.b<100,nb=placed();
 for(const m of parts){const u=m.userData;let vis=k!=='lag'||!!S.lay[u.lag];if(vis&&k==='lag'&&u.f!=null&&!S.lay.hotel)vis=false;
  if(u.kunSnit&&!cut)vis=false;if(ins){if(!u.x)vis=false;}
  let n=u.n;if(byg){if(u.ord){let a=0,b=u.ord.length;while(a<b){const q=(a+b)>>1;u.ord[q]<nb?a=q+1:b=q;}n=a;}else if(u.fase){const q=clamp((S.b-u.fase[0])/(u.fase[1]-u.fase[0]));n=m.isInstancedMesh?Math.floor(u.n*q):q>0?1:0;}if(u.tag&&S.b<58)n=0;if(u.vand&&S.b<70)n=0;}
  if(u.f!=null){if(fv[u.f]<.02)vis=false;if(u.tag&&k==='etage'&&u.f===S.f)vis=false;}
  if(k==='etage'&&S.f>=0&&u.lag==='skal')vis=S.f>3?vis:false;
  if(m.isInstancedMesh)m.count=n;m.visible=vis&&n>0;
  m.material=ins?(u.x||u.m.std):cut?u.m.cut:u.m.std;m.castShadow=u.sh!==false&&!ins;
  if(u.vand)m.position.y=byg?mix(-1.6,-.06,clamp((S.b-70)/11)):-.06;}
 for(let f=0;f<NF;f++)floors[f].g.position.y=fy[f];
 for(const s of SK)SYS[s].visible=ins&&(S.sys==='alle'||S.sys===s);
 cranes.visible=byg&&S.b>4&&S.b<77;grid.visible=cut;
 if(cut){const v=cutAt(),a=CUT[S.cut][0];plane.normal.set(a===0?-1:0,a===1?-1:0,a===2?-1:0);plane.constant=v;grid.material.uniforms.ax.value.set(+(a===0),+(a===1),+(a===2));grid.rotation.set(a===1?-Math.PI/2:0,a===0?Math.PI/2:0,0);if(a===1){grid.scale.set(230,170,1);grid.position.set(0,v+.02,-5);}else{grid.scale.set(a===0?180:240,80,1);grid.position.set(a===0?v:0,20,a===2?v:-5);}}
 dirty=false;}

/* ---------- sol, et sted ved Middelhavet (36° nord), i lokal soltid ---------- */
const LAT=36*Math.PI/180,DEC=[23.44,0,-23.44].map(x=>x*Math.PI/180),tmpC=new THREE.Color();
function sunAt(d,min){const h=(min/4-180)*Math.PI/180,de=DEC[d],al=Math.asin(Math.sin(LAT)*Math.sin(de)+Math.cos(LAT)*Math.cos(de)*Math.cos(h)),az=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(LAT)-Math.tan(de)*Math.cos(LAT))+Math.PI;return{al,az,v:V(Math.sin(az)*Math.cos(al),Math.sin(al),-Math.cos(az)*Math.cos(al))};}
const hm=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}${L==='da'?'.':':'}${String(Math.round(m)%60).padStart(2,'0')}`;
let envWait=0;
function setSun(d,min,now){const s=sunAt(d,min),g=s.al*57.3,n=1-sm(-9,0,g),lys=1-sm(-6,8,g),lo=1-clamp((g-2)/24),nl=sm(-3,-8,g);U0.nat.value=lys;SU.sun.value.copy(s.v);
 const dir=nl>.5?V(-.45,.72,.53):s.v.clone();if(dir.y<.06)dir.y=.06;sunL.position.copy(dir.normalize()).multiplyScalar(320).add(sunL.target.position);
 if(nl>.5){sunL.color.set(0x8fb0ff);sunL.intensity=.55*nl;}else{sunL.color.set(0xfff4e2).lerp(tmpC.set(0xff9048),lo*.9);sunL.intensity=mix(1.6,3.1,Math.pow(clamp(g/30),.6))*clamp((g+3)/5);}
 SU.top.value.set(0x4b8fc6).lerp(tmpC.set(0x3f5f98),lo*.8).lerp(tmpC.set(0x070d22),n);SU.hor.value.set(0xcfe4ec).lerp(tmpC.set(0xf2bd8c),lo*.85).lerp(tmpC.set(0x27365c),n);SU.glow.value.set(0xfff0d0).lerp(tmpC.set(0xff7f38),lo);
 SU.nat.value=n;if(S.tab==='ins'){U0.nat.value=SU.nat.value=0;SU.top.value.set(0x0b1a36);SU.hor.value.set(0x14305a);SU.glow.value.set(0);}
 scene.fog.color.copy(SU.hor.value);hemi.intensity=mix(mix(1.1,.75,lo),.28,n);hemi.color.set(0xfff4e6).lerp(tmpC.set(0x7f9bd8),n);lamps.forEach(l=>l.intensity=lys*420);envG.material.color.set(0x7f8a80).multiplyScalar(mix(1,.06,n));R.toneMappingExposure=mix(.88,1.2,n);
 if(now)envUpdate();else envWait=2;shadow=true;}

/* ================= kamera ================= */
const wide=()=>innerWidth>820,fly={on:false,t:0,d:1,p0:V(0,0,0),p1:V(0,0,0),t0:V(0,0,0),t1:V(0,0,0)},far=()=>wide()?1:innerWidth<innerHeight?1.6:1.12;
const OMR={alt:[V(-84,34,172),V(0,15,0),null],lobby:[V(-3,4.6,14),V(4,6.4,-14),V(1,3,-11)],skal:[V(-44,24,34),V(0,7,-13),V(4,13.4,-7)],pool:[V(-68,24,62),V(-14,0,24),V(-28,.6,27)],sti:[V(5,7,84),V(0,5,0),V(0,.8,34)],tag:[V(-104,54,14),V(-36,17,-34),pol(rf(5)+4,mid(-11),floors[5].y+1)],strand:[V(-46,13,112),V(4,0,52),V(26,1,66)]};
const VIEW={omr:()=>OMR[S.omr],etage:()=>S.f<0?[V(-86,74+S.loft*30,168),V(0,16+S.loft*24,-14)]:[V(-34,floors[S.f].y+92,96),V(0,floors[S.f].y-4,-14)],byg:()=>[V(-112,62,150),V(0,11,-10)],lag:()=>[V(92,56,164),V(0,8,-6)],ins:()=>[V(-78,46,128),V(0,14,-26)],sol:()=>[V(-116,66,140),V(0,6,-4)],snit:()=>S.cut===1?[V(150,40,62),V(0,8,-12)]:S.cut===3?[V(-60,124,110),V(0,4,-10)]:[V(-54,42,172),V(0,9,-10)]};
function go(p,tg,s=1.6,free){fly.p0.copy(cam.position);fly.t0.copy(ctl.target);fly.t1.copy(tg);const d=p.clone().sub(tg);if(!free)d.multiplyScalar(far());fly.p1.copy(tg).add(d);fly.t=0;fly.d=still?.01:s;fly.on=true;idle=false;}
let idle=!still;ctl.addEventListener('start',()=>{idle=false;fly.on=false;$('hint').classList.add('off');});
const view=s=>{const v=VIEW[S.tab]();go(v[0],v[1],s,S.tab==='omr'&&S.omr==='lobby');};

/* ================= panel ================= */
const rng=(id,min,max,step,v,lab)=>`<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${lab}">`;
const segs=(id,l,on)=>`<div class="seg" id="${id}" role="group">${l.map(x=>`<button type="button" data-i="${x[0]}" aria-pressed="${x[0]==on}">${x[1]}</button>`).join('')}</div>`;
const chips=(id,l,on)=>`<div class="chips" id="${id}" role="group">${l.map(x=>`<button type="button" data-i="${x[0]}" aria-pressed="${x[0]==on}">${x[2]?`<i style="background:${x[2]}"></i>`:''}${x[1]}</button>`).join('')}</div>`;
function press(id,v){$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==v));}
const fill=r=>r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%'),set=(id,v)=>{const r=$(id);r.value=v;fill(r);},Qf=()=>({v:num(QT.v),e:QT.e,s:num(QT.s),p:num(QT.p),t:QT.t});
const hex={kol:'#35d0e8',vand:'#4b8dff',afl:'#f08a3c',spr:'#ff4a5e',el:'#ffe04a',data:'#c08bff'};
const P={
 omr:()=>`<div class="big"><b id="on"></b><span id="oi"></span></div>${chips('oc',Object.keys(OMR).map(k=>[k,t().omr[k][0]]),S.omr)}`,
 etage:()=>`<div class="line"><button type="button" class="rnd" id="fd" aria-label="${t().ned}">↓</button><div class="grow"><div class="big"><b id="fn"></b><span id="fi"></span></div></div><button type="button" class="rnd" id="fu" aria-label="${t().op}">↑</button></div><div class="cw"><span>${t().loft}</span>${rng('lr',0,1,.01,S.loft,t().loft)}</div>`,
 byg:()=>`<div class="line"><button type="button" class="play" id="pl"></button><div class="grow"><div class="big"><b id="bs"></b><span id="bi"></span></div>${rng('br',0,100,.2,S.b,t().frem)}</div></div>`,
 lag:()=>`<div class="lays" id="ly">${Object.keys(S.lay).map(k=>`<button type="button" data-k="${k}" aria-pressed="${!!S.lay[k]}" style="--c:${{hotel:'#a99d88',facade:'#6fa3b0',skal:'#b27a4b',pool:'#2fb3bf',plan:'#6f8646',grund:'#7a5c40'}[k]}"><i></i><span>${t().lag[k]}</span></button>`).join('')}</div>`,
 ins:()=>`${chips('sy',[['alle',t().sys.alle],...SK.map(k=>[k,t().sys[k],hex[k]])],S.sys)}<div class="big"><b id="sm"></b><span id="si"></span></div>`,
 sol:()=>`<div class="big"><b id="sk"></b><span id="sh"></span></div>${rng('sr',0,1435,5,S.min,t().tid)}${segs('sd',t().dage.map((x,i)=>[i,x]),S.day)}`,
 snit:()=>`${segs('ck',t().snit.map((x,i)=>[i,x]),S.cut)}<div class="cw" id="cw"><span id="ct"></span>${rng('cr',0,1,.002,S.cv[S.cut]||.5,t().flyt)}</div>`};
const U={
 omr(){const o=t().omr[S.omr];$('on').textContent=o[0];$('oi').textContent=typeof o[1]==='function'?o[1](Qf()):o[1];press('oc',S.omr);},
 etage(){const F=floors[S.f];$('fn').textContent=F?(S.f?t().sal(S.f):t().stue):t().alle;$('fi').textContent=t().rum(num(F?F.rooms:QT.v),num(F?F.area:floors.reduce((n,f)=>n+f.area,0)));set('lr',S.loft);$('lr').disabled=!!F;$('lr').parentElement.style.opacity=F?.4:1;$('fd').disabled=S.f===0;$('fu').disabled=S.f<0;},
 byg(){const b=S.b;$('pl').textContent=S.play?t().pause:t().spil;$('bs').textContent=t().st[b>=100?5:b<7?0:b<57?1:b<70?2:b<81?3:4];$('bi').textContent=t().fag(b>=100?NB:placed(),NB);set('br',b);},
 lag(){},ins(){$('sm').textContent=t().sysm(num(S.sys==='alle'?SK.reduce((n,k)=>n+LEN[k],0):LEN[S.sys]));$('si').textContent=t().sysi[S.sys];press('sy',S.sys);},
 sol(){const s=sunAt(S.day,S.min),h=Math.round(s.al*57.3);$('sk').textContent=hm(S.min);$('sh').textContent=s.al>0?t().solen(h,t().hj[Math.round(s.az/(Math.PI/4))%8]):t().nat;set('sr',S.min);press('sd',S.day);},
 snit(){press('ck',S.cut);const v=cutAt();$('ct').textContent=!S.cut?t().helt:S.cut===3?t().over(num(v,1)):t().midt(num(Math.abs(v),1));$('cr').hidden=!S.cut;if(S.cut)set('cr',S.cv[S.cut]);}};
function panel(){$('body').innerHTML=P[S.tab]();$('ttl').textContent=t().om[S.tab];U[S.tab]();}
const light=()=>S.tab==='sol'?setSun(S.day,S.min):S.tab==='ins'?setSun(1,720):S.tab==='byg'||S.tab==='lag'?setSun(1,900):S.tab==='etage'?setSun(1,820):S.tab==='snit'?setSun(1,870):setSun(1,1078);
function tab(k,first){if(S.tab===k&&!first)return;S.tab=k;S.play=false;document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.t===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&!first)b.scrollIntoView({block:'nearest',inline:'center',behavior:still?'auto':'smooth'});});$('body').setAttribute('aria-labelledby','t-'+k);
 document.body.dataset.v=k;light();panel();if(!first)view();touch();}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');b&&tab(b.dataset.t);});
$('tabs').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const n=TABS.length,i=(TABS.indexOf(S.tab)+(L==='ar'?-d:d)+n)%n;tab(TABS[i]);$('t-'+TABS[i]).focus();});
$('body').addEventListener('input',e=>{const r=e.target,v=+r.value;fill(r);if(r.id==='lr'){S.loft=v;idle=false;touch();}if(r.id==='br'){S.b=v;S.play=false;touch();U.byg();}if(r.id==='sr'){S.min=v;setSun(S.day,v);U.sol();dirty=true;}if(r.id==='cr'){S.cv[S.cut]=v;touch();U.snit();}});
$('body').addEventListener('change',e=>{if(e.target.id==='lr')view(1);});
const floor=f=>{S.f=f>=NF?-1:clamp(f,0,NF-1);if(S.f>=0)S.loft=0;U.etage();view(1);touch();};
$('body').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.id,p=b.parentElement.id;
 if(id==='pl'){if(S.play)S.play=false;else{if(S.b>=100)S.b=0;S.play=true;}touch();U.byg();}
 else if(id==='fd')floor(S.f<0?NF-1:S.f-1);else if(id==='fu')floor(S.f+1);
 else if(p==='oc'){omr(b.dataset.i);}
 else if(p==='ly'){S.lay[b.dataset.k]^=1;b.setAttribute('aria-pressed',!!S.lay[b.dataset.k]);touch();}
 else if(p==='sy'){S.sys=b.dataset.i;U.ins();touch();}
 else if(p==='sd'){S.day=+b.dataset.i;setSun(S.day,S.min);U.sol();dirty=true;}
 else if(p==='ck'){S.cut=+b.dataset.i;U.snit();view(1.2);touch();}});
function omr(k){S.omr=k;U.omr();view(1.9);touch();}
/* skilte i 3D */
const tags=Object.keys(OMR).filter(k=>OMR[k][2]).map(k=>{const b=document.createElement('button');b.type='button';b.className='skilt';b.onclick=()=>omr(k);$('skilte').append(b);return{k,b,p:OMR[k][2]};});
function signs(){const on=S.tab==='omr';$('skilte').hidden=!on;if(!on)return;const w=innerWidth,h=innerHeight,q=V(0,0,0);for(const s of tags){q.copy(s.p).project(cam);const x=(q.x+1)/2*w,y=(1-q.y)/2*h,ok=q.z<1&&x>30&&x<w-30&&y>70&&y<h-60&&s.k!==S.omr;s.b.style.visibility=ok?'visible':'hidden';s.b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;}}
function lang(l){L=l;try{localStorage.setItem('maagekaj-lang',l);}catch(e){}document.documentElement.lang=l;$('ui').dir=l==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]:not([role=tab])').forEach(e=>{const v=t()[e.dataset.t];if(v)e.textContent=v;});document.querySelectorAll('[data-l]').forEach(e=>e.href=e.dataset.l+'#l='+l);
 $('tabs').innerHTML=TABS.map(k=>`<button type="button" role="tab" id="t-${k}" data-t="${k}" aria-controls="body" aria-selected="${S.tab===k}" tabindex="${S.tab===k?0:-1}">${t().tabs[k]}</button>`).join('');$('tabs').setAttribute('aria-label',t().visn);$('gl').setAttribute('aria-label',t().desc);$('mb').setAttribute('aria-label',t().menu);$('hs').setAttribute('aria-label',t().valg);$('lang').setAttribute('aria-label',t().spr);$('home').title=t().nul;$('home').setAttribute('aria-label',t().nul);tags.forEach(s=>s.b.textContent=t().omr[s.k][0]);press('lang',l);panel();}
$('lang').onclick=e=>{const b=e.target.closest('button');b&&lang(b.dataset.i);};
$('mb').onclick=()=>{const m=$('menu');m.hidden=!m.hidden;$('mb').setAttribute('aria-expanded',!m.hidden);};
addEventListener('pointerdown',e=>{if(!$('menu').hidden&&!e.target.closest('.rt')){$('menu').hidden=true;$('mb').setAttribute('aria-expanded',false);}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('menu').hidden){$('menu').hidden=true;$('mb').setAttribute('aria-expanded',false);$('mb').focus();}});
$('home').onclick=()=>{if(S.tab==='omr')omr('alt');else view();};

/* ================= løkke ================= */
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;const p=$('panel').offsetHeight||180;if(wide())cam.setViewOffset(w,h,0,Math.round(Math.min(70,h*.07)),w,h);else cam.setViewOffset(w,h,0,Math.round(p*.42),w,h);cam.updateProjectionMatrix();dirty=true;}
addEventListener('resize',size);new ResizeObserver(size).observe($('panel'));
const tempo=window.waslaTempo?waslaTempo(R,{max:Math.min(devicePixelRatio||1,coarse?1.5:1.75),min:.75,el:R.domElement,set:()=>size()}):()=>true;
let last=0,ui=0;
function step(dt,now){
 if(S.play){S.b=Math.min(100,S.b+dt*(100/16));if(S.b>=100)S.play=false;touch();if((ui+=dt)>.08||!S.play){ui=0;U.byg();}}
 for(let f=0;f<NF;f++){const e=S.tab==='etage',up=e&&S.f>=0&&f>S.f,gy=e?(up?46:S.f<0?S.loft*f*6.5:0):0,gv=up?0:1,k=still?1:1-Math.exp(-dt*7);if(Math.abs(fy[f]-gy)>.01||Math.abs(fv[f]-gv)>.001){fy[f]=mix(fy[f],gy,k);fv[f]=mix(fv[f],gv,k);if(Math.abs(fy[f]-gy)<.02)fy[f]=gy;if(Math.abs(fv[f]-gv)<.01)fv[f]=gv;touch();}}
 if(fly.on){fly.t=Math.min(1,fly.t+dt/fly.d);const k=ease(fly.t);cam.position.lerpVectors(fly.p0,fly.p1,k);ctl.target.lerpVectors(fly.t0,fly.t1,k);if(fly.t>=1)fly.on=false;}
 if(idle){const a=dt*.02*Math.cos(now/9000),p=cam.position,c=ctl.target,x=p.x-c.x,z=p.z-c.z;p.x=c.x+x*Math.cos(a)+z*Math.sin(a);p.z=c.z-x*Math.sin(a)+z*Math.cos(a);}
 ctl.update();const g=Math.max(ground(cam.position.x,cam.position.z),-1)+2;if(cam.position.y<g)cam.position.y=g;U0.T.value=still?0:now/1000;
 if(cranes.visible)cranes.children.forEach((c,i)=>c.userData.b.rotation.y=(i?2.6:.4)+(still?0:Math.sin(now/5200+i*2)*1));
 if(dirty)build();if(envWait&&!--envWait)envUpdate();}
let sh=0;function draw(){if(shadow&&(!S.play||++sh%3===0)){R.shadowMap.needsUpdate=true;shadow=false;}R.render(scene,cam);signs();}
let moved=0;ctl.addEventListener('change',()=>moved=performance.now());
function loop(now){requestAnimationFrame(loop);if(document.hidden)return;const dt=Math.min(.05,(now-last)/1000||.016),busy=S.play||fly.on||idle||dirty||now-moved<300;if(!tempo(now,busy)&&!busy)return;last=now;step(dt,now);draw();}

const q0=TABS.includes(Q.get('v'))?Q.get('v'):'omr';S.tab=q0;S.min=1080;lang(L);tab(q0,true);if(envWait){envWait=0;envUpdate();}size();
{const v=VIEW[q0](),d=v[0].clone().sub(v[1]).multiplyScalar(far());cam.position.copy(v[1]).add(d);ctl.target.copy(v[1]);ctl.update();}
build();await waslaVarm(R,scene,cam,THREE);draw();document.body.classList.add('klar');requestAnimationFrame(n=>{last=n;loop(n);});
if(Q.has('stil')){idle=false;window.__r={S,cam,ctl,fly,go,tab,omr,floor,build,touch,step,draw,R,scene,parts,QT,LEN,sunAt,setSun,U,view,floors,shadow:()=>{shadow=true;}};}
