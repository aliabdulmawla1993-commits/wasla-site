// hvad tager tid, når siden åbnes? (4 gange langsommere end denne maskine). node profil.mjs <port> <sprog> <hash>
import {start,vent} from './cdp.mjs';
const [,,port='8104',l='da',h='']=process.argv;const B=await start({port:9660+Math.floor(Math.random()*9)});const g=await B.side('about:blank',`window.LT=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>LT.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true})}catch(e){}`);await g.mobil(390,780);
await g.send('Emulation.setCPUThrottlingRate',{rate:4});await g.send('Profiler.enable');await g.send('Profiler.setSamplingInterval',{interval:500});await g.send('Profiler.start');
await g.ev(`location.href='http://localhost:${port}/nour/?sprog=${l}#${h}'`).catch(()=>{});await vent(9000);const {profile:p}=await g.send('Profiler.stop');
const N=new Map(p.nodes.map(n=>[n.id,n])),far={};p.nodes.forEach(n=>(n.children||[]).forEach(c=>far[c]=n.id));const self={};p.samples.forEach((s,i)=>self[s]=(self[s]||0)+(p.timeDeltas[i]||0));
const navn=n=>`${n.callFrame.functionName||'(anonym)'} ${n.callFrame.url.split('/').pop().slice(0,30)}:${n.callFrame.lineNumber+1}`;const S={},T={};
for(const [id,t] of Object.entries(self)){let n=N.get(+id);S[navn(n)]=(S[navn(n)]||0)+t;const set=new Set();while(n){const k=navn(n);if(!set.has(k)){set.add(k);T[k]=(T[k]||0)+t}n=N.get(far[n.id])}}
const top=(o,k=22)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,k).map(([n,t])=>'  '+(t/1000).toFixed(0).padStart(6)+' ms  '+n).join('\n');
console.log('lange opgaver',await g.ev('JSON.stringify(LT)'));console.log('i alt (med det, der kaldes)\n'+top(T,30));console.log('selv\n'+top(S,14));console.log(await g.ev(`JSON.stringify(performance.getEntriesByType('navigation').map(n=>({dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd)})))`));await B.luk();process.exit(0);
