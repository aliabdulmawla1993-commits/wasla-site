import {aabnFerie,FERIEJS} from './verden-ferie.mjs'; import {FCSS,FJS} from './faelles.mjs';
export const N=246, aabn=aabnFerie;
export const CSS=FCSS+`#gl{filter:contrast(1.12) saturate(1.08) brightness(.86)}#film::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,12,20,0) 45%,rgba(0,10,18,.62))}`;
export const SIDE='()=>{'+FJS+FERIEJS+`
 tekst('Et år.','top:338px;font:400 46px/1 Italiana,serif;letter-spacing:.10em;text-shadow:0 0 24px rgba(0,30,40,.8)',.9,2.7);
 tekst('Under vandet.','top:46px;font:400 46px/1 Italiana,serif;letter-spacing:.10em;text-shadow:0 0 24px rgba(0,30,40,.8)',3.2,4.6);
 tekst('DET SIDSTE REV','top:150px;font:400 104px/1 Italiana,serif;letter-spacing:.06em;text-shadow:0 0 40px rgba(0,40,60,.7)',7.95,10.2,.9,.45,(e,u)=>{e.style.letterSpacing=(.05+.03*u)+'em';});
 tekst('Kun i Wasla Biograf','top:272px;font:500 19px/1 Inter,system-ui,sans-serif;letter-spacing:.02em;color:rgba(255,255,255,.85)',8.6,10.2,.6,.45);
 const A=[[0,-9.7,-2.15,13.7,228,-12,64],[1.6,-9.3,-2.75,13.1,240,-8,62],[3.2,-8.7,-3.10,12.3,252,-4,60]],B=[[3,-1.35,-2.85,14.45,60,22,66],[4.6,-1.25,-2.85,14.50,57,30,66],[6,-1.15,-2.85,14.55,52,44,68]],C=[[5.8,-8.02,-3.42,11.02,254,-7,40],[7.9,-7.86,-3.40,10.90,262,-5,38]],D=[[7.7,-7.2,-3.0,9.3,20,40,66],[10.3,-7.1,-2.55,8.9,14,50,62]];
 window.film={async start(){await klar(2,0);this.r=0;KP=kurve(A,0);S.step(0);},
 billede(i,tegn){const s=i/24;let dt=1/24;
  if(s<3)KP=[...kurve(A,s)];else if(s<5.85){KP=[...kurve(B,s)];}else if(s<7.75)KP=[...kurve(C,s)];else KP=[...kurve(D,s)];
  if(i===72){for(let k=0;k<Math.round((10.7-3)*24);k++)S.HAV.liv(1/24,S.cam,S.uwC);}
  S.step(dt,!tegn);if(!tegn)return;
  sort(Math.max(1-bl(s/1.0),1-bl(Math.abs(s-3)/.10),1-bl(Math.abs(s-5.85)/.10),1-bl(Math.abs(s-7.75)/.16),bl((s-9.75)/.45)));tekster(s);}};
}`;
