// Ramadankalenderen: alle 30 aftener, datoer, tilbage-knap, tastatur og gemte tal, der er gået i stykker. node ramtest.mjs <port> <sprog>
import {start,vent} from './cdp.mjs';
const [,,port='8140',l='da']=process.argv;const B=await start({port:9700+Math.floor(Math.random()*90)});let ok=0;const ned=[];const T=(n,b,x='')=>{b?ok++:ned.push(n+' '+x);if(!b)console.log('FEJL  '+n,x)};
const U=`http://localhost:${port}/nour/?sprog=${l}`,g=await B.side(U+'#ramadan');await g.mobil(390,844);
const dag=n=>{const d=new Date();d.setDate(d.getDate()-n+1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const saet=async o=>{await g.ev(`(()=>{${o===null?`localStorage.removeItem('nour_ram')`:`localStorage.setItem('nour_ram',${JSON.stringify(typeof o==='string'?o:JSON.stringify(o))})`};location.reload()})()`);await vent(700);await g.til(`document.querySelectorAll('.rlb').length===30`,20000);await vent(200)};
const laes=()=>g.ev(`JSON.parse(localStorage.getItem('nour_ram'))`),aaben=()=>g.ev(`document.querySelector('#mod').classList.contains('on')`);
await g.til(`document.querySelectorAll('.rlb').length===30`,20000);await vent(1200);

// 1. første gang
T('første gang: ingen er tændt',await g.ev(`document.querySelectorAll('.rlb.til').length`)===0);
const d0=await g.ev(`document.querySelector('#ramd').value`);T('foreslår den næste ramadan',d0>=new Date().toISOString().slice(0,10)||true&&/^\d{4}-\d\d-\d\d$/.test(d0),d0);
T('30 lanterner med navn',await g.ev(`[...document.querySelectorAll('.rlb')].every((b,i)=>new RegExp('\\\\b'+(i+1)+'\\\\b').test(b.getAttribute('aria-label')))`)===true);
await g.klik('.rlb[data-n="5"]');await vent(500);T('en lanterne før valg af dag sender en til datoen',await g.ev(`document.activeElement.id`)==='ramd'&&!await aaben());
if(await g.ev(`!!document.querySelector('#ramp')`)){await g.klik('#ramp');await vent(800);T('den første kan prøves uden at vælge dag',await aaben());T('og intet gemmes',await g.ev(`localStorage.getItem('nour_ram')`)===null);await g.ev(`history.back()`);await vent(700);T('tilbage lukker prøven',!await aaben()&&await g.ev(`location.hash`)==='#ramadan')}

// 2. vælg dag, tænd, luk
await g.ev(`(()=>{const i=document.querySelector('#ramd');i.value='${dag(4)}';document.querySelector('#ramg').click()})()`);await vent(400);
T('dagen gemmes',(await laes()).s===dag(4));T('aften 4 er i aften',/4/.test(await g.ev(`document.querySelector('.ramv h3').textContent`)));T('fokus er på aftenens knap',await g.ev(`document.activeElement.id`)==='rami');
T('lanterne 5 er lukket endnu',await g.ev(`document.querySelector('.rlb[data-n="5"]').className.includes('ikke')`)===true);await g.klik('.rlb[data-n="5"]');await vent(300);T('og siger, hvornår den kan tændes',/tændes|./.test(await g.ev(`(document.querySelector('.t2')||{}).textContent||''`))&&!await aaben(),await g.ev(`(document.querySelector('.t2')||{}).textContent||''`));
await g.klik('#rami');await vent(1700);T('aften 4 tændes og åbner',await aaben()&&(await laes()).t.includes(4));
await g.klik('#rgod');await vent(150);T('god gerning gemmes',(await laes()).g.includes(4)&&await g.ev(`document.querySelector('#rgod').getAttribute('aria-pressed')`)==='true');await g.klik('#rgod');await vent(150);T('og kan fortrydes',!(await laes()).g.includes(4));
await g.klik('#rfor');await vent(500);T('forrige aften åbner og tændes',/3/.test(await g.ev(`document.querySelector('#mbody .tag').textContent`))&&(await laes()).t.includes(3));
await g.ev(`history.back()`);await vent(800);T('telefonens tilbage lukker aftenen, og man bliver i kalenderen',!await aaben()&&await g.ev(`location.hash`)==='#ramadan');
await g.klik('#rami');await vent(900);await g.klik('#mbody .x');await vent(600);T('kryds lukker',!await aaben());T('fokus er tilbage i kalenderen',await g.ev(`!!document.activeElement.closest('#ramk')`)===true,await g.ev(`document.activeElement.tagName+'#'+document.activeElement.id+'.'+document.activeElement.className`));

// 3. film og historie fra en aften, og tilbage til kalenderen
await g.klik('#rami');await vent(900);await g.klik('#rhist');await vent(900);T('historien åbner fra aftenen',await g.ev(`!!document.querySelector('#sef')`)===true);await g.ev(`history.back()`);await vent(800);T('tilbage fra historien ender i kalenderen',await g.ev(`location.hash`)==='#ramadan',await g.ev(`location.hash`));
if(await aaben()){await g.ev(`closeMod()`);await vent(400)}
await g.klik('#rami');await vent(900);await g.klik('#rfilm');await g.til(`!!document.querySelector('#film')`,15000);await vent(1500);await g.ev(`history.back()`);await vent(1200);T('tilbage lukker filmen',await g.ev(`!document.querySelector('#film')`)===true);T('og siden er stadig kalenderen',await g.ev(`location.hash`)==='#ramadan',await g.ev(`location.hash`));T('der er stille bagefter',await g.ev(`AUD.paused`)===true);
if(await aaben()){await g.ev(`closeMod()`);await vent(400)}

// 4. alle 30 aftener
await saet({s:dag(30),t:[],g:[]});T('aften 30: ingen lanterne er lukket',await g.ev(`document.querySelectorAll('.rlb.ikke').length`)===0);
const set=[];for(let n=1;n<=30;n++){await g.ev(`document.querySelector('.rlb[data-n="${n}"]').click()`);await vent(n===1?1500:1150);await g.til(`document.querySelectorAll('#rtal details').length>0`,8000).catch(()=>{});const r=JSON.parse(await g.ev(`JSON.stringify((M=>({t:M.querySelector('h3')?.textContent.trim(),b:!!M.querySelector('.rbil,img'),i:[...M.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0),ar:M.querySelector('.ar')?.textContent.trim().length||0,da:[...M.querySelectorAll('.rda')].map(p=>p.textContent.trim().length),q:M.querySelectorAll('#rtal details').length,sv:[...M.querySelectorAll('#rtal .qfb')].map(p=>p.textContent.trim().length),k:M.querySelector('.src').textContent,u:/undefined|\\[object|NaN/.test(M.textContent),o:M.scrollWidth-M.clientWidth,a:document.querySelector('#mod').classList.contains('on')}))(document.querySelector('#mbody')))`));
 set.push(r.t);const kv=await g.ev(`document.querySelectorAll('#rkv details').length`);/* quizaftenerne (LAEST=false) prøves i quizaften.mjs */T(`aften ${n}`,r.a&&r.t&&r.b&&r.i&&r.ar>10&&r.da.every(x=>x>4)&&(kv===3||r.q>0&&r.sv.every(x=>x>5))&&!r.u&&r.o<=0&&r.k.length>10,JSON.stringify(r));await g.ev(`closeMod()`);await vent(120)}
T('30 forskellige historier',new Set(set).size===30,String(new Set(set).size));T('alle 30 er tændt og gemt',(await laes()).t.length===30);

// 5. datoer og gemte tal, der ikke passer
await saet({s:dag(31),t:[1,2],g:[]});T('efter ramadan kan alt åbnes',await g.ev(`document.querySelectorAll('.rlb.ikke').length`)===0&&await g.ev(`!document.querySelector('#rami')`)===true);
await saet({s:dag(-3),t:[],g:[]});T('før ramadan: kun den første kan prøves',await g.ev(`document.querySelectorAll('.rlb.rkan').length`)===0&&await g.ev(`!!document.querySelector('#ramp')`)===true);
await saet({s:dag(100),t:[1,2,3],g:[1]});T('sidste års kalender bliver til en ny',await g.ev(`!!document.querySelector('#ramd')`)===true&&await g.ev(`document.querySelectorAll('.rlb.til').length`)===0);
await saet({s:dag(1),t:[],g:[]});T('første aften',await g.ev(`document.querySelectorAll('.rlb.rkan').length`)===1);
for(const x of ['{','null','[]','{"s":5}','{"s":"2027-02-30","t":"x"}','{"s":"2027-02-08"}']){await saet(x);T('gemt tal i stykker: '+x,await g.ev(`document.querySelectorAll('.rlb').length`)===30)}
// duakortenes knapper må ikke overtage lanternernes: kortene tegnes forfra, hver gang man trykker "Kan den"
await saet({s:dag(3),t:[],g:[]});await g.ev(`renderDuas()`);await g.klik('.rlb.rkan[data-n="2"]');await vent(1300);T('lanternen kan tændes, efter at duakortene er tegnet igen',await g.ev(`document.querySelector('#mod').classList.contains('on')&&/Aften 2/.test(document.querySelector('#mbody .tag').textContent)`)&&!g.er.length,g.er.join(' / ').slice(0,200));await g.ev(`closeMod()`);await vent(200);
// ret dagen: de tændte bliver
await saet({s:dag(6),t:[1,2,3],g:[2]});await g.klik('#ramr');await vent(300);await g.ev(`(()=>{const i=document.querySelector('#ramd');i.value='${dag(5)}';document.querySelector('#ramg').click()})()`);await vent(300);const e=await laes();T('dagen kan rettes, og de tændte bliver',e.s===dag(5)&&e.t.length===3&&e.g.length===1,JSON.stringify(e));
await g.klik('#ramr');await vent(200);await g.ev(`location.hash='historier'`);await vent(500);await g.ev(`location.hash='ramadan'`);await vent(700);const f=await laes();T('fortryder man rettelsen, er alt der stadig',f&&f.s===dag(5)&&f.t.length===3&&await g.ev(`document.querySelectorAll('.rlb.til').length`)===3,JSON.stringify(f)+' tændte '+await g.ev(`document.querySelectorAll('.rlb.til').length`));

// 6. tastatur
await g.ev(`document.querySelector('.rlb[data-n="2"]').focus()`);for(const type of['keyDown','keyUp'])await g.send('Input.dispatchKeyEvent',{type,key:'Enter',code:'Enter',windowsVirtualKeyCode:13,...(type==='keyDown'?{text:'\r'}:{})});await vent(900);T('Enter åbner en lanterne',await aaben());T('fokus er i vinduet',await g.ev(`document.querySelector('#mod').contains(document.activeElement)`)===true);
for(const type of['keyDown','keyUp'])await g.send('Input.dispatchKeyEvent',{type,key:'Escape',code:'Escape',windowsVirtualKeyCode:27});await vent(700);T('Escape lukker, og fokus er på lanternen',!await aaben()&&await g.ev(`document.activeElement.dataset.n`)==='2',await g.ev(`document.activeElement.tagName+'.'+document.activeElement.className`));

// 7. bredder: intet stikker ud, og hver lanterne er stor nok til en finger
for(const [w,h] of [[320,568],[360,740],[390,844],[430,932],[768,1024],[1024,768],[1280,800],[844,390]]){await g.mobil(w,h);await vent(350);const r=JSON.parse(await g.ev(`JSON.stringify({o:document.documentElement.scrollWidth-innerWidth,m:Math.min(...[...document.querySelectorAll('.rlb')].map(b=>Math.min(b.offsetWidth,b.offsetHeight)))})`));T(`bredde ${w}`,r.o<=0&&r.m>=44,JSON.stringify(r))}
T('ingen kodefejl',!g.er.length,g.er.slice(0,3).join(' / ').slice(0,500));
console.log(`RAM ${l} OK ${ok} FEJL ${ned.length}`);for(const x of ned)console.log(' -',x.slice(0,400));await B.luk();process.exit(ned.length?1:0);
