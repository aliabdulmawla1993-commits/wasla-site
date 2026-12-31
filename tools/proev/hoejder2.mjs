// hvor høje er de områder, koden fylder ud? og hvor lander links midt på siden? node hoejder.mjs <port>
import {start,vent} from './cdp.mjs';const port=process.argv[2]||'8109';const B=await start({port:9871});
for(const [w,h] of [[360,740],[412,823],[768,1024],[1280,800]])for(const l of ['da','ar']){const ud=[];for(const [p,ids] of [['leg',['legD','legS','have','legA','qbox']]]){const g=await B.side(`http://localhost:${port}/nour/?sprog=${l}#${p}`);await g.mobil(w,h);await vent(2200);
 const r=JSON.parse(await g.ev(`JSON.stringify(${JSON.stringify(ids)}.map(i=>{const e=document.querySelector(i.includes('[')?i:'#'+i);return i.replace(/\\[data-v=(\\w+)\\] \\[data-tale\\]/,'tale')+' '+(e?Math.round(e.getBoundingClientRect().height):'-')}))`));ud.push(r.join(', '));await B.send('Target.closeTarget',{targetId:g.targetId})}
 console.log(w,l,ud.join(' | '))}
for(const p of ['quiz','qibla','have','ordbog','dhikr','alder']){const g=await B.side(`http://localhost:${port}/nour/?sprog=da#${p}`);await g.mobil(412,823);await vent(3500);console.log('link #'+p,'lander',await g.ev(`Math.round(document.getElementById('${p}').getBoundingClientRect().top)+' px fra toppen, rullet '+Math.round(scrollY)`));await B.send('Target.closeTarget',{targetId:g.targetId})}
await B.luk();process.exit(0);
