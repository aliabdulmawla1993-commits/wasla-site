// Slippes skærmlåsen altid, når filmen, historien eller spillet er lukket? node laase.mjs <port>
import {start,vent} from './cdp.mjs';const [,,port='8106']=process.argv;const B=await start({port:9870+Math.floor(Math.random()*9)});let f=0,n=0;const T=(t,ok,x='')=>{n++;if(!ok)f++;console.log((ok?' ok   ':' FEJL ')+t+' '+x)};
const g=await B.side('about:blank');await g.mobil(390,664);
const bag=async()=>{const h=await g.send('Page.getNavigationHistory');await g.send('Page.navigateToHistoryEntry',{entryId:h.entries[h.currentIndex-1].id})};
const S=()=>g.ev(`JSON.stringify({aktive:WL.nu,bedt:WL.bedt,holdt:WL.holdt,sluppet:WL.sluppet,fejl:WL.sidste,paa:VAAGEN.paa,lyd:!AUD.paused,tavs:typeof TAVS!=='undefined'&&TAVS.til})`).then(JSON.parse);
await g.send('Page.navigate',{url:`http://localhost:${port}/nour/?sprog=da#historier`});await vent(4000);
for(const [navn,gaa,ud,sek] of [['film, tilbage-knap',async()=>{await g.klik('.sfilm[data-i="2"]');await vent(12000)},bag,30],['film, tilbage med det samme',async()=>{await g.klik('.sfilm[data-i="2"]');await vent(500)},bag,24],['film, luk-knappen',async()=>{await g.klik('.sfilm[data-i="2"]');await vent(9000)},()=>g.klik('#film .fx'),24],['læs højt, tilbage',async()=>{await g.klik('.stxt[data-i="2"]');await vent(800);await g.klik('#rd');await vent(9000)},bag,24],['historiens tekst, tilbage',async()=>{await g.klik('.stxt[data-i="2"]');await vent(3000)},bag,24]]){
 await gaa();const a=await S();await ud();await vent(1500);const M=[];for(let i=0;i<sek;i+=3){M.push((await S()).aktive);await vent(3000)}const z=await S();T(navn+': låsen slippes og bliver sluppet',M.every(x=>x===0),`under: ${JSON.stringify(a)} | efter: ${M.join('')} | ${JSON.stringify(z)}`)}
console.log(`${n-f} af ${n}`);await B.luk();process.exit(f?1:0);
