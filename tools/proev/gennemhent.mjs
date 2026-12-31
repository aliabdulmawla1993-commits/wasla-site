// samler alle sidens tekster til siden /gennemlaes/ på 7 sprog, så ordene er de samme som på siden. Historierne kommer fra laesehent.mjs.
// node gennemhent.mjs <port> <data fra laesehent> <mappe med siden> [ramadan.js]
import {start,vent} from './cdp.mjs';import fs from 'fs';const [,,port='8160',fil='/tmp/laes/data3.json',ud='/tmp/gen',ram]=process.argv;const D=JSON.parse(fs.readFileSync(fil));const B=await start({port:9921});fs.mkdirSync(ud+'/gennemlaes',{recursive:true});
/* de fire tekster til ramadan er kun på dansk, til de er godkendt */
let R=[];if(ram){const s=fs.readFileSync(ram,'utf8'),N=new Function('return '+s.slice(s.indexOf('{',s.indexOf('export const NYE')),s.indexOf('/* to duaer')).replace(/;\s*$/,''))(),d=new Function(s.slice(s.indexOf('const IFTAR='),s.indexOf('/* hvilken historie'))+';return [IFTAR,QADR]')();
 R=Object.entries(N).map(([id,h])=>({id:'ramadan-'+id,t:h.ic+' '+h.t,d:h.p,q:h.q,k:h.src}));d.forEach((x,i)=>R.push({id:'ramadan-dua-'+i,t:'🤲 '+x.w,a:x.ar,u:x.tr,d:[x.da],k:x.s}))}
for(const l of Object.keys(D)){const g=await B.side('about:blank');await g.ev(`location.href='http://localhost:${port}/nour/?sprog=${l}#islam'`).catch(()=>{});await vent(3200);
 const o=JSON.parse(await g.ev(`(async()=>{const T=t=>t?((window.NOUR_T&&NOUR_T(t))||t):'',t=e=>e?e.textContent.replace(/\\s+/g,' ').trim():'';
  const sp=await import(document.querySelector('script[src*="/nour/spil.js"]').src);
  return JSON.stringify({dir:document.documentElement.dir||'ltr',
   duaer:DUAS.map((d,i)=>({id:'dua-'+i,t:DUAIC[i]+' '+T(d.w),a:d.ar,u:d.tr,d:'${l}'==='ar'?[]:[T(d.da)],k:T(d.s)})),
   hadith:HAD.map((h,i)=>({id:'hadith-'+i,t:'',a:h.ar,d:['${l}'==='ar'?'':T(h.q),T(h.l)].filter(Boolean),k:T(h.s)})),
   islam:[...document.querySelectorAll('#islam .fi')].map((d,i)=>({id:'islam-'+i,t:t(d.querySelector('h3')),d:[...d.querySelectorAll('p:not(.src)')].map(t),k:t(d.querySelector('.src span'))})),
   ordbog:[...document.querySelectorAll('#ordbog .card')].map((d,i)=>({id:'ord-'+i,t:t(d.querySelector('h3')),d:[...d.querySelectorAll('p')].map(t)})),
   quiz:QZ.flatMap((L,n)=>L.map((q,i)=>({id:'quiz-'+n+'-'+i,t:T(q.q),d:[T(q.o[q.a]),T(q.e)],f:q.o.filter((x,j)=>j!==q.a).map(T)}))),
   dhikr:sp.REJSER.map(r=>({id:'dhikr-'+r.id,t:r.ic+' '+T(r.t),a:r.o.map(x=>x.ar).join(' · '),u:r.o.map(x=>x.tr).join(' · '),d:[...('${l}'==='ar'?[]:r.o.map(x=>T(x.da))),T(r.f),T(r.k)].filter(Boolean),k:T(r.s)}))})})()`));
 o.historier=D[l].H.map(h=>({id:h.id,t:h.h3,d:h.dele.filter(x=>x.p).map(x=>x.p),q:h.qa,l:h.laerde.length?h.laerde:undefined,a:h.vers,v:h.versT,k:h.kilde}));if(l==='da'&&R.length)o.ramadan=R;
 const S=['ramadan','historier','duaer','hadith','islam','ordbog','quiz','dhikr'],j={sprog:l,dir:o.dir,dele:S.filter(s=>o[s]).map(s=>[s,o[s]])};const tom=j.dele.flatMap(x=>x[1]).filter(x=>!x.d&&!x.a||/undefined|null|NaN/.test(JSON.stringify(x)));
 fs.writeFileSync(`${ud}/gennemlaes/${l}.json`,JSON.stringify(j));console.log(l,j.dele.map(([s,x])=>s+' '+x.length).join(', '),Math.round(fs.statSync(`${ud}/gennemlaes/${l}.json`).size/1024)+' KB','tomme:',tom.map(x=>x.id).join(' '),g.er.join(' ').slice(0,200));await B.send('Target.closeTarget',{targetId:g.targetId})}
await B.luk();process.exit(0);
