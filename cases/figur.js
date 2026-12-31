/* Waslas egne figurer (bygget i tools/figur): de trækker vejret, hilser og kigger efter kunden. */
import * as T from 'three';
const kl=(x,a,b)=>Math.min(b,Math.max(a,x));
export function figur(g,{still=false,blik=[.85,.38]}={}){
 const rod=g.scene,mx=new T.AnimationMixer(rod),A={};for(const k of g.animations)A[k.name]=mx.clipAction(k);
 const hvile=A.idle;let nu=hvile;hvile&&hvile.play();for(const n in A)if(n!=='idle'){A[n].setLoop(T.LoopOnce,1);A[n].clampWhenFinished=true;}
 const skift=(b,t)=>{if(!b||b===nu)return;b.reset();b.enabled=true;b.setEffectiveWeight(1).play();nu.crossFadeTo(b,t,false);nu=b;};
 mx.addEventListener('finished',e=>{if(e.action===nu)skift(hvile,.4);});
 const H=rod.getObjectByName('hoved'),N=rod.getObjectByName('hals'),B=N&&N.parent,v=new T.Vector3(),e=new T.Euler(0,0,0,'YXZ'),q=new T.Quaternion();let y=0,p=0;
 const drej=(o,a,b)=>{e.set(b,a,0);o.quaternion.premultiply(q.setFromEuler(e));};
 return{rod,A,mx,
  /* gør noget én gang: 'vink' eller 'agree' (nik) */
  goer(n){if(!still&&A[n]&&nu!==A[n])skift(A[n],.22);},
  /* stil figuren i en bestemt stilling: klip n, tidspunkt t, og hvor meget hovedet er drejet (radianer). Bruges til film og billeder */
  saet(n,t,yaw=0,pitch=0){const a=A[n];if(!a)return;mx.stopAllAction();a.reset().setEffectiveWeight(1).play();a.paused=true;a.time=t;nu=a;mx.update(0);y=yaw;p=pitch;drej(N,y*.38,p*.35);drej(H,y*.62,p*.65);},
  /* maal: der, hvor kunden er, eller null */
  trin(dt,maal){mx.update(still?0:dt);if(!H||!B)return;let ty=0,tp=0;if(maal){B.updateWorldMatrix(true,false);v.copy(maal);B.worldToLocal(v).sub(N.position);const a=Math.atan2(v.x,v.z);if(Math.abs(a)<2.2){ty=kl(a,-blik[0],blik[0]);tp=kl(-Math.atan2(v.y-.12,Math.hypot(v.x,v.z)),-blik[1],blik[1]);}}
   const k=still?1:1-Math.exp(-dt*4.5);y+=(ty-y)*k;p+=(tp-p)*k;drej(N,y*.38,p*.35);drej(H,y*.62,p*.65);}};
}
