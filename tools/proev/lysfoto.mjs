// billeder af lanterne-spillet: slukket, tændt og kortets billede. node lysfoto.mjs <port>
import {start,vent} from './cdp.mjs';import fs from 'fs';
const [,,port='8106']=process.argv;const B=await start({port:9850});fs.mkdirSync('/tmp/lys',{recursive:true});
for(const [navn,w,h] of [['telefon',390,780],['kort',576,480]]){const g=await B.side(`http://localhost:${port}/nour/?sprog=da#leg`);await g.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:navn==='kort'?2:1,mobile:true});await vent(2500);
 await g.klik('#legD .spk[data-r="6"]');await g.til(`!!document.querySelector('#dh .dhm .go')`,40000);await g.klik('#dh [data-m="33"]');await g.klik('#dh .go');await vent(1500);await g.foto(`/tmp/lys/${navn}-slukket.jpg`);
 // 14 lanterner er sendt op, og den i hånden lyser næsten
 await g.ev(`(()=>{for(let i=DHR.n;i<14;i++)DHR.haeng(i,DHR.t-9);DHR.n=14})()`);await vent(3500);await g.ev(`(()=>{const t=DHR.tegn.bind(DHR);DHR.tegn=(d,x)=>{DHR.ild=.9;t(d,x)}})()`);await vent(1200);await g.foto(`/tmp/lys/${navn}-taendt.jpg`);
 await g.ev(`document.querySelectorAll('#dh>*:not(canvas)').forEach(e=>e.style.visibility='hidden')`);await vent(500);const r=await g.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(`/tmp/lys/${navn}-rent.png`,Buffer.from(r.data,'base64'));console.log(navn,await g.ev(`[...document.querySelectorAll('#dh>*')].map(e=>e.tagName+'.'+e.className).join(' ')`),g.er.slice(0,3));await B.send('Target.closeTarget',{targetId:g.targetId})}
await B.luk();process.exit(0);
