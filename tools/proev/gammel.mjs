import {aaben,vent} from './faelles.mjs';
const {b,g,er,sluk,taend}=await aaben({port:process.argv[2]||8101});
await g.click('#stories .sfilm[data-i="2"]');await g.waitForFunction(()=>window.NF&&NF.k>=0,null,{timeout:40000});await vent(2500);
const st=()=>g.evaluate(()=>JSON.stringify({skjult:document.hidden,k:NF.k,pauset:AUD.paused,tid:+AUD.currentTime.toFixed(1),fil:decodeURIComponent(AUD.src.split('/').pop()).slice(0,40),vaagen:WL}));
console.log('filmen kører        ',await st());await sluk();await vent(3000);console.log('skærm slukket 3 s   ',await st());await vent(15000);console.log('skærm slukket 18 s  ',await st());
await taend();await vent(1500);console.log('tændt igen          ',await st(),'fejl',er);await b.close();
