// alle knapper og alt, der kan ske udefra: pause, næste, forrige, opkald, låseskærm, nyt sprog, fejl i sporet
import {start,vent} from './cdp.mjs';
const B=await start({port:9343});let ok=0,ned=[];const P=(n,b,x='')=>{b?ok++:ned.push(n);console.log((b?'  ok  ':'FEJL  ')+n,x)};
const FOER=`window.HD={};(()=>{const S=navigator.mediaSession,o=S.setActionHandler.bind(S);S.setActionHandler=(a,f)=>{HD[a]=f;return o(a,f)}})();`;
const ny=async(sprog='da',hash='historier',foer='')=>{const g=await B.side(`http://localhost:8102/nour/?sprog=${sprog}#${hash}`,FOER+foer);await vent(1700);return g};
const st=g=>g.ev(`JSON.stringify({k:NF.k,p:AUD.paused,t:AUD.currentTime,spor:AUD.src.startsWith('blob'),ic:document.querySelector('.fpl').getAttribute('aria-label'),cap:document.querySelector('.fcap').textContent.trim().slice(0,40),run:NF.stage()&&NF.stage().run,ts:NF.stage()&&NF.stage().t,sc:NF.stage()&&NF.stage().b&&NF.stage().b.sp===(await0)})`.replace('===(await0)','.t')).then(JSON.parse);
const film=async(g,i)=>{await g.klik(`#stories .sfilm[data-i="${i}"]`);await g.til('window.NF&&NF.k>=0&&AUD.src.startsWith("blob")&&!AUD.paused&&AUD.currentTime>.3',40000)};
{ // 1: knapper i filmen
 const g=await ny();await film(g,2);await vent(1500);let a=await st(g);P('film på ét spor',a.spor&&a.k===0&&!a.p);
 await g.klik('.fpl');await vent(400);a=await st(g);const t=a.t;P('pause standser stemme og billede',a.p&&a.ic==='Afspil'&&!a.run);await vent(800);a=await st(g);P('står stille på pause',Math.abs(a.t-t)<.05);
 await g.klik('.fpl');await vent(900);a=await st(g);P('fortsætter samme sted',!a.p&&a.t>t+.4&&a.t<t+1.6&&a.ic==='Pause'&&a.run,a.t.toFixed(2)+' fra '+t.toFixed(2));
 await g.klik('.fnx');await vent(700);a=await st(g);P('næste → del 1',a.k===1&&!a.p&&/^Han talte/.test(a.cap),a.cap);
 await g.klik('.fnx');await vent(700);a=await st(g);P('næste → del 2',a.k===2&&/^Allah sagde/.test(a.cap),a.cap);
 await g.klik('.fpv');await vent(700);a=await st(g);P('forrige → del 1',a.k===1&&/^Han talte/.test(a.cap),a.cap);
 await g.klik('.fpl');await vent(300);await g.klik('.fnx');await vent(800);a=await st(g);P('næste fra pause afspiller',a.k===2&&!a.p&&a.ic==='Pause'&&a.run);
 // tegneløkke: kun én, også efter skjul/vis
 await B.sluk();await vent(1500);await g.frem();await vent(600);await B.sluk();await vent(800);await g.frem();await vent(600);const x=await st(g);await vent(2000);const y=await st(g);P('kun én tegneløkke efter skjul/vis',y.ts-x.ts<2.6,(y.ts-x.ts).toFixed(2)+' s på 2 s');
 // opkald
 await g.ev('AUD.pause()');await vent(400);a=await st(g);P('opkald: knappen viser Afspil',a.ic==='Afspil'&&!a.run);await g.ev('AUD.play().then(()=>1)');await vent(400);a=await st(g);P('efter opkald: kører igen',a.ic==='Pause'&&a.run);
 // låseskærm med slukket skærm
 await B.sluk();await vent(500);a=await st(g);const k0=a.k;await g.ev('HD.nexttrack()');await vent(700);a=await st(g);P('låseskærm næste (slukket)',a.k===k0+1&&!a.p,`${k0}→${a.k}`);
 await g.ev('HD.pause()');await vent(300);a=await st(g);P('låseskærm pause (slukket)',a.p&&a.ic==='Afspil');await g.ev('HD.play()');await vent(600);a=await st(g);P('låseskærm afspil (slukket)',!a.p);
 await vent(3500);await g.ev('HD.previoustrack()');await vent(500);const b=await st(g);P('låseskærm forrige begynder delen forfra',b.k===a.k&&b.t<a.t+1);await g.ev('HD.previoustrack()');await vent(500);a=await st(g);P('låseskærm forrige igen → delen før',a.k===b.k-1);
 await g.frem();await vent(1200);a=await st(g);P('tændt: billede og stemme passer',!a.p&&a.run,JSON.stringify([a.k,a.cap]));
 // nyt sprog midt i
 await g.ev(`NOUR_TALE.vaelg('en').then(()=>1)`);await vent(1500);a=await st(g);const s1=await g.ev('AUD.src');P('nyt oplæsningssprog fortsætter samme del',!a.p&&(/\/en\//.test(s1)||a.spor),s1.slice(-40)+' k='+a.k);
 await g.til('AUD.src.startsWith("blob")',40000);P('engelsk samles også til ét spor',true);
 // luk
 await g.klik('.fx');await vent(500);P('luk: stille, låsen sluppet, låseskærm ryddet',await g.ev(`AUD.paused&&!document.querySelector('#film')&&WL.nu===0&&!navigator.mediaSession.metadata&&!HD.nexttrack`));
 await vent(1500);P('ingen fejl på siden',!g.er.length,g.er.join(' / '))}
{ // 2: slukket allerede på titlen
 const g=await ny();await g.klik('#stories .sfilm[data-i="6"]');await vent(1200);await B.sluk();await vent(12000);const a=await g.ev(`JSON.stringify({k:NF.k,p:AUD.paused,t:AUD.currentTime,s:AUD.src.startsWith('blob')})`).then(JSON.parse);P('slukket på titlen: historien går i gang alligevel',a.s&&!a.p&&a.t>3,JSON.stringify(a));
 await g.frem();await vent(1500);const b=await st(g);P('tændt: scenen er bygget',b.sc!=null&&b.run&&b.k>=0,b.cap);await g.foto('/tmp/titel-slukket.jpg');P('ingen fejl',!g.er.length,g.er.join(' / '))}
{ // 3: sporet kan ikke laves → én del ad gangen, også med slukket skærm
 const g=await ny('da','historier',`const F0=window.fetch;window.fetch=(u,...r)=>/historie-.*mp3|pakke/.test(u)?Promise.reject(Error('test')):F0(u,...r);`);await g.klik('#stories .sfilm[data-i="21"]');await g.til('window.NF&&NF.k>=0&&!AUD.paused',40000);await vent(800);let a=await st(g);P('uden spor: del for del',!a.spor&&!a.p&&a.k===0);
 await B.sluk();await g.til('NF.k>=2',60000);a=await st(g);P('uden spor og slukket: næste del starter selv',a.k>=2,'k='+a.k);await g.frem();await vent(1200);a=await st(g);P('uden spor, tændt igen: scenen følger med',a.sc!=null&&a.run&&!a.p,a.cap);P('ingen fejl',!g.er.filter(x=>!/test/.test(x)).length,g.er.join(' / '))}
{ // 4: sporet går i stykker midt i → fortsætter del for del
 const g=await ny();await film(g,3);await vent(1200);await g.ev(`AUD.onerror&&AUD.onerror()`);await vent(900);const a=await st(g);P('spor i stykker: fortsætter del for del',!a.spor&&!a.p&&a.k===0);P('ingen fejl',!g.er.length,g.er.join(' / '))}
console.log('OK',ok,'FEJL',ned.length,ned);await B.luk();process.exit(0);
