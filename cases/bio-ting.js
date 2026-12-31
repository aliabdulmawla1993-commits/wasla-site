/* Popcorn, sodavand og nachos til armlænet. Modellerne er bygget i tools/bio/ting_s.py */
import * as T from 'three';
import * as BAGT from '/cases/bolig-3d-model.js?v=2';
export async function hentTing(SAL){
 const b=await(await fetch('/media/bio/ting.bin?v=1')).arrayBuffer(),u='DecompressionStream' in window?new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):BAGT._gz(b);
 const hl=new DataView(u.buffer,u.byteOffset).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(u.subarray(4,4+hl))),o=u.byteOffset+4+hl;
 /* lyset er det, der når pladsen: filmen forfra og salens lamper ovenfra */
 const uL={value:[new T.Vector3(.1,.1,.1),new T.Vector3(.1,.1,.1)]},mat=new Map();
 const lav=n=>{if(!mat.has(n)){const m=new T.ShaderMaterial({uniforms:{uSky:SAL.U.uSky,uSun:SAL.U.uSun,uLamp:SAL.U.uLamp,uF:{value:uL.value[0]},uO:{value:uL.value[1]},uG:{value:n==='laag'?.5:n==='popcorn'?.0:.12}},vertexColors:true,side:T.DoubleSide,vertexShader:'varying vec3 vN,vC,vV;varying float vY;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vC=color;vV=cameraPosition-w.xyz;vY=position.y;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:`varying vec3 vN,vC,vV;varying float vY;uniform vec3 uSky,uSun,uLamp,uF,uO;uniform float uG;void main(){vec3 n=normalize(vN),v=normalize(vV);if(dot(n,v)<0.)n=-n;float f=max(-n.z,0.),t=max(n.y,0.);vec3 q=uF*(.46+.80*f)+uO*(.30+.95*t);vec3 l=(q.r*uSky+q.g*uSun+q.b*uLamp)*1.9;vec3 h=normalize(v+vec3(0.,.3,-1.));vec3 c=vC*l*(.62+.38*smoothstep(0.,.09,vY));c+=(q.g*uSun+q.b*uLamp+q.r*uSky*.4)*(uG*pow(max(dot(n,h),0.),38.)+.04*pow(1.-abs(dot(n,v)),4.));gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`});mat.set(n,m);}return mat.get(n);};
 const f=n=>{const h=J[n],e=[0,1,2].map(i=>(h.hi[i]-h.lo[i])/65535),G=new T.Group();for(const d of h.dele){const g=new T.BufferGeometry(),q=new Uint16Array(u.buffer.slice(o+d.p,o+d.p+d.nv*6)),P=new Float32Array(d.nv*3),c=new Uint8Array(u.buffer.slice(o+d.c,o+d.c+d.nv*4)),C=new Float32Array(d.nv*3);for(let i=0;i<d.nv;i++)for(let k=0;k<3;k++){P[i*3+k]=h.lo[k]+q[i*3+k]*e[k];const v=c[i*4+k]/255;C[i*3+k]=v*v*1.2;}
   g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(u.buffer.slice(o+d.n,o+d.n+d.nv*4)),4,true));g.setAttribute('color',new T.BufferAttribute(C,3));g.setIndex(new T.BufferAttribute(new Uint16Array(u.buffer.slice(o+d.i,o+d.i+d.ni*2)),1));G.add(new T.Mesh(g,lav(d.m)));}return G;};
 f.lys=(a,b)=>{uL.value[0].set(...a);uL.value[1].set(...b);};return f;}
