import {start,vent} from './cdp.mjs';import {spawn} from 'child_process';
const [,,mappe]=process.argv,P=8300+Math.floor(Math.random()*60);const srv=spawn('node',['server2.mjs',mappe,''+P],{stdio:'ignore'});await vent(800);const S=async x=>(await fetch(`http://localhost:${P}/__${x}`)).json();
const B=await start({port:9471});const g=await B.side('about:blank');await g.mobil(390,780);await g.ev(`location.href='http://localhost:${P}/nour/?sprog=da#historier'`);await vent(3500);
const L=await S('log'),t0=L[0].t;const f=new Map();for(const x of L){f.set(x.p,(f.get(x.p)||0)+1)}console.log('åbnes',L.length,'forskellige',f.size,'dobbelt',[...f].filter(x=>x[1]>1).map(x=>x[0]+'×'+x[1]).join(' '));
await S('nulstil');await g.klik('#stories .sfilm[data-i="2"]');await vent(9000);const M=await S('log');console.log('film',M.length);for(const x of M)console.log(((x.t-M[0].t)/1e3).toFixed(2),x.s,x.p,f.has(x.p)?'(igen)':'');await B.luk();srv.kill();process.exit(0);
