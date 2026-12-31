import {start,vent} from './cdp.mjs';import {spawn} from 'child_process';import fs from 'fs';
const [,,mappe,navn]=process.argv,P=8180+Math.floor(Math.random()*50);const srv=spawn('node',['server2.mjs',mappe,''+P],{stdio:'ignore'});await vent(700);
const B=await start({port:9450});const lyd=fs.readFileSync('/home/claude/wasla-site/cases/nour-lyd/tal-3.mp3').toString('base64');
for(let i=0;i<4;i++){const g=await B.side(`http://localhost:${P}/nour/?sprog=da#koran`);await vent(1700);await g.send('Fetch.enable',{patterns:[{urlPattern:'https://everyayah.com/*'}]});
 B.paaFetch(g.s,async p=>{await g.send('Fetch.fulfillRequest',{requestId:p.requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'audio/mpeg'},{name:'Access-Control-Allow-Origin',value:'*'}],body:lyd})});
 await g.klik('.sur[data-n="112"]');await g.til(`document.querySelectorAll('.ayah').length===4`,15000);const foer=await g.ev('VAAGEN.paa');await g.klik('#qall');await vent(500);await B.sluk();await g.til('!CUR',30000);await g.frem();await vent(i%2?2500:400);
 await g.klik('#mbody .x');const S=()=>g.ev(`JSON.stringify({aaben:document.querySelector('#mod').classList.contains('on'),paa:VAAGEN.paa,titel:!!navigator.mediaSession.metadata})`);await vent(400);const a=await S();await vent(1500);const b=await S();if(/"aaben":true/.test(b)){await g.klik('#mbody .x');await vent(800)}console.log(navn,i,'ventede',i%2?2500:400,'| åben:',foer,'| 0,4 s efter luk',a,'| 1,9 s efter',b,'| efter nyt tryk',await S(),g.er.length?g.er:'')}
await B.luk();srv.kill();process.exit(0);
