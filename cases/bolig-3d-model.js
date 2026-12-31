/* Vesterlys: henter boligerne og giver dem lys.
   Lyset er regnet ud på forhånd (se tools/taarn) i tre lag: himmel, sol og lamper. Derfor kan man skrue på tiden uden at telefonen skal regne på skygger. */
import * as T from '/lib/three160.js?v=745530';
const M='/media/taarn/',V='1';
export const U={uSky:{value:new T.Color(1,1,1)},uSun:{value:new T.Color(1,1,1)},uLamp:{value:new T.Color(1,1,1)},uTaend:{value:1},uVarer:{value:1},uFok:{value:new T.Vector4(-99,-99,99,99)},uDaemp:{value:0},uPP:{value:new T.Vector3()},uB0:{value:new T.Vector3()},uB1:{value:new T.Vector3()},uBox:{value:0},uMid:{value:.35},uRef:{value:1},uT:{value:0},uVis:{value:1},uH:{value:800}};
let R,aniso=4;const TX=new Map();
const tl=new T.TextureLoader();
export function start(r){R=r;aniso=Math.min(8,r.capabilities.getMaxAnisotropy());}
export function tex(n,srgb=true,rep=true){let t=TX.get(n);if(!t){t=tl.load(M+'t/'+n+'.webp?v='+V,q=>{R&&R.initTexture(q);nyt();});if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;TX.set(n,t);}return t;}
let nytCb=()=>{};export const vedNyt=f=>{nytCb=f;};const nyt=()=>nytCb();
/* navn: [billede, ruhed, metal, normalstyrke, refleks] */
const MT={puds:['puds',.93,0,.35,.35],sildeben:['sildeben',.40,0,.35,1],'sildeben-moerk':['sildeben-moerk',.36,0,.35,1],travertin:['travertin',.34,0,.4,1],terrazzo:['terrazzo',.26,0,0,1],fliser:['fliser',.16,0,.6,1],groensten:['groensten',.14,0,0,1],marmor:['marmor',.13,0,0,1],eg:['eg',.52,0,0,.7],valnoed:['valnoed',.44,0,0,.8],deck:['deck',.6,0,.7,.5],linned:['linned',.96,0,.55,.25],boucle:['boucle',1,0,1.1,.2],taeppe:['taeppe',1,0,.9,.15],gardin:['linned',1,0,.3,.1],farve:[0,.55,0,0,.6],blank:[0,.12,0,0,1],metal:[0,.34,1,0,1],spejl:[0,.03,1,0,1],skaerm:[0,1,0,0,.1],blade:[0,.55,0,0,.5],kunst:['kunst',.8,0,0,.3],frost:[0,.6,0,0,.3],poolflise:['fliser',.25,0,.4,.4,0x57c3c4]};
const HOV='varying vec3 vWp;varying vec3 vTone;varying vec3 vLys;varying vec2 vKuv;';
/* har scenen sine egne lamper (tøjbutikken), sættes lamper til false: så lægges de ikke oven i det lys, der er regnet ud, og telefonen slipper for at regne på dem.
   relief: hvor meget murens fuger og andre strukturer skal træde frem i lyset oppefra (0-1).
   tomt: hent også lyset i det tomme rum (navn0-l?.webp). U.uVarer blander fra tomt (0) til fyldt (1).
   faelles: næsten alle overflader deler den samme shader, og forskellene er tal i stedet. Så har telefonen langt færre at bygge, før man kan gå ind */
export const VALG={lamper:true,relief:0,tomt:false,faelles:false};
let hv=null;const hvid=()=>{if(!hv){hv=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);hv.colorSpace=T.SRGBColorSpace;hv.needsUpdate=true;}return hv;};
const LYS0=`vec3 geometryPosition=-vViewPosition;vec3 geometryNormal=normal;vec3 geometryViewDir=normalize(vViewPosition);vec3 geometryClearcoatNormal=vec3(0.);
#ifdef RE_IndirectDiffuse
vec3 iblIrradiance=vec3(0.);vec3 irradiance=vec3(0.);
#endif
#ifdef RE_IndirectSpecular
vec3 radiance=vec3(0.);vec3 clearcoatRadiance=vec3(0.);
#endif
`;const begynd=()=>VALG.lamper?'#include <lights_fragment_begin>':LYS0;
export function bagt(g,kort,sk){
 const d=MT[g.mat]||MT.farve,o={roughness:d[1],metalness:d[2],side:g.ts||g.mat==='spejl'?T.DoubleSide:T.FrontSide,dithering:true};
 if(d[0]){o.map=tex(d[0],true,g.mat!=='kunst');if(d[3]){o.normalMap=tex(d[0]+'-n',false);o.normalScale=new T.Vector2(d[3],d[3]);}}
 if(d[5])o.color=new T.Color(d[5]);if(VALG.faelles&&!o.map)o.map=hvid();const m=new T.MeshStandardMaterial(o);m.envMapIntensity=d[4];const F=VALG.faelles,har=new T.Vector3(g.t?1:0,g.v?1:0,g.mat==='skaerm'?1:0);
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uHar:{value:har},uSkK:{value:new T.Vector3(...sk.skK)},uSkP:{value:new T.Vector3(...sk.skP)},uTm:{value:g.tm||1},uKort:{value:kort&&kort.k},uTon:{value:kort&&kort.t}},kort&&kort.k0?{uKort0:{value:kort.k0}}:{});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+HOV+(F?'attribute vec4 tone;attribute vec2 kuv;attribute vec4 lys;uniform vec3 uHar;':(g.t?'attribute vec4 tone;':'')+(g.v?'attribute vec2 kuv;':'attribute vec4 lys;'))+'uniform float uTm;uniform vec3 uSkP;')
   .replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;'+(F?'vTone=mix(vec3(1.),tone.rgb*tone.rgb*uTm,uHar.x);vKuv=kuv*uHar.y;vLys=lys.rgb*lys.rgb*uSkP*(1.-uHar.y);':(g.t?'vTone=tone.rgb*tone.rgb*uTm;':'vTone=vec3(1.);')+(g.v?'vKuv=kuv;vLys=vec3(0.);':'vKuv=vec2(0.);vLys=lys.rgb*lys.rgb*uSkP;')));
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+HOV+'uniform vec3 uSky,uSun,uLamp,uSkK,uPP,uB0,uB1;uniform vec4 uFok;uniform float uDaemp,uBox,uMid,uRef,uTaend;uniform sampler2D uKort,uTon;'+(F?'uniform vec3 uHar;':'')+(kort&&kort.k0?'uniform sampler2D uKort0;uniform float uVarer;':''))
   .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vTone;')
   .replace('#include <lights_fragment_begin>',begynd()).replace('#include <lights_fragment_maps>',(F?'vec3 bl=vLys.r*uSky+vLys.g*uSun+vLys.b*uLamp;if(uHar.y>.5){vec3 g3='+(kort&&kort.k0?'mix(texture2D(uKort0,vKuv).rgb,texture2D(uKort,vKuv).rgb,uVarer)':'texture2D(uKort,vKuv).rgb')+';g3*=g3*uSkK;bl=(g3.r*uSky+g3.g*uSun+g3.b*uLamp)*texture2D(uTon,vKuv).rgb*2.;}bl+=vec3(1.7,1.15,.68)*uTaend*uHar.z;':g.v?'vec3 g3='+(kort&&kort.k0?'mix(texture2D(uKort0,vKuv).rgb,texture2D(uKort,vKuv).rgb,uVarer)':'texture2D(uKort,vKuv).rgb')+';g3*=g3*uSkK;vec3 bl=(g3.r*uSky+g3.g*uSun+g3.b*uLamp)*texture2D(uTon,vKuv).rgb*2.;':'vec3 bl=vLys.r*uSky+vLys.g*uSun+vLys.b*uLamp;'+(g.mat==='skaerm'?'bl+=vec3(1.7,1.15,.68)*uTaend;':''))+(VALG.relief?'\n#ifdef USE_NORMALMAP\n{vec3 lo=normalize(nonPerturbedNormal*.6+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*.8);bl*=clamp(mix(1.,max(dot(normal,lo),0.)/max(dot(nonPerturbedNormal,lo),.15),'+VALG.relief.toFixed(2)+'),.25,1.9);}\n#endif\n':'')+`
    irradiance+=bl*PI;
    {vec3 rr=reflect(-geometryViewDir,geometryNormal);rr=normalize(mix(rr,geometryNormal,material.roughness*material.roughness));rr=inverseTransformDirection(rr,viewMatrix);
     if(uBox>.5){vec3 a=(uB1-vWp)/rr,b=(uB0-vWp)/rr,q=max(a,b);rr=vWp+rr*min(min(q.x,q.y),q.z)-uPP;}
     #ifdef USE_ENVMAP
     float oc=clamp(dot(bl,vec3(.333))/uMid,.0,1.);radiance+=textureCubeUV(envMap,rr,material.roughness).rgb*envMapIntensity*uRef*mix(.25,1.,oc);
     #endif
    }`)
   .replace('#include <tonemapping_fragment>','{float f=step(uFok.x,vWp.x)*step(uFok.y,vWp.z)*step(vWp.x,uFok.z)*step(vWp.z,uFok.w);gl_FragColor.rgb*=mix(1.,.2,uDaemp*(1.-f));}\n#include <tonemapping_fragment>');};
 m.customProgramCacheKey=()=>'b'+(F?'F':(g.t?1:0)+''+(g.v?1:0)+(g.mat==='skaerm'?'s':''))+(VALG.lamper?'':'0')+(VALG.relief?'r':'')+(kort&&kort.k0?'t':'');return m;}
/* glas: spejling oven på det, man ser igennem */
export function glas(op=.05,styrke=1,frost=0){const m=new T.MeshStandardMaterial({color:frost?0xf4f6f4:0xffffff,roughness:frost?.5:.04,metalness:0,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide});m.envMapIntensity=styrke;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec3 uSky,uSun,uLamp,uPP,uB0,uB1;uniform float uBox,uRef;').replace('#include <lights_fragment_begin>',begynd()).replace('#include <opaque_fragment>',`vec3 gd=uSky*.35+uSun*.05;vec3 rr=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);if(uBox>.5){vec3 a=(uB1-vWp)/rr,b=(uB0-vWp)/rr,q=max(a,b);rr=vWp+rr*min(min(q.x,q.y),q.z)-uPP;}
   vec3 re=vec3(0.);
   #ifdef USE_ENVMAP
   re=textureCubeUV(envMap,rr,roughnessFactor).rgb;
   #endif
   float fr=(.06+.94*pow(1.-min(abs(dot(geometryViewDir,geometryNormal)),1.),5.))*envMapIntensity;fr=min(fr,.92);float al=1.-(1.-fr)*(1.-opacity);outgoingLight=(re*fr+gd*opacity*(1.-fr))/max(al,.001);diffuseColor.a=al;
   #include <opaque_fragment>`);};m.customProgramCacheKey=()=>'glas'+(VALG.lamper?'':'0');return m;}
export function lampe(){const m=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 tone;varying vec3 vTone;varying float vNv;').replace('#include <project_vertex>','#include <project_vertex>\nvTone=tone.rgb*tone.rgb;vNv=abs(dot(normalize(normalMatrix*normal),normalize(mvPosition.xyz)));');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTone;varying float vNv;uniform float uTaend;uniform vec3 uSky;').replace('#include <color_fragment>','float st=max(max(vTone.r,vTone.g),max(vTone.b,.001));vec3 lt=vTone/st;float fo=.35+.65*vNv;diffuseColor.rgb=mix(vec3(.62)*uSky*(.55+.45*vNv),(lt*(.9+2.6*sqrt(st))+.10)*fo,uTaend);');};m.customProgramCacheKey=()=>'lampe';return m;}
/* bølger: små fliselagte normaler, brugt til pool og hav */
let bn=null;export function boelger(){if(bn)return bn;const n=128,h=new Float32Array(n*n),w=[];let sd=9;const r=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<26;i++){const a=r()*6.283,f=1.5+r()*r()*13;w.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),r()*6.283,1/(1.5+f*.8)]);}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let q=0;for(const k of w)q+=Math.sin((k[0]*x+k[1]*y)/n*6.28318+k[2])*k[3];h[y*n+x]=q;}const d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,dx=h[y*n+(x+1)%n]-h[y*n+(x+n-1)%n],dy=h[((y+1)%n)*n+x]-h[((y+n-1)%n)*n+x];d[i*4]=128+Math.max(-127,Math.min(127,dx*130));d[i*4+1]=128+Math.max(-127,Math.min(127,dy*130));d[i*4+2]=128+h[i]*40;d[i*4+3]=255;}
 bn=new T.DataTexture(d,n,n);bn.wrapS=bn.wrapT=T.RepeatWrapping;bn.magFilter=T.LinearFilter;bn.minFilter=T.LinearMipmapLinearFilter;bn.generateMipmaps=true;bn.anisotropy=aniso;bn.needsUpdate=true;return bn;}
export function vand(){const m=new T.MeshStandardMaterial({color:0x1c93a0,roughness:.06,metalness:0,transparent:true,opacity:.55,depthWrite:false});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uBn:{value:boelger()}});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec3 uSky,uSun,uLamp;uniform float uT,uVis;uniform sampler2D uBn;').replace('#include <opaque_fragment>',`vec2 w2=(texture2D(uBn,vWp.xz*.33+vec2(uT*.021,uT*.013)).rg+texture2D(uBn,vWp.xz*.61-vec2(uT*.017,-uT*.024)).rg-1.)*.22;vec3 wn=normalize(vec3(-w2.x,1.,-w2.y)),wv=normalize(cameraPosition-vWp),rr=reflect(-wv,wn);rr.y=abs(rr.y);
   vec3 re=vec3(0.);
   #ifdef USE_ENVMAP
   re=textureCubeUV(envMap,rr,.06).rgb;
   #endif
   float fr=.03+.97*pow(1.-saturate(dot(wv,wn)),5.);float ka=pow(clamp(1.-abs(texture2D(uBn,vWp.xz*.45+vec2(uT*.03,-uT*.02)).b-texture2D(uBn,vWp.xz*.36-vec2(uT*.025,uT*.03)).b)*4.5,0.,1.),4.);
   vec3 li=uSky*.55+uSun*.09+vec3(.30,.85,.92)*uVis*1.1;vec3 di=diffuse*li+vec3(.45,.9,.9)*li*ka*.16;outgoingLight=mix(di,re,fr);diffuseColor.a=mix(opacity,1.,fr);
   #include <opaque_fragment>`);};m.customProgramCacheKey=()=>'vand';return m;}
/* flammer: uv.x er flammens egen takt, uv.y er højden */
export function ild(){return new T.ShaderMaterial({uniforms:{uT:U.uT},transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:'uniform float uT;varying vec2 q;varying float f;varying vec3 w;void main(){q=uv;f=.72+.28*sin(uT*9.+uv.x*37.)*sin(uT*6.3+uv.x*19.);vec3 p=position;float v=uv.y;p.x+=sin(uT*7.+uv.x*40.+v*4.)*.03*v*v;p.z+=cos(uT*6.+uv.x*23.+v*5.)*.026*v*v;p.y-=v*.13*(1.-f);vec4 m=modelViewMatrix*vec4(p,1.);w=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec2 q;varying float f;varying vec3 w;void main(){float k=abs(dot(normalize(cross(dFdx(w),dFdy(w))),normalize(w)));vec3 c=mix(vec3(2.3,1.15,.27),vec3(1.7,.36,.04),smoothstep(.08,.75,q.y));c=mix(vec3(1.3,.2,.02),c,smoothstep(.1,.8,k));float a=smoothstep(0.,.12,q.y)*(1.-smoothstep(.55,1.,q.y))*smoothstep(0.,.7,k)*(.7+.3*f);gl_FragColor=vec4(c,a*.85);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});}
/* skær omkring lamper og flammer. l = [x,y,z,størrelse,art] */
export function skaer(l){const n=l.length,p=new Float32Array(n*3),s=new Float32Array(n*3);l.forEach((g,i)=>{p.set(g.slice(0,3),i*3);s.set([g[3],g[4],(i*.37)%1],i*3);});const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('st',new T.BufferAttribute(s,3));
 const x=new T.Points(G,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'attribute vec3 st;uniform float uH,uT,uVis,uTaend;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=length(m.xyz);m.xyz*=1.-min(st.x*.36+.05,d*.45)/d;gl_Position=projectionMatrix*m;gl_PointSize=min(st.x*projectionMatrix[1][1]*uH*.5/max(-m.z,.05),900.);float i=st.y>.5?(.30+.22*uVis)*(.8+.2*sin(uT*8.+st.z*60.)*sin(uT*5.+st.z*31.)):clamp(uTaend*1.5-.5,0.,1.)*(.07+.27*uVis);c=(st.y>.5?vec3(1.,.42,.12):vec3(1.,.66,.34))*i*smoothstep(.25,1.1,d);}',fragmentShader:'varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-r);gl_FragColor=vec4(c*a*a*(.35+.65*a),1.);}'}));x.frustumCulled=false;x.renderOrder=9;return x;}
const kapM=new T.MeshBasicMaterial({color:0x211d1a});
/* tre gråbilleder -> ét billede (rød = himmel, grøn = sol, blå = lamper) */
const img=u=>new Promise((ok,nej)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=nej;i.src=M+u+'?v='+V;});
export async function lyskort(n){const [a,b,c]=await Promise.all([0,1,2].map(i=>img(n+i+'.webp')));const k=document.createElement('canvas');k.width=a.width;k.height=a.height;const x=k.getContext('2d'),lag=(im,f,op)=>{const q=document.createElement('canvas');q.width=k.width;q.height=k.height;const y=q.getContext('2d');y.drawImage(im,0,0);y.globalCompositeOperation='multiply';y.fillStyle=f;y.fillRect(0,0,q.width,q.height);x.globalCompositeOperation=op;x.drawImage(q,0,0);q.width=q.height=1;};
 x.fillStyle='#000';x.fillRect(0,0,k.width,k.height);lag(a,'#f00','lighter');lag(b,'#0f0','lighter');lag(c,'#00f','lighter');const t=new T.CanvasTexture(k);t.flipY=false;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.colorSpace=T.NoColorSpace;t.onUpdate=()=>{t.onUpdate=null;setTimeout(()=>{k.width=k.height=1;},0);};/* billedet ligger nu på grafikkortet: giv hukommelsen tilbage */return t;}
async function pakUd(b){if('DecompressionStream' in window){return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());}return gz(b);}
/* samme udpakning i ren kode til ældre Safari */
function gz(a){const b=new Uint8Array(a);let p=10,q=0,bb=0,bn=0;const fl=b[3],n=b.length;if(fl&4)p+=2+(b[p]|b[p+1]<<8);if(fl&8)while(b[p++]);if(fl&16)while(b[p++]);if(fl&2)p+=2;const o=new Uint8Array((b[n-4]|b[n-3]<<8|b[n-2]<<16|b[n-1]<<24)>>>0);
 const bit=k=>{while(bn<k){bb|=b[p++]<<bn;bn+=8;}const v=bb&((1<<k)-1);bb>>>=k;bn-=k;return v;},tab=l=>{const c=new Uint16Array(16),s=new Uint16Array(l.length),f=new Uint16Array(16);for(const x of l)c[x]++;c[0]=0;for(let i=1;i<16;i++)f[i]=f[i-1]+c[i-1];l.forEach((x,i)=>{if(x)s[f[x]++]=i;});return{c,s};},
 sym=t=>{let c=0,f=0,i=0;for(let l=1;l<16;l++){c|=bit(1);const k=t.c[l];if(c-k<f)return t.s[i+c-f];i+=k;f=f+k<<1;c<<=1;}throw new Error('gzip');};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=DB.map((_,i)=>i<4?0:(i>>1)-1);
 for(let slut=0;!slut;){slut=bit(1);const art=bit(2);if(!art){bb=bn=0;const l=b[p]|b[p+1]<<8;p+=4;o.set(b.subarray(p,p+l),q);p+=l;q+=l;continue;}let L,D;if(art===1){const l=[];for(let i=0;i<288;i++)l.push(i<144?8:i<256?9:i<280?7:8);L=tab(l);D=tab(new Array(30).fill(5));}else{const hl=bit(5)+257,hd=bit(5)+1,hc=bit(4)+4,cl=new Array(19).fill(0);for(let i=0;i<hc;i++)cl[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][i]]=bit(3);const C=tab(cl),l=[];while(l.length<hl+hd){const s=sym(C);if(s<16)l.push(s);else{const v=s===16?l[l.length-1]:0;let r=s===16?3+bit(2):s===17?3+bit(3):11+bit(7);while(r--)l.push(v);}}L=tab(l.slice(0,hl));D=tab(l.slice(hl));}
  for(;;){let s=sym(L);if(s<256)o[q++]=s;else if(s===256)break;else{s-=257;let l=LB[s]+bit(LX[s]);const d=sym(D),r=DB[d]+bit(DX[d]);while(l--){o[q]=o[q-r];q++;}}}}
 return o;}
export const _gz=gz;
/* udpakningen kører i WebAssembly. Er det slået fra i browseren, bruges den samme udpakning i ren kode */
let dek=null;const afkoder=()=>dek??=(async()=>{try{await T.MeshoptDecoder.ready;if(T.MeshoptDecoder.decodeVertexBuffer)return T.MeshoptDecoder;}catch(e){}return(await import('/lib/meshopt-ren.js?v=1')).MeshoptDecoder;})();
export async function hent(n,frem){
 const [D,raw,k,t,k0]=await Promise.all([afkoder(),fetch(M+n+'.bin?v='+V).then(async r=>{if(!r.ok)throw new Error(n);const tot=+r.headers.get('content-length')||0;if(!r.body||!tot||!frem)return r.arrayBuffer();const rd=r.body.getReader(),ch=[];let l=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);l+=value.length;frem(l/tot);}return new Blob(ch).arrayBuffer();}),n.endsWith('-lod')?null:lyskort(n+'-l'),n.endsWith('-lod')?null:tl.loadAsync(M+n+'-t.webp?v='+V),VALG.tomt?lyskort(n+'0-l').catch(()=>null):null]);
 if(t){t.flipY=false;t.generateMipmaps=false;t.minFilter=T.LinearFilter;}
 const B=await pakUd(raw),hl=new DataView(B.buffer,B.byteOffset).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(B.subarray(4,4+hl))),o0=4+hl;
 const ud=(r,n,s)=>{const a=new Uint8Array(n*s);D.decodeVertexBuffer(a,n,s,B.subarray(o0+r[0],o0+r[0]+r[1]));return a;};
 const grp=new T.Group(),lag={},kort={k,t,k0};
 for(const g of J.grp){const G=new T.BufferGeometry(),p=new Uint16Array(ud(g.p,g.nv,8).buffer),P=new Float32Array(g.nv*3),e=[0,1,2].map(i=>(J.hi[i]-J.lo[i])/65535);for(let i=0;i<g.nv;i++)for(let c=0;c<3;c++)P[i*3+c]=J.lo[c]+p[i*4+c]*e[c];
  G.setAttribute('position',new T.BufferAttribute(P,3));if(g.n)G.setAttribute('normal',new T.BufferAttribute(new Int8Array(ud(g.n,g.nv,4).buffer),4,true));
  if(g.u){const u=new Uint16Array(ud(g.u,g.nv,4).buffer),Q=new Float32Array(g.nv*2);for(let i=0;i<g.nv;i++){Q[i*2]=g.ul[0]+u[i*2]*(g.uh[0]-g.ul[0])/65535;Q[i*2+1]=g.ul[1]+u[i*2+1]*(g.uh[1]-g.ul[1])/65535;}G.setAttribute('uv',new T.BufferAttribute(Q,2));}
  if(g.t)G.setAttribute('tone',new T.BufferAttribute(ud(g.t,g.nv,4),4,true));if(g.v)G.setAttribute('kuv',new T.BufferAttribute(new Uint16Array(ud(g.v,g.nv,4).buffer),2,true));if(g.c)G.setAttribute('lys',new T.BufferAttribute(ud(g.c,g.nv,4),4,true));
  const ib=new Uint8Array(g.ni*4);D.decodeIndexBuffer(ib,g.ni,4,B.subarray(o0+g.i[0],o0+g.i[0]+g.i[1]));G.setIndex(new T.BufferAttribute(new Uint32Array(ib.buffer),1));
  const m=g.mat==='kappe'?kapM:g.mat==='lys'?lampe():g.mat==='glas'?glas(.04,1):g.mat==='frost'?glas(.75,.4,1):g.mat==='vand'?vand():g.mat==='ild'?ild():bagt(g,kort,J);const x=new T.Mesh(G,m);x.name=g.mat;x.renderOrder=g.mat==='glas'||g.mat==='frost'?5:g.mat==='vand'?3:g.mat==='ild'?8:0;x.matrixAutoUpdate=false;(lag[g.lag]??=new T.Group()).add(x);}
 if(J.gloed&&J.gloed.length)(lag.skaer=new T.Group()).add(skaer(J.gloed));for(const l in lag)grp.add(lag[l]);return{g:grp,lag,J,kort};}
export{T};
