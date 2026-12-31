import {start,vent} from './cdp.mjs';import fs from 'fs';
const B=await start({port:9551});const g=await B.side('about:blank');
await g.send('Emulation.setUserAgentOverride',{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1',platform:'iPhone'});
await g.send('Emulation.setDeviceMetricsOverride',{width:390,height:760,deviceScaleFactor:1,mobile:true});
for(const l of ['da','ar','tr','ur','ku']){await g.ev(`location.href='http://localhost:8104/nour/?sprog=${l}&t=${l}#app'`);await vent(3500);await g.ev("document.querySelector('#app').dataset.st='iphone'");await vent(300);const r=await g.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(`/tmp/vejl-${l}.png`,Buffer.from(r.data,'base64'));console.log(l,await g.ev(`document.querySelector('#app').dataset.st+' | '+[...document.querySelectorAll('#app ol[data-a=iphone] li')].map(x=>x.textContent).join(' / ')`))}
await B.luk();process.exit(0);
