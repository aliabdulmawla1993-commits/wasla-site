/* Solvig: villaen tæt på.
   Lyset er regnet ud på forhånd (se tools/ferie) i fire lag: himmel, dagsol, lamper og aftensol. Derfor kan man skifte tid på dagen uden at telefonen skal regne på skygger.
   Kan den fine villa ikke hentes, bliver den enkle fra ferie-3d.js stående. */
import * as T from 'three';
import {_gz} from '/cases/bolig-3d-model.js?v=2';
const M='/media/ferie/v/',V='1',EGNE='/media/ferie/t/',FAELLES='/media/taarn/t/';
export const UV={uSky:{value:new T.Color(1,1,1)},uSun:{value:new T.Color(1,1,1)},uSunB:{value:new T.Color(0,0,0)},uLamp:{value:new T.Color(1,1,1)},uTaend:{value:0},uT:{value:0},uRef:{value:1},uMid:{value:.35},uBox:{value:0},uB0:{value:new T.Vector3()},uB1:{value:new T.Vector3()},uPP:{value:new T.Vector3(0,1.5,-3.2)},uYaw:{value:new T.Vector2(1,0)},uKaus:{value:new T.Color(0,0,0)},uN:{value:null},uVind:{value:1},uInd:{value:1},uVand:{value:-99}};
let R=null,aniso=4;const TX=new Map(),tl=new T.TextureLoader();
export function start(r,boelger,ro){R=r;aniso=Math.min(8,r.capabilities.getMaxAnisotropy());UV.uN.value=boelger;UV.uVind.value=ro?0:1;}
const tex=(u,srgb)=>{let t=TX.get(u);if(!t){t={};t.k=new Promise(ok=>{t.t=tl.load(u,q=>{R.initTexture(q);ok();},null,()=>ok());});if(srgb)t.t.colorSpace=T.SRGBColorSpace;t.t.wrapS=t.t.wrapT=T.RepeatWrapping;t.t.anisotropy=aniso;TX.set(u,t);}return t.t;};
/* samme malede materialer til naboerne, i deres eget mål */
export async function del(n,f){const a=tex(EGNE+n+'.webp?v=1',true),b=tex(EGNE+n+'-n.webp?v=1',false);await Promise.all([TX.get(EGNE+n+'.webp?v=1').k,TX.get(EGNE+n+'-n.webp?v=1').k]);if(!a.image)throw new Error(n);return[a,b].map(t=>{const q=t.clone();q.repeat.set(f,f);q.needsUpdate=true;return q;});}
/* navn: [billede, ruhed, metal, normalstyrke, refleks, egen mappe] */
const MT={planke:['planke',.40,0,.45,1,1],terrasse:['terrasse',.62,0,.75,.45,1],panel:['panel',.8,0,.6,.3,1],straa:['straa',1,0,1.15,.10,1],flet:['flet',.86,0,.9,.22,1],jute:['jute',1,0,1,.1,1],
 puds:['puds',.93,0,.5,.3],travertin:['travertin',.42,0,.4,.8],eg:['eg',.56,0,0,.55],linned:['linned',.96,0,.55,.22],boucle:['boucle',1,0,1.1,.2],gardin:['linned',1,0,.3,.1],farve:[0,.55,0,0,.5],blank:[0,.12,0,0,1],metal:[0,.34,1,0,1],spejl:[0,.03,1,0,1],skaerm:[0,1,0,0,.1],blade:[0,.5,0,0,.5],poolflise:['fliser',.25,0,.4,.4,0,0x57c3c4]};
const HOV='varying vec3 vWp,vTone,vNl;varying vec4 vLys;varying vec2 vKuv;';
const BOKS='if(uBox>.5){vec3 rl=vec3(uYaw.x*rr.x-uYaw.y*rr.z,rr.y,uYaw.y*rr.x+uYaw.x*rr.z),a=(uB1-vWp)/rl,b=(uB0-vWp)/rl,q=max(a,b);rl=vWp+rl*max(min(min(q.x,q.y),q.z),0.)-uPP;rr=vec3(uYaw.x*rl.x+uYaw.y*rl.z,rl.y,-uYaw.y*rl.x+uYaw.x*rl.z);}';
/* lyset er bagt: scenens egne lamper regnes ikke med her */
const LYS0=`vec3 geometryPosition=-vViewPosition;vec3 geometryNormal=normal;vec3 geometryViewDir=normalize(vViewPosition);vec3 geometryClearcoatNormal=vec3(0.);
#ifdef RE_IndirectDiffuse
vec3 iblIrradiance=vec3(0.);vec3 irradiance=vec3(0.);
#endif
#ifdef RE_IndirectSpecular
vec3 radiance=vec3(0.);vec3 clearcoatRadiance=vec3(0.);
#endif
`;
const RUM=new Set(),UDE=new Set();
function bagt(g,kort,J){
 const d=MT[g.mat]||MT.farve,ude=g.lag==='ude'||g.mat==='straa'||g.mat==='panel',o={roughness:d[1],metalness:d[2],side:g.ts?T.DoubleSide:T.FrontSide,dithering:true};
 if(d[0]){const b=d[5]?EGNE:FAELLES;o.map=tex(b+d[0]+'.webp?v=1',true);if(d[3]){o.normalMap=tex(b+d[0]+'-n.webp?v=1',false);o.normalScale=new T.Vector2(d[3],d[3]);}}
 if(d[6])o.color=new T.Color(d[6]);const m=new T.MeshStandardMaterial(o);m.envMapIntensity=d[4];(ude?UDE:RUM).add(m);
 const vind=g.mat==='gardin'?'{float k=1.-clamp(position.y/2.6,0.,1.);k*=k*(.12+.88*smoothstep(-4.2,-2.6,position.z));transformed.z+=(sin(uT*1.1+position.x*1.9)*.10+sin(uT*.7+position.x*.6)*.05)*k*uVind;transformed.x+=sin(uT*.9+position.z*2.1)*.03*k*uVind;}':g.mat==='blade'?'{float k=clamp(position.y-.4,0.,2.);transformed.x+=(sin(uT*1.0+position.y*1.7)*.022+sin(uT*2.3+position.z*3.)*.007)*k*uVind;transformed.z+=cos(uT*.8+position.x*2.)*.018*k*uVind;}':'';
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,UV,{uSkK:{value:new T.Vector4(...J.skK)},uSkP:{value:new T.Vector4(...J.skP)},uTm:{value:g.tm||1},uKort:{value:kort.k},uTon:{value:kort.t}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HOV+(g.t?'attribute vec4 tone;':'')+(g.v?'attribute vec2 kuv;':'attribute vec4 lys;')+'uniform float uTm,uT,uVind;uniform vec4 uSkP;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=position;vNl=normal;'+vind)
   .replace('#include <project_vertex>','#include <project_vertex>\n'+(g.t?'vTone=tone.rgb*tone.rgb*uTm;':'vTone=vec3(1.);')+(g.v?'vKuv=kuv;vLys=vec4(0.);':'vKuv=vec2(0.);vLys=lys*lys*uSkP;'));
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+HOV+'uniform vec3 uSky,uSun,uSunB,uLamp,uPP,uB0,uB1,uKaus;uniform vec4 uSkK;uniform vec2 uYaw;uniform float uBox,uMid,uRef,uTaend,uT,uInd,uVand;uniform sampler2D uKort,uTon,uN;')
   .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vTone;')
   .replace('#include <lights_fragment_begin>',LYS0)
   .replace('#include <lights_fragment_maps>',(g.v?'vec4 g4=texture2D(uKort,vKuv);g4*=g4*uSkK;vec3 bl=(g4.r*uSky+g4.g*uSun+g4.b*uLamp+g4.a*uSunB)*texture2D(uTon,vKuv).rgb*2.;':'vec3 bl=vLys.r*uSky+vLys.g*uSun+vLys.b*uLamp+vLys.a*uSunB;'+(g.mat==='skaerm'?'bl+=vec3(1.7,1.15,.68)*uTaend;':''))+`
    {float ned=smoothstep(.05,.7,-normalize(vNl).y)*smoothstep(-6.5,.8,vWp.z);if(ned*uKaus.g>.001){vec2 kp=vWp.xz*.23+vWp.y*.06;kp+=(texture2D(uN,kp*.6+uT*.006).rg-.5)*.10;float c1=texture2D(uN,kp+uT*vec2(.017,.011)).z,c2=texture2D(uN,kp*1.37-uT*vec2(.014,.019)).z;bl+=pow(clamp(1.-abs(c1-c2)*2.1,0.,1.),9.)*ned*uKaus;}}
    ${ude?'bl+=uSky*.42*smoothstep(uVand+.1,uVand-.5,vWp.y);':'bl*=uInd;'}${g.mat==='gardin'?'bl=bl*1.12+uSky*.055+uSun*.02+uSunB*.03;':g.mat==='blade'?'bl*=1.15;':''}irradiance+=bl*PI;
    {vec3 rr=reflect(-geometryViewDir,geometryNormal);rr=normalize(mix(rr,geometryNormal,material.roughness*material.roughness));rr=inverseTransformDirection(rr,viewMatrix);
     ${ude?'':BOKS}
     #ifdef USE_ENVMAP
     float oc=${d[2]>.5?'1.':'clamp(dot(bl,vec3(.333))/uMid,.0,1.)'};radiance+=textureCubeUV(envMap,rr,material.roughness).rgb*envMapIntensity*uRef*mix(.22,1.,oc);
     #endif
    }`);};
 m.customProgramCacheKey=()=>'fv'+(g.t?1:0)+(g.v?1:0)+(ude?'u':'')+(d[2]>.5?'m':'')+(g.mat==='skaerm'?'s':g.mat==='gardin'?'g':g.mat==='blade'?'b':'');return m;}
/* glas: spejling oven på det, man ser igennem */
const GLAS=[];
function glas(op,styrke){const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.04,metalness:0,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide});m.envMapIntensity=styrke;GLAS.push(m);
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,UV);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec3 uSky,uSun,uPP,uB0,uB1;uniform vec2 uYaw;uniform float uBox,uRef;').replace('#include <lights_fragment_begin>',LYS0).replace('#include <lights_fragment_maps>','').replace('#include <opaque_fragment>',`vec3 gd=uSky*.35+uSun*.05;vec3 rr=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);${BOKS}
   vec3 re=vec3(0.);
   #ifdef USE_ENVMAP
   re=textureCubeUV(envMap,rr,roughnessFactor).rgb;
   #endif
   float fr=(.05+.95*pow(1.-min(abs(dot(geometryViewDir,geometryNormal)),1.),5.))*envMapIntensity;fr=min(fr,.9);float al=1.-(1.-fr)*(1.-opacity);outgoingLight=(re*fr+gd*opacity*(1.-fr))/max(al,.001);diffuseColor.a=al;
   #include <opaque_fragment>`);};m.customProgramCacheKey=()=>'fvglas';return m;}
function lampe(){const m=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,UV);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 tone;varying vec3 vTone;varying float vNv;').replace('#include <project_vertex>','#include <project_vertex>\nvTone=tone.rgb*tone.rgb;vNv=abs(dot(normalize(normalMatrix*normal),normalize(mvPosition.xyz)));');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTone;varying float vNv;uniform float uTaend;uniform vec3 uSky;').replace('#include <color_fragment>','float st=max(max(vTone.r,vTone.g),max(vTone.b,.001));vec3 lt=vTone/st;float fo=.35+.65*vNv;diffuseColor.rgb=mix(vec3(.62)*uSky*(.55+.45*vNv),(lt*(.9+2.6*sqrt(st))+.10)*fo,uTaend);');};m.customProgramCacheKey=()=>'fvlampe';return m;}
function vand(){const m=new T.MeshStandardMaterial({color:0x1fa3b0,roughness:.06,metalness:0,transparent:true,opacity:.5,depthWrite:false});UDE.add(m);m.onBeforeCompile=s=>{Object.assign(s.uniforms,UV);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec3 uSky,uSun,uSunB,uLamp;uniform float uT,uTaend;uniform sampler2D uN;').replace('#include <lights_fragment_begin>',LYS0).replace('#include <lights_fragment_maps>','').replace('#include <opaque_fragment>',`vec2 w2=(texture2D(uN,vWp.xz*.33+vec2(uT*.021,uT*.013)).rg+texture2D(uN,vWp.xz*.61-vec2(uT*.017,-uT*.024)).rg-1.)*.16;vec3 wn=normalize(vec3(-w2.x,1.,-w2.y)),wv=normalize(cameraPosition-vWp),rr=reflect(-wv,wn);rr.y=abs(rr.y);
   vec3 re=vec3(0.);
   #ifdef USE_ENVMAP
   re=textureCubeUV(envMap,rr,.06).rgb;
   #endif
   float fr=.025+.975*pow(1.-saturate(dot(wv,wn)),5.);float ka=pow(clamp(1.-abs(texture2D(uN,vWp.xz*.45+vec2(uT*.03,-uT*.02)).b-texture2D(uN,vWp.xz*.36-vec2(uT*.025,uT*.03)).b)*4.5,0.,1.),4.);
   vec3 li=uSky*.55+uSun*.14+uSunB*.05+vec3(.28,.85,.90)*uTaend*uTaend*.9;vec3 di=diffuse*li+vec3(.45,.9,.9)*li*ka*.16;outgoingLight=mix(di,re,fr);diffuseColor.a=mix(opacity,1.,fr);
   #include <opaque_fragment>`);};m.customProgramCacheKey=()=>'fvvand';return m;}
function ild(){return new T.ShaderMaterial({uniforms:{uT:UV.uT},transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:'uniform float uT;varying vec2 q;varying float f;varying vec3 w;void main(){q=uv;f=.72+.28*sin(uT*9.+uv.x*37.)*sin(uT*6.3+uv.x*19.);vec3 p=position;float v=uv.y;p.x+=sin(uT*7.+uv.x*40.+v*4.)*.012*v*v;p.z+=cos(uT*6.+uv.x*23.+v*5.)*.010*v*v;p.y-=v*.03*(1.-f);vec4 m=modelViewMatrix*vec4(p,1.);w=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec2 q;varying float f;varying vec3 w;void main(){float k=abs(dot(normalize(cross(dFdx(w),dFdy(w))),normalize(w)));vec3 c=mix(vec3(2.3,1.15,.27),vec3(1.7,.36,.04),smoothstep(.08,.75,q.y));c=mix(vec3(1.3,.2,.02),c,smoothstep(.1,.8,k));float a=smoothstep(0.,.12,q.y)*(1.-smoothstep(.55,1.,q.y))*smoothstep(0.,.7,k)*(.7+.3*f);gl_FragColor=vec4(c,a*.85);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});}
/* fire gråbilleder samles på grafikkortet til ét billede med fire lag */
const img=u=>new Promise((ok,nej)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>nej(new Error(u));i.src=M+u+'?v='+V;});
async function lyskort(n){const b=await Promise.all([0,1,2,3].map(i=>img(n+'-l'+i+'.webp'))),t=b.map(i=>{const q=new T.Texture(i);q.format=T.RedFormat;q.flipY=false;q.generateMipmaps=false;q.minFilter=T.LinearFilter;q.unpackAlignment=1;q.needsUpdate=true;return q;});
 const rt=new T.WebGLRenderTarget(b[0].width,b[0].height,{depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),m=new T.ShaderMaterial({uniforms:{a:{value:t[0]},b:{value:t[1]},c:{value:t[2]},d:{value:t[3]}},depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D a,b,c,d;void main(){gl_FragColor=vec4(texture2D(a,u).r,texture2D(b,u).r,texture2D(c,u).r,texture2D(d,u).r);}'}),q=new T.Mesh(new T.PlaneGeometry(2,2),m),s=new T.Scene();q.frustumCulled=false;s.add(q);
 const foer=R.getRenderTarget(),sk=R.shadowMap.needsUpdate;R.shadowMap.needsUpdate=false;R.setRenderTarget(rt);R.render(s,new T.Camera());R.setRenderTarget(foer);R.shadowMap.needsUpdate=sk;m.dispose();q.geometry.dispose();t.forEach(x=>x.dispose());return rt.texture;}
async function pakUd(b){if('DecompressionStream' in window)return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());return _gz(b);}
let dek=null;const afkoder=()=>dek??=(async()=>{try{await T.MeshoptDecoder.ready;if(T.MeshoptDecoder.decodeVertexBuffer)return T.MeshoptDecoder;}catch(e){}return(await import('/lib/meshopt-ren.js?v=1')).MeshoptDecoder;})();
const pust=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0);});
async function byg(n){
 const [D,raw,k,t]=await Promise.all([afkoder(),fetch(M+n+'.bin?v='+V).then(r=>{if(!r.ok)throw new Error(n);return r.arrayBuffer();}),lyskort(n),tl.loadAsync(M+n+'-t.webp?v='+V)]);
 t.flipY=false;t.generateMipmaps=false;t.minFilter=T.LinearFilter;
 const B=await pakUd(raw),hl=new DataView(B.buffer,B.byteOffset).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(B.subarray(4,4+hl))),o0=4+hl,kort={k,t};
 const ud=(r,n,s)=>{const a=new Uint8Array(n*s);D.decodeVertexBuffer(a,n,s,B.subarray(o0+r[0],o0+r[0]+r[1]));return a;};
 const grp=new T.Group();let tid=performance.now();
 for(const g of J.grp){if(performance.now()-tid>10){await pust();tid=performance.now();}
  const G=new T.BufferGeometry(),p=new Uint16Array(ud(g.p,g.nv,8).buffer),P=new Float32Array(g.nv*3),e=[0,1,2].map(i=>(J.hi[i]-J.lo[i])/65535);for(let i=0;i<g.nv;i++)for(let c=0;c<3;c++)P[i*3+c]=J.lo[c]+p[i*4+c]*e[c];
  G.setAttribute('position',new T.BufferAttribute(P,3));if(g.n)G.setAttribute('normal',new T.BufferAttribute(new Int8Array(ud(g.n,g.nv,4).buffer),4,true));
  if(g.u){const u=new Uint16Array(ud(g.u,g.nv,4).buffer),Q=new Float32Array(g.nv*2);for(let i=0;i<g.nv;i++){Q[i*2]=g.ul[0]+u[i*2]*(g.uh[0]-g.ul[0])/65535;Q[i*2+1]=g.ul[1]+u[i*2+1]*(g.uh[1]-g.ul[1])/65535;}G.setAttribute('uv',new T.BufferAttribute(Q,2));}
  if(g.t)G.setAttribute('tone',new T.BufferAttribute(ud(g.t,g.nv,4),4,true));if(g.v)G.setAttribute('kuv',new T.BufferAttribute(new Uint16Array(ud(g.v,g.nv,4).buffer),2,true));if(g.c)G.setAttribute('lys',new T.BufferAttribute(ud(g.c,g.nv,4),4,true));
  const ib=new Uint8Array(g.ni*4);D.decodeIndexBuffer(ib,g.ni,4,B.subarray(o0+g.i[0],o0+g.i[0]+g.i[1]));G.setIndex(new T.BufferAttribute(g.nv<65536?new Uint16Array(new Uint32Array(ib.buffer)):new Uint32Array(ib.buffer),1));
  const m=g.mat==='lys'?lampe():g.mat==='glas'?glas(.03,1):g.mat==='vand'?vand():g.mat==='ild'?ild():bagt(g,kort,J),x=new T.Mesh(G,m);x.name=g.lag+'-'+g.mat;x.renderOrder=g.mat==='glas'?6:g.mat==='vand'?4:g.mat==='ild'?8:0;x.castShadow=!['glas','vand','ild','lys','blade'].includes(g.mat);x.matrixAutoUpdate=false;grp.add(x);}
 return grp;}
const HENT={};export const forMaal=(f,maal)=>{const foer=R.getRenderTarget();R.setRenderTarget(maal,0);try{return f();}finally{R.setRenderTarget(foer);}};
/* henter én slags villa (s, l eller h). klar(gruppe) kaldes, når alt ligger på grafikkortet */
/* maal: værelsets spejlinger tegnes i et andet format. De programmer laves også klar her, så billedet ikke hakker, når man går ind */
export function hent(n,cam,scene,maal){return HENT[n]??=(async()=>{const g=await byg(n);g.visible=false;scene.add(g);await Promise.race([Promise.all([...TX.values()].map(t=>t.k)),new Promise(r=>setTimeout(r,9000))]);g.visible=true;const p=[R.compileAsync(g,cam,scene)];if(maal)p.push(forMaal(()=>R.compileAsync(g,cam,scene),maal));g.visible=false;await Promise.race([Promise.all(p),new Promise(r=>setTimeout(r,9000))]);return g;})().catch(e=>{delete HENT[n];throw e;});}
export function omgivelser(rum,ude,inde){for(const m of RUM)m.envMap=rum||ude;for(const m of UDE)m.envMap=ude;for(const m of GLAS)m.envMap=inde&&rum?rum:ude;}
