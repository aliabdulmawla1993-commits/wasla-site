import {aabnFerie,FERIEJS} from './verden-ferie.mjs'; import {FCSS,FJS} from './faelles.mjs';
export const N=274, aabn=aabnFerie;
export const CSS=FCSS+`#gl{filter:contrast(1.05) saturate(1.04)}#film::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(30,8,4,0) 45%,rgba(24,6,8,.55))}`;
const S1="font:italic 400 44px/1 InstrI,serif;text-shadow:0 2px 26px rgba(40,10,10,.75)";
export const SIDE='()=>{'+FJS+FERIEJS+`
 tekst('Én ø.','top:318px;${S1}',.9,2.8,.6,.5);tekst('To billetter hjem.','top:36px;left:300px;${S1}',3.7,5.9,.6,.5);tekst('Kun den ene bliver brugt.','top:188px;${S1};color:#ffe9d6',7.75,9.05,.4,.35);
 tekst('To uger i august','top:56px;font:italic 400 124px/1 InstrI,serif;text-shadow:0 4px 60px rgba(50,14,6,.8);color:#fff3e6',9.3,11.3,.8,.45);
 tekst('Kun i Wasla Biograf','top:196px;font:500 19px/1 Inter,system-ui,sans-serif;color:rgba(255,255,255,.9)',9.9,11.3,.6,.45);
 const A=[[0,-9,2.1,17.0,196,1,58],[3,-5.5,2.3,17.6,184,2,56]],B=[[3,-6.6,1.35,3.4,-96,1,62],[6.1,-5.2,1.45,4.6,-112,0,58]],C=[[6.1,2.6,.95,12.6,52,-7,40],[7.7,2.0,.90,12.9,46,-6,37]],D=[[9.0,0,1.35,18.2,0,11,50],[11.5,0,1.70,16.9,0,10.5,50]];
 window.film={async start(){KB=true;await klar(-1,1);KP=kurve(A,0);S.setMode(1);S.saetMT(1);S.lights();S.skygge();S.step(0);},
 billede(i,tegn){const s=i/24;KP=[...kurve(s<3.05?A:s<6.15?B:s<8.6?C:D,s)];if(i===73){S.setMode(2);S.saetMT(1);S.lights();S.skygge();}
  S.step(1/24,!tegn);if(!tegn)return;sort(Math.max(1-bl(s/1.0),1-bl(Math.abs(s-3.05)/.14),1-bl(Math.abs(s-6.15)/.12),s>7.6&&s<9.6?(s<9.1?1:1-bl((s-9.1)/.5)):0,bl((s-10.95)/.45)));tekster(s);}};
}`; 
