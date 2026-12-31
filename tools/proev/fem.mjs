// tegner de fem forsider uden figurer og det nye delebillede. node fem.mjs <ud-mappe>
import {start,vent} from './cdp.mjs';import fs from 'fs';const ud=process.argv[2]||'/tmp/femud';fs.mkdirSync(ud,{recursive:true});const B=await start({port:9912});const g=await B.side('http://localhost:8111/del.html');await g.send('Emulation.setDeviceMetricsOverride',{width:1240,height:860,deviceScaleFactor:1,mobile:false});for(let i=0;i<60;i++){await vent(500);if(await g.ev('!!window.KLAR'))break}
const U={hud:0,'ibrahim-ild':3,'musa-farao':1,'musa-hav':3,salih:1,ilyas:1};
for(const [i,k] of Object.entries(U)){const q=Buffer.from((await g.ev(`tegnKort('${i}',${k},1)`)).split(',')[1],'base64');fs.writeFileSync(`${ud}/${i}-f.webp`,q);const d=Buffer.from((await g.ev(`tegnDel('${i}',${k},1)`)).split(',')[1],'base64');fs.writeFileSync(`${ud}/${i}.jpg`,d);console.log(i,q.length,d.length)}
await B.luk();process.exit(0);
