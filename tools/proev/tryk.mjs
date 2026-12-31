// iPhonens regel: første gang må skærmen kun holdes tændt, hvis der spørges højst 5 sekunder efter et tryk. Passer siden det, også når filmen er længe om at blive hentet?
import {start,vent} from './cdp.mjs';import {spawn} from 'child_process';
const [,,mappe,navn]=process.argv,P=8120+Math.floor(Math.random()*50);const srv=spawn('node',['server2.mjs',mappe,''+P],{stdio:'ignore'});await vent(700);
const B=await start({port:9440});let ok=0,ned=[];const T=(n,b,x='')=>{b?ok++:ned.push(n);console.log((b?'  ok  ':'FEJL  ')+n,x)};
const REGEL=`window.R={bedt:0,ja:0,nej:0,nu:0};(()=>{let fast=false;const o=navigator.wakeLock;const f=t=>{R.bedt++;const a=navigator.userActivation.isActive;return new Promise((r,n)=>setTimeout(()=>{if(document.hidden||!(fast||a)){R.nej++;n(new DOMException('Permission was denied','NotAllowedError'));return}fast=true;R.ja++;R.nu++;const l=new EventTarget();l.released=false;l.release=()=>{if(!l.released){l.released=true;R.nu--;l.dispatchEvent(new Event('release'))}return Promise.resolve()};document.addEventListener('visibilitychange',()=>{if(document.hidden)l.release()});r(l)},20))};Object.defineProperty(navigator,'wakeLock',{value:{request:f},configurable:true})})();`;
const side=async(hash,forsink)=>{const g=await B.side('about:blank');await g.send('Page.addScriptToEvaluateOnNewDocument',{source:REGEL});await g.mobil(390,780);
 await g.send('Network.enable');await g.send('Network.setBypassServiceWorker',{bypass:true});
 if(forsink){await g.send('Fetch.enable',{patterns:[{urlPattern:'*.mp3*'}]});B.paaFetch(g.s,async p=>{await vent(forsink);await g.send('Fetch.continueRequest',{requestId:p.requestId}).catch(()=>{})})}
 await g.ev(`location.href='http://localhost:${P}/nour/?sprog=da#${hash}'`);await vent(2500);return g};
const R=async g=>JSON.parse(await g.ev('JSON.stringify(R)'));
for(const [n,d] of [['hurtigt net',0],['langsomt net (lyden er 7 s om at komme)',7000]]){
 const g=await side('historier',d);await g.klik('#stories .sfilm[data-i="2"]');await g.til('window.NF&&NF.k>=0&&!AUD.paused&&AUD.currentTime>2',60000);const r=await R(g);T(navn+' film, '+n+': skærmen holdes tændt',r.nu===1,JSON.stringify(r));
 await B.sluk();await vent(1500);const s=await R(g);await g.frem();await vent(5000);const t=await R(g);T(navn+' film, '+n+': igen efter slukket/tændt',s.nu===0&&t.nu===1,JSON.stringify([s.nu,t.nu]));
 await g.klik('#film .fx');await vent(1500);const u=await R(g);T(navn+' film, '+n+': sluppet efter luk',u.nu===0,JSON.stringify(u));await vent(13500);T(navn+' '+n+': stadig sluppet 15 s senere',(await R(g)).nu===0);T(navn+' '+n+': ingen kodefejl',!g.er.length,g.er.join().slice(0,200))}
{const g=await side('duaer',0);await g.ev(`document.body.click()`);const a=await R(g);T(navn+' almindeligt tryk på siden: slippes igen af sig selv',true,JSON.stringify(a));await vent(17000);T(navn+' … efter 17 s er intet holdt',(await R(g)).nu===0)}
console.log(navn,'OK',ok,'FEJL',ned.length,ned);await B.luk();srv.kill();process.exit(0);
