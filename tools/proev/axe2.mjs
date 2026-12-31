// tilgængelighed: axe-core på alle sider, film, historie, spil og dhikr. node axe.mjs <port> <sprog,sprog>
import {start,vent} from './cdp.mjs';import fs from 'fs';
const [,,port='8104',sp='da,ar']=process.argv;const AXE=fs.readFileSync('/tmp/axe/node_modules/axe-core/axe.min.js','utf8');
const B=await start({port:9620});const alt={};
const koer=async(g,hvor)=>{console.error(hvor,await g.ev("document.querySelector('#mod.on .mb')?.innerText.replace(/\\s+/g,' ').slice(0,60)||document.title"));await g.ev(`(()=>{if(!window.axe){${AXE}}return 1})()`);const r=JSON.parse(await g.ev(`axe.run(document,{resultTypes:['violations'],runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}).then(r=>JSON.stringify(r.violations.map(v=>({id:v.id,i:v.impact,h:v.help,n:v.nodes.map(n=>[n.target.join(' '),(n.any[0]||n.all[0]||n.none[0]||{}).message||'',n.html.slice(0,110)])}))))`));
 for(const v of r){const a=alt[v.id]??={i:v.i,h:v.h,n:{}};for(const [t,m,h] of v.n)(a.n[t+' ¦ '+m.slice(0,170)]??=new Set()).add(hvor);a.eks??=v.n[0][2]}};
for(const l of sp.split(',')){
 const g=await B.side(`http://localhost:${port}/nour/?sprog=${l}`);await g.mobil(390,780);await vent(2500);
 for(const v of ['top','app','foraeldre','historier','duaer','hadith','koran','arabisk','leg','bon','islam','mening']){await g.ev(`location.hash='${v}'`);await vent(1500);await g.ev(`document.querySelectorAll('details').forEach(d=>d.open=true)`);await vent(200);await koer(g,l+':'+v)}
 await g.ev(`location.hash='historier'`);await vent(500);await g.ev(`openStory(2)`);await vent(900);await koer(g,l+':historie');await g.ev('closeMod()');await vent(400);
 await g.klik('#stories .sfilm[data-i="2"]');await vent(6000);await koer(g,l+':film');await g.ev(`document.querySelector('#film .fx,#film [aria-label="Luk filmen"]')?.click()`);await vent(800);
 await g.ev(`location.hash='leg'`);await vent(800);for(const id of await g.ev(`JSON.stringify([...document.querySelectorAll('#legS .spk,#legA .spk')].map(b=>b.dataset.s))`).then(JSON.parse)){await g.ev(`document.querySelector('.spk[data-s="${id}"]').click()`);await vent(900);await koer(g,l+':spil-'+id);await g.ev(`(document.querySelector('.mb.leg .stb, .mb.leg #go, .mb.leg .b1')||{click(){}}).click()`);await vent(900);await koer(g,l+':spil-'+id+'-i-gang');await g.ev('closeMod()');await vent(350)}
 if(g.er.length)console.log(l,'KODEFEJL',g.er.slice(0,5))}
const R={kritisk:0,critical:0,serious:1,moderate:2,minor:3};
for(const [id,a] of Object.entries(alt).sort((x,y)=>R[x[1].i]-R[y[1].i])){console.log(`\n## ${id} [${a.i}] ${a.h}`);const e=Object.entries(a.n);e.slice(0,14).forEach(([k,s])=>console.log('  -',k.slice(0,260),'→',[...s].slice(0,5).join(', ')+(s.size>5?` +${s.size-5}`:'')));if(e.length>14)console.log('   … +'+(e.length-14))}
await B.luk();process.exit(0);
