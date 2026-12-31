import {FCSS,FJS} from './faelles.mjs';
export const N=262;
export async function aabn(p,{en,fs,SK}){
 await p.route('**/cases/bolig-3d.js*', r=>{ let t=fs.readFileSync('/home/claude/demoer/cases/bolig-3d.js','utf8');
  t=en(t,"function plads(){","function plads(){if(window.FP)return FP[S.m==='taarn'?0:1];");
  t=en(t,"now-sidstRoert>5200&&","false&&");
  t=en(t,"tegnBillede(K,ind);if(varm","window.FSKIP||tegnBillede(K,ind);if(varm");
  t=en(t,"window.BOLIG={pause:false,","window.BOLIG={set ringK(v){ringK=v;},stil:(m,k,b,yaw,pit)=>{Object.assign(o,rig(m,k,b,yaw,pit));Object.assign(oT,o);},etTop,pause:false,");
  r.fulfill({contentType:'text/javascript; charset=utf-8',body:t}); });
 await p.goto('http://127.0.0.1:8126/cases/bolig-3d.html'); await p.waitForFunction('window.BOLIG_OK',undefined,{timeout:240000}); await p.waitForFunction('BOLIG.MOD.p&&BOLIG.MOD.p.d&&BOLIG.MOD.e.d',undefined,{timeout:240000}); await p.evaluate('BOLIG.pause=true;BOLIG.trin(6,6)'); await p.waitForTimeout(400);
}
export const CSS=FCSS+`#skygge{display:none!important}#film::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,4,14,0) 42%,rgba(0,4,14,.7))}`;
export const SIDE='()=>{'+FJS+`
 const B=window.BOLIG;const vent=async n=>{for(let i=0;i<n;i++)await new Promise(r=>setTimeout(r,0));};
 const hurtigt=async(f,klar)=>{const g=window.FSKIP;window.FSKIP=true;f();await vent(3);for(let i=0;i<400&&!klar();i++){B.trin(.1,1);await vent(1);}B.trin(.6,12);window.FSKIP=g;};
 const T1="font:400 44px/1 Bebas,sans-serif;letter-spacing:.09em;color:#f3e2c4;text-shadow:0 2px 24px rgba(0,0,10,.9)";
 tekst('Tårnet har 15 etager','top:356px;'+T1,.8,2.6,.4,.35);tekst('Elevatoren stopper på 16','top:356px;'+T1,3.2,5.0,.35,.35);
 tekst('16. etage','top:52px;font:400 200px/1 Bebas,sans-serif;letter-spacing:.06em;color:#f3d6a0;text-shadow:0 6px 70px rgba(0,0,10,.8)',8.75,10.75,.5,.45,(e,u)=>{e.style.letterSpacing=(.05+.035*u)+'em';});
 tekst('Kun i Wasla Biograf','top:250px;font:600 19px/1 Inter,system-ui,sans-serif;color:rgba(255,255,255,.9)',9.35,10.75,.5,.45);
 let L=null,g0=null;const ude=async()=>{await hurtigt(()=>B.tilTaarn(),()=>B.S.m==='taarn'&&!B.F);};
 window.film={B,vent,hurtigt,async start(){window.FP=[[0,0,1024,428],[0,0,1024,428]];window.FSKIP=true;B.U.uT.value=40;B.stil('taarn',0,null,.35,.05);B.saetTid(2);B.trin(.5,10);window.FSKIP=false;L=B.U.uLamp.value.clone();},
 async billede(i,tegn){const s=i/24,o=B.o,t=B.oT,g=B.g;window.FSKIP=!tegn;let lamp=1;
  if(i===66){await hurtigt(()=>B.tilRum(15,'ph','stue'),()=>B.S.k===15&&B.S.m==='rum'&&!B.F&&!B.gang);g0={...g};}
  if(i===170)await ude();
  if(s<2.75){const u=s/2.75;Object.assign(o,{x:0,z:.8,y:mi(30,36,u),yaw:mi(.28,.46,u),pit:mi(.045,.02,u),d:mi(118,92,u)});Object.assign(t,o);lamp=.85;}
  else if(s<5.05){const u=(s-2.75)/2.3;Object.assign(g,{x:g0.x+.0,z:g0.z+.35*u,yaw:g0.yaw+3.02+.16*u,pit:-.06});lamp=(s>3.9&&s<4.0)||(s>4.12&&s<4.17)?.25:.9;}
  else if(s<7.08){const u=(s-5.05)/2.03;Object.assign(g,{x:g0.x-.1,z:g0.z+.25-.5*u,yaw:g0.yaw+4.62+.10*u,pit:-.07});lamp=s<5.75?.95:(s<5.82?.3:s<5.9?.8:.035);}
  else{const u=(s-7.08)/3.9;const r=s<8.6;Object.assign(o,r?{x:0,z:.8,y:mi(54.5,55.5,(s-7.08)/1.5),yaw:mi(.62,.70,(s-7.08)/1.5),pit:.10,d:mi(40,34,(s-7.08)/1.5)}:{x:0,z:.8,y:90,yaw:mi(.98,1.08,(s-8.6)/2.4),pit:.035,d:205});Object.assign(t,o);lamp=r?(s>7.9&&s<7.98||s>8.1?.05:.9):.7;}
  B.U.uLamp.value.copy(L).multiplyScalar(lamp);B.U.uTaend.value=lamp<.1?.03:lamp<.4?.35:1;B.trin(1/24,1);if(!tegn)return;
  sort(Math.max(1-bl(s/.9),1-bl(Math.abs(s-2.75)/.10),1-bl(Math.abs(s-5.05)/.10),1-bl(Math.abs(s-7.08)/.10),1-bl(Math.abs(s-8.6)/.12),bl((s-10.35)/.5)));tekster(s);}};
}`;
