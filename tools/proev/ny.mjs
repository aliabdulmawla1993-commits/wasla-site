// hovedprøven: film med skærmen tændt, slukket midt i, og tændt igen. Rigtig Chrome, rigtig skjult side.
import {start,vent} from './cdp.mjs';
const [,,port='8102',nr='2',sprog='da']=process.argv;
const B=await start({port:9341});const g=await B.side(`http://localhost:${port}/nour/?sprog=${sprog}#historier`);await vent(1800);
const st=()=>g.ev(`JSON.stringify({skjult:document.hidden,k:window.NF?NF.k:null,tekst:(document.querySelector('.fcap')||{}).textContent?.slice(0,38),pauset:AUD.paused,tid:+AUD.currentTime.toFixed(1),af:+(AUD.duration||0).toFixed(1),fil:AUD.src.startsWith('blob')?'ÉT SPOR':decodeURIComponent(AUD.src.split('/').pop()).slice(0,28),vaagen:WL,metadata:navigator.mediaSession.metadata&&navigator.mediaSession.metadata.title})`);
await g.klik(`#stories .sfilm[data-i="${nr}"]`);await vent(1500);console.log('titel               ',await st());await g.foto('/tmp/titel.jpg');console.log('linje på titlen:',await g.ev(`(e=>e.hidden+' '+e.textContent)(document.querySelector('.fly'))`));
await g.til('window.NF&&NF.k>=0',40000);await vent(2500);console.log('filmen kører        ',await st());await g.foto('/tmp/film.jpg');
await vent(9000);console.log('efter 11 s          ',await st());
await B.sluk();await vent(2000);console.log('SLUKKET 2 s         ',await st());await vent(25000);console.log('SLUKKET 27 s        ',await st());
await g.frem();await vent(1500);console.log('TÆNDT igen          ',await st());await g.foto('/tmp/igen.jpg');
await B.sluk();const t0=Date.now();await g.til('AUD.paused||AUD.ended',140000);await vent(4000);console.log('SLUKKET til slut    ',await st(),((Date.now()-t0)/1000).toFixed(0)+' s');
const talt=await g.ev('JSON.stringify(TALT)');await vent(3000);await g.frem();await vent(1500);console.log('TÆNDT efter slut    ',await st());await g.foto('/tmp/slut.jpg');
console.log('panel:',await g.ev(`document.querySelector('.fend').innerText.slice(0,120).replace(/\\n/g,' | ')`));console.log('lydstarter:',talt);await vent(21000);console.log('20 s senere, låsen:',await g.ev('JSON.stringify(WL)'),'fejl',g.er);
await B.luk();process.exit(0);
