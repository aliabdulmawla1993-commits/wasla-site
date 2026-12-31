// tegner billederne til de 13 spilkort. node kort.mjs [navn,navn]
import {start,vent} from './cdp.mjs';import fs from 'fs';fs.mkdirSync('/tmp/kort',{recursive:true});const B=await start({port:9885});
const g=await B.side('http://localhost:8111/kort.html');await g.send('Emulation.setDeviceMetricsOverride',{width:1000,height:700,deviceScaleFactor:1,mobile:false});for(let i=0;i<60;i++){await vent(500);if(await g.ev('!!window.KLAR'))break}
if(g.er.length)console.log('FEJL',g.er.join('\n').slice(0,900));const N=process.argv[2]?process.argv[2].split(','):JSON.parse(await g.ev('JSON.stringify(window.KLAR||[])'));
for(const n of N){try{const d=await g.ev(`tegn('${n}')`);fs.writeFileSync(`/tmp/kort/${n}.png`,Buffer.from(d.split(',')[1],'base64'));console.log(n,'ok')}catch(e){console.log(n,'FEJL',e.message.slice(0,300))}}
if(g.er.length)console.log('FEJL',g.er.join('\n').slice(0,900));await B.luk();process.exit(0);
