// Går historien videre, når stemmen er sat i gang, men ikke kommer? node vagt.mjs <mappe> <navn>
import {start,vent} from './cdp.mjs';import {spawn} from 'child_process';
const [,,mappe,navn]=process.argv,P=8300+Math.floor(Math.random()*60);const srv=spawn('node',['server2.mjs',mappe,''+P],{stdio:'ignore'});await vent(800);const S=async x=>(await fetch(`http://localhost:${P}/__${x}`)).json(),hold=re=>S('haeng?re='+encodeURIComponent(re));
const B=await start({port:9540});let ok=0,ned=[];const T=(n,b,x='')=>{b?ok++:ned.push(n);console.log((b?'  ok  ':'FEJL  ')+n,x)};
const side=async h=>{const g=await B.side('about:blank');await g.mobil(390,780);await g.ev(`location.href='http://localhost:${P}/nour/?sprog=da#${h}'`);await vent(6500);return g};
const naar=async(g,x,ms)=>{const t=Date.now();return g.til(x,ms).then(()=>(Date.now()-t)/1e3,()=>null)};
const taler='!AUD.paused&&AUD.currentTime>.5';
const film=async(g,i=2)=>{await g.klik(`#stories .sfilm[data-i="${i}"]`);await g.til('window.NF&&NF.k===0',20000)};
{const g=await side('historier');
 // A uden problemer: første del kommer som lydfil, resten som spor
 await film(g);const a=await naar(g,taler,8000);T(navn+' normalt: stemmen kommer straks',a!==null&&a<3,a);T(navn+' normalt: del 0',await g.ev(`NF.k===0`));await g.klik('#film .fx');await vent(600);
 // B kun den første lydfil hænger: det samlede spor tager over
 await g.ev(`(async()=>{for(const n of await caches.keys()){const c=await caches.open(n);for(const k of await c.keys())if(k.url.includes('nour-lyd/')&&k.url.includes('.mp3'))await c.delete(k)}SPOR={}})()`);
 const id=await g.ev('STORIES[5].id');await hold(`historie-${id}-[0-9x]+\\.mp3|pakke\\.php`);await film(g,5);await vent(1500);T(navn+' lydfil og pakke hænger: ingen stemme endnu',!await g.ev(taler));await S('slip?kun=pakke');const b=await naar(g,taler,12000);T(navn+' første lydfil hænger: stemmen kommer fra sporet inden for 6 sek.',b!==null&&b<6,b);T(navn+' … fra del 0 og fra sporet',await g.ev(`AUD.src.startsWith('blob')&&NF.k===0&&AUD.currentTime<8`),await g.ev('AUD.currentTime'));await g.ev('AUD.currentTime=AUD.duration*.5');await vent(900);T(navn+' … og billedet følger med',await g.ev('NF.k>0&&!AUD.paused'));await g.klik('#film .fx');await S('slip');await vent(600);
 // C alt hænger: historien fortsætter som tekst, og stemmen vender tilbage
 await hold('\\.mp3|pakke\\.php');await film(g,8);const c=await naar(g,'NF.k>=1',40000),tekst=await g.ev(`document.querySelector('#film .fcap').textContent.length`);T(navn+' alt hænger: historien går videre som tekst',c!==null&&c>14&&c<36,c);T(navn+' … der er tekst på skærmen, og skærmen holdes tændt',tekst>10&&await g.ev('VAAGEN.paa'),tekst);
 const c2=await naar(g,'NF.k>=2',40000);T(navn+' … næste del venter kortere tid',c2!==null&&c2<c,c2);await S('slip');const c3=await naar(g,taler,30000);T(navn+' … stemmen kommer tilbage, når nettet svarer igen',c3!==null,c3+' del '+await g.ev('NF.k'));await g.klik('#film .fx');await vent(600);
 // D pause, mens der ventes
 await hold('\\.mp3|pakke\\.php');await film(g,9);await vent(1500);await g.klik('#film .fpl');await vent(16000);T(navn+' pause imens: historien venter',await g.ev('NF.k===0'));await g.klik('#film .fpl');const d=await naar(g,'NF.k>=1',40000);T(navn+' … og fortsætter efter Afspil',d!==null,d);await S('slip');await g.klik('#film .fx');await vent(600);
 // E læs højt
 const i2=await g.ev('STORIES[11].id');await hold(`historie-${i2}-[0-9x]+\\.mp3`);await g.klik('#stories .stxt[data-i="11"]');await vent(600);await g.klik('#rd');const e=await naar(g,taler,12000);T(navn+' læs højt: første lydfil hænger, sporet tager over',e!==null&&e<7&&await g.ev(`AUD.src.startsWith('blob')`),e);await g.klik('#rd');await vent(300);T(navn+' læs højt: Stop stopper',await g.ev('AUD.paused&&!CUR'));await S('slip');
 T(navn+' ingen kodefejl',!g.er.length,g.er.join().slice(0,300))}
{// F webhotellet siger stop hele tiden: hver del skal kunne læses
 const g=await side('historier');await S('graense?n=0&s=10&straf=900');await film(g,13);const len=await g.ev(`document.querySelector('#film .fcap').textContent.length`);const f=await naar(g,'NF.k>=1',40000);T(navn+' lyden kan slet ikke hentes: delen kan læses, før den næste kommer',f!==null&&f>=8,f+' sek. for '+len+' tegn');await S('graense');T(navn+' ingen kodefejl i F',!g.er.filter(x=>/SIDEFEJL/.test(x)).length,g.er.join().slice(0,200))}
console.log(navn,'OK',ok,'FEJL',ned.length,ned);await B.luk();srv.kill();process.exit(0);
