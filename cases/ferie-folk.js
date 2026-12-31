/* Solvig: gæster og personale på stranden. De sidder i baren, soler sig, går langs vandet, bygger sandslot og samles om bålet om aftenen.
   Figurerne kommer fra gaester.js. Kommer man tæt på, kigger de op, og trykker man på dem, vinker de. */
import * as T from 'three';
import {hent,gaest,gang,SKRIDT,STILLING,haandpkt} from '/cases/gaester.js?v=1';
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,kl=(x,a,b)=>Math.min(b,Math.max(a,x)),mi=(a,b,t)=>a+(b-a)*t;
export async function folk({scene,R,cam,H,BAR,ST,S,coarse,still}){
 const navne=['malik','anna','tjener','bella','oskar','noor','maja','sofie','emil'],F={};(await Promise.all(navne.map(hent))).forEach((g,i)=>{F[navne[i]]=g;g.scene.traverse(o=>{if(o.isMesh){const m=o.material;m.envMapIntensity=.42;m.roughness=m.name==='toej'?.92:.60;}});});
 const rod=new T.Group(),L=new T.Group();L.position.set(BAR.x,BAR.y,BAR.z);L.quaternion.copy(BAR.q);rod.add(L);
 const jord=(x,z)=>{const p=V(x,0,z).applyQuaternion(BAR.q);return H(BAR.x+p.x,BAR.z+p.z)-BAR.y;},alle=[],v=V(0,0,0),w=V(0,0,0);
 /* sæt en gæst et sted. hvor: 1 dag + 2 solnedgang + 4 nat. ser: hvem eller hvad den kigger på */
 const ny=(n,st,x,y,z,ry,{hvor=7,ser=null,farve=null,til=L,skygge=true,rolig=1}={})=>{const o=gaest(F[n],{stilling:st,farve,still,skygge,rolig,fase:alle.length*1.9+.7}),h=new T.Group();h.position.set(x,y,z);h.rotation.y=ry;h.add(o.rod);til.add(h);const a={o,h,hvor,ser,n};alle.push(a);return a;};
 const mat=(c,r=.8)=>S({color:c,roughness:r}),til=(g,m,x,y,z,p=L)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q;};
 const TING=[];/* ting, der hører til et tidspunkt */
 /* ---------- baren ---------- */
 const bt=ny('tjener','bar_bag',.55,0,-1.95,0),m1=ny('malik','bar',-1,-.07,.12,PI),a1=ny('anna','bar2',0,-.07,.12,PI);
 m1.ser=a1;a1.ser=m1;bt.ser=a1;
 const glas=(x,z,c,p=L,y=1.09)=>{const g=til(new T.CylinderGeometry(.036,.030,.13,12),new T.MeshStandardMaterial({color:c,roughness:.12,envMapIntensity:1.2}),x,y+.065,z,p);const s=til(new T.CylinderGeometry(.003,.003,.17,5),mat(0xffffff),x+.012,y+.13,z,p);s.rotation.z=-.22;return g;};
 glas(-.86,-.56,0xe8743b);glas(.17,-.56,0x7dc3a0);
 /* ---------- solsengene tæt på baren ---------- */
 const seng=(i,side,n,st,o={})=>{const M=ST&&ST.senge&&ST.senge[i];if(!M)return null;const h=new T.Group();h.applyMatrix4(M);rod.add(h);const a=ny(n,st,side*.92,-.455,0,0,{hvor:1,til:h,...o});a.g=h;return a;};
 const b1=seng(2,-1,'bella','sol'),o1=seng(2,1,'oskar','sol2');if(b1&&o1){b1.ser=o1;}
 if(!coarse){seng(0,1,'maja','sol',{});}
 /* ---------- sandslottet ---------- */
 {const x=-3.5,z=13.2,g=new T.Group();g.position.set(x,jord(x,z),z);L.add(g);TING.push([g,1]);const sm=mat(0xd8bd8a,1),kg=(r0,r1,h,X,Y,Z)=>{const c=til(new T.CylinderGeometry(r1,r0,h,18),sm,X,Y,Z,g);return c;};
  const hoej=til(new T.SphereGeometry(.46,24,10,0,6.3,0,PI/2),sm,0,-.02,0,g);hoej.scale.y=.34;for(const[X,Z,s]of[[-.20,-.12,1],[.20,-.12,1],[-.20,.16,.9],[.20,.16,.9],[0,.02,1.35]]){kg(.082*s,.066*s,.17*s,X,.13+.085*s,Z);for(let i=0;i<6;i++){const a=i/6*PI*2,b=til(new T.BoxGeometry(.026,.030,.026),sm,X+Math.cos(a)*.056*s,.13+.17*s+.012,Z+Math.sin(a)*.056*s,g);b.rotation.y=-a;}}
  const st=til(new T.CylinderGeometry(.004,.004,.22,5),mat(0x8a5a34),0,.46,.02,g),fl=til(new T.BoxGeometry(.10,.06,.004),mat(0xe2603f),.05,.54,.02,g);
  const sp=til(new T.CylinderGeometry(.082,.062,.15,18,1,true),new T.MeshStandardMaterial({color:0x1c7f8c,side:2,roughness:.5}),.52,.075,.22,g);sp.rotation.z=.12;const hk=til(new T.TorusGeometry(.078,.006,6,18,PI),mat(0xffffff,.5),.52,.15,.22,g);hk.rotation.x=.5;
  const n=ny('noor','knael',x-.02,jord(x,z+.62)-.205,z+.62,PI,{hvor:1,ser:g}),p=ny('maja','haender',x-1.15,jord(x-1.15,z+.1),z+.1,1.2,{hvor:1,ser:n,farve:'#ffd9c4'});}
 /* ---------- om bålet, når solen går ned ---------- */
 {const B=V(0,jord(0,9.6),9.6),sid=(n,b,st,o={})=>{const x=Math.sin(b)*2.22,z=9.6+Math.cos(b)*2.22;return ny(n,st,x,jord(x,z)*.5+B.y*.5-.435,z,b+PI,{hvor:6,...o});};
  const p=[sid('sofie',1.25,'sid',{hvor:7}),sid('emil',.90,'sid_frem',{hvor:7}),sid('maja',-.92,'sid_frem',{farve:'#ffe3d2'}),sid('noor',-1.24,'sid')];if(!coarse)p.push(sid('malik',PI-.27,'sid_frem',{farve:'#cfd8dc'}));p[0].ser=p[1];p[1].ser=p[0];p[2].ser=p[3];p[3].ser=p[2];for(const q of p)if(q.n==='noor')q.h.position.y+=.19;}
 /* ---------- et par, der går tur mellem baren og vandet ---------- */
 const LGD=15,RD=.60,OM=2*(2*LGD)+2*PI*RD,vej=(s,ud)=>{s=((s%OM)+OM)%OM;const Z=5.62;if(s<2*LGD)return ud.set(-LGD+s,Z+RD,PI/2);s-=2*LGD;if(s<PI*RD){const a=s/RD;return ud.set(LGD+Math.sin(a)*RD,Z+Math.cos(a)*RD,PI/2+a);}s-=PI*RD;if(s<2*LGD)return ud.set(LGD-s,Z-RD,-PI/2);s-=2*LGD;const a=s/RD;return ud.set(-LGD-Math.sin(a)*RD,Z-Math.cos(a)*RD,-PI/2+a);};
 const gaar=[ny('malik',gang(0),0,0,0,0,{farve:'#ffe9c9',skygge:false,hvor:3}),ny('anna',gang(0),0,0,0,0,{farve:'#ffb7a0',skygge:false,hvor:3})];gaar[0].side=.31;gaar[1].side=-.31;gaar[0].ser=gaar[1];gaar[1].ser=gaar[0];
 /* bløde skygger under dem, der bevæger sig */
 const sk=new T.MeshBasicMaterial({color:0x2a2010,transparent:true,opacity:.34,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.45,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c);})()});for(const a of gaar){const q=new T.Mesh(new T.PlaneGeometry(.95,.70),sk);q.rotation.x=-PI/2;q.renderOrder=3;L.add(q);a.sk=q;}
 /* ---------- på paddleboard i lagunen ---------- */
 const SU=new T.Group();rod.add(SU);{const g=new T.CapsuleGeometry(.37,2.35,6,18);g.scale(1,1,.16);g.rotateX(PI/2);const b=til(g,mat(0xf7f3e6,.45),0,.055,0,SU);const s=new T.Mesh(new T.BoxGeometry(.09,.004,2.7),mat(0xe4633f,.5));s.position.y=.118;SU.add(s);const m=new T.Mesh(new T.BoxGeometry(.50,.004,1.0),mat(0x1c7f8c,.9));m.position.set(0,.119,-.1);SU.add(m);b.castShadow=false;}
 const su=ny('oskar','sup',0,.115,-.12,0,{til:SU,skygge:false,rolig:1.4,hvor:3}),pa=new T.Group();{const m=mat(0x23292d,.5),s=new T.Mesh(new T.CylinderGeometry(.0145,.0145,1.72,8),m);s.position.y=-.80;pa.add(s);const g=new T.Mesh(new T.SphereGeometry(1,14,10),mat(0xf2b63c,.5));g.scale.set(.105,.21,.016);g.position.y=-1.80;pa.add(g);const h=new T.Mesh(new T.CapsuleGeometry(.018,.08,4,8),m);h.rotation.z=PI/2;h.position.y=.07;pa.add(h);}SU.add(pa);
 for(const a of alle)a.h.traverse(o=>{o.matrixAutoUpdate=true;});
 let nat=-1,synlig=true,flyt=false;const op=V(0,1,0),q0=new T.Quaternion(),f3=V(0,0,0);
 const tid=n=>{const k=n>.62?4:n>.14?2:1;if(k===nat)return false;nat=k;for(const a of alle)a.h.visible=!!(a.hvor&k);for(const[g,h]of TING)g.visible=!!(h&k);SU.visible=k<4;for(const a of gaar)a.sk.visible=k<4;return true;};
 const pkt=(o,ud)=>{if(!o)return null;if(o.o)return o.o.B.hoved.getWorldPosition(ud);return o.getWorldPosition(ud);};
 tid(0);await R.compileAsync(rod,cam,scene).catch(()=>{});scene.add(rod);
 const api={rod,alle,su:SU,vis:o=>{synlig=o;rod.visible=o;},tid,
  /* t sekunder, n nat 0-1. Kun dem, der er tæt nok på, får bevægelse */
  liv(t,dt,n){const sk=tid(n);if(!synlig)return sk;const cp=cam.position,dB=Math.hypot(cp.x-BAR.x,cp.z-BAR.z);rod.visible=dB<150;if(!rod.visible)return sk;
   /* gåturen */
   if(gaar[0].h.visible){const s=still?9:t*1.02;for(const a of gaar){vej(s,v);const x=v.x,z=v.y,r=v.z;f3.set(x+Math.cos(r)*a.side,0,z-Math.sin(r)*a.side);const y=jord(f3.x,f3.z);a.h.position.set(f3.x,y,f3.z);a.h.rotation.y=r;a.sk.position.set(f3.x-.10,y+.035,f3.z-.05);a.f=s/SKRIDT*2*PI+(a.side<0?.7:0);}}
   /* paddleboardet */
   if(SU.visible){const u=still?1:t*.045,x=Math.cos(u)*12,z=28+Math.sin(u)*4.5,dx=-Math.sin(u)*12,dz=Math.cos(u)*4.5;v.set(x,0,z).applyQuaternion(BAR.q);SU.position.set(BAR.x+v.x,-.015+Math.sin(t*1.3)*.02,BAR.z+v.z);SU.rotation.set(Math.sin(t*1.1)*.018,BAR.ry+Math.atan2(dx,dz),Math.sin(t*.9+1)*.03);}
   let naer=null,nd=5.2;for(const a of alle){if(!a.h.visible)continue;a.h.getWorldPosition(w);a.d=w.distanceTo(cp);if(a.d<nd&&a!==su){nd=a.d;naer=a;}}
   for(const a of alle){if(!a.h.visible||a.d>(coarse?38:70))continue;let P=null;if(a.f!==undefined)a.o.saet(gang(a.f),0);if(a===su){const s=Math.sin(t*1.5),p=STILLING.sup;a.o.saet({...p,b:[p.b[0]+5*s,p.b[1]+7*s,p.b[2]],r:[p.r[0]+4*s,p.r[1],0],aV:[p.aV[0]+9*s,p.aV[1],p.aV[2]],aH:[p.aH[0]+20*s,p.aH[1],p.aH[2]],eV:p.eV-8*s,eH:p.eH-6*s},0);}
    a.o.trin(t,dt,a===naer?cp:pkt(a.ser,w));}
   if(SU.visible){SU.updateMatrixWorld(true);haandpkt(su.o,'V',v);haandpkt(su.o,'H',w);SU.worldToLocal(v);SU.worldToLocal(w);f3.copy(v).sub(w).normalize();pa.position.copy(v);pa.quaternion.setFromUnitVectors(op,f3);}
   return sk;},
  /* tryk på en gæst: den vinker. Giver true, hvis nogen blev ramt */
  tryk(x,y){if(!synlig||!rod.visible)return false;let b=null,bd=1e9;for(const a of alle){if(!a.h.visible||a.d>22)continue;a.o.B.bryst.getWorldPosition(w).project(cam);if(w.z>1)continue;const X=(w.x+1)/2*innerWidth,Y=(1-w.y)/2*innerHeight,r=kl(innerHeight*.42/a.d/Math.tan(cam.fov*PI/360)*.9,16,170),d=Math.hypot((X-x)*1.5,Y-y);if(d<r&&a.d<bd){bd=a.d;b=a;}}if(!b)return false;b.o.vink();return true;}};
 return api;
}
