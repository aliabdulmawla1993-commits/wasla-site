import {start,vent} from './cdp.mjs';
const port=process.argv[2]||8106;const B=await start({port:9801});const g=await B.side(`http://localhost:${port}/nour/?sprog=da#historier`);await g.mobil(390,780);await vent(2500);
const js=async n=>{for(let i=0;i<3;i++){await g.send('HeapProfiler.collectGarbage');await vent(150)}console.log(n.padEnd(14),(await g.ev('performance.memory.usedJSHeapSize/1048576')).toFixed(1),'MB','noder',(await g.send('Memory.getDOMCounters').then(x=>JSON.stringify(x)).catch(()=>'')))};await js('start');
for(let r=0;r<3;r++){for(let i=0;i<5;i++){await g.ev(`openFilm(3)`,true);await vent(2300);await g.ev(`document.querySelector('#film .fx').click()`);await vent(300)}await js(`film ×${(r+1)*5}`)}
for(let r=0;r<2;r++){for(let i=0;i<5;i++){await g.ev(`document.querySelector('#legD .spk[data-r="0"]').click()`,true);await g.til(`!!document.querySelector('#dh .dhm .go')`,30000);await vent(400);await g.ev(`document.querySelector('#dh .dhx:not(.dhl)').click()`);await vent(300)}await js(`dhikr ×${(r+1)*5}`)}
await B.luk();process.exit(0);
