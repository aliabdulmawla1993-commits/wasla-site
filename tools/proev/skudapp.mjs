import {start,vent} from './cdp.mjs';import fs from 'fs';
const port=8104,ud='/home/claude/flet2/nour/';const B=await start({port:9390,vp:[1320,900]});const g=await B.side(`http://localhost:${port}/nour/?sprog=da`);await vent(3500);
const skud=async(f,w,h)=>{const r=await g.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(f,Buffer.from(r.data,'base64'))};
await g.mobil(390,780);await g.ev(`location.href='/nour/?sprog=da#historier'`);await vent(2500);await skud('/tmp/skud-2.png');
await g.klik('#stories .sfilm[data-i="2"]');await g.til('window.NF&&NF.k>=0&&AUD.currentTime>30||(window.NF&&NF.k>=0&&(NF.go(2),false))',9000).catch(()=>{});await vent(3500);await skud('/tmp/skud-1.png');await g.klik('.fx');await vent(500);
await g.ev(`location.hash='koran'`);await vent(900);await g.klik('.sur[data-n="1"]');await vent(1800);await skud('/tmp/skud-3.png');await g.ev('closeMod()');
await g.send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});await g.ev(`location.href='/nour/?sprog=da#top'`);await vent(4500);await skud('/tmp/skud-4.png');
await g.ev(`location.hash='app'`);await vent(900);await skud('/tmp/app-bred.png');
for(const [w,n] of [[1024,'nav1024'],[900,'nav900'],[1180,'nav1180']]){await g.send('Emulation.setDeviceMetricsOverride',{width:w,height:300,deviceScaleFactor:1,mobile:false});await vent(500);await skud(`/tmp/${n}.png`);console.log(n,await g.ev(`JSON.stringify((n=>[n.scrollWidth,n.clientWidth])(document.querySelector('nav.top')))`))}
for(const [l,n] of [['da','a1'],['ar','a2'],['ku','a3']]){await g.mobil(360,740);await g.ev(`location.href='/nour/?sprog=${l}#app'`);await vent(2200);await skud(`/tmp/${n}.png`);console.log(l,await g.ev(`document.documentElement.scrollWidth`),await g.ev(`document.querySelector('#app').dataset.st`))}
await g.ev(`document.querySelector('#app').dataset.st='iphone'`);await g.ev(`location.href='/nour/?sprog=da#app'`);await vent(1800);await g.ev(`document.querySelector('#app').dataset.st='iphone'`);await vent(200);await skud('/tmp/a4.png');await g.ev(`document.querySelector('#app').dataset.st='indbygget'`);await vent(200);await skud('/tmp/a5.png');
console.log('fejl',g.er);await B.luk();process.exit(0);
