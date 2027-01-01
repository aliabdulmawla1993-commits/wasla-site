// alle lydspor på alle sprog: format, længde, og at hver del begynder dér, hvor sporet siger
import {start,vent} from './cdp.mjs';import fs from 'fs';import {execSync} from 'child_process';
const B=await start({port:9342});const g=await B.side(`http://localhost:${process.argv[2]||8102}/nour/?sprog=da#historier`);await vent(2000);
let ialt=0,fejl=[];
for(const l of ['da','en','ar','ur','fa','tr']){if(l!=='da')await g.ev(`NOUR_TALE.vaelg('${l}').then(()=>1)`);await vent(300);
 const r=JSON.parse(await g.ev(`(async()=>{const ud=[];const alle=[...STORIES.map(s=>[s.id,fuld(s).filter(p=>!p.x||HUM[p.id]).map(p=>p.id)]),...HAD.map((h,i)=>['hadith-'+i,['hadith-'+i+'-ar','hadith-'+i+'-da']])];
  for(const [id,ids] of alle){try{if(!NOUR_TALE.har(ids))throw Error('mangler klip: '+ids.filter(x=>!HUMT[x]));const S=await lydspor(ids,.8);const a=new Audio(S.url);await new Promise((r,n)=>{a.onloadedmetadata=r;a.onerror=()=>n(Error('kan ikke afspilles'))});ud.push([id,ids.length,+S.ialt.toFixed(3),+a.duration.toFixed(3),S.fra.every((f,i)=>S.del(f)===i&&S.del(f+S.len[i])===i&&S.del(f-.36)===Math.max(0,i-1))])}catch(e){ud.push([id,String(e)])}}return JSON.stringify(ud)})()`));
 for(const x of r){ialt++;if(x.length<5||Math.abs(x[2]-x[3])>.06||!x[4])fejl.push([l,...x])}
 // et enkelt spor afkodes helt med ffmpeg
 const b=await g.ev(`(async()=>{const s=STORIES[2],S=await lydspor(fuld(s).map(p=>p.id),.8);const b=await(await fetch(S.url)).arrayBuffer();let t='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode(...u.subarray(i,i+8192));return JSON.stringify({b:btoa(t),fra:S.fra,len:S.len})})()`);
 const S=JSON.parse(b);fs.writeFileSync(`/tmp/spor-${l}.mp3`,Buffer.from(S.b,'base64'));fs.writeFileSync(`/tmp/spor-${l}.json`,JSON.stringify({fra:S.fra,len:S.len}));
 console.log(l,'dele i Nuh',S.fra.length,'ffmpeg-fejl:',execSync(`ffmpeg -v warning -y -i /tmp/spor-${l}.mp3 -ac 1 -ar 24000 /tmp/spor-${l}.wav 2>&1 | head -3`).toString()||'ingen')}
console.log('spor i alt',ialt,'fejl',JSON.stringify(fejl),'sidefejl',g.er);await B.luk();process.exit(0);
