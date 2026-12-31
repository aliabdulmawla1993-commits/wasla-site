import {start,vent} from './cdp.mjs';import {spawn} from 'child_process';
const P=8391,srv=spawn('node',['server2.mjs',process.argv[2],''+P],{stdio:'ignore'});await vent(800);const S=async x=>(await fetch(`http://localhost:${P}/__${x}`)).json();
const B=await start({port:9541});const g=await B.side('about:blank');await g.mobil(390,780);await g.ev(`location.href='http://localhost:${P}/nour/?sprog=da#historier'`);await vent(6500);
await S('haeng?re='+encodeURIComponent('\\.mp3|pakke\\.php'));await g.klik('#stories .sfilm[data-i="9"]');await g.til('window.NF&&NF.k===0',20000);
const st=async n=>console.log(n,await g.ev(`JSON.stringify({k:NF.k,knap:document.querySelector('#film .fpl').getAttribute('aria-label'),pause:AUD.paused,t:AUD.currentTime,cur:!!CUR,stop:CUR&&CUR.stopped,ns:AUD.networkState,rs:AUD.readyState,cap:document.querySelector('#film .fcap').textContent.slice(0,30)})`));
await st('del 0');await vent(1500);await g.klik('#film .fpl');await vent(400);await st('pause');await vent(6000);await st('efter 6');await g.klik('#film .fpl');await vent(400);await st('afspil');for(let i=0;i<9;i++){await vent(3000);await st('+'+(i+1)*3)}
console.log(g.er.join('\n').slice(0,600));await B.luk();srv.kill();process.exit(0);
