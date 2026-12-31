/* Solvig: palmer og jungle. Bladene er malet i tools/ferie/groent.py, formen er bygget her.
   Tæt på den villa, man er ved, er palmerne fulde. Længere væk er de enklere. */
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a,b)=>Math.min(b,Math.max(a,x)),mi=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);};
let seed=41;const r=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
const billede=new T.TextureLoader().loadAsync('/media/ferie/groent.webp?v=1').catch(()=>null);

export async function groent({R,scene,H,VIL,BAR,ISL,coast,coarse,U,fri,LAND}){
 const map=await billede;if(!map)return null;map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());
 const m=new T.MeshStandardMaterial({map,vertexColors:true,alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide,roughness:.62,envMapIntensity:.32});
 m.onBeforeCompile=q=>{q.uniforms.uT=U.uT;q.uniforms.uSu=U.uSun;q.uniforms.uSuC=U.uSunC;
  q.vertexShader='uniform float uT;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
{vec3 ip=instanceMatrix[3].xyz;float k=clamp(position.y/7.,0.,1.2);k*=k;float a=uT*.9+ip.x*.06+ip.z*.05;transformed.x+=(sin(a)*.20+sin(a*2.3+ip.x)*.06)*k;transformed.z+=cos(a*.8+1.)*.15*k;
 float f=step(.5,uv.y)*uv.x*uv.x+step(uv.y,.5)*step(uv.x,.5)*.35;transformed.y+=sin(uT*2.1+ip.x*.7+position.x*1.3+position.z*1.1)*.10*f;transformed.x+=sin(uT*1.7+ip.z+position.y*1.9)*.05*f;}
#endif`);
  q.fragmentShader='uniform vec3 uSu,uSuC;\n'+q.fragmentShader.replace('#include <alphatest_fragment>','{vec2 a=dFdx(vMapUv)*1024.,b=dFdy(vMapUv)*1024.;diffuseColor.a*=1.+.30*max(0.,.5*log2(max(max(dot(a,a),dot(b,b)),1.)));}\n#include <alphatest_fragment>')
   .replace('#include <opaque_fragment>','{float bl=1.-step(vMapUv.y,.25)*step(.5,vMapUv.x);vec3 s=normalize((viewMatrix*vec4(uSu,0.)).xyz);outgoingLight+=diffuseColor.rgb*vec3(1.22,1.30,.50)*uSuC*(max(0.,dot(-normal,s))*.62+.05)*bl;}\n#include <opaque_fragment>');};
 m.customProgramCacheKey=()=>'groent';

 /* ---------- ét blad som en buet strimmel med fold ---------- */
 const ny=()=>({p:[],n:[],u:[],c:[]}),geo=o=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(o.u,2));g.setAttribute('color',new T.Float32BufferAttribute(o.c,3));return g;};
 const tri=(o,...q)=>{for(const[p,n,u,c]of q){o.p.push(p.x,p.y,p.z);o.n.push(n.x,n.y,n.z);o.u.push(u[0],u[1]);o.c.push(c[0],c[1],c[2]);}};
 const PAL={u0:0,u1:.96,v:.75,h:.245},BAN={u0:.5,u1:1,v:.375,h:.122};
 const blad=(o,{top,az,e0,bend,len,w,ns,f0,f1,reg=PAL,c=[1,1,1],ao=1,mid})=>{const d=V(Math.cos(az),0,Math.sin(az)),b=V(-Math.sin(az),0,Math.cos(az)),P=[],q=top.clone();
  for(let i=0;i<=ns;i++){const s=i/ns,e=e0-bend*Math.pow(s,1.25),t=d.clone().multiplyScalar(Math.cos(e)).add(V(0,Math.sin(e),0)),n=V().crossVectors(b,t).negate(),f=mi(f0,f1,s),l=mi(.40,1,sm(0,.42,s))*ao,kol=[c[0]*l,c[1]*l,c[2]*l];if(n.y<0&&Math.abs(e)<1.5)n.negate();
   const sf=q.clone().sub(mid||top).add(V(0,.7,0)).normalize(),nn=k=>V().copy(n).multiplyScalar(Math.cos(f)).addScaledVector(b,-k*Math.sin(f)).multiplyScalar(.62).addScaledVector(sf,.42).normalize();
   P.push({m:[q.clone(),nn(0),[mi(reg.u0,reg.u1,s),reg.v],kol],e:[-1,1].map(k=>[q.clone().addScaledVector(b,k*w*Math.cos(f)).addScaledVector(n,w*Math.sin(f)),nn(k),[mi(reg.u0,reg.u1,s),reg.v+k*reg.h],kol])});q.addScaledVector(t,len/ns);}
  for(let i=0;i<ns;i++){const A=P[i],B=P[i+1];tri(o,A.m,B.m,B.e[1],A.m,B.e[1],A.e[1]);tri(o,A.m,B.e[0],B.m,A.m,A.e[0],B.e[0]);}};
 /* stamme med ringe */
 const stamme=(o,h,lean,ns,nr,r0=.15)=>{const C=t=>V(lean*(1-Math.pow(1-t,1.7)),mi(-.5,h,t),Math.sin(t*3.1)*.10*lean*.5),P=[];for(let i=0;i<=ns;i++){const t=Math.pow(i/ns,1.25),c=C(t),R1=r0*(1+.75*Math.exp(-t*11))*(1-.30*t),k=mi(1,.55,sm(.86,1,t))*mi(.72,1,sm(0,.12,t));P.push([...Array(nr+1).keys()].map(j=>{const a=j/nr*6.2832,n=V(Math.cos(a),.08,Math.sin(a));return[c.clone().addScaledVector(n,R1),n,[.5+.498*t,.25*j/nr],[k,k,k]];}));}
  for(let i=0;i<ns;i++)for(let j=0;j<nr;j++){const a=P[i][j],b=P[i+1][j],c=P[i+1][j+1],d=P[i][j+1];tri(o,a,b,c,a,c,d);}return C(1);};
 const kugle=(o,p,R1,c)=>{const g=new T.IcosahedronGeometry(R1,1),a=g.attributes.position;for(let i=0;i<a.count;i++){const q=V().fromBufferAttribute(a,i);tri(o,[q.clone().add(p),q.clone().normalize(),[.984,.984],c]);}};
 /* palme: fire former, hver i en fuld og en enkel udgave */
 const FORM=[{h:6.6,l:.7},{h:7.6,l:1.7},{h:5.9,l:3.1},{h:3.5,l:.3}];
 const palme=(f,fuld)=>{const o=ny();seed=100+f.h*10;const top=stamme(o,f.h,f.l,fuld?9:3,fuld?7:4),n=fuld?(coarse?17:21):10,ns=fuld?(coarse?5:6):3;
  for(let i=0;i<n;i++){const q=(i+.5)/n,g=q>.93&&f.h>5;blad(o,{top,az:i*2.39996+r()*.3,e0:mi(1.36,-.32,Math.pow(q,.82))+(r()-.5)*.18-(g?.7:0),bend:mi(.95,1.5,r())*(g?.5:1),len:mi(3.1,3.9,r())*(f.h<5?.86:1)*(g?.8:1),w:fuld?.98:1.12,ns,f0:mi(.55,-.15,q),f1:mi(-.25,-.95,q),ao:mi(1.08,.70,q),c:g?[1.9,1.12,.95]:[1,1,1],mid:top.clone().add(V(0,-.6,0))});}
  if(fuld&&f.h>5)for(let i=0;i<7;i++){const a=i*1.1+r();kugle(o,top.clone().add(V(Math.cos(a)*.24,-.22-r()*.2,Math.sin(a)*.24)),.125+r()*.03,r()<.5?[.95,1,.8]:[.62,.9,.35]);}
  return geo(o);};
 /* busk af bladkort med runde normaler, træ med samme bladkort, lave palmer og bananer */
 const kort=(o,p,n,s,mid,ao)=>{const z=n.clone().normalize(),x=V().crossVectors(V(0,1,0),z).normalize(),y=V().crossVectors(z,x),a=r()*6.283,X=x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a)),Y=y.clone().multiplyScalar(Math.cos(a)).addScaledVector(x,-Math.sin(a)),G=[];
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){const u=i-1,v=j-1,q=p.clone().addScaledVector(X,u*s/2).addScaledVector(Y,v*s/2).addScaledVector(z,-(u*u+v*v)*s*.13),k=ao*mi(.80,1.38,cl((q.y-mid.y)/s+.5,0,1));G.push([q,q.clone().sub(mid).add(V(0,s*.35,0)).normalize(),[(i/2)*.5,(j/2)*.5],[k,k,k]]);}
  for(let j=0;j<2;j++)for(let i=0;i<2;i++){const A=G[j*3+i],B=G[j*3+i+1],C=G[j*3+i+3],D=G[j*3+i+4];tri(o,A,B,D,A,D,C);}};
 const busk=(()=>{const o=ny();seed=5;for(let i=0;i<9;i++){const y=1-(i+.4)/9*1.02,a=i*2.4,q=Math.sqrt(Math.max(0,1-y*y)),n=V(Math.cos(a)*q,y,Math.sin(a)*q);kort(o,n.clone().multiply(V(.72,.62,.72)).add(V(0,.35,0)),n.clone().add(V(0,.25,0)),1.35+r()*.35,V(0,.1,0),1);}return geo(o);})();
 const trae=(()=>{const o=ny();seed=9;const t=stamme(o,3.4,.5,3,5,.17);for(let i=0;i<17;i++){const y=1-(i+.4)/17*1.55,a=i*2.4,q=Math.sqrt(Math.max(0,1-y*y)),n=V(Math.cos(a)*q,y,Math.sin(a)*q);kort(o,n.clone().multiply(V(1.75,1.15,1.75)).add(t).add(V(0,.75,0)),n.clone().add(V(0,.3,0)),2.1+r()*.6,t.clone().add(V(0,.2,0)),1);}return geo(o);})();
 const lav=(()=>{const o=ny();seed=13;const top=V(0,.05,0),n=coarse?8:10;for(let i=0;i<n;i++)blad(o,{top,az:i*2.39996,e0:mi(1.3,.45,i/n),bend:1.15+r()*.4,len:2.1+r()*.6,w:.62,ns:4,f0:.5,f1:-.5,ao:mi(1.1,.75,i/n)});return geo(o);})();
 const banan=(()=>{const o=ny();seed=17;for(let i=0;i<8;i++)blad(o,{top:V(0,.3+i*.07,0),az:i*2.39996,e0:mi(1.35,.6,i/8),bend:1.3+r()*.5,len:1.9+r()*.7,w:.34,ns:5,f0:.35,f1:-.35,reg:BAN,ao:mi(1.05,.75,i/8)});return geo(o);})();

 /* ---------- hvor de står ---------- */
 const PA=[],BU=[[],[],[],[]],proev=(n,f,ud)=>{let k=0,i=0;while(i<n&&k++<n*40){const[x,z]=f();if(ud(x,z,H(x,z)))i++;}};
 const skive=()=>{const a=r()*6.283,q=Math.sqrt(r())*84;return[Math.cos(a)*q,Math.sin(a)*q];},rand=()=>{const a=r()*6.283,q=coast(a)-6.5-r()*15;return[Math.cos(a)*q,Math.sin(a)*q];};
 const saet=(x,z,h,f,th,s)=>{const c=[x+Math.cos(-th)*FORM[f].l*s,z+Math.sin(-th)*FORM[f].l*s];if(fri(x,z,1)||fri(c[0],c[1],f===3?2.2:3.0))return false;PA.push({x,z,h,f,th,s,sy:s*(.88+hs(z,2)*.34)});return true;};
 seed=77;const n1=coarse?230:360;
 proev(n1*.42|0,rand,(x,z,h)=>{if(h<.95)return false;const a=Math.atan2(z,x),d=coast(a)-Math.hypot(x,z),q=r();return saet(x,z,h,d<12&&q<.5?2:q<.72?1:q<.9?0:3,-(a+(r()-.5)*1.5),.78+r()*.42);});
 proev(n1,skive,(x,z,h)=>h>1.6&&saet(x,z,h,r()<.45?0:r()<.8?1:3,r()*6.283,.80+r()*.55));
 for(const[ix,iz,R1]of ISL)proev(R1*1.5|0,()=>{const a=r()*6.283,q=Math.sqrt(r())*R1*.8;return[ix+Math.cos(a)*q,iz+Math.sin(a)*q];},(x,z,h)=>h>.9&&saet(x,z,h,r()<.6?1:2,-(Math.atan2(z-iz,x-ix)+(r()-.5)),.7+r()*.35));
 proev(coarse?560:940,skive,(x,z,h)=>{const q=r(),t=q<.50?0:q<.68?1:q<.90?2:3;if(h<1.9||fri(x,z,t===1?3.8:3.0))return false;BU[t].push([x,h,z]);return true;});
 proev(coarse?120:200,rand,(x,z,h)=>{const t=r()<.55?2:r()<.6?3:0;if(h<1.25||fri(x,z,t?1.9:2.4))return false;BU[t].push([x,h-.05,z,.55+r()*.35]);return true;});

 /* bakken bag strandvillaerne */
 for(const v of VIL)if(v.k==='s')proev(coarse?46:80,()=>{const l=V((r()-.5)*40,0,-10.5-r()*24).applyQuaternion(v.q);return[v.x+l.x,v.z+l.z];},(x,z,h)=>{const t=r()<.5?0:r()<.45?2:r()<.6?3:1;if(h<1.2||fri(x,z,t===1?3.4:t?1.7:2.2))return false;BU[t].push([x,h-.05,z,.7+r()*.35]);return true;});
 proev(coarse?60:100,()=>{const l=V((r()-.5)*44,0,-6.6-r()*26).applyQuaternion(BAR.q);return[BAR.x+l.x,BAR.z+l.z];},(x,z,h)=>{const t=r()<.5?0:r()<.45?2:r()<.6?3:1;if(h<1.0||fri(x,z,t===1?2.6:t?.9:1.6))return false;BU[t].push([x,h-.05,z,.7+r()*.35]);return true;});
 const q=new T.Quaternion(),e=new T.Euler(),M=new T.Matrix4(),c=new T.Color(),p=V(),s3=V(),ny2=(g,n)=>{const i=new T.InstancedMesh(g,m,n);i.castShadow=i.receiveShadow=true;i.frustumCulled=false;i.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);scene.add(i);LAND.push(i);return i;};
 [busk,trae,lav,banan].forEach((g,t)=>{const L=BU[t],i=ny2(g,L.length);L.forEach((o,k)=>{const a=hs(o[0],o[2]),s=(o[3]||1)*[1.25+a*1.35,.8+a*.6,.75+a*.65,.85+a*.6][t];e.set((hs(o[2],k)-.5)*.2,a*39,0);i.setMatrixAt(k,M.compose(p.set(o[0],o[1]-.08,o[2]),q.setFromEuler(e),s3.set(s,s*(.85+hs(k,o[0])*.4),s)));const b=hs(k,4),l=.80+hs(o[0],k)*.42;i.setColorAt(k,c.setRGB(l*(.85+b*.35),l,l*(.78+b*.2)));});});
 const G=FORM.map((f,k)=>{const L=PA.filter(o=>o.f===k);return{L,fuld:ny2(palme(f,true),L.length),enkel:ny2(palme(f,false),L.length)};});let her=null;
 /* fulde palmer tæt på, enkle længere væk */
 function taet(x,z,R1){const n=x+','+z;if(n===her)return;her=n;for(const g of G){let a=0,b=0;for(const o of g.L){const nr=Math.hypot(o.x-x,o.z-z)<R1,i=nr?g.fuld:g.enkel,k=nr?a++:b++;e.set((hs(o.x,9)-.5)*.07,o.th,(hs(o.z,9)-.5)*.07);i.setMatrixAt(k,M.compose(p.set(o.x,o.h,o.z),q.setFromEuler(e),s3.set(o.s,o.sy,o.s)));const l=.86+hs(o.x,o.z)*.32,b2=hs(o.z,o.x);i.setColorAt(k,c.setRGB(l*(.88+b2*.30),l,l*(.82+b2*.2)));}g.fuld.count=a;g.enkel.count=b;for(const i of[g.fuld,g.enkel]){i.instanceMatrix.needsUpdate=true;i.instanceColor.needsUpdate=true;}}}
 return{taet,PA};
}
