// billede af hver side i fuld længde. node helside.mjs <port> <sprog> <bredde> <ud-mappe>
import {start,vent} from './cdp.mjs';import fs from 'fs';
const [,,port='8104',l='da',w='390',ud='/tmp/hs',v0]=process.argv;fs.mkdirSync(ud,{recursive:true});
const B=await start({port:9640+Math.floor(Math.random()*9)});const g=await B.side(`http://localhost:${port}/nour/?sprog=${l}`);await g.send('Emulation.setDeviceMetricsOverride',{width:+w,height:780,deviceScaleFactor:1,mobile:+w<900});await vent(3000);
for(const v of (v0?v0.split(','):['top','app','foraeldre','historier','duaer','hadith','koran','arabisk','leg','bon','islam','mening'])){await g.ev(`location.hash='${v}'`);await vent(1500);const h=await g.ev('document.documentElement.scrollHeight');
 for(let y=0;y<h;y+=600){await g.ev(`scrollTo(0,${y})`);await vent(60)}await g.ev('scrollTo(0,0)');await vent(700);
 const r=await g.send('Page.captureScreenshot',{format:'jpeg',quality:72,captureBeyondViewport:true,clip:{x:0,y:0,width:+w,height:Math.min(h,6000),scale:1}});fs.writeFileSync(`${ud}/${l}-${v}-${w}.jpg`,Buffer.from(r.data,'base64'));console.log(v,h)}
console.log('kodefejl',g.er);await B.luk();process.exit(0);
