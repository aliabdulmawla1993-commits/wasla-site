// alle film fra start til quiz med skærmen tændt, i hurtig gang: kommer hver del i rækkefølge med rigtig tekst og scene?
import {start,vent} from './cdp.mjs';
const [,,l='da',liste='0',fart='3',port='9350']=process.argv;const B=await start({port:+port});let ned=[];
const g=await B.side(`http://localhost:8102/nour/?sprog=${l}#historier`);await vent(2200);
for(const i of liste.split(',').map(Number)){await g.klik(`#stories .sfilm[data-i="${i}"]`);await vent(500);await g.ev('AUD.playbackRate=4');
 try{await g.til(`window.NF&&NF.k>=0&&AUD.src.startsWith("blob")&&!AUD.paused&&document.querySelector('#film .ftt').textContent===STORIES[${i}].t`,30000);
 await g.ev(`(()=>{AUD.playbackRate=${fart};window.SET=[];const s=STORIES[${i}],D=fuld(s),f=()=>{if(!document.querySelector('#film'))return;const k=NF.k,c=document.querySelector('.fcap').textContent.replace(/\\s+/g,' ').trim(),b=NF.stage()&&NF.stage().b;if(k<D.length&&(!SET.length||SET[SET.length-1][0]!==k))SET.push([k,D[k].t.replace(/\\s+/g,' ').includes(c.slice(0,20))]);if(k<D.length)SET[SET.length-1][2]=b?b.sp.t+b.sp.p.length:null;requestAnimationFrame(f)};f()})()`);
 await g.til(`document.querySelector('#film .qz')||document.querySelector('#film .fe')`,60000);await vent(350);
 const r=JSON.parse(await g.ev(`JSON.stringify({set:SET,n:fuld(STORIES[${i}]).length,quiz:!!document.querySelector('#film .qz'),lyd:AUD.src.split('/').pop().slice(0,30),id:STORIES[${i}].id})`));
 const god=r.set.length===r.n&&r.set.every((x,j)=>x[0]===j&&x[1])&&r.quiz&&/^laer-/.test(r.lyd);console.log(god?'  ok ':'FEJL ',l,r.id,r.set.length+'/'+r.n,r.quiz?'quiz':'ingen quiz',r.lyd,god?'':JSON.stringify(r.set));if(!god)ned.push(r.id)}catch(e){console.log('FEJL ',l,i,String(e).slice(0,160),await g.ev(`JSON.stringify([NF&&NF.k,AUD.src.slice(-40),AUD.paused])`));ned.push(i)}
 await g.klik('#film .fx');await vent(250)}
console.log('FÆRDIG',l,liste,'fejl:',ned.length,ned,'sidefejl:',g.er.length,g.er.slice(0,3));await B.luk();process.exit(0);
