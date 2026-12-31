import {start,vent} from './cdp.mjs';
const B=await start({port:9391,vp:[1500,900]});const g=await B.side(`http://localhost:8104/nour/?sprog=da`);await vent(1500);
for(const l of ['da','en','ar','ur','fa','ku','tr']){await g.ev(`location.href='/nour/?sprog=${l}'`);await vent(1700);let u=[];for(const w of [870,940,1000,1024,1100,1200,1280,1440]){await g.send('Emulation.setDeviceMetricsOverride',{width:w,height:300,deviceScaleFactor:1,mobile:false});await vent(120);u.push(w+':'+await g.ev(`(n=>n.scrollWidth-n.clientWidth)(document.querySelector('nav.top'))`))}console.log(l,u.join('  '))}
await B.luk();process.exit(0);
