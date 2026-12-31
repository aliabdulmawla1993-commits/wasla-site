// Browserens egen oversætter (Google) mod vores: node oversaet.mjs <port> <sprog>. En efterligning sætter ord ind på dansk i <font>, sådan som Chrome gør, og retter igen, hver gang de bliver ændret.
import {start,vent} from './cdp.mjs';const [,,port='8106',l='en']=process.argv;const B=await start({port:9890+Math.floor(Math.random()*9)});let f=0,n=0;const T=(t,ok,x='')=>{n++;if(!ok)f++;console.log((ok?' ok   ':' FEJL ')+t+' '+x)};
const g=await B.side(`http://localhost:${port}/nour/?sprog=${l}#historier`);await g.mobil(390,844);await vent(3500);
await g.ev(`(()=>{const D=NOUR_DA,S=NOUR_SPROG['${l}'],M=new Map(),K=s=>String(s).replace(/\\s+/g,' ').trim();S.forEach((t,i)=>{if(t&&D[i]&&K(t)!==K(D[i]))M.set(K(t),D[i])});window.OV={rettet:0,sat:0,ord:{}};
 const maa=e=>e&&!e.closest('[translate=no],script,style,textarea');
 const saet=n=>{const v=K(n.nodeValue),d=M.get(v),p=n.parentElement;if(!d||!maa(p))return;if(p.tagName==='FONT'){OV.rettet++;OV.ord[d]=(OV.ord[d]||0)+1;n.nodeValue=d;return}const a=document.createElement('font'),b=document.createElement('font');b.textContent=d;a.append(b);p.replaceChild(a,n);OV.sat++};
 const alle=r=>{const w=document.createTreeWalker(r,4),L=[];let x;while(x=w.nextNode())L.push(x);L.forEach(saet)};
 let koe=[],t=0;new MutationObserver(m=>{m.forEach(x=>{if(x.type==='characterData')koe.push(x.target);else x.addedNodes.forEach(y=>{if(y.nodeType===3)koe.push(y);else if(y.nodeType===1)alle(y)})});if(!t)t=setTimeout(()=>{t=0;const k=koe;koe=[];k.forEach(y=>y.isConnected&&saet(y))},30)}).observe(document.body,{childList:true,subtree:true,characterData:true});alle(document.body);
 document.querySelectorAll('.ar').forEach(e=>{OV.arfoer=(OV.arfoer||'')+e.textContent.slice(0,9)})})()`);
await vent(4000);const a=JSON.parse(await g.ev('JSON.stringify(OV)'));await vent(3000);const b=JSON.parse(await g.ev('JSON.stringify(OV)'));
T('efterligningen har oversat siden',a.sat>60,`${a.sat} steder`);T('de to retter ikke i hinandens ord',b.rettet<20,`rettelser frem og tilbage efter 7 s: ${b.rettet}${b.rettet?', fx '+Object.entries(b.ord).sort((x,y)=>y[1]-x[1]).slice(0,4).map(x=>x.join(' ')).join(', '):''}`);
const m=await g.ev(`document.querySelectorAll('meta[name=google][content=notranslate]').length+' '+navigator.language`);console.log('   meta og telefonens sprog:',m);
const u=await g.ev(`[...document.querySelectorAll('.ar,[lang=ar]')].filter(e=>/[\\u0600-\\u06ff]/.test(e.textContent)&&e!==document.documentElement&&!e.closest('[translate=no]')).length`);T('al arabisk på siden er mærket',u===0,`umærket: ${u}`);
if(g.er.length)T('ingen fejl på siden',false,g.er.join(' / ').slice(0,300));console.log(`${l}: ${n-f} af ${n}`);await B.luk();process.exit(f?1:0);
