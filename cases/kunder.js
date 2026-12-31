/* Kunder i butikkerne: de kigger på varerne, leger, venter og går forbi ude på gaden. Figurerne kommer fra gaester.js.
   Kommer man tæt på, kigger de op, og trykker man på dem, vinker de. */
import * as T from 'three';
import {hent,gaest,gang,SKRIDT,haandpkt} from '/cases/gaester.js?v=1';
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,kl=(x,a,b)=>Math.min(b,Math.max(a,x));
/* liste: {n figur, st stilling, x,z,y,ry, farve, ser:[x,y,z], ting, skygge, gaar:[[x,z],[x,z]], fart, moerk} */
export async function kunder({scene,R,cam,liste,block,still,env=.9,skaler=1}){
 const navne=[...new Set(liste.map(q=>q.n))],F={};(await Promise.all(navne.map(hent))).forEach((g,i)=>{F[navne[i]]=g;});
 const rod=new T.Group(),alle=[],v=V(0,0,0),w=V(0,0,0);
 const sk=new T.MeshBasicMaterial({color:0,transparent:true,opacity:.42,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.45,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c);})()});
 for(const q of liste){const o=gaest(F[q.n],{stilling:q.gaar?gang(0):q.st,farve:q.farve,still,skygge:false,fase:alle.length*2.3+1,rolig:q.rolig??1}),h=new T.Group(),a={o,h,q,d:9};o.rod.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.envMapIntensity=env;m.material.roughness=m.material.name==='toej'?.93:.60;if(q.moerk)m.material.color.multiplyScalar(q.moerk);m.receiveShadow=true;}});
  h.position.set(q.x||0,q.y||0,q.z||0);h.rotation.y=q.ry||0;h.scale.setScalar(skaler);h.add(o.rod);rod.add(h);alle.push(a);
  if(q.skygge!==false){const s=new T.Mesh(new T.PlaneGeometry(.92,.80),sk);s.rotation.x=-PI/2;s.position.set(q.x||0,(q.gulv||0)+.012,q.z||0);s.renderOrder=2;rod.add(s);a.sk=s;}
  if(block&&!q.gaar&&q.fri!==true)block(q.x,q.z,.52,.52);
  if(q.ting==='telefon'){const m=new T.Mesh(new T.BoxGeometry(.074,.150,.009),new T.MeshStandardMaterial({color:0x15181c,roughness:.3})),s=new T.Mesh(new T.PlaneGeometry(.066,.138),new T.MeshBasicMaterial({color:0xbfd8ff}));s.position.z=-.0052;s.rotation.y=PI;m.add(s);h.add(m);a.ting=['telefon',m];}
  if(q.ting==='pose'){const g=new T.Group(),m=new T.Mesh(new T.BoxGeometry(.30,.36,.13),new T.MeshStandardMaterial({color:q.posef||0xf4efe2,roughness:.85}));m.position.y=-.36;g.add(m);for(const s of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.075,.005,6,16,PI),new T.MeshStandardMaterial({color:0x6b4a2c,roughness:.8}));r.scale.y=2.2;r.position.set(0,-.182,s*.045);g.add(r);}h.add(g);a.ting=['pose',g];}
 }
 await R.compileAsync(rod,cam,scene).catch(()=>{});scene.add(rod);
 return{rod,alle,
  trin(t,dt){const cp=cam.position;let naer=null,nd=3.6;for(const a of alle){a.h.getWorldPosition(w);a.d=Math.hypot(w.x-cp.x,w.z-cp.z);if(a.d<nd&&!a.q.gaar){nd=a.d;naer=a;}}
   for(const a of alle){const q=a.q;if(q.gaar){const[A,B]=q.gaar,L=Math.hypot(B[0]-A[0],B[1]-A[1]),s=still?q.start*L:((t*(q.fart||1.1)+q.start*L)%(L+(q.pause||0))),u=Math.min(1,s/L);a.h.visible=s<L;a.h.position.set(A[0]+(B[0]-A[0])*u,q.y||0,A[1]+(B[1]-A[1])*u);a.h.rotation.y=Math.atan2(B[0]-A[0],B[1]-A[1]);if(a.sk){a.sk.visible=a.h.visible;a.sk.position.x=a.h.position.x;a.sk.position.z=a.h.position.z;}a.o.saet(gang(s/SKRIDT*2*PI,q.skridt||1),0);}
    if(!a.h.visible||a.d>20)continue;const ser=a===naer?cp:q.ser?v.set(...q.ser):null;a.o.trin(t,dt,ser&&(w.copy(ser),w));
    if(a.ting){a.h.updateMatrixWorld(true);haandpkt(a.o,'H',v);a.h.worldToLocal(v);const m=a.ting[1];if(a.ting[0]==='telefon'){m.position.set(v.x-.012,v.y+.055,v.z+.012);a.o.B.hoved.getWorldPosition(w);a.h.worldToLocal(w);m.lookAt(a.h.localToWorld(w.set(w.x,w.y+.09,w.z+.08)));m.rotateY(PI);}else m.position.copy(v);}}},
  tryk(x,y,maks=9){let b=null,bd=1e9;for(const a of alle){if(!a.h.visible||a.q.gaar||a.d>maks)continue;a.o.B.bryst.getWorldPosition(w).project(cam);if(w.z>1)continue;const X=(w.x+1)/2*innerWidth,Y=(1-w.y)/2*innerHeight,r=kl(innerHeight*.30/Math.max(.6,a.d)/Math.tan(cam.fov*PI/360)*.55,14,120),d=Math.hypot((X-x)*1.7,Y-y);if(d<r&&a.d<bd){bd=a.d;b=a;}}if(!b)return false;b.o.vink();return true;}};
}
