/* Ramadankalenderen: 30 lanterner på en snor, én til hver aften. Familien vælger selv, hvilken dag ramadan begyndte hos dem, og alt bliver på telefonen.
   Lanterne n hører til aftenen på den n'te fastedag. Aftenen efter dag 20 er den 21. nat: dér begynder ramadans sidste ti nætter, og derfor ligger Laylat al-Qadr i lanterne 20.
   Versionstallene på spil.js og laer.js skal være de samme som i index.html, ellers hentes de to gange */
import {GODT} from './spil.js?v=14';
const D=864e5,S1=s=>document.querySelector(s);

/* fire nye korte historier. Kilderne er slået op 31.12.2026. En, der har forstand på islam, skal læse dem, før de udgives */
export const NYE={
ramadan:{ic:'🌙',t:'Ramadan begynder',src:'Koranen 2:183–187. Bukhari 1904 og 1909, Abu Dawud 2356 og 4403',ref:'2:185',bil:'maane',
 p:['Kig op på himlen i aften. Kan I finde månen? Når den nye måne er set, begynder ramadan, og muslimer i hele verden er med.','Ramadan er en helt særlig måned. Det var i ramadan, Allah sendte Koranen ned for at vise mennesker den rigtige vej.','De voksne faster om dagen. De spiser og drikker ikke, fra det første morgenlys til solen går ned. Er man syg eller på rejse, må man vente og faste andre dage i stedet. Børn behøver ikke at faste, før de er store.','At faste er også at passe på sine ord. Vil nogen skændes, kan man sige: "Jeg faster." Det lærte Profeten Muhammad ﷺ os.','Når solen går ned, må man spise igen. Profeten Muhammad ﷺ begyndte med et par dadler, og havde han ingen, drak han lidt vand. Hvad vil I gerne have på bordet i aften? Godnat. 🌙'],
 q:[['Hvorfor er ramadan en særlig måned?','Det var i ramadan, Allah sendte Koranen ned.'],['Hvad kan man sige, hvis nogen vil skændes, mens man faster?','"Jeg faster." Så er det nemmere at lade være med at blive vred.']]},
qadr:{ic:'✨',t:'Natten, der er bedre end tusind måneder',src:'Koranen 97:1–5. Bukhari 2017 og 2024, Tirmidhi 3513',ref:'97:3',bil:'stjerner',
 p:['Nu begynder ramadans sidste ti nætter. I en af dem gemmer der sig en helt særlig nat. Den hedder Laylat al-Qadr.','Det var den nat, Allah sendte Koranen ned. Allah siger, at den nat er bedre end tusind måneder. Det er mere end firs år!','Den nat kommer englene ned, og der er fred, lige til det bliver morgen.','Hvilken nat er det? Profeten Muhammad ﷺ sagde, at vi skal lede efter den i de ulige nætter blandt de sidste ti. Derfor beder mange lidt ekstra i den tid.','Aisha spurgte Profeten Muhammad ﷺ, hvad hun skulle sige den nat. Han lærte hende en lille dua: "O Allah, Du tilgiver, og Du elsker at tilgive, så tilgiv mig." Den kan du også sige. Godnat. 🌙'],
 q:[['Hvornår skal vi lede efter Laylat al-Qadr?','I de ulige nætter blandt ramadans sidste ti.'],['Hvad vil du gerne bede Allah om i nat?','Det bestemmer du selv. Allah hører dig altid.']]},
fitr:{ic:'🌾',t:'Gaven før festen',src:'Bukhari 1503, Abu Dawud 1609',ref:'2:185',bil:'kurv',
 p:['Snart er ramadan slut, og så er det eid. Men først er der en gave, der skal gives. Den hedder zakat al-fitr.','Profeten Muhammad ﷺ sagde, at den skal gives for alle muslimer i familien, både store og små.','Dengang gav man dadler eller byg. Gaven er mad til dem, der har brug for det. Og den gør fasten ren igen, hvis man kom til at sige noget, man ikke burde.','Den skal gives, før man går til eid-bønnen. Spørg jeres moské, hvor meget det er i år, og hvordan I giver den.','Tænk på et barn, der får god mad på bordet til festen, fordi nogen huskede at give. Måske var det jer! Godnat. 🌙'],
 q:[['Hvornår skal zakat al-fitr gives?','Før man går til eid-bønnen.'],['Hvem er gaven til?','Til dem, der har brug for mad.']]},
id:{ic:'🕌',t:'Er det eid i morgen?',src:'Koranen 2:185. Bukhari 953, 974, 975 og 1907',ref:'2:185',bil:'moske',
 p:['I aften kigger mange efter den nye måne. Er den set, er det eid i morgen. Er den ikke set, bliver ramadan 30 dage, og så er der én aften mere. Jeres moské fortæller, hvornår det er eid hos jer.','Eid al-Fitr er festen efter ramadan. I Koranen siger Allah, at vi skal gøre dagene færdige, prise Ham og være taknemmelige.','Om morgenen spiste Profeten Muhammad ﷺ nogle dadler, før han gik til eid-bønnen. Han spiste et ulige antal, for eksempel tre eller fem.','Både mænd, kvinder og børn gik med ud til bønnen.','Hvem vil I ønske glædelig eid, når dagen kommer? Eid mubarak, og godnat. 🌙'],
 q:[['Hvad spiste Profeten Muhammad ﷺ, før han gik til eid-bønnen?','Nogle dadler, et ulige antal.'],['Hvem kan I gøre glad på eid?','Måske en nabo, en, der er alene, eller nogen, I ikke har set længe.']]}};

/* to duaer, der hører ramadan til. Resten kommer fra sidens egne */
const IFTAR={w:'Når fasten brydes',ar:'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',tr:'Dhahaba adh-dhama\'u wabtallatil-\'uruqu wa thabatal-ajru in sha Allah',da:'Tørsten er væk, årerne er våde igen, og lønnen er sikker, hvis Allah vil.',s:'Abu Dawud 2357'},
 QADR={w:'Når man leder efter Laylat al-Qadr',ar:'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',tr:'Allahumma innaka \'afuwwun tuhibbul-\'afwa fa\'fu \'anni',da:'O Allah, Du tilgiver, og Du elsker at tilgive, så tilgiv mig.',s:'Tirmidhi 3513'};

/* hvilken historie hører til hvilken aften: sidens 26 i deres egen rækkefølge og de fire nye på deres plads */
const N=STORIES.map(s=>s.id),R=['ramadan',...N.slice(0,18),'qadr',...N.slice(18,25),'fitr','id',N[25]];
/* de fleste spørgsmål er nr. 2 i laer.js, for det er dem, man kan snakke om. Her passer nr. 1 bedre */
const ET=['nuh','yusuf','ayyub','musa-hav','dawud','sulayman','yunus','zakariya','muhammad','hulen','luqman'];

/* ── dagene ── */
const nul=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),tal=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,fra=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)},plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
let IDAG=nul(new Date());
/* den næste ramadan efter kalenderen (Umm al-Qura). Er vi midt i ramadan, er det den, der er i gang */
function gaet(){try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'}),m=d=>Object.fromEntries(f.formatToParts(d).map(p=>[p.type,+p.value]));let d=IDAG,x=m(d);if(x.month===9)return plus(d,1-x.day);for(let i=0;i<380;i++){d=plus(IDAG,i);x=m(d);if(x.month===9&&x.day===1)return d}}catch(e){}return fra('2027-02-08')}
const dato=(d,o)=>{try{return d.toLocaleDateString(NOUR_LANG==='ku'?'ku-Latn-TR':(NOUR_LANGS.find(x=>x[0]===NOUR_LANG)||[])[2]||'da-DK',{calendar:'gregory',...o})}catch(e){return d.toLocaleDateString('da-DK',o)}},lang={weekday:'long',day:'numeric',month:'long'};
let G=null;
function hentG(){G=LS.get('nour_ram',null);if(G&&(!/^\d{4}-\d\d-\d\d$/.test(G.s)||(IDAG-fra(G.s))/D>75))G=null;if(G){G.t=G.t||[];G.g=G.g||[]}}
const gemG=()=>LS.set('nour_ram',G),nr=()=>G?Math.round((IDAG-fra(G.s))/D)+1:0;/* 1 = den første fastedag */

/* ── tegninger. Ingen mennesker og ingen dyr ── */
const FARVE=['#ffcf6b','#7fe3c4','#ff9db0','#8fb6ff','#d6a8ff'];
const SYM=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="rlan" viewBox="0 0 60 96"><path class="rm" d="M30 0v9M22 17q8-12 16 0z"/><circle class="rs" cx="30" cy="10" r="3.4"/><path class="rm" d="M14 31q3-14 16-15 13 1 16 15z"/><path class="rg" d="M15 33h30l5 13-5 29H15l-5-29z"/><path class="rl" d="M30 41c6 8 7 12 7 16a7 7 0 0 1-14 0c0-4 1-8 7-16z"/><path class="rs" d="M15 33h30l5 13-5 29H15l-5-29zM10 46h40M24 33l-3 13 3 29M36 33l3 13-3 29"/><path class="rm" d="M13 75h34l3 7H10zM18 82h24l-4 6H22z"/></symbol></svg>`;
const himmel=(x,m='')=>`<svg class="rbil" viewBox="0 0 720 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="rh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1033"/><stop offset=".65" stop-color="#2a2f6e"/><stop offset="1" stop-color="#5b4478"/></linearGradient><radialGradient id="rg0"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient></defs><rect width="720" height="400" fill="url(#rh)"/>${Array.from({length:46},(_,i)=>`<circle cx="${(i*157+40)%720}" cy="${(i*i*37+i*23)%250+8}" r="${1+i%3*.6}" fill="#fff" opacity="${.35+i%4*.15}"/>`).join('')}${m}${x}</svg>`;
const by='<path d="M0 400v-62h60v-26h44v26h52v-44q36-40 72 0v44h70v-92l12-22 12 22v92h40v-34q62-86 124 0v34h40v-92l12-22 12 22v92h60v-30h50v30h60v62z" fill="#0d1233"/>';
const maane=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*2.4}" fill="url(#rg0)"/><path d="M${x} ${y-r}a${r} ${r} 0 1 0 ${r*.86} ${r*1.5} ${r*.82} ${r*.82} 0 1 1-${r*.86}-${r*1.5}z" fill="#ffe9b0"/>`;
const lan=(x,y,h,f)=>`<path d="M${x} 0V${y}" stroke="#c99a3c" stroke-width="2"/><circle cx="${x}" cy="${y+h*.55}" r="${h*.75}" fill="url(#rg0)" opacity=".7"/><use href="#rlan" x="${x-h*.31}" y="${y}" width="${h*.62}" height="${h}" style="--f:${f}" class="tn"/>`;
const BIL={maane:()=>himmel(by,maane(540,110,52)),
 stjerner:()=>himmel(by,[[120,70],[300,44],[470,96],[610,52]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="60" fill="url(#rg0)"/><path d="M${x} ${y-20}l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="#fff6d8"/>`).join('')),
 kurv:()=>himmel(`<path d="M0 400v-86q360-40 720 0v86z" fill="#241b3d"/><ellipse cx="360" cy="336" rx="190" ry="22" fill="#120d26" opacity=".6"/><path d="M232 236h256l-26 98q-102 26-204 0z" fill="#b9814a"/><path d="M238 260h244M245 286h230M252 312h216" stroke="#8a5a2d" stroke-width="7"/><g fill="#6b3a1f">${Array.from({length:17},(_,i)=>`<ellipse cx="${256+i%9*26}" cy="${i<9?232:214}" rx="16" ry="10" transform="rotate(${i*37%60-30} ${256+i%9*26} ${i<9?232:214})"/>`).join('')}</g><path d="M224 226q136 34 272 0l-6 20q-130 30-260 0z" fill="#d49a5c"/>`,lan(110,40,130,'#ffcf6b')+lan(620,70,120,'#7fe3c4')),
 moske:()=>himmel(by+[96,250,410,560,664].map((x,i)=>`<circle cx="${x}" cy="${330-i%2*14}" r="7" fill="#ffd98a"/>`).join(''),maane(150,90,34)+lan(330,0,96,'#ffcf6b')+lan(430,20,110,'#ff9db0')+lan(600,6,100,'#8fb6ff'))};

const CSS=`.ramn{position:relative;overflow:hidden;border-radius:28px;padding:18px 14px 74px;background:radial-gradient(circle at 82% 9%,rgba(255,233,176,.2),transparent 24%),linear-gradient(#0b1030,#20296099 62%,#46366c);border:1px solid var(--line)}
.ramn::after{content:'';position:absolute;inset-inline:0;bottom:-1px;height:62px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 80' preserveAspectRatio='xMidYMax slice'%3E%3Cpath d='M0 80V52h50V40h40v12h60V32q30-34 60 0v20h70V14l9-14 9 14v38h50V34q50-58 100 0v18h50V14l9-14 9 14v38h64V38h46v14h94v28z' fill='%230a0f2a'/%3E%3C/svg%3E") center bottom/720px 100% repeat-x;pointer-events:none}
.snor{position:relative;display:grid;gap:6px 0}.rk{position:relative;display:grid;grid-template-columns:repeat(5,1fr);padding-top:4px}.rk>svg{position:absolute;inset:0 0 auto;width:100%;height:34px;overflow:visible}.rk>svg path{fill:none;stroke:#c99a3c;stroke-width:2;vector-effect:non-scaling-stroke}
.rlb{--f:#ffcf6b;position:relative;z-index:1;background:none;border:0;color:var(--mut);padding:0 0 8px;min-height:44px;font:700 16px/1 Fredoka,FredokaF,sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;border-radius:18px;transform-origin:50% 0}.rlb:nth-of-type(1),.rlb:nth-of-type(5){margin-top:7px}.rlb:nth-of-type(2),.rlb:nth-of-type(4){margin-top:18px}.rlb:nth-of-type(3){margin-top:23px}
.rlb svg{width:min(52px,86%);height:78px;overflow:visible;transition:filter .7s}#rlan .rm{fill:#a9813a}.rm{stroke:#a9813a;stroke-width:1.6}.rs{fill:none;stroke:#a9813a;stroke-width:1.6}.rg{fill:var(--glas,#2a3264);transition:fill .7s}.rl{fill:var(--lys,#141a40);transition:fill .7s}
.tn{--glas:var(--f);--lys:#fffbe8}.rlb.til{color:#fff}.rlb.til svg{filter:drop-shadow(0 0 13px var(--f))}.rlb.ikke{cursor:default;opacity:.62}.rlb.kan{color:var(--gold)}.rlb.kan svg{filter:drop-shadow(0 0 5px rgba(255,207,107,.55))}
.rlb.nu::after{content:'';position:absolute;inset:-3px 6% 0;border:2px solid var(--gold);border-radius:18px;pointer-events:none}.rlb.valg{opacity:.8}.rlb.valg svg{opacity:.8}
@media(prefers-reduced-motion:no-preference){.rlb.nu{animation:rvug 4.5s ease-in-out infinite}@keyframes rvug{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}}
.ramv{margin:0 0 18px;display:grid;gap:12px}.ramv h3,.ramv p{margin:0}.ramv .rad{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.ramv input{min-height:48px;padding:8px 14px;border-radius:14px;border:1px solid var(--line);background:#0f1740;color:#fff;font:600 17px/1.2 inherit;font-family:inherit;color-scheme:dark}
.rbil{display:block;width:100%;height:auto;aspect-ratio:9/5;border-radius:18px;margin:14px 0}.raf img{display:block;width:100%;height:auto;border-radius:18px;margin:14px 0}.raf h4{font:600 21px Fredoka,FredokaF,sans-serif;margin:26px 0 8px}.raf .ar{font-size:30px;line-height:1.9;text-align:center}.raf .rtr{text-align:center;font-style:italic;color:var(--mut);margin:4px 0}.raf .rda{text-align:center;margin:4px 0}.raf .rmid{text-align:center}.raf .rnv{display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-top:26px}
@media(min-width:760px){.ramn{padding:26px 26px 96px}.snor{grid-template-columns:1fr 1fr;gap:16px 0}.rlb svg{width:62px;height:92px}.ramn::after{height:84px;background-size:760px 100%}}`;

/* ── siden ── */
let el=null;
export function vis(){el=S1('#ramk');if(!el)return;if(!S1('#ramcss')){const s=document.createElement('style');s.id='ramcss';s.textContent=CSS;document.head.append(s);document.body.insertAdjacentHTML('beforeend',SYM)}
 IDAG=nul(new Date());hentG();tegn()}
const maa=n=>G?n<=nr():n===1;/* den første må altid prøves, så man kan se, hvad der er i en lanterne */
function tegn(){const n=nr(),d=gaet(),i=G&&n>=1&&n<=30;
 let h='';
 if(!G){const om=Math.round((d-IDAG)/D);h=`<h3>Hvilken dag begynder ramadan hos jer?</h3><p>Efter kalenderen er det omkring <b data-nt>${dato(d,{...lang,year:'numeric'})}</b>. Følg jeres moské. I kan altid rette dagen.</p><div class="rad"><input type="date" id="ramd" value="${tal(d)}" aria-label="Den første fastedag"><button class="btn b1" id="ramg">Gem dagen</button>${om>0?'<button class="btn b2" id="ramp">Prøv den første lanterne</button>':''}</div>`}
 else{const ov=n<1?`<h3><span>Ramadan begynder</span> <span data-nt>${dato(fra(G.s),lang)}</span></h3>`:n>30?'<h3>Ramadan er slut for i år. I kan stadig åbne alle lanternerne.</h3>':`<h3><span>I aften:</span> <span>Aften ${n}</span></h3>`;
  h=`${ov}<div class="rad">${i?`<button class="btn b1" id="rami">${G.t.includes(n)?'Åbn aftenens lanterne':'Tænd aftenens lanterne'}</button>`:n<1?'<button class="btn b2" id="ramp">Prøv den første lanterne</button>':''}<button class="btn b2" id="ramr">Ret dagen</button></div>`}
 const lb=k=>{const t=G&&G.t.includes(k),kan=maa(k),kl=t?'til':G?(kan?'kan':'ikke'):'valg';return`<button class="rlb ${kl}${i&&k===n?' nu':''}" data-n="${k}" style="--f:${FARVE[(k-1)%5]}" aria-label="Aften ${k}"${t?' aria-pressed="true"':''}><svg class="${t?'tn':''}" aria-hidden="true"><use href="#rlan"/></svg><span data-nt>${k.toLocaleString(NOUR_LANG==='ar'?'ar-EG':NOUR_LANG==='fa'?'fa-IR':'da-DK')}</span></button>`};
 el.innerHTML=`<div class="card ramv">${h}</div><div class="ramn"><div class="snor">${[0,1,2,3,4,5].map(r=>`<div class="rk"><svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2Q50 50 100 2"/></svg>${[1,2,3,4,5].map(k=>lb(r*5+k)).join('')}</div>`).join('')}</div></div><p class="note" style="margin-top:16px"><span>Har I misset en aften, kan I altid tænde den senere. Intet går tabt.</span> <span>Den 30. lanterne er kun til de år, hvor ramadan bliver 30 dage.</span> <span>Børn behøver ikke at faste for at være med.</span></p>`;
 el.querySelectorAll('.rlb').forEach(b=>b.onclick=()=>tryk(+b.dataset.n,b));
 const g=S1('#ramg');if(g)g.onclick=()=>{const v=S1('#ramd').value;if(!/^\d{4}-\d\d-\d\d$/.test(v))return;const f=G||{};G={s:v,t:f.t||GEM.t||[],g:f.g||GEM.g||[]};gemG();tegn();S1('#rami,#ramr').focus({preventScroll:true})};
 const r=S1('#ramr');if(r)r.onclick=()=>{GEM=G;G=null;tegn();S1('#ramd').value=GEM.s;S1('#ramd').focus({preventScroll:true})};
 const p=S1('#ramp');if(p)p.onclick=()=>aften(1);const a=S1('#rami');if(a)a.onclick=()=>tryk(n,el.querySelector(`.rlb[data-n="${n}"]`))}
let GEM={};/* når dagen rettes, bliver de tændte lanterner ved med at være tændt */
function tryk(n,b){if(!maa(n)){if(!G)return S1('#ramd').focus();toast2(b,'Den kan tændes '+dato(plus(fra(G.s),n-1),lang),3200);return}
 if(!G||G.t.includes(n))return aften(n);G.t.push(n);gemG();b.className=b.className.replace('kan','til');b.setAttribute('aria-pressed','true');b.querySelector('svg').classList.add('tn');b.scrollIntoView({block:'nearest'});
 setTimeout(()=>{aften(n);tegn()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:900)}

/* ── én aften ── */
const lyd=(b,id,t,l)=>{const t0=b.textContent;if(b.dataset.paa){stopAll();return}stopAll();b.dataset.paa=1;b.textContent='⏸ Stop';const slut=()=>{delete b.dataset.paa;b.textContent=t0};play([].concat(id),[].concat(t),l,{end:slut,none:()=>{slut();toast2(b,HOWTO(l==='ar-SA'?'arabisk':'dansk'),8000)}})};
function aften(n){const id=R[n-1],ny=NYE[id],i=N.indexOf(id),s=ny||STORIES[i],d=id==='ramadan'?IFTAR:n>=20&&n<=28&&n%2===0?QADR:DUAS[(n-2+DUAS.length)%DUAS.length],gi=(n-1)%GODT.length,M=S1('#mbody');stopAll();
 M.innerHTML=`<div class="raf"><button class="x" aria-label="Luk">✕</button><span class="tag">Aften ${n}</span><h3>${s.ic} ${s.t}</h3>${ny?BIL[ny.bil]():`<img src="${forside(s)}" alt="" width="720" height="480">`}
<div style="display:flex;gap:8px;flex-wrap:wrap">${ny?'<button class="btn b1" id="rlaes">🔊 Læs højt</button>':'<button class="btn b1" id="rfilm">▶ Se som film</button><button class="btn b2" id="rhist">📖 Læs historien</button>'}</div>
${ny?`<div class="st">${s.p.map(x=>`<p>${x}</p>`).join('')}</div>`:''}<span class="src">Kilde: ${s.src}</span>
<h4>🤲 Aftenens dua</h4><p class="rda"><b>${d.w}</b></p><div class="ar" lang="ar" dir="rtl">${d.ar}</div><p class="rtr" data-nt dir="ltr">${d.tr}</p><p class="rda">${d.da}</p><p class="rmid"><span class="src">${d.s}</span></p><p class="rmid"><button class="btn b2" id="rdua">🔊 Arabisk</button></p>
<h4>🌱 En god gerning</h4><p>${GODT[gi]}</p>${G?`<button class="btn b2" id="rgod" aria-pressed="${G.g.includes(n)}">${G.g.includes(n)?'✓ Det har vi gjort':'Det har vi gjort'}</button>`:''}
<h4>💬 Tal om det ved iftar</h4><div id="rtal"></div>
<div class="rnv">${n>1&&maa(n-1)?`<button class="btn b2" id="rfor">Aften ${n-1}</button>`:'<span></span>'}${n<30&&maa(n+1)?`<button class="btn b2" id="rnae">Aften ${n+1}</button>`:''}</div></div>`;
 S1('#mod').classList.add('on');document.body.style.overflow='hidden';M.scrollTop=0;M.querySelector('.x').onclick=()=>closeMod();
 const taend=k=>{if(G&&!G.t.includes(k)){G.t.push(k);gemG();tegn()}aften(k)},paa=(q,f)=>{const b=M.querySelector(q);if(b)b.onclick=()=>f(b)};
 paa('#rfilm',()=>openFilm(i));paa('#rhist',()=>openStory(i));paa('#rfor',()=>taend(n-1));paa('#rnae',()=>taend(n+1));
 paa('#rlaes',b=>lyd(b,s.p.map((_,k)=>`ram-${id}-${k}`),s.p,'da-DK'));
 const k=DUAS.indexOf(d);paa('#rdua',b=>{if(k>=0&&/Koranen/.test(d.s)){/* vers fra Koranen siges aldrig af computerstemmen */const m=d.s.match(/(\d+):(\d+)/),t0=b.textContent;if(b.dataset.paa){stopAll();return}stopAll();b.dataset.paa=1;const tok={stop(){AUD.pause();AUD.onended=null;b.textContent=t0;delete b.dataset.paa}};CUR=tok;AUD.src=recUrl(+m[1],+m[2]);AUD.playbackRate=1;AUD.onended=()=>{tok.stop();CUR=null};b.textContent='⏸ Stop';AUD.play().catch(()=>tok.stop())}else lyd(b,k>=0?`dua-${k}-ar`:`ram-dua-${d===QADR?'qadr':'iftar'}-ar`,d.ar,'ar-SA')});
 paa('#rgod',b=>{const x=G.g.indexOf(n);if(x<0)G.g.push(n);else G.g.splice(x,1);gemG();b.setAttribute('aria-pressed',x<0);b.textContent=x<0?'✓ Det har vi gjort':'Det har vi gjort'});
 const tal2=q=>{const e=M.querySelector('#rtal');if(e)e.innerHTML=q.map(([a,b])=>`<p style="margin:0 0 6px"><b>${a}</b></p><details class="qf" style="margin:0 0 14px"><summary>Se svaret</summary><div class="qfb">${b}</div></details>`).join('')};
 if(ny)tal2(ny.q);else laer().then(m=>{const q=m.SNAK[id]||[];tal2([q[ET.includes(id)?0:1]||q[0]].filter(Boolean))}).catch(()=>{})}
