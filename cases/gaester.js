/* Waslas egne gæster og medarbejdere: mennesker med knogler, der sidder, ligger, går, bader og vinker.
   Figurerne er bygget i tools/figur/gaest.py og ligger i /media/gaester. Stillingerne er vinkler i grader og kan blandes. */
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
const G=Math.PI/180,kl=(x,a,b)=>Math.min(b,Math.max(a,x)),mi=(a,b,t)=>a+(b-a)*t,sin=Math.sin,cos=Math.cos,V=(x,y,z)=>new T.Vector3(x,y,z),lager={};
export const V_='2';
const ld=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
/* hent en figur (kun én gang pr. navn) */
export const hent=n=>lager[n]||(lager[n]=new Promise((k,f)=>ld.load(`/media/gaester/${n}.glb?v=${V_}`,k,undefined,f)));
/* h hofter, r ryg, b bryst, n hals, o hoved: [nik, drej, hæld]. aV/aH arm: [frem, ud, drej (minus er ind mod kroppen)]. eV/eH albue. kV/kH hånd. lV/lH lår: [frem, ud, drej]. fV/fH knæ. tV/tH fod. y løft, V = figurens venstre */
const NUL={h:[0,0,0],r:[0,0,0],b:[0,0,0],n:[0,0,0],o:[0,0,0],aV:[0,7,0],aH:[0,7,0],eV:12,eH:12,kV:[0,0,0],kH:[0,0,0],lV:[0,2,4],lH:[0,2,4],fV:2,fH:2,tV:0,tH:0,y:0};
const st=o=>({...NUL,...o});
export const STILLING={
 staa:st({h:[0,6,2.5],r:[0,-3,-2],b:[0,-3,-2],o:[0,4,1],lV:[-2,1,4],fV:0,lH:[7,5,14],fH:14,tH:-6,aV:[-2,8,-14],aH:[8,9,-20],eV:14,eH:26,y:-.004}),
 haender:st({h:[0,-6,-2.5],r:[0,3,2],b:[2,3,2],lH:[-2,1,4],fH:0,lV:[7,5,14],fV:14,tV:-6,aV:[-26,40,-62],aH:[-26,40,-62],eV:96,eH:96,kV:[0,0,0],y:-.004}),
 snak:st({h:[0,8,2],r:[2,-4,-2],b:[3,-5,-1],o:[2,8,-3],lV:[-2,2,6],lH:[6,4,12],fH:12,tH:-6,aV:[-3,8,-12],aH:[30,12,-16],eV:18,eH:82,kH:[-18,0,10]}),
 /* kigger på tøj på et stativ: den ene hånd holder bøjlen, den anden mærker på stoffet */
 kigger:st({h:[2,6,2],r:[3,-3,-1],b:[5,-4,-2],n:[6,0,0],o:[10,8,2],lV:[-3,3,6],lH:[7,4,12],fH:12,tH:-5,aV:[46,10,-22],aH:[60,12,-10],eV:46,eH:44,kH:[0,0,0]}),
 /* står med telefonen */
 telefon:st({h:[0,-5,-2.5],r:[2,3,1],b:[5,2,1],n:[8,0,0],o:[14,4,0],lH:[-2,2,5],fH:0,lV:[7,4,12],fV:12,tV:-5,aV:[-3,8,-14],aH:[24,6,-34],eV:18,eH:100,kH:[-10,0,0]}),
 /* leger ved et bord eller på gulvet, stående og bøjet lidt frem */
 leger:st({h:[8,0,0],r:[10,0,0],b:[12,0,0],n:[4,0,0],o:[10,0,0],lV:[2,4,6],lH:[14,4,8],fV:4,fH:22,tH:-8,aV:[50,12,-22],aH:[56,10,-18],eV:44,eH:36}),
 vink:st({h:[0,0,1.5],b:[-2,0,-4],o:[-3,0,4],lH:[4,4,10],fH:8,tH:-4,aV:[-2,9,0],aH:[8,128,30],eV:14,eH:34}),
 /* bag disken: hænderne arbejder nede på bordpladen */
 bar_bag:st({h:[3,4,1],r:[4,-2,-1],b:[7,-2,0],n:[4,0,0],o:[4,0,0],lV:[0,3,6],lH:[4,4,8],fV:2,fH:8,tH:-4,aV:[34,10,-24],aH:[40,14,-30],eV:62,eH:52,kV:[-10,0,0],kH:[-14,0,0]}),
 /* ved bålet: underarmene hviler på lårene */
 sid_tlf:st({h:[-16,0,0],r:[8,0,0],b:[10,0,0],n:[14,0,0],o:[16,0,0],lV:[74,8,2],lH:[74,8,2],fV:80,fH:72,tH:6,aV:[34,8,-46],aH:[36,7,-46],eV:80,eH:84,kH:[-14,0,0],kV:[-14,0,0]}),
 sid_frem:st({h:[6,0,0],r:[14,0,0],b:[14,0,0],n:[-10,0,0],o:[-8,0,0],lV:[88,10,2],lH:[88,10,2],fV:84,fH:92,tV:6,aV:[62,10,-22],aH:[58,8,-26],eV:58,eH:64}),
 sid:st({h:[-6,0,0],r:[6,0,0],b:[8,0,0],n:[-4,0,0],lV:[84,7,2],lH:[84,7,2],fV:88,fH:88,aV:[30,8,-8],aH:[30,8,-8],eV:42,eH:42}),
 /* på barstol: fødderne på bøjlen, den ene underarm på disken */
 bar:st({h:[-4,0,0],r:[7,0,0],b:[9,0,2],n:[-3,0,0],lV:[72,9,2],lH:[66,8,2],fV:86,fH:76,tV:14,tH:14,aV:[46,18,-26],aH:[40,16,-20],eV:66,eH:74}),
 bar2:st({h:[-2,14,0],r:[4,10,0],b:[4,14,2],n:[0,10,0],o:[2,16,0],lV:[70,10,4],lH:[74,14,4],fV:78,fH:92,tV:12,tH:16,aV:[52,26,-30],aH:[6,14,10],eV:58,eH:50}),
 /* halvt liggende i en solseng: ryggen hviler på ryglænet */
 sol:st({h:[-50,0,0],r:[4,0,0],b:[5,0,0],n:[8,0,0],o:[6,0,0],lV:[40,5,8],lH:[71,3,0],fV:3,fH:62,tV:24,tH:16,aV:[14,12,-58],aH:[-10,16,-6],eV:84,eH:14}),
 sol2:st({h:[-50,0,0],r:[6,0,0],b:[9,0,0],n:[14,0,0],o:[12,0,0],lV:[42,3,3],lH:[42,3,3],fV:5,fH:5,tV:26,tH:26,aV:[-34,126,-60],aH:[-34,126,-60],eV:128,eH:128}),
 fladt:st({h:[-88,0,0],n:[4,0,0],lV:[4,5,8],lH:[4,5,8],tV:26,tH:26,aV:[-4,14,0],aH:[-4,14,0],eV:8,eH:8}),
 /* siddende på gulvet med strakte ben */
 gulv:st({h:[-10,0,0],r:[6,0,0],b:[8,0,0],n:[0,0,0],lV:[80,14,8],lH:[80,14,8],fV:6,fH:16,tV:18,tH:18,aV:[40,20,-20],aH:[44,18,-20],eV:40,eH:46}),
 kant:st({h:[-8,0,0],r:[5,0,0],b:[7,0,0],n:[-2,0,0],lV:[82,5,2],lH:[80,6,2],fV:74,fH:82,tV:22,tH:18,aV:[-22,17,0],aH:[-22,17,0],eV:4,eH:4}),
 knael:st({h:[10,0,0],r:[14,0,0],b:[16,0,0],n:[6,0,0],o:[10,0,0],lV:[42,12,2],lH:[42,12,2],fV:142,fH:142,tV:46,tH:46,aV:[52,10,-10],aH:[60,8,-12],eV:26,eH:20}),
 bakke:st({h:[0,-4,0],b:[-2,-3,0],o:[0,2,0],lV:[-1,2,6],lH:[4,3,8],fH:6,tH:-3,aV:[14,10,8],aH:[-26,10,-52],eV:96,eH:66,kV:[34,0,0]}),
 sup:st({h:[4,14,0],r:[7,6,0],b:[9,8,0],n:[-6,-6,0],o:[-4,-8,0],lV:[15,8,12],lH:[11,9,12],fV:26,fH:22,tV:-9,tH:-9,aV:[98,-6,-34],aH:[26,27,4],eV:40,eH:16,kV:[20,0,0],y:-.035}),
 svoem:st({h:[84,0,0],n:[-26,0,0],o:[-22,0,0],lV:[-4,4,0],lH:[4,4,0],fV:10,fH:16,tV:44,tH:44,aV:[158,16,0],aH:[150,18,0],eV:14,eH:18})
};
export const bland=(a,b,t)=>{const o={};for(const k in NUL){const x=a[k],y=b[k];o[k]=Array.isArray(x)?x.map((v,i)=>mi(v,y[i],t)):mi(x,y,t);}return o;};
/* gang: f er fasen i radianer (2 pi = to skridt), k er hvor store skridtene er */
export function gang(f,k=1){const s=sin(f),fl=x=>6+50*k*Math.pow(Math.max(0,cos(x+.38)),1.6);return st({h:[2,-5*s*k,-1.6*cos(f)],r:[1.5,4*s*k,1],b:[1.5,6*s*k,1.2*cos(f)],n:[-1.5,-2*s*k,0],lV:[2+23*k*s,1.5,4],lH:[2-23*k*s,1.5,4],fV:fl(f),fH:fl(f+Math.PI),tV:-8*s*k,tH:8*s*k,aV:[1-19*k*s,8,0],aH:[1+19*k*s,8,0],eV:16-8*s*k,eH:16+8*s*k,y:(-.022+.016*cos(2*f))*k});}
export const SKRIDT=1.40;
function klon(src){const m=new Map(),d=src.clone(),par=(a,b)=>{m.set(a,b);a.children.forEach((c,i)=>par(c,b.children[i]));};par(src,d);src.traverse(o=>{if(o.isSkinnedMesh){const q=m.get(o),s=new T.Skeleton(o.skeleton.bones.map(b=>m.get(b)),o.skeleton.boneInverses);q.bind(s,o.bindMatrix.clone());}});return d;}
const qa=new T.Quaternion(),qb=new T.Quaternion(),X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1),eu=new T.Euler(),
 U_={V:V(.150,-.215,-.006).normalize(),H:V(-.150,-.215,-.006).normalize()},EA={V:V(-.205,-.122,0).normalize(),H:V(-.205,.122,0).normalize()};
/* én gæst. farve: tøjets tone (gange på). o.skygge=false giver ingen skygge i skyggekortet */
export function gaest(g,{stilling='staa',farve=null,skygge=true,still=false,fase=Math.random()*9,rolig=1}={}){
 const rod=klon(g.scene),B={},mats=[];rod.traverse(o=>{if(o.isBone)B[o.name]=o;if(o.isSkinnedMesh){o.frustumCulled=false;o.castShadow=skygge;o.receiveShadow=true;if(farve&&o.material.name==='toej'){o.material=o.material.clone();o.material.color.set(farve);}mats.push(o.material);}});
 const y0=B.hofter.position.y,w=V(0,0,0),en=(b,a)=>B[b].quaternion.setFromEuler(eu.set(a[0]*G,a[1]*G,a[2]*G,'YXZ')),
  arm=(n,s,a)=>B['arm'+n].quaternion.setFromAxisAngle(X,-a[0]*G).multiply(qa.setFromAxisAngle(Z,s*(a[1]-34.9)*G)).multiply(qb.setFromAxisAngle(U_[n],-s*a[2]*G)),
  ben=(n,s,a)=>B['laar'+n].quaternion.setFromAxisAngle(X,-a[0]*G).multiply(qa.setFromAxisAngle(Z,s*a[1]*G)).multiply(qb.setFromAxisAngle(Y,s*a[2]*G));
 let P=typeof stilling==='string'?STILLING[stilling]:stilling,fra=null,til=0,tid=.6,ky=0,kp=0,hils=0;
 const brug=(p,t)=>{const a=still?0:rolig,l=sin(t*1.55+fase)*a,v=sin(t*.43+fase*1.7)*a,u=sin(t*.29+fase*2.3)*a;
  en('hofter',[p.h[0]+.3*l,p.h[1]+1.2*u,p.h[2]+.5*v]);en('ryg',[p.r[0]-.5*l,p.r[1],p.r[2]-.3*v]);en('bryst',[p.b[0]-1.1*l,p.b[1]-.8*u,p.b[2]-.4*v]);en('hals',[p.n[0]+.7*l+kp*.35,p.n[1]+2.5*v+ky*.38,p.n[2]]);en('hoved',[p.o[0]+1.4*u+kp*.65,p.o[1]+5*v+3*u+ky*.62,p.o[2]+1.6*u]);
  for(const[n,s]of[['V',1],['H',-1]]){arm(n,s,[p['a'+n][0]+.8*l,p['a'+n][1]+.6*v,p['a'+n][2]]);B['albue'+n].quaternion.setFromAxisAngle(EA[n],(p['e'+n]+1.5*u)*G);en('haand'+n,p['k'+n]);ben(n,s,p['l'+n]);B['knae'+n].quaternion.setFromAxisAngle(X,p['f'+n]*G);B['fod'+n].quaternion.setFromAxisAngle(X,p['t'+n]*G);en('skulder'+n,[0,0,s*Math.max(0,p['a'+n][1]-70)*.30-s*.4*l]);}
  B.hofter.position.y=y0*(1+p.y);};
 const o={rod,B,mats,get P(){return P;},
  /* skift stilling over t sekunder */
  saet(p,t=.6){p=typeof p==='string'?STILLING[p]:p;if(t<=0){P=p;fra=null;return;}fra=o.nu||P;P=p;til=0;tid=t;},
  vink(){if(!still&&!hils)hils=.001;},
  /* maal er det punkt, figuren kigger på (eller null) */
  trin(t,dt,maal){let p=P;if(fra){til+=dt/tid;if(til>=1)fra=null;else p=bland(fra,P,til*til*(3-2*til));}o.nu=p;
   if(hils){hils+=dt;const k=kl(hils/.35,0,1)*kl((2.6-hils)/.45,0,1),e=k*k*(3-2*k),v=STILLING.vink,sv=sin(hils*9.5);p={...p,aH:p.aH.map((x,i)=>mi(x,v.aH[i],e)),eH:mi(p.eH,34+16*sv,e),kH:[p.kH[0]*(1-e),0,mi(p.kH[2],-10*sv,e)],b:[p.b[0],p.b[1],p.b[2]-3*e],o:[p.o[0]*(1-e*.5),p.o[1]*(1-e*.6),p.o[2]+3*e]};if(hils>2.6)hils=0;}
   let ty=0,tp=0;if(maal){const h=B.hals.parent;h.updateWorldMatrix(true,false);w.copy(maal);h.worldToLocal(w).sub(B.hals.position);const a=Math.atan2(w.x,w.z)/G,b=-Math.atan2(w.y-.13,Math.hypot(w.x,w.z))/G;if(Math.abs(a)<105){ty=kl(a-p.o[1]-p.n[1],-62,62);tp=kl(b-p.o[0]-p.n[0],-30,30);}}
   const k=still?1:1-Math.exp(-dt*3.6);ky+=(ty-ky)*k;kp+=(tp-kp)*k;brug(p,t);}};
 brug(P,0);return o;}
/* hvor er hånden (midt i håndfladen) i verden? */
export const haandpkt=(o,n,ud=V(0,0,0))=>{const s=n==='V'?1:-1;ud.set(.051*s*.75,-.085*.75,.02);return o.B['haand'+n].localToWorld(ud);};
