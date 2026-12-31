// hvem holder fast i lukkede film? tager et øjebliksbillede af hukommelsen og finder vejen
import {start,vent} from './cdp.mjs';import fs from 'fs';
const port=process.argv[2]||8106;const B=await start({port:9811});const g=await B.side(`http://localhost:${port}/nour/?sprog=da#historier`);await g.mobil(390,780);await vent(2500);
for(let i=0;i<5;i++){await g.ev(`openFilm(3)`,true);await vent(2300);await g.ev(`document.querySelector('#film .fx').click()`);await vent(1800)}
for(let i=0;i<3;i++){await g.send('HeapProfiler.collectGarbage');await vent(200)}
const ch=[];await g.send('HeapProfiler.enable');B.on('HeapProfiler.addHeapSnapshotChunk',g.s,x=>ch.push(x.chunk));await g.send('HeapProfiler.takeHeapSnapshot',{reportProgress:false});await vent(500);fs.writeFileSync('/tmp/heap.json',ch.join(''));console.log('gemt',ch.length,fs.statSync('/tmp/heap.json').size);await B.luk();process.exit(0);
