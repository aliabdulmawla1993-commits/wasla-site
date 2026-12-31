// kortets billede til lanterne-spillet (576x480). node lyskort.mjs <port>
import {start,vent} from './cdp.mjs';import fs from 'fs';
const [,,port='8106']=process.argv;const B=await start({port:9851});const g=await B.side(`http://localhost:${port}/nour/?sprog=da#leg`);await g.send('Emulation.setDeviceMetricsOverride',{width:576,height:480,deviceScaleFactor:2,mobile:true});await vent(2500);
await g.klik('#legD .spk[data-r="6"]');await g.til(`!!document.querySelector('#dh .dhm .go')`,40000);await g.klik('#dh [data-m="33"]');await g.klik('#dh .go');await vent(1500);
for(const [navn,ky,sy,sz,sx] of [['a',1.5,2.8,12,.42],['b',1.1,3,12.6,.42],['c',1.7,2.6,11,.4]]){
 await g.ev(`(()=>{while(DHR.himl.children.length)DHR.himl.remove(DHR.himl.children[0]);for(let i=0;i<24;i++){DHR.haeng(i,DHR.t-9)}DHR.himl.children.forEach((o,i)=>{const u=o.userData;u.m.x*=${sx};u.m.y=4.6+(i%6)*.75+(u.m.y-3.9)*.12;u.s=.34+(i%3)*.06});DHR.n=26;DHR.p=.8;DHR.kig.y=${ky};DHR.sted.y=${sy};DHR.sted.z=${sz};if(!DHR.gammel){DHR.gammel=DHR.tegn.bind(DHR);DHR.tegn=(d,x)=>{DHR.ild=.95;DHR.gammel(d,x)}}document.querySelectorAll('#dh>*:not(canvas)').forEach(e=>e.style.visibility='hidden')})()`);await vent(2500);
 const r=await g.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(`/tmp/lys/k_${navn}.png`,Buffer.from(r.data,'base64'))}
console.log(g.er);await B.luk();process.exit(0);
