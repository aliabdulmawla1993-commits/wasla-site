import {FCSS,FJS} from './faelles.mjs';
export const N=280;
export async function aabn(p,{fs}){
 await p.route('**/_kaiju.html',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('kaiju.html','utf8')})); await p.route('**/film/and.json',r=>r.fulfill({contentType:'application/json',body:fs.readFileSync('and.json','utf8')}));
 await p.goto('http://127.0.0.1:8126/_kaiju.html'); await p.waitForFunction('window.KAIJU_OK',undefined,{timeout:120000});
}
export const CSS=FCSS+`#film::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(2,2,14,0) 45%,rgba(2,2,14,.62))}#gl{display:none!important}`;
export const SIDE='()=>{'+FJS+`
 const Q=window.K,V=Q.V,c=Q.cam,A=Q.AND;const T1="font:400 42px/1 Anton,sans-serif;letter-spacing:.03em;color:#fff7e0;text-shadow:0 3px 0 rgba(0,0,0,.55),0 2px 26px rgba(0,0,10,.9);text-transform:uppercase";
 tekst('Hun er 60 meter høj','top:350px;'+T1,.9,2.25,.12,.15);tekst('Hun er gul','top:350px;'+T1,3.55,5.1,.12,.15);tekst('Og hun vil bare bade','top:350px;'+T1,8.0,9.15,.12,.12);
 tekst('Kaiju Nat','top:52px;font:400 190px/1 Anton,sans-serif;letter-spacing:.012em;color:#ffcf1f;text-transform:uppercase',9.35,11.3,.02,.4,(e,u,s)=>{const k=1+.30*Math.exp(-Math.max(0,s)*13);e.style.transform='translate('+(6*Math.exp(-s*7)*Math.sin(s*80))+'px,'+(5*Math.exp(-s*7)*Math.cos(s*71))+'px) scale('+k+')';});
 tekst('Kun i Wasla Biograf','top:330px;left:214px;right:auto;font:600 19px/1 Inter,system-ui,sans-serif;color:rgba(255,255,255,.92)',10.1,11.3,.4,.4);
 const BUMP=[.55,1.15,1.75,2.2],ryst=(s,l,k=1)=>{let a=0;for(const b of l)if(s>=b)a+=Math.exp(-(s-b)*6.5)*k;return a;};
 const se=(p,l,f,sh=0,i=0)=>{const a=Math.sin(i*2.9)*sh,b=Math.cos(i*3.7)*sh;c.position.set(p[0]+a*.10,p[1]+b*.14,p[2]);c.up.set(Math.sin(a*.02),1,0);c.lookAt(l[0]+a*.12,l[1]+b*.12,l[2]);c.fov=f;c.updateProjectionMatrix();};
 let ramt=0;
 window.film={start(){},billede(i,tegn){const s=i/24,dt=1/24;
  for(const b of BUMP)if(Math.abs(s-b)<dt*.5)Q.biler.forEach((q,n)=>{q.v=3.2+n*.25;});
  let sh=0;
  Q.soeg.forEach(q=>{q.l.visible=q.c.visible=s>=2.35;});if(s<2.35){const u=s/2.35;sh=ryst(s,BUMP,1);A.position.set(0,-80,-60);Q.biler[0].g.position.z=3.2+u*2.2;Q.biler[2].g.position.z=-7+u*3.5;se([1.55-.25*u,1.15,11.2-.9*u],[-.25,2.6+.5*u,-14],47,sh,i);const f=sh>.35&&i%3===0?.35:1;Q.lysM.color.setScalar(f);}
  else if(s<5.25){Q.lysM.color.setScalar(1);const u=(s-2.35)/2.9,r=ud(u*1.15);sh=.18+ryst(s,[2.5,4.2],.6);A.position.set(1.5,mi(-26,-2.5,r),-46);A.rotation.set(-.04,-.10+.06*Math.sin(s*1.4),.03*Math.sin(s*2));A.scale.setScalar(205);se([-1.5+1.0*u,5.2+.8*u,24-1.5*u],[1.2,mi(9.0,11.2,bl(u)),-46],34,sh*.6,i);for(let k=0;k<3;k++)Q.sigt(k,V(1.5+Math.sin(s*1.3+k*2.1)*(9-6*r),mi(10,17,r)+Math.cos(s*1.1+k)*3,-44));Q.oje.emissiveIntensity=2.2*bl((s-4.1)/.25);}
  else if(s<7.7){const u=(s-5.25)/2.45;sh=.35+ryst(s,[5.45,6.1,6.75,7.35],1.1);const z=mi(-24,-8.5,u);A.position.set(-1.2,-1.4+Math.abs(Math.sin(u*Math.PI*3.2))*1.1,z);A.rotation.set(.03*Math.sin(s*9),.05,.075*Math.sin(s*4.9));Q.oje.emissiveIntensity=2.4;if(i%2===0||!ramt){ramt=1;Q.ram(V(-1.2,6.4,z-1),10.6,8.4,12.2,15);}se([3.1-.8*u,1.7,14.2],[-1.0,mi(9.6,12.6,u),-10],58,sh,i);for(let k=0;k<3;k++)Q.sigt(k,V(-1.2+Math.sin(s*2+k*2)*3,16,z));}
  else if(s<9.2){const u=(s-7.7)/1.5,q=Math.exp(-Math.pow((s-8.28)/.07,2))+.8*Math.exp(-Math.pow((s-8.62)/.07,2));sh=.12+q*.7;A.position.set(-1.2,-1.4,-8.5);A.rotation.set(.05,mi(.55,.14,ud(u*1.6)),mi(-.02,.17,bl((u-.25)/.3)));A.scale.set(205*(1+.05*q),205*(1-.09*q),205*(1+.05*q));Q.oje.emissiveIntensity=mi(2.4,.25,bl((u-.2)/.2));se([2.4-.8*u,17.6,20.5-1.6*u],[-1.0,17.2,-3],40,sh,i);for(let k=0;k<3;k++)Q.sigt(k,V(-1.2,19+k,-4));}
  Q.fly.position.set(1.5+Math.cos(s*1.15)*17,17+Math.sin(s*2)*1.4,(s<5.25?-42:-8)+Math.sin(s*1.15)*15);Q.fly.rotation.set(0,-s*1.15,-.35);Q.flyL.position.copy(Q.fly.position).add(V(0,-.2,0));Q.flyL.visible=Q.fly.visible=s<9.2&&s>2.35;
  Q.fysik(dt);if(!tegn)return;
  if(s<9.2)Q.tegn(Q.S,c);else{Q.oje.emissiveIntensity=0;const t=s-10.0,f=t<0?1:0;const y=t<0?mi(2.2,0,Math.min(1,Math.pow((s-9.7)/.3,2))):Math.abs(Math.sin(t*9))*.16*Math.exp(-t*5),sq=Math.exp(-Math.pow((s-10.03)/.05,2))+Math.exp(-Math.pow((s-10.55)/.06,2))*1.1;Q.LILLE.visible=s>9.7;Q.LILLE.position.set(0,y-.02,0);Q.LILLE.scale.set(10*(1+.12*sq),10*(1-.17*sq),10*(1+.12*sq));Q.LILLE.rotation.y=-.38+.10*Math.sin(s*2);Q.c2.position.set(0,1.05,7.0);Q.c2.lookAt(0,1.62,0);Q.tegn(Q.S2,Q.c2);}
  sort(Math.max(1-bl(s/.35),1-bl(Math.abs(s-2.35)/.07),1-bl(Math.abs(s-5.25)/.05),1-bl(Math.abs(s-7.7)/.05),s>=9.2&&s<9.3?1:0,bl((s-11.2)/.4)));if(s>=9.2)so.style.opacity=Math.max(s<9.3?1:0,bl((s-11.2)/.4));tekster(s);}};
}`;
