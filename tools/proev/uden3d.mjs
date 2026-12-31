// Virker filmen på en telefon uden 3D-grafik?
import {start,vent} from './cdp.mjs';import {spawn} from 'child_process';
const [,,mappe,navn]=process.argv,P=8380+Math.floor(Math.random()*9),srv=spawn('node',['server2.mjs',mappe,''+P],{stdio:'ignore'});await vent(800);
const B=await start({port:9561});let ok=0,ned=[];const T=(n,b,x='')=>{b?ok++:ned.push(n);console.log((b?'  ok  ':'FEJL  ')+n,x)};
const g=await B.side('about:blank',"const o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:o.call(this,t,...a)}");await g.mobil(390,780);await g.ev(`location.href='http://localhost:${P}/nour/?sprog=da#historier'`);await vent(5000);
await g.klik('#stories .sfilm[data-i="2"]');await g.til('window.NF&&NF.k===0&&!AUD.paused&&AUD.currentTime>1',25000).then(()=>T(navn+' stemmen fortæller',true),()=>T(navn+' stemmen fortæller',false));
T(navn+' uden 3D: billedet vises',/nuh-/.test(await g.ev(`document.querySelector('#film .fsc').style.backgroundImage`)),await g.ev(`document.querySelector('#film .fsc').style.backgroundImage`));
await g.ev('AUD.currentTime=AUD.duration*.55');await vent(1500);T(navn+' næste billede følger med',await g.ev('NF.k>1'),await g.ev(`NF.k+' '+document.querySelector('#film .fsc').style.backgroundImage`));await g.foto('/tmp/uden3d.jpg');
await g.klik('#film .fx');await vent(500);const f=g.er.filter(x=>/SIDEFEJL/.test(x)&&!/WebGL/.test(x));T(navn+' ingen kodefejl',!f.length,f.join('\n').slice(0,700));console.log(navn,'OK',ok,'FEJL',ned.length,ned);await B.luk();srv.kill();process.exit(0);
