// dhikr-rejserne (den anden chats nye del) sammen med skærm-rettelsen: åbn, hop, luk
import {start,vent} from './cdp.mjs';
const port=process.argv[2]||8102;const B=await start({port:9460});let ok=0,ned=[];const T=(n,b,x='')=>{b?ok++:ned.push(n);console.log((b?'  ok  ':'FEJL  ')+n,x)};
for(const l of ['da','ar']){const g=await B.side(`http://localhost:${port}/nour/?sprog=${l}#leg`);await g.mobil(390,780);await vent(3000);
 const n=await g.ev(`document.querySelectorAll('#legD button,#legD .spk').length`);T(l+': rejserne er der',n>=8,n);await g.klik('#legD button, #legD .spk');await g.til(`!!document.querySelector('#dh .dhm button.b1')`,20000);await vent(1500);
 await g.ev(`[...document.querySelectorAll('#dh .dhm .b1')].pop().click()`);await vent(2500);const a=await g.ev(`document.querySelector('#dh .dhn').textContent`);
 for(let i=0;i<3;i++){await g.klik('#dh .hop');await vent(1500)}const b=await g.ev(`document.querySelector('#dh .dhn').textContent`);T(l+': hop tæller',a!==b,a+' → '+b);T(l+': skærmen holdes tændt undervejs',await g.ev('VAAGEN.paa'));await g.foto(`/tmp/dhikr-${l}.jpg`);
 await g.klik('#dh .dhx:not(.dhl)');await vent(1200);T(l+': lukket',await g.ev(`!document.querySelector('#dh')`));T(l+': ingen kodefejl',!g.er.length,g.er.join(' / ').slice(0,300))}
console.log('OK',ok,'FEJL',ned.length,ned);await B.luk();process.exit(0);
