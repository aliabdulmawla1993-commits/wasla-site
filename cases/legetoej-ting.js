/* Klodsen: legetøjet som 3D-modeller. Modellerne er bygget i tools/legetoej og pakket sammen, så de fylder lidt.
   pak(): henter en pakke. studie(): den lyse baggrund, hvor man kan dreje en vare eller bygge sin egen model. */
import * as T from 'three';
import * as BAGT from '/cases/bolig-3d-model.js?v=2';
const MT={farve:{roughness:.5},blank:{roughness:.1},blank2:{roughness:.24},eg:{roughness:.55,tx:'eg'},boucle:{roughness:1,tx:'boucle',nt:1.2},linned:{roughness:.95,tx:'linned',nt:.6},metal:{roughness:.3,metalness:1},metal2:{roughness:.32,metalness:.55}};
const MAT=new Map();
export function mat(n){if(!MAT.has(n)){const{tx,nt,...d}=MT[n]||MT.farve,m=new T.MeshStandardMaterial({...d,vertexColors:true});if(tx){m.map=BAGT.tex(tx);if(nt){m.normalMap=BAGT.tex(tx+'-n',false);m.normalScale.set(nt,nt);}}MAT.set(n,m);}return MAT.get(n);}
export const materialer=()=>[...MAT.values()];
export async function pak(url){
 const b=await(await fetch(url)).arrayBuffer(),u='DecompressionStream' in window?new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):BAGT._gz(b);
 const hl=new DataView(u.buffer,u.byteOffset).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(u.subarray(4,4+hl))),o=u.byteOffset+4+hl,GEM=new Map();
 function form(n){if(GEM.has(n))return GEM.get(n);const h=J[n],e=[0,1,2].map(i=>(h.hi[i]-h.lo[i])/65535),L=h.dele.map(d=>{const g=new T.BufferGeometry(),q=new Uint16Array(u.buffer,o+d.p,d.nv*3),P=new Float32Array(d.nv*3),c=new Uint8Array(u.buffer,o+d.c,d.nv*4),C=new Float32Array(d.nv*3);
   for(let i=0;i<d.nv;i++)for(let k=0;k<3;k++){P[i*3+k]=h.lo[k]+q[i*3+k]*e[k];const v=c[i*4+k]/255;C[i*3+k]=v*v*1.2;}
   g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(u.buffer,o+d.n,d.nv*4),4,true));g.setAttribute('color',new T.BufferAttribute(C,3));if(d.u!=null)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(u.buffer.slice(o+d.u,o+d.u+d.nv*8)),2));
   g.setIndex(new T.BufferAttribute(d.nv<65536?new Uint16Array(u.buffer,o+d.i,d.ni):new Uint32Array(u.buffer.slice(o+d.i,o+d.i+d.ni*4)),1));return[g,d.m];});GEM.set(n,L);return L;}
 return{har:n=>!!J[n],maal:n=>[J[n].lo,J[n].hi],form,lav(n){const G=new T.Group();for(const[g,m]of form(n)){const q=new T.Mesh(g,mat(m));q.castShadow=q.receiveShadow=true;G.add(q);}return G;}};}

/* lyst studie med én lampe og blød skygge */
export function studie(R){
 const S=new T.Scene();S.background=new T.Color(0xf4ecdf);const e=new T.Scene();e.background=new T.Color(.62,.66,.72);
 const l=(x,y,z,w,h,i,c=0xffffff)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m);};
 l(-4,5,3,4,3,7);l(5,3,2,3,4,3.2,0xfff0dd);l(0,1,-6,8,3,2.2);l(0,-4,0,12,12,.55,0xffe9d0);const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(e,.03).texture;pm.dispose();
 const sol=new T.DirectionalLight(0xfff2e0,1.9);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=5;sol.shadow.bias=-.0005;sol.shadow.normalBias=.001;S.add(sol,sol.target);
 const gulv=new T.Mesh(new T.PlaneGeometry(40,40).rotateX(-Math.PI/2),new T.ShadowMaterial({opacity:.26}));gulv.receiveShadow=true;S.add(gulv);
 const lys=(c,r)=>{const h=r*1.5;Object.assign(sol.shadow.camera,{left:-h,right:h,top:h,bottom:-h,near:.01,far:12});sol.shadow.camera.updateProjectionMatrix();sol.target.position.copy(c);sol.position.copy(c).add(new T.Vector3(-1.0,3.6,1.9));};
 return{S,lys,gulv,sol};}
