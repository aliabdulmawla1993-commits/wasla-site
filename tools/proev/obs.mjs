import {start,vent} from './cdp.mjs';const B=await start({port:9874});
const g=await B.side('about:blank',`const MO=MutationObserver;window.OT=[];window.MutationObserver=class extends MO{constructor(f){super((m,o)=>{const a=performance.now();f(m,o);const b=performance.now()-a;if(b>1)OT.push([Math.round(a),Math.round(b),m.length,document.readyState,String(f).slice(0,40)])})}};`);
await g.mobil(412,823);await g.send('Emulation.setCPUThrottlingRate',{rate:4});await g.ev(`location.href='http://localhost:8109/nour/?sprog=${process.argv[2]||'tr'}'`).catch(()=>{});await vent(5000);console.log(await g.ev(`JSON.stringify(OT)`));
await g.send('Profiler.enable');await B.luk();process.exit(0);
