// telefonens tilbage-knap: lukker vinduet, stopper stemmen og det stille spor, og bliver på samme side. node tilbage.mjs <port> <sprog>
import {start,vent} from './cdp.mjs';const [,,port='8106',l='da']=process.argv;const B=await start({port:9880+Math.floor(Math.random()*9)});let f=0,n=0;const T=(t,ok,x='')=>{n++;if(!ok)f++;console.log((ok?' ok   ':' FEJL ')+t+' '+(ok?'':x))};
const ny=async h=>{const g=await B.side(`http://localhost:${port}/${h}`);await g.mobil(390,664);await vent(2600);return g};
const bag=async g=>{const h=await g.send('Page.getNavigationHistory');if(h.currentIndex<1)throw Error('ingen side at gå tilbage til');await g.send('Page.navigateToHistoryEntry',{entryId:h.entries[h.currentIndex-1].id});await vent(700)};
const frem=async g=>{const h=await g.send('Page.getNavigationHistory');await g.send('Page.navigateToHistoryEntry',{entryId:h.entries[h.currentIndex+1].id});await vent(700)};
const S=async g=>JSON.parse(await g.ev(`JSON.stringify({film:!!document.querySelector('#film'),mod:document.querySelector('#mod').classList.contains('on'),dh:!!document.querySelector('#dh'),tavs:TAVS.til,lyd:!AUD.paused,cur:!!CUR,hash:location.hash,y:Math.round(scrollY),rul:document.body.style.overflow})`));
const ro=s=>!s.film&&!s.mod&&!s.dh&&!s.tavs&&!s.lyd&&!s.cur&&s.rul!=='hidden';
let g=await ny(`nour/?sprog=${l}#historier`);
// 1. film, der er i gang
await g.ev(`document.querySelectorAll('.sfilm')[4].scrollIntoView({block:'center'})`);await vent(400);const y=(await S(g)).y;await g.klik('.sfilm[data-i="4"]');await g.til(`document.querySelector('#film')`);await g.til('CUR||TAVS.til',20000);await vent(6000);let s=await S(g);T('filmen er i gang',s.film,JSON.stringify(s));await bag(g);await vent(600);s=await S(g);T('film i gang: tilbage lukker den, og alt er stille',ro(s)&&s.hash==='#historier',JSON.stringify(s));T('film i gang: samme sted på siden',Math.abs(s.y-y)<140,`${y} → ${s.y}`);
await vent(2500);s=await S(g);T('film i gang: stadig stille lidt efter',ro(s),JSON.stringify(s));
// 2. tilbage lige efter trykket, før stemmen er kommet
for(const ms of [60,350,900]){await g.klik('.sfilm[data-i="7"]');await vent(ms);await bag(g);await vent(3000);s=await S(g);T(`tilbage ${ms} ms efter trykket: lukket og stille`,ro(s)&&s.hash==='#historier',JSON.stringify(s))}
// 3. teksten og Læs højt
await g.klik('.stxt[data-i="2"]');await vent(700);s=await S(g);T('historiens tekst er åben',s.mod,JSON.stringify(s));await g.klik('#rd');await g.til('CUR||TAVS.til',15000);await vent(2500);await bag(g);await vent(500);s=await S(g);T('læs højt: tilbage lukker og stopper stemmen',ro(s)&&s.hash==='#historier',JSON.stringify(s));
// 4. en sura
await g.ev(`location.hash='koran'`);await vent(900);await g.klik('.sur[data-n="112"]');await g.til(`document.querySelectorAll('.ayah').length===4`,15000);await g.klik('.qin summary');await vent(300);await bag(g);s=await S(g);T('suraen: tilbage lukker',ro(s)&&s.hash==='#koran',JSON.stringify(s));await g.klik('.sur[data-n="112"]');await vent(900);await g.klik('#mbody .x');await vent(600);s=await S(g);T('suraen: luk-knappen efterlader ikke et ekstra trin',ro(s)&&!(await g.ev('!!(history.state&&history.state.lag)')),JSON.stringify(s));
// 5. et spil og et dhikr-spil
await g.ev(`location.hash='leg'`);await vent(1200);await g.klik('#legS .spk');await vent(1200);s=await S(g);T('spillet er åbent',s.mod,JSON.stringify(s));await bag(g);s=await S(g);T('spillet: tilbage lukker',ro(s)&&s.hash==='#leg',JSON.stringify(s));
const dk=await g.ev(`(()=>{const e=document.querySelector('[data-r],.dhk,#dhikr button');return e?(e.dataset.r!==undefined?'[data-r="'+e.dataset.r+'"]':'#dhikr button'):''})()`);if(dk){await g.klik(dk);await vent(2500);s=await S(g);const aab=s.dh||s.mod;await bag(g);await vent(500);s=await S(g);T('dhikr-spillet: åbnede, og tilbage lukker',aab&&ro(s),JSON.stringify({aab,...s}))}else T('dhikr-spil findes på siden',false);
// 6. siderne
for(const h of ['historier','duaer','bon']){await g.ev(`location.hash='${h}'`);await vent(500)}await bag(g);T('siderne: tilbage til duaer',(await S(g)).hash==='#duaer',(await S(g)).hash);await bag(g);T('siderne: tilbage til historier',(await S(g)).hash==='#historier',(await S(g)).hash);await frem(g);T('siderne: frem til duaer',(await S(g)).hash==='#duaer',(await S(g)).hash);T('den rigtige side vises',await g.ev(`document.querySelector('#duaer').offsetParent!==null&&document.querySelector('#historier').offsetParent===null`));
if(g.er.length)T('ingen fejl på siden',false,g.er.join(' / ').slice(0,300));
// 7. et delt link
g=await ny(l==='da'?'historie/nuh/':`historie/nuh/${l}/`);await g.til(`document.querySelector('#mod')?.classList.contains('on')`,15000);s=await S(g);T('delt link: historien er åben',s.mod,JSON.stringify(s));const h=await g.send('Page.getNavigationHistory');T('delt link: mellemsiden ligger ikke i vejen',!h.entries.some(e=>/historie\/nuh/.test(e.url)),JSON.stringify(h.entries.map(e=>e.url)));await bag(g);s=await S(g);T('delt link: tilbage lukker historien og viser alle historier',ro(s)&&s.hash==='#historier',JSON.stringify(s));
if(g.er.length)T('ingen fejl på siden',false,g.er.join(' / ').slice(0,300));
console.log(`${l}: ${n-f} af ${n}`);await B.luk();process.exit(f?1:0);
