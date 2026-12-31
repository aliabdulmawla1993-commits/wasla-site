import {start,vent} from './cdp.mjs';
const B=await start({port:9340});const g=await B.side(`http://localhost:${process.argv[2]||8101}/nour/?sprog=da#historier`);await vent(1800);
await g.klik('#stories .sfilm[data-i="2"]');await g.til('window.NF&&NF.k>=0',40000);await vent(2500);
const st=()=>g.ev(`JSON.stringify({skjult:document.hidden,k:NF.k,pauset:AUD.paused,tid:+AUD.currentTime.toFixed(1),fil:decodeURIComponent(AUD.src.split('/').pop()).slice(0,40),vaagen:WL})`);
console.log('filmen kører        ',await st());await B.sluk();await vent(3000);console.log('skærm slukket 3 s   ',await st());await vent(15000);console.log('skærm slukket 18 s  ',await st());
await g.frem();await vent(1500);console.log('tændt igen          ',await st(),'fejl',g.er);await B.luk();process.exit(0);
