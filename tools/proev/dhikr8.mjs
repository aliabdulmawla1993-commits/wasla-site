// alle ni dhikr-spil med en finger: åbn, spil med bevægelsen, "Sig med stemmen", nå målet, luk. node dhikr8.mjs <port> <sprog> [spilnumre]
import {start,vent} from './cdp.mjs';import fs from 'fs';
const [,,port='8102',sprog='da',hv='0,1,2,3,4,5,6,7,8']=process.argv;fs.mkdirSync('/tmp/dh8',{recursive:true});
const B=await start({port:9470+Math.floor(Math.random()*20)});let ok=0,ned=[];const T=(n,b,x='')=>{b?ok++:ned.push(n);console.log((b?'  ok  ':'FEJL  ')+n,x)};
const W=390,H=780,px=(a)=>[(a[0]+1)/2*W,(1-a[1])/2*H];
for(const i of hv.split(',').map(Number)){
 const g=await B.side(`http://localhost:${port}/nour/?sprog=${sprog}#leg`);await g.mobil(W,H);await g.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});await vent(2500);
 await g.til(`document.querySelectorAll('#legD .spk').length===9`,20000);
 const F=async(type,p)=>g.send('Input.dispatchTouchEvent',{type,touchPoints:p?[{x:p[0],y:p[1]}]:[]});
 const tap=async p=>{await F('touchStart',p);await vent(60);await F('touchEnd')};
 await g.klik(`#legD .spk[data-r="${i}"]`);await g.til(`!!document.querySelector('#dh .dhm .go')`,40000);const id=await g.ev(`DHR.id`);
 const intro=await g.ev(`document.querySelector('#dh .dhm').innerText.replace(/\\s+/g,' ').slice(0,160)`);await g.foto(`/tmp/dh8/${sprog}-${id}-0.jpg`);
 if(await g.ev(`!!document.querySelector('#dh .dhv:not([hidden]) [data-m="10"]')`))await g.klik('#dh [data-m="10"]');
 await g.klik('#dh .go');await vent(1500);const N=()=>g.ev(`DHR.n`),til=async(n,ms=45000)=>g.til(`DHR.n>=${n}`,ms).then(()=>true,()=>false);
 const P=x=>g.ev(`JSON.stringify(${x})`).then(JSON.parse);const talt0=await g.ev('TALT.length');let r=true;
 for(let k=0;k<3&&r;k++){const n=await N();await g.til(`DHR.klarTil()&&!DHR.akt&&!DHR.hop&&!DHR.skift`,20000).catch(()=>{});
  if(id==='is')await tap([W/2,H/2]);
  else if(id==='regn'){const p=px(await P('DHR.skaerm(DHR.ring.position)'));await F('touchStart',[W/2,H*.62]);for(let s=1;s<=8;s++){await F('touchMove',[W/2+(p[0]-W/2)*s/8,H*.62+(p[1]-H*.62)*s/8]);await vent(50)}await til(n+1,30000);await F('touchEnd')}
  else if(id==='hav'){await F('touchStart',[W/2,H*.7]);for(let t=0;t<200&&await N()===n;t++){const x=await P('DHR.lx/2.7');await F('touchMove',[(Math.max(-1,Math.min(1,x))+1)/2*W,H*.7]);await vent(150)}await F('touchEnd')}
  else if(id==='nat'){const q=async()=>px(await P('(()=>{const h=DHR.F[DHR.nu];return DHR.skaerm(DHR.st[DHR.n-h.a].position)})()'));const p=await q();await F('touchStart',p);await til(n+1,20000);await F('touchEnd')}
  else if(id==='palme'){const p=px(await P('DHR.skaerm(DHR.dd.find(x=>x.visible).position)'));await tap(p)}
  else if(id==='bjerg'){await F('touchStart',[W/2,H*.8]);for(let s=1;s<=8;s++){await F('touchMove',[W/2,H*(.8-s*.05)]);await vent(40)}await F('touchEnd')}
  else if(id==='lys'){await F('touchStart',[W/2,H*.55]);await g.til('DHR.ild>=1',30000).catch(()=>{});await vent(150);await F('touchEnd')}
  else if(id==='dal'){const c=px(await P('DHR.skaerm(DHR.kl.position)'));await F('touchStart',[c[0]-60,c[1]-40]);for(let s=1;s<=120&&await N()===n;s++){const y=c[1]-40+(s*7)%80,x=c[0]+(s%2?60:-60);await F('touchMove',[x,y]);await vent(40)}await F('touchEnd')}
  else if(id==='have'){const c=px(await P('DHR.skaerm(DHR.C)')),R=95;await F('touchStart',[c[0]+R,c[1]]);for(let s=1;s<=60&&await N()===n;s++){const a=s*.32;await F('touchMove',[c[0]+Math.cos(a)*R,c[1]+Math.sin(a)*R]);await vent(45)}await F('touchEnd')}
  r=await til(n+1);if(k===1)await g.foto(`/tmp/dh8/${sprog}-${id}-1.jpg`)}
 T(`${id}: tre gange med fingeren`,r,await N());T(`${id}: stemmen siger ordene hver gang`,(await g.ev('TALT.length'))-talt0>=3,(await g.ev('TALT.length'))-talt0);T(`${id}: skærmen holdes tændt`,await g.ev('WL.nu')===1,await g.ev('JSON.stringify(WL)'));
 const bred=await g.ev(`(()=>{const f=[];document.querySelectorAll('#dh .dht>*:not([hidden]),#dh .dhk button,#dh .dhj:not([hidden])').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.left<-1||b.right>innerWidth+1||e.scrollWidth>e.clientWidth+2))f.push(e.className+' '+Math.round(b.left)+'-'+Math.round(b.right))});return f.join(' | ')})()`);T(`${id}: alt er på skærmen`,!bred,bred);
 const n1=await N();await g.klik('#dh .med');T(`${id}: "Sig med stemmen" kører selv`,await til(n1+2,60000),(await N())+' fra '+n1);
 const maal=await g.ev('DHR.maal');if(maal===10){T(`${id}: når målet`,await til(10,120000),await N());T(`${id}: slutsiden kommer`,await g.til(`!!document.querySelector('#dh .vid')`,15000).then(()=>true,()=>false));await g.foto(`/tmp/dh8/${sprog}-${id}-2.jpg`)}
 await g.klik('#dh .dhx:not(.dhl)');await vent(1500);T(`${id}: lukket, og skærmen må slukke`,await g.ev(`!document.querySelector('#dh')&&WL.nu===0`),await g.ev('WL.nu'));T(`${id}: ingen kodefejl`,!g.er.length,g.er.join(' / ').slice(0,300));await B.send('Target.closeTarget',{targetId:g.targetId})}
console.log('OK',ok,'FEJL',ned.length,ned);await B.luk();process.exit(0);
