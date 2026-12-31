/* Biografsalen i 3D. Lyset er regnet ud på forhånd i tre lag: salens lamper og lærredets to halvdele (se tools/bio).
   Mens filmen kører, måles billedets farver, og så skifter lyset på vægge, loft og sæder sammen med filmen. */
import * as T from 'three';
import * as BAGT from '/cases/bolig-3d-model.js?v=3';
const M='/media/bio/',V='1',U=BAGT.U;
export const MAAL={W:13.8,ZF:-10.6,ZB:17.4,H:14,SW:24,SH:10,SY:6.8,SZ:-10.28,ROWS:13,PER:20,SP:1.08,AISLE:1.1};
const{W,ZF,ZB,H,SW,SH,SY,SZ,ROWS,PER,SP,AISLE}=MAAL;
export const sx=c=>(c-(PER-1)/2)*SP+(c>=PER/2?AISLE/2:-AISLE/2),ry=r=>r*.42,rz=r=>-3+r*1.35;
const lin=h=>new T.Color(h),kl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),bl=(a,b,t)=>a+(b-a)*t;
async function gz(url){const b=await(await fetch(url)).arrayBuffer();return'DecompressionStream' in window?new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):BAGT._gz(b);}
/* lærredets spejling og farver: et lille billede på 16 x 8 felter, der følger filmen */
const L16=new Uint8Array(16*8*4).fill(0),LRD=new T.DataTexture(L16,16,8);LRD.magFilter=LRD.minFilter=T.LinearFilter;LRD.colorSpace=T.NoColorSpace;LRD.needsUpdate=true;
const X={uLrd:{value:LRD},uLrdK:{value:1},uHus:{value:1}};
const SPEJL=`uniform sampler2D uLrd;uniform float uLrdK,uHus;
vec3 skaerm(vec3 p,vec3 r,float ru,vec3 g){if(r.z>-.02)return vec3(0.);float t=(${SZ.toFixed(2)}-p.z)/r.z;vec2 h=p.xy+r.xy*t,q=vec2(h.x/${SW.toFixed(1)}+.5,(h.y-${(SY-SH/2).toFixed(1)})/${SH.toFixed(1)});float b=.01+ru*ru*1.25*t/${SH.toFixed(1)};vec2 bx=vec2(b*.42,b);vec2 e=smoothstep(-bx,bx,q)*(1.-smoothstep(1.-bx,1.+bx,q));float w=smoothstep(.0,.5,b);vec3 c=texture2D(uLrd,mix(clamp(q,.03,.97),vec2(clamp(q.x,.2,.8),.5),w)).rgb;c*=c;float oc=smoothstep(0.,.05,g.g+g.b);return c*e.x*e.y*uLrdK*oc;}
`;
/* læg lærredets spejling oven i de materialer, der kommer fra lysberegningen */
function film(m,navn){const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,X);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+SPEJL).replace('radiance+=textureCubeUV(envMap,rr,material.roughness).rgb*envMapIntensity*uRef*mix(.25,1.,oc);','radiance+=textureCubeUV(envMap,rr,material.roughness).rgb*envMapIntensity*uRef*uHus*mix(.25,1.,oc);').replace('{vec3 rr=reflect(-geometryViewDir,geometryNormal);','{vec3 r0=inverseTransformDirection(normalize(mix(reflect(-geometryViewDir,geometryNormal),geometryNormal,material.roughness*material.roughness*.5)),viewMatrix);radiance+=skaerm(vWp,r0,material.roughness,LAG3);vec3 rr=reflect(-geometryViewDir,geometryNormal);').replace('LAG3',s.fragmentShader.includes('vec3 g3=')?'g3':'vLys');};m.customProgramCacheKey=()=>k()+'film'+(navn||'');return m;}

export async function lavSal(R,{coarse=false,still=false,frem=()=>{}}={}){
 const S=new T.Scene();S.background=lin(0x000000);
 {const e=new T.Scene();e.background=new T.Color(.05,.035,.03);const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(e,.02).texture;pm.dispose();}
 BAGT.start(R);BAGT.VALG.lamper=false;BAGT.VALG.relief=.45;BAGT.VALG.tomt=false;U.uTaend.value=1;U.uMid.value=.06;U.uRef.value=1;U.uVis.value=0;U.uB0.value.set(-W,0,ZF);U.uB1.value.set(W,H,ZB);U.uPP.value.set(0,6,4);U.uBox.value=1;
 const tl=new T.TextureLoader(),an=Math.min(8,R.capabilities.getMaxAnisotropy()),bil=(n,rep)=>{const t=tl.load(M+n+'?v='+V);if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;}t.anisotropy=an;return t;};
 const TB=bil('t/biotaeppe.webp',1),LN=bil('t/laeder-n.webp',1);TB.colorSpace=T.SRGBColorSpace;
 const RUM=[];
 /* ---- rummet ---- */
 const[{g:rum},sb,sl]=await Promise.all([BAGT.hent('../bio/rum',frem),gz(M+'saede.bin?v='+V),tl.loadAsync(M+'saede-lys.webp?v='+V)]);
 rum.traverse(o=>{if(!o.isMesh)return;const m=o.material,n=o.name;o.matrixAutoUpdate=false;if(!m.isMeshStandardMaterial)return;
  if(n==='biotaeppe'){m.map=TB;m.normalMap=BAGT.tex('taeppe-n',false);m.normalScale.set(.7,.7);m.roughness=1;m.envMapIntensity=.12;}
  else if(n==='stof'){m.map=BAGT.tex('linned');m.normalMap=BAGT.tex('linned-n',false);m.normalScale.set(.5,.5);m.roughness=.95;m.envMapIntensity=.2;}
  else if(n==='valnoed'){m.roughness=.42;m.envMapIntensity=.8;}else if(n==='metal'){m.roughness=.36;}else if(n==='sildeben-moerk')m.roughness=.3;
  film(m);RUM.push(m);});
 S.add(rum);
 /* ---- sæderne: én form, 256 pladser, og hver plads har sit eget lys ---- */
 const hl=new DataView(sb.buffer,sb.byteOffset).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(sb.subarray(4,4+hl))),n=J.n;let o=sb.byteOffset+4+hl;const tag=(K,l)=>{const a=new K(sb.buffer.slice(o,o+l*K.BYTES_PER_ELEMENT));o+=l*K.BYTES_PER_ELEMENT;o+=(4-(o-sb.byteOffset)%4)%4;return a;};
 const q=tag(Uint16Array,n*4),nn=tag(Int8Array,n*4),dl=tag(Uint8Array,n*4),uv=tag(Float32Array,n*2),LOD=J.lod.map(l=>tag(Uint16Array,l)),P=new Float32Array(n*3),vid=new Float32Array(n);for(let i=0;i<n;i++){vid[i]=i;for(let k=0;k<3;k++)P[i*3+k]=J.lo[k]+q[i*4+k]*(J.hi[k]-J.lo[k])/65535;}
 sl.flipY=false;sl.colorSpace=T.NoColorSpace;sl.magFilter=sl.minFilter=T.NearestFilter;sl.generateMipmaps=false;sl.needsUpdate=true;
 const A={position:new T.BufferAttribute(P,3),normal:new T.BufferAttribute(nn,4,true),uv:new T.BufferAttribute(uv,2),del:new T.BufferAttribute(dl,4),vid:new T.BufferAttribute(vid,1)};
 const sm=film(BAGT.bagt({mat:'farve'},null,{skK:[1,1,1],skP:J.sk}),'saede');sm.roughness=.40;sm.envMapIntensity=.9;sm.normalMap=LN;sm.normalScale.set(.22,.22);
 {const f=sm.onBeforeCompile;sm.onBeforeCompile=s=>{f(s);s.uniforms.uSL={value:sl};s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_NORMALMAP\nvNormalMapUv*=3.4;\n#endif').replace('attribute vec4 lys;','attribute vec4 del;attribute vec3 iid;attribute float vid;uniform sampler2D uSL;varying float vStof;varying float vGl;\nvoid laen(inout vec3 p,inout vec3 n,float k){if(k<=0.)return;float a=0.;vec2 c=vec2(0.);if(del.x>1.5&&del.x<2.5){a=.42*k;c=vec2(.42,.27);}else if(del.x>2.5){a=1.28*k;c=vec2(.36,-.36);}else if(del.x>.5){p.y+=.03*k;return;}if(a==0.)return;float s=sin(a),q=cos(a);if(del.x>2.5)s=s;vec2 d=vec2(p.y,p.z)-c;p.yz=c+vec2(q*d.x-s*d.y*1.,s*d.x+q*d.y);n.yz=vec2(q*n.y-s*n.z,s*n.y+q*n.z);}\n')
    .replace('vLys=lys.rgb*lys.rgb*uSkP;','vec3 ly=texelFetch(uSL,ivec2(int(vid+.5),int(iid.x+.5)),0).rgb;vLys=ly*ly*uSkP;vStof=del.y;vGl=iid.z;')
    .replace('vWp=(modelMatrix*vec4(transformed,1.)).xyz;','vWp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;')
    .replace('#include <beginnormal_vertex>','vec3 lp=position,ln=normal;laen(lp,ln,iid.y);vec3 objectNormal=ln;').replace('#include <begin_vertex>','vec3 transformed=lp;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vStof;varying float vGl;').replace('#include <roughnessmap_fragment>','float roughnessFactor=vStof>1.5?.28:vStof>.5?.62:roughness;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vStof>1.5?1.:0.;')
    .replace('diffuseColor.rgb*=vTone;','if(vStof>1.5)diffuseColor.rgb=vec3(.72,.69,.64);else if(vStof>.5)diffuseColor.rgb=vec3(.030,.026,.027);')
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vStof<.5)totalEmissiveRadiance+=diffuseColor.rgb*vGl;');};}
 const plads=J.plads.map(([r,c,x,y,z],i)=>({r,c,x,y,z,i,f:lin(0x8e1d2a),gl:0,la:0,skjul:false})),NR=new Map(plads.map(p=>[p.r*PER+p.c,p])),N=plads.length;
 const SM=LOD.map((ix,k)=>{const g=new T.BufferGeometry();for(const a in A)g.setAttribute(a,A[a]);g.setIndex(new T.BufferAttribute(ix,1));g.setAttribute('iid',new T.InstancedBufferAttribute(new Float32Array(N*3),3).setUsage(T.DynamicDrawUsage));const m=new T.InstancedMesh(g,sm,N);m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3).setUsage(T.DynamicDrawUsage);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.count=0;S.add(m);return m;});
 const GR=coarse?[3.2,11]:[6.5,17];let sidst=new T.Vector3(1e9,0,0),beskidt=true;
 function fordel(cam,tving){const p=cam.position;if(!tving&&!beskidt&&sidst.distanceToSquared(p)<.16)return;beskidt=false;sidst.copy(p);const c=[0,0,0];
  for(const s of plads){if(s.skjul)continue;const d=Math.hypot(s.x-p.x,s.y+.6-p.y,s.z-p.z),k=d<GR[0]?0:d<GR[1]?1:2,m=SM[k],i=c[k]++,a=m.instanceMatrix.array,b=i*16;a.fill(0,b,b+16);a[b]=a[b+5]=a[b+10]=a[b+15]=1;a[b+12]=s.x;a[b+13]=s.y;a[b+14]=s.z;s.f.toArray(m.instanceColor.array,i*3);const e=m.geometry.attributes.iid.array;e[i*3]=s.i;e[i*3+1]=s.la;e[i*3+2]=s.gl;}
  SM.forEach((m,k)=>{m.count=c[k];m.visible=c[k]>0;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=m.geometry.attributes.iid.needsUpdate=true;});folkFordel(p);}

 /* ---- hvor meget lys når hver plads? (forfra, bagfra og oppefra) Bruges til publikum ---- */
 const LP=(()=>{const im=sl.image,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,im.width,im.height).data,w=im.width,G=[[],[],[]];for(let i=0;i<n;i++){if(P[i*3+1]<.95)continue;const a=nn[i*4+1]/127,b=nn[i*4+2]/127;if(b<-.75)G[0].push(i);else if(b>.75)G[1].push(i);else if(a>.75)G[2].push(i);}
  c.width=c.width;return plads.map(p=>G.map(g=>{const s=[0,0,0];for(const i of g)for(let k=0;k<3;k++){const v=d[(p.i*w+i)*4+k]/255;s[k]+=v*v*J.sk[k];}return s.map(v=>v/Math.max(1,g.length));}));})();
 /* ---- publikum i de optagne sæder: vores egne mennesker (tools/bio/publikum.mjs). De nærmeste tegnes fint, resten lettere.
    Hver figur har to stillinger, som den glider imellem: popcorn i munden, hovedet hen til sidemanden, en finger mod lærredet ---- */
 const fb=await gz(M+'folk.bin?v=2'),fh=new DataView(fb.buffer,fb.byteOffset).getUint32(0,true),FJ=JSON.parse(new TextDecoder().decode(fb.subarray(4,4+fh))),fo=fb.byteOffset+4+fh,FN=Object.keys(FJ).filter(k=>k[0]==='f').map(k=>k.slice(2));
 const uKig={value:0},fm=new T.ShaderMaterial({uniforms:{uSky:U.uSky,uSun:U.uSun,uLamp:U.uLamp,uT:U.uT,uKig},vertexShader:`attribute vec4 kl,cl,p2,iF,iC;attribute vec3 lf,lb,lt;varying vec3 vN,vC,vV,vF,vB,vO,vL;varying float vK,vS;uniform float uT,uKig;vec3 pk(float f){vec3 c=vec3(mod(f,256.),mod(floor(f/256.),256.),floor(f/65536.))/255.;return c*c;}
  void main(){vec3 p=position*1.6,n=kl.xyz;float ph=iF.x,w=p2.w,k=floor(kl.w*127.+.5);vL=p;
   float T1=6.+4.*fract(ph*.37),x=mod(uT+ph*3.1,T1),T2=15.+11.*fract(ph*.53),y=mod(uT+ph*7.3,T2);float b=iF.y>.5?smoothstep(0.,.55,x)*(1.-smoothstep(1.05,1.75,x)):smoothstep(0.,1.2,y)*(1.-smoothstep(4.6,5.9,y));p=mix(p,p2.xyz*1.6,b);
   vec3 h=vec3(0.,iF.z,iF.w);vec3 kd=cameraPosition-(instanceMatrix*vec4(h,1.)).xyz;float ka=atan(kd.x,-kd.z),kn=uKig*smoothstep(2.6,1.7,length(kd))*step(abs(ka),1.9);
   float a=mix(.13*sin(uT*.23+ph)+.07*sin(uT*.61+ph*2.3),clamp(ka,-1.2,1.2),kn)*w,c=(.035*sin(uT*.41+ph*1.7))*w;mat2 A=mat2(cos(a),sin(a),-sin(a),cos(a)),C=mat2(cos(c),sin(c),-sin(c),cos(c));p-=h;p.xz=A*p.xz;p.yz=C*p.yz;p+=h;n.xz=A*n.xz;n.yz=C*n.yz;p.z-=.006*sin(uT*1.4+ph)*smoothstep(.62,.95,p.y)*(1.-w);
   vN=normalize(mat3(instanceMatrix)*n);vK=k;vec3 q=cl.rgb*cl.rgb*2.;vC=k>2.5&&k<3.5?q:q*pk(k<.5?iC.x:k<1.5?iC.y:k<2.5?iC.z:iC.w);vS=fract(ph*5.7);vec4 W=instanceMatrix*vec4(p,1.);vV=cameraPosition-W.xyz;vF=lf;vB=lb;vO=lt;gl_Position=projectionMatrix*viewMatrix*W;}`,
  fragmentShader:`varying vec3 vN,vC,vV,vF,vB,vO,vL;varying float vK,vS;uniform vec3 uSky,uSun,uLamp;
  void main(){vec3 n=normalize(vN),v=normalize(vV);float f=max(-n.z,0.),b=max(n.z,0.),t=max(n.y,0.),s=1.-min(1.,f+b+t);vec3 q=(vF*(f*f+.35*s)+vB*(b*b+.35*s)+vO*(t*t*1.15+.3*s))*1.12;q+=vF*.10;vec3 l=q.r*uSky+(q.g*uSun+q.b*uLamp)*3.;float r=pow(1.-abs(dot(n,v)),3.),hr=step(1.5,vK)*step(vK,2.5);vec3 a=vC;
   if(vK<.5){float w=fwidth(vL.y)*13.+.02,e=fract(vL.y*13.);if(vS<.22)a=mix(a,vec3(.62,.58,.50),smoothstep(.5-w,.5,e)*(1.-smoothstep(1.-w,1.,e)));a*=.95+.05*sin(vL.x*260.)*smoothstep(2.6,.8,length(vV));}
   vec3 c=a*l+l*r*(hr>.5?.10:.05);c+=(vF.g*uSun+vF.b*uLamp)*pow(1.-abs(dot(n,v)),2.6)*smoothstep(-.25,.55,-n.z+n.y*.55)*(hr>.5?.55:.34)*(a*.75+.10);vec3 h=normalize(v+vec3(0.,.25,-1.));if(hr>.5)c+=(vF.g*uSun+vF.b*uLamp)*pow(max(dot(n,h),0.),14.)*.10;gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const TOEJ=[0x3a4f68,0x8a343b,0x56694f,0xc9b795,0x454b55,0x9a6a3a,0x40587e,0x8a8f94,0x6a4062,0xb8693c,0x2f6462,0xe3dac6,0xb23a30,0xd9a63a].map(lin),BUKS=[0x31466a,0x2b2f38,0x3b4259,0x4a443d,0x53688a,0x33373f].map(lin),
  HUD=[0xe9bd9c,0xf0c6a6,0xdca380,0xc98d68,0x9a6242,0x6b4028].map(lin),HAAR=[0x5d3b21,0xb98748,0x2a1a10,0x7a4a26,0x8f4a26,0xc79a5b].map(lin),MOERK=[0x17100c,0x23160f,0x2e1c12].map(lin),GRAA=[0xa8a39b,0xc9c4bb,0x7d7871].map(lin),TOER=[0xcbb799,0x5a2434,0x2f4a5a,0x7a6a8a,0x33302f].map(lin);
 const CAP=[coarse?6:9,46],folk=[];for(const[lv,g0]of['f','g'].entries())for(const n of FN){const h=FJ[g0+'_'+n],g=new T.BufferGeometry(),at=(o,l,K,it)=>new T.BufferAttribute(new K(fb.buffer.slice(fo+o,fo+o+l*it*K.BYTES_PER_ELEMENT)),it,true);
  const P=new Int16Array(fb.buffer.slice(fo+h.p,fo+h.p+h.n*8)),Q=new Int16Array(fb.buffer.slice(fo+h.q,fo+h.q+h.n*8)),P3=new Int16Array(h.n*4);for(let i=0;i<h.n;i++){P3[i*4]=P[i*4];P3[i*4+1]=P[i*4+1];P3[i*4+2]=P[i*4+2];Q[i*4+3]=P[i*4+3];}
  g.setAttribute('position',new T.BufferAttribute(P3,4,true));g.setAttribute('p2',new T.BufferAttribute(Q,4,true));g.setAttribute('kl',at(h.k,h.n,Int8Array,4));g.setAttribute('cl',at(h.c,h.n,Uint8Array,4));g.setIndex(new T.BufferAttribute(new Uint16Array(fb.buffer.slice(fo+h.i,fo+h.i+h.t*2)),1));
  for(const a of['iC','iF'])g.setAttribute(a,new T.InstancedBufferAttribute(new Float32Array(CAP[lv]*4),4).setUsage(T.DynamicDrawUsage));for(const a of['lf','lb','lt'])g.setAttribute(a,new T.InstancedBufferAttribute(new Float32Array(CAP[lv]*3),3).setUsage(T.DynamicDrawUsage));
  const m=new T.InstancedMesh(g,fm,CAP[lv]);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;m.visible=false;m.frustumCulled=false;S.add(m);folk.push(m);}
 /* en farve pakket i ét tal */
 const pk=c=>{const q=v=>Math.round(Math.sqrt(kl(v))*255);return q(c.r)+q(c.g)*256+q(c.b)*65536;};
 let FL=[];const tmp=new T.Matrix4(),kv=new T.Quaternion(),ak=new T.Vector3(0,1,0),sk1=new T.Vector3();
 /* optagne: liste af pladser. Hvem der sidder hvor, følger af pladsens nummer, så det er de samme, næste gang man kigger */
 function publikum(l){FL=l.map(p=>{const h=(p.i*2654435761>>>0)%99991,a=h%FN.length,n=FN[a],st=.965+((h>>3)%9)*.009,s=(h>>4)%HUD.length,mk=s>2||(h>>6)%5<2;return{p,a,m:new T.Matrix4().compose(new T.Vector3(p.x+((h>>2)%7-3)*.008,p.y,p.z),new T.Quaternion().setFromAxisAngle(ak,((h>>5)%9-4)*.035),new T.Vector3(st,st,st)),
   ph:(h%977)*.37,cT:TOEJ[(h>>7)%TOEJ.length],cP:BUKS[(h>>8)%BUKS.length],cS:HUD[s],cH:n==='amal'?TOER[(h>>9)%TOER.length]:n==='bo'?GRAA[(h>>9)%GRAA.length]:mk?MOERK[(h>>9)%MOERK.length]:HAAR[(h>>9)%HAAR.length]};});beskidt=true;}
 function folkFordel(p){const nf=coarse?14:26,c=folk.map(()=>0);for(const o of FL)o.d=(o.p.x-p.x)**2+(o.p.y+.9-p.y)**2+(o.p.z-p.z)**2;const L=[...FL].sort((a,b)=>a.d-b.d);let f=0;
  for(const o of L){if(o.d<.2)continue;let k=o.a;if(f<nf&&o.d<81&&c[k]<CAP[0])f++;else k+=FN.length;const m=folk[k],i=c[k];if(i>=m.instanceMatrix.count)continue;c[k]++;const g=m.geometry.attributes,q=LP[o.p.i],h=FJ['f_'+FN[o.a]];m.setMatrixAt(i,o.m);g.lf.setXYZ(i,...q[0]);g.lb.setXYZ(i,...q[1]);g.lt.setXYZ(i,...q[2]);g.iF.setXYZW(i,o.ph,h.pop,h.hy,h.hz);g.iC.setXYZW(i,pk(o.cT),pk(o.cS),pk(o.cH),pk(o.cP));}
  folk.forEach((m,i)=>{m.count=c[i];m.visible=c[i]>0;m.instanceMatrix.needsUpdate=true;for(const a of['lf','lb','lt','iF','iC'])m.geometry.attributes[a].needsUpdate=true;});}

 /* ---- alt det, der lyser af sig selv ---- */
 const VARM=new T.Color(1.,.66,.36),GL=new T.Group();S.add(GL);
 const grad=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,64);[[0,1],[.06,.72],[.2,.34],[.45,.11],[1,0]].forEach(([a,b])=>g.addColorStop(a,`rgb(${b*255|0},${b*255|0},${b*255|0})`));x.fillStyle=g;x.fillRect(0,0,4,64);const t=new T.CanvasTexture(c);t.flipY=false;return t;})();
 const flader=[];const plan=(a,b,c,d,u=[0,0,1,0,1,1,0,1])=>flader.push([[a,b,c,d],u]);
 const samle=l=>{const g=new T.BufferGeometry(),p=[],u=[],x=[];l.forEach(([q,w],i)=>{q.forEach(v=>p.push(...v));u.push(...w);const o=i*4;x.push(o,o+1,o+2,o,o+2,o+3);});g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(x);return g;};
 const strib=[],glo=[];
 const kant=(x0,x1,y,z,h,dyb,st=1)=>{strib.push([[[x0,y-.030,z-.010],[x1,y-.030,z-.010],[x1,y-.018,z-.012],[x0,y-.018,z-.012]],[0,0,1,0,1,1,0,1]]);glo.push([[[x0,y-h+.007,z-.002],[x1,y-h+.007,z-.002],[x1,y-h+.007,z-dyb],[x0,y-h+.007,z-dyb]],[0,0,1,0,1,1,0,1]],[[[x0,y-.03,z-.004],[x1,y-.03,z-.004],[x1,y-h,z-.004],[x0,y-h,z-.004]],[0,0,1,0,1,.9,0,.9]]);};
 for(let r=1;r<ROWS;r++){const y=ry(r),z=rz(r)-.675;kant(-11.42,-.58,y,z,.42,.62);kant(.58,11.42,y,z,.42,.62);for(const[x,b]of[[0,.52],[-12.62,1.13],[12.62,1.13]]){kant(x-b,x+b,y,z,.21,.34);kant(x-b,x+b,y-.21,z-.36,.21,.62);}}
 {const n=24;for(let i=0;i<n;i++){const f=t=>[12.9-25.8*t,.50,-8.75+.55*Math.sin(Math.PI*t)+.012],a=f(i/n),b=f((i+1)/n);strib.push([[a,b,[b[0],.515,b[2]],[a[0],.515,a[2]]],[0,0,1,0,1,1,0,1]]);glo.push([[[a[0],.49,a[2]],[b[0],.49,b[2]],[b[0],.01,b[2]],[a[0],.01,a[2]]],[0,0,1,0,1,.8,0,.8]],[[[a[0],.008,a[2]],[b[0],.008,b[2]],[b[0],.008,b[2]+1.1],[a[0],.008,a[2]+1.1]],[0,.10,1,.10,1,1,0,1]]);}}
 const trinM=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,toneMapped:false}),gloM=new T.MeshBasicMaterial({map:grad,color:0xffffff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
 const ts=new T.Mesh(samle(strib),trinM),tg=new T.Mesh(samle(glo),gloM);tg.renderOrder=1;GL.add(ts,tg);
 /* sprækkerne med lys i sidevæggene */
 const vl=[],vg=[];for(const s of[-1,1])for(const z of[-4,1,6,11,16]){const y0=Math.max(0,Math.min(12,Math.floor((z+3.675)/1.35)))*.42*(z>-2.3?1:0)+.5,x=s*(W-.055);vl.push([[[x,y0,z-.03],[x,y0,z+.03],[x,11.9,z+.03],[x,11.9,z-.03]],[0,0,1,0,1,1,0,1]]);const x2=s*(W-.16);for(const k of[-1,1])vg.push([[[x2,y0-.3,z],[x2,12.2,z],[x2,12.2,z+k*.75],[x2,y0-.3,z+k*.75]],[0,.05,1,.05,1,1,0,1]]);}
 const spM=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,toneMapped:false}),sgM=gloM.clone();GL.add(new T.Mesh(samle(vl),spM));{const m=new T.Mesh(samle(vg),sgM);m.renderOrder=2;GL.add(m);}
 /* skilte: udgang */
 const udg=(()=>{const c=document.createElement('canvas');c.width=512;c.height=120;const x=c.getContext('2d');x.fillStyle='#0c7a3e';x.fillRect(0,0,512,120);x.fillStyle='#f4fff6';x.font='800 62px Archivo, "Inter Tight", Arial, sans-serif';x.textBaseline='middle';x.fillText('UDGANG',176,63);x.fillRect(98,22,52,78);x.fillStyle='#0c7a3e';x.fillRect(105,29,38,71);x.strokeStyle=x.fillStyle='#f4fff6';x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.arc(76,30,8.5,0,7);x.fill();x.beginPath();x.moveTo(70,46);x.lineTo(62,68);x.lineTo(80,80);x.lineTo(78,100);x.moveTo(62,68);x.lineTo(46,86);x.lineTo(30,84);x.moveTo(70,48);x.lineTo(90,56);x.lineTo(102,50);x.moveTo(68,48);x.lineTo(48,54);x.lineTo(44,66);x.stroke();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=an;return t;})();
 const skM=new T.MeshBasicMaterial({map:udg,color:new T.Color(1.05,1.05,1.05),toneMapped:false});for(const[x,y,z,r]of[[-(W-.137),2.79,-8.45,Math.PI/2],[W-.137,2.79,-8.45,-Math.PI/2],[-8.4,7.88,ZB-.137,Math.PI],[8.4,7.88,ZB-.137,Math.PI]]){const m=new T.Mesh(new T.PlaneGeometry(.94,.22),skM);m.position.set(x,y,z);m.rotation.y=r;GL.add(m);}
 /* numre på stoleryggene og rækkenumre ved gangen */
 const tal=(()=>{const c=document.createElement('canvas');c.width=512;c.height=384;const x=c.getContext('2d');x.fillStyle='#b98f4c';x.fillRect(0,0,512,384);x.textAlign='center';x.textBaseline='middle';for(let i=0;i<33;i++){const a=(i%8)*64,b=(i>>3)*64;const g=x.createLinearGradient(a,b,a+64,b+64);if(i<20){g.addColorStop(0,'#d9b778');g.addColorStop(.5,'#a87f40');g.addColorStop(1,'#cfa865');x.fillStyle=g;x.fillRect(a,b,64,64);x.fillStyle='#2a1a0c';x.font='800 38px Archivo, "Inter Tight", Arial, sans-serif';x.fillText(i+1,a+32,b+35);}else{x.fillStyle='#120d0c';x.fillRect(a,b,64,64);x.fillStyle='#ffd9a0';x.font='800 42px Archivo, "Inter Tight", Arial, sans-serif';x.fillText(i-19,a+32,b+35);}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=an;return t;})();
 {const tf=(i)=>{const e=.004,u=(i%8)/8,v=(i>>3)/6;return[u+e,1-v-1/6+e,u+1/8-e,1-v-1/6+e,u+1/8-e,1-v-e,u+e,1-v-e];},a=[],b=[];for(const p of plads){const c=Math.cos(.2),s=Math.sin(.2),y=.56,z=.162,f=(x,h)=>[p.x+x,p.y+.42+c*(y+h)-s*z,p.z+.265+s*(y+h)+c*z];a.push([[f(-.05,-.03),f(.05,-.03),f(.05,.03),f(-.05,.03)],tf(p.c)]);}
  for(let r=0;r<ROWS;r++){const y=ry(r),z=rz(r)+.03;for(const[o,d]of[[-.395,1],[.395,-1],[-11.505,-1],[11.505,1]]){if(!r&&Math.abs(o)>5)continue;b.push([[[o,y+.40,z+d*.075],[o,y+.40,z-d*.075],[o,y+.55,z-d*.075],[o,y+.55,z+d*.075]],tf(20+r)]);}}
  const mt=new T.MeshBasicMaterial({map:tal,color:0xffffff});const m1=new T.Mesh(samle(a),mt),m2=new T.Mesh(samle(b),new T.MeshBasicMaterial({map:tal,toneMapped:false,side:T.DoubleSide}));GL.add(m1,m2);GL.userData.plade=mt;GL.userData.raekke=m2.material;}

 /* ---- lærredet, strålen fra operatørrummet og skæret omkring billedet ---- */
 const skM2=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),skaerm=new T.Mesh(new T.PlaneGeometry(SW,SH),skM2);skaerm.position.set(0,SY,SZ);S.add(skaerm);
 const lc=document.createElement('canvas');lc.width=16;lc.height=8;const lx=lc.getContext('2d',{willReadFrequently:true});let kilde=null,tx=null;
 function setFilm(k){if(kilde===k)return;kilde=k;tx&&tx.dispose();tx=k?(k.tagName==='VIDEO'?new T.VideoTexture(k):new T.CanvasTexture(k)):null;if(tx){tx.colorSpace=T.SRGBColorSpace;tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;}skM2.map=tx;skM2.needsUpdate=true;}
 const VS=[new T.Color(0,0,0),new T.Color(0,0,0)],s2l=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};let lys2=0;
 function maalFilm(k){if(!kilde)return;try{lx.drawImage(kilde,0,0,16,8);}catch(e){return;}const d=lx.getImageData(0,0,16,8).data,a=[0,0,0,0,0,0];for(let j=0;j<8;j++)for(let i=0;i<16;i++){const f=(j*16+i)*4,t=((7-j)*16+i)*4,g=i<8?0:3;for(let c=0;c<3;c++){L16[t+c]=bl(L16[t+c],d[f+c],k);a[g+c]+=s2l(d[f+c])/64;}L16[t+3]=255;}LRD.needsUpdate=true;for(let g=0;g<2;g++){const c=VS[g];c.r=bl(c.r,a[g*3],k);c.g=bl(c.g,a[g*3+1],k);c.b=bl(c.b,a[g*3+2],k);}lys2=(VS[0].r+VS[1].r)*.106+(VS[0].g+VS[1].g)*.358+(VS[0].b+VS[1].b)*.036;}
 const st=[];{const A0=[1.35,9.92,ZB-.05];for(let i=0;i<=15;i++){const x=-SW/2+SW*i/15,u=(i+.5)/16;st.push([[A0,[x,SY-SH/2,SZ+.1],[x,SY+SH/2,SZ+.1],A0],[u,.5,u,0,u,1,u,.5]]);}}
 const stg=samle(st);{const f=new Float32Array(stg.attributes.position.count);for(let i=0;i<f.length;i++)f[i]=i%4===0||i%4===3?1:0;stg.setAttribute('naer',new T.BufferAttribute(f,1));}
 const strM=new T.ShaderMaterial({uniforms:{uLrd:X.uLrd,uK:{value:.05},uT:U.uT},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'attribute float naer;varying float vA;varying vec2 vU;varying vec3 vP;void main(){vA=naer;vU=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D uLrd;uniform float uK,uT;varying float vA;varying vec2 vU;varying vec3 vP;float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5);}float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){vec3 c=texture2D(uLrd,vU).rgb;c*=c;float s=n(vP*vec3(.55,.8,.5)+vec3(uT*.10,-uT*.05,uT*.07));float a=uK*(.35+1.3*s*s)*(.25+vA*vA*2.6)*smoothstep(1.,.96,vA)*smoothstep(0.,.10,vA);gl_FragColor=vec4(c*a+dot(c,vec3(.33))*a*.5,1.);}'});
 const straale=new T.Mesh(stg,strM);straale.renderOrder=7;straale.frustumCulled=false;S.add(straale);
 const rgl=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d'),d=x.createImageData(128,64);for(let j=0;j<64;j++)for(let i=0;i<128;i++){const u=Math.max(0,Math.abs(i/63.5-1)*1.32-1)/.32,v=Math.max(0,Math.abs(j/31.5-1)*1.62-1)/.62,r=Math.min(1,Math.hypot(u,v)),a=Math.pow(1-r,2.6)*255,k=(j*128+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=a;d.data[k+3]=255;}x.putImageData(d,0,0);return new T.CanvasTexture(c);})();
 const skM3=new T.MeshBasicMaterial({map:rgl,blending:T.AdditiveBlending,transparent:true,depthWrite:false,color:0x000000}),skaer=new T.Mesh(new T.PlaneGeometry(SW*1.32,SH*1.62),skM3);skaer.position.set(0,SY,SZ-.02);skaer.renderOrder=1;S.add(skaer);

 /* ---- forhænget ---- */
 const FU={uAab:{value:0},uSky:U.uSky,uSun:U.uSun,uLamp:U.uLamp,uT:U.uT,uFod:{value:1}};
 const fhM=new T.ShaderMaterial({uniforms:FU,side:T.DoubleSide,vertexShader:`uniform float uAab,uT;varying vec3 vN,vP;varying float vF,vY;void main(){float u=uv.x,s=position.x,b=mix(13.50,1.42,uAab),n=27.*6.28318,A=mix(.115,.20,uAab),sv=sin(uT*.7+u*5.)*.02*(1.-uv.y)+uAab*(1.-uAab)*sin(u*40.+uT*9.)*.10*(1.-uv.y);
   float ph=u*n+sin(u*31.)*.9+sin(uv.y*2.2+u*17.)*.35;float d=sin(ph)+.28*sin(ph*2.+1.);float x=13.32-b*u-uAab*.22*(1.-uv.y)*(u-.5);float dz=(cos(ph)+.56*cos(ph*2.+1.))*n*A/b;vN=normalize(vec3(s*dz*1.,0.,1.));vF=d;vY=uv.y;vec3 p=vec3(s*x,mix(.575,12.55,uv.y),-9.80+A*d+sv);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform vec3 uSky,uSun,uLamp;uniform float uFod;varying vec3 vN,vP;varying float vF,vY;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);if(dot(n,v)<0.)n=-n;float ao=smoothstep(-1.25,.9,vF);vec3 a=vec3(.26,.012,.020);float h=vP.y;float t=exp(-(12.8-h)*.34)*.16+.030,f=exp(-(h-.55)*.40)*.27*uFod;float side=.72+.28*n.x*sign(-vP.x);float bl=.5+.5*sin(vP.x*1.9);
   vec3 l=uSky*(t+f*(.55+.45*bl))*ao*(.35+.65*max(n.z,0.))*side;float sh=pow(1.-max(dot(n,v),0.),2.2);vec3 c=a*l+vec3(.55,.06,.07)*l*sh*.55;c+=a*(uSun+uLamp)*.012*ao;c*=.93+.07*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5);gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const fhg=(()=>{const nx=coarse?260:420,ny=6,p=[],u=[],x=[];for(const s of[-1,1]){const o=p.length/3;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){p.push(s,0,0);u.push(i/nx,j/ny);}for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=o+i*(ny+1)+j,b=a+ny+1;x.push(a,b,b+1,a,b+1,a+1);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(x);return g;})();
 const forh=new T.Mesh(fhg,fhM);forh.frustumCulled=false;S.add(forh);

 /* ---- lys: salens niveau (0-1) og filmens ---- */
 const N2={str:1,hus:1,film:0,aab:0,husM:1,filmM:0,aabM:0};
 function lys(dt=0){const g=(a,b,t)=>a+(b-a)*(dt?1-Math.exp(-dt*t):1);N2.hus=g(N2.hus,N2.husM,1.9);N2.film=g(N2.film,N2.filmM,2.2);{const d=N2.aabM-N2.aab;N2.aab+=dt?Math.sign(d)*Math.min(Math.abs(d),dt/2.3):d;}
  const e=N2.aab*N2.aab*(3-2*N2.aab),h=N2.hus,f=N2.film*Math.min(1,e*1.15);U.uSky.value.setRGB(1.,.72,.48).multiplyScalar(8.*h*h*.93+.08*h);X.uHus.value=.08+.92*h;
  const k=5.2*f;U.uSun.value.copy(VS[0]).multiplyScalar(k);U.uLamp.value.copy(VS[1]).multiplyScalar(k);X.uLrdK.value=1.5*f;skM2.color.setScalar(Math.min(1,f*1.02));skM3.color.copy(VS[0]).add(VS[1]).multiplyScalar(.022*f);strM.uniforms.uK.value=.055*f*(1-.72*h)*N2.str;straale.visible=f>.02;FU.uAab.value=e;FU.uFod.value=1-.8*e;forh.visible=true;
  const w=.34+.66*(1-h);trinM.color.copy(VARM).multiplyScalar(.85);gloM.color.copy(VARM).multiplyScalar(.10*w+.02);spM.color.setRGB(1.,.78,.52).multiplyScalar(.05+1.25*h);sgM.color.setRGB(1.,.60,.28).multiplyScalar(.20*h);const pl=.10+.75*h+.35*Math.min(1,lys2*3)*f;GL.userData.plade.color.setRGB(pl,pl*.93,pl*.82);GL.userData.raekke.color.setScalar(.85);}
 lys();
 return{S,rum,plads,NR,fordel,snavs(){beskidt=true;},publikum,folk,uKig,FN,get folkListe(){return FL;},setFilm,maalFilm,lys,N2,skaerm,forh,RUM,sm,X,U,LRD,L16,LN,sl,J,LP,VS,T,BAGT};}
