// retning på pilene ved forrige og næste historie. node pile.mjs <port>
import {start,vent} from './cdp.mjs';const [,,port='8106']=process.argv;
for(const l of ['da','ar','ur','fa','en']){const B=await start({port:9893});const g=await B.side(`http://localhost:${port}/nour/?sprog=${l}`);await g.mobil(390,844);await vent(2500);
await g.ev(`location.hash='#historie-nuh'`);await vent(1500);
console.log(l,await g.ev(`JSON.stringify(['prv','nxt'].map(i=>{const e=document.getElementById(i);if(!e)return i+' mangler';const r=e.getBoundingClientRect();const t=e.firstChild;const s=e.textContent;const k=[...s].findIndex(c=>c==='←'||c==='→');const rg=document.createRange();rg.setStart(t,k);rg.setEnd(t,k+1);const p=rg.getBoundingClientRect();return {id:i,tekst:s,pil:s[k],pilx:Math.round(p.x),knap:[Math.round(r.x),Math.round(r.right)]}}))`));
await B.luk()}
process.exit(0);
