/* Leg og lær: spil alene og sammen. Alt bygger på det, der allerede ligger på siden (historier, ord, bogstaver, duaer).
   Regler: ingen nedtælling, ingen minuspoint, ingen lodtrækning om præmier, ingen musik, ingen ansigter, og profeter spilles eller gættes aldrig med mimik. */
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const M=()=>$('#mod'),B=()=>$('#mbody');
let tok=0;const lever=t=>t===tok;
const vent=(ms,f)=>{const t=tok;setTimeout(()=>lever(t)&&f(),ms)};
/* findes der hverken indtaling eller stemme på enheden, siges det kun, når man selv har trykket på højttaleren */
const lyt=(id,t,l,cb)=>{const b=window.event&&window.event.target&&window.event.target.closest&&window.event.target.closest('.lys');return play([id],[t],l||'da-DK',Object.assign({none(){if(b)besked(HOWTO(l?'arabisk':'dansk'))}},cb))};
function besked(t){const p=B();p.querySelector('.lgn')?.remove();const d=document.createElement('p');d.className='lgn';d.setAttribute('role','status');d.textContent=t;p.querySelector('.lgh').after(d);setTimeout(()=>d.remove(),9000)}
/* ord med tydelige billeder: dyr, mad, farver, kroppen, omkring mig */
const ORD=WORDS.flatMap((g,gi)=>gi<1||gi>5?[]:g[2].map((w,wi)=>({g:gi,ar:w[0],tr:w[1],da:w[2],em:w[3],id:`ord-${gi}-${wi}`})));
const sigOrd=(o,cb)=>lyt(o.id,o.ar,'ar-SA',cb);
/* duaer: Koranvers afspilles kun som ægte recitation, aldrig med computerstemme */
function sigDua(i){const d=DUAS[i],m=/Koranen/.test(d.s)&&d.s.match(/(\d+):(\d+)/);if(!m)return lyt('dua-'+i+'-ar',d.ar.replace(/—/g,'،'),'ar-SA');
 stopAll();CUR={stop(){AUD.pause();AUD.onended=null}};AUD.src=recUrl(+m[1],+m[2]);AUD.onended=null;AUD.play().catch(()=>{})}

/* ---------- stjerner og haven ---------- */
const TING=['🌷','🌿','🏮','🌴','🌻','⛲','🌳','🌷','🍊','🏮','🌿','🌹','🌴','🪴','🌼','🏮','🌳','🌷','🍇','🌻','🌿','🪷','🏮','🌴','🌼','🌹','🌳','🌷','🌻','🕌'];
const PLADS=TING.map((_,i)=>i===5?[50,74]:i===29?[50,50]:[6+((i*37+4)%89),58+((i*17)%38)]);
const sj=()=>+LS.get('nour_sj',0)||0;
function giv(n){const f=sj();LS.set('nour_sj',f+n);have();return Math.floor((f+n)/3)>Math.floor(f/3)}
export function have(){const e=$('#have');if(!e)return;const n=sj(),nr=Math.floor(n/81),k=Math.min(30,3+Math.floor((n%81)/3));
 e.innerHTML=`<div class="hvb" role="img" aria-label="Jeres have">${Array.from({length:14},(_,i)=>`<i class="hst" style="left:${(i*29+7)%98}%;top:${(i*13+4)%34}%"></i>`).join('')}<i class="hmn"></i><i class="hjord"></i>${TING.slice(0,k).map((t,i)=>`<span class="${i===k-1?'ny':''}${i===29?' stor':''}" style="left:${PLADS[i][0]}%;top:${PLADS[i][1]}%;z-index:${Math.round(PLADS[i][1])}">${t}</span>`).join('')}</div>
 <div class="hvt"><h3>Jeres have</h3><p>Hver gang I finder et svar, får I en stjerne. For hver tredje stjerne vokser der noget nyt i haven. Den venter altid på jer, også når I holder pause.</p><div class="hvn"><b>⭐ <span data-nt>${n}</span></b>${nr?`<b>🌳 <span>Have nummer</span> <span data-nt>${nr+1}</span></b>`:''}</div></div>`}

/* ---------- ramme ---------- */
function ramme(g){tok++;sidN=0;stopAll();const b=B();b.className='mb leg';b.innerHTML=`<div class="lgh"><button class="x" aria-label="Luk">✕</button><h3><span aria-hidden="true">${g.ic}</span> <span>${g.t}</span></h3><div class="lgr"><button class="lys" aria-label="Hør reglen">🔊</button><p>${g.r}</p><button class="lya" aria-label="Lyde i spillet" title="Lyde i spillet"></button></div></div><div id="sb"></div>`;const ly=b.querySelector('.lya'),vl=()=>{const p=LS.get('nour_lyde',1)!==0;ly.setAttribute('aria-pressed',p);ly.textContent=p?'🔉':'🔇'};vl();ly.onclick=()=>{LS.set('nour_lyde',LS.get('nour_lyde',1)===0?1:0);vl();klang('pop')};
 b.querySelector('.x').onclick=()=>closeMod();b.querySelector('.lys').onclick=()=>lyt('spil-'+g.id,g.r);
 M().classList.add('on');document.body.style.overflow='hidden';b.scrollTop=0;b.querySelector('.x').focus({preventScroll:true});return $('#sb')}
/* reglen læses op første gang; derefter går spillet direkte i gang */
function start(g){const el=ramme(g),t=tok,set=LS.get('nour_regel',{});let gaaet=false;const go=()=>{if(gaaet||!lever(t))return;gaaet=true;g.f(el,g)};
 if(!set[g.id]&&g.vent){set[g.id]=1;LS.set('nour_regel',set);el.innerHTML='<div class="lgm"><button class="btn b1 stb" id="sgo">▶ <span>Start</span></button></div>';$('#sgo').onclick=()=>{stopAll();go()};lyt('spil-'+g.id,g.r)}
 else{go();if(!set[g.id]){set[g.id]=1;LS.set('nour_regel',set);lyt('spil-'+g.id,g.r)}}}
/* stien: en lanterne går fra lygte til lygte hen til moskeen, efterhånden som spillet skrider frem */
let sidN=0;
const bar=(n,af,s,fig='🏮')=>{const f=Math.min(sidN,n);sidN=n;return `<div class="lgb sti" data-nt><span class="bane" aria-hidden="true">${Array.from({length:af},(_,i)=>`<u class="${i<n?'t':''}" style="inset-inline-start:${i/af*100}%"></u>`).join('')}<i style="width:${n/af*100}%"></i><em style="--f:${f/af*100}%;--t:${n/af*100}%" class="${n>f?'gaa':''}">${fig}</em><q>🕌</q></span><b>⭐ ${s}</b></div>`};
const ro=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* små lyde fra naturen (vand, træ, sand, luft), aldrig musik eller toner */
const LYDE={pop:[900,.1,.2,.8],trae:[430,.11,.28,1.2],vand:[620,.2,.22,.7],sand:[3200,.07,.05,.5],luft:[1500,.45,.07,.4]};let STOEJ=null;
function klang(k){if(LS.get('nour_lyde',1)===0)return;try{const A=window.NCTX||(window.NCTX=new(window.AudioContext||window.webkitAudioContext)());A.resume&&A.resume();if(!STOEJ){STOEJ=A.createBuffer(1,A.sampleRate,A.sampleRate);const d=STOEJ.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const [f,l,v,q]=LYDE[k],t=A.currentTime,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=STOEJ;b.type='bandpass';b.frequency.setValueAtTime(f,t);if(k==='pop'||k==='vand')b.frequency.exponentialRampToValueAtTime(f*1.9,t+l);b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+l);s.connect(b).connect(g).connect(A.destination);s.start(t,Math.random()*.4);s.stop(t+l+.02)}catch(e){}}
/* gnister fra det sted, der blev trykket */
function gnist(b,em=['✨','⭐','🌸'],n=9){if(!b.animate||ro())return;const a=b.getBoundingClientRect(),x=a.x+a.width/2,y=a.y+a.height/2;for(let i=0;i<n;i++){const e=document.createElement('i'),v=i/n*6.283+Math.random()*.5,l=60+Math.random()*70;e.className='nlst';e.setAttribute('aria-hidden','true');e.textContent=em[i%em.length];e.style.cssText=`left:${x-16}px;top:${y-16}px;font-size:20px`;document.body.append(e);
 e.animate([{transform:'scale(.2)',opacity:1},{transform:`translate(${Math.cos(v)*l}px,${Math.sin(v)*l}px) scale(1) rotate(${v*40}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(v)*l*1.15}px,${Math.sin(v)*l*1.15+50}px) scale(.5)`,opacity:0}],{duration:900,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>e.remove()}}
/* en ting flyver fra det ene sted til det andet i en bue */
function flyv(fra,til,ind,f){if(!fra.animate||ro())return f&&f();const a=fra.getBoundingClientRect(),c=til.getBoundingClientRect(),e=document.createElement('div');e.className='nlfl';e.setAttribute('aria-hidden','true');e.innerHTML=ind;e.style.cssText=`left:${a.x}px;top:${a.y}px;width:${a.width}px;height:${a.height}px`;document.body.append(e);const x=c.x+c.width/2-a.x-a.width/2,y=c.y+c.height/2-a.y-a.height/2;
 e.animate([{transform:'none'},{transform:`translate(${x/2}px,${Math.min(y,0)/1-50+y*.2}px) scale(1.15)`,offset:.5},{transform:`translate(${x}px,${y}px) scale(.6)`}],{duration:480,easing:'ease-in-out'}).onfinish=()=>{e.remove();f&&f()}}
function slut(el,g,s,ekstra=''){stopAll();const nyt=s?giv(s):false;el.innerHTML=`<div class="lgm slut" role="status">${s?`<div class="opl" aria-hidden="true" data-nt>${Array.from({length:9},(_,i)=>`<i style="left:${4+i*11}%;animation-delay:${(i*37%9)*.28}s">🏮</i>`).join('')}</div>`:''}<div class="sst" data-nt>${'⭐'.repeat(Math.min(s,10))||'🌙'}</div><h4>${s?'Godt gået!':'Tak for legen!'}</h4>${ekstra}${nyt?'<p>🌷 <span>Der er vokset noget nyt i jeres have.</span></p>':''}<div class="lgk"><button class="btn b1" id="sig">↻ <span>Spil igen</span></button><button class="btn b2" id="sfl">Flere spil</button></div></div>`;
 $('#sig').onclick=()=>start(g);$('#sfl').onclick=()=>closeMod();B().scrollTop=0}
/* stjernen flyver op til tælleren, når svaret er rigtigt i første forsøg */
function flyvStjerne(b){const m=B().querySelector('.lgb b');if(!m||!b.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const a=b.getBoundingClientRect(),c=m.getBoundingClientRect(),x=a.x+a.width/2,y=a.y+a.height/2,s=document.createElement('i');s.className='nlst';s.setAttribute('aria-hidden','true');s.textContent='⭐';s.style.left=x-16+'px';s.style.top=y-16+'px';document.body.append(s);
 s.animate([{transform:'scale(.4)',opacity:0},{transform:'translateY(-30px) scale(1.5)',opacity:1,offset:.35},{transform:`translate(${c.x+c.width/2-x}px,${c.y+c.height/2-y}px) scale(.8)`,opacity:1}],{duration:850,easing:'ease-in-out'}).onfinish=()=>s.remove()}
/* valg: et forkert svar lukkes stille, og man må prøve igen */
function valg(rod,rigtig,faerdig){let foerste=true,ok=false;rod.querySelectorAll('[data-v0]').forEach(b=>b.onclick=()=>{if(ok||b.disabled)return;if(b.dataset.v0===String(rigtig)){ok=true;b.classList.add('r');rod.querySelectorAll('[data-v0]').forEach(x=>{if(x!==b)x.disabled=true});navigator.vibrate&&navigator.vibrate(25);klang('pop');gnist(b);if(foerste)flyvStjerne(b);faerdig(foerste)}else{foerste=false;klang('trae');b.classList.add('w','ryst');b.disabled=true}})}
const naeste=(el,f)=>{const d=document.createElement('div');d.className='lgk';d.innerHTML='<button class="btn b1 nx">Næste →</button>';el.append(d);d.firstChild.onclick=f;d.scrollIntoView({block:'nearest',behavior:'smooth'})};
/* andre valgmuligheder, uden to med samme billede eller betydning */
function andre(liste,ret,n,k){const ud=[],s=new Set([k(ret)]);for(const x of mix(liste)){if(ud.length===n)break;if(s.has(k(x)))continue;s.add(k(x));ud.push(x)}return ud}

/* ---------- røre og trække: virker ens med finger og mus. Et tryk uden at trække er stadig et tryk ---------- */
const under=(x,y,maal,b)=>document.elementsFromPoint(x,y).map(e=>e.closest(maal)).find(e=>e&&e!==b);
const glid=(b,dx,dy,ms=320)=>{if(b.animate&&!ro())b.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:ms,easing:'cubic-bezier(.3,.8,.4,1)'})};
function traekbar(b,maal,slip){let p=null,x=0,y=0,d=false,stop=0,o=null;const ren=()=>{o&&o.classList.remove('over');o=null;b.classList.remove('loeft');b.style.transform='';p=null};
 b.classList.add('tb');b.addEventListener('pointerdown',e=>{if(e.button||b.disabled||b.classList.contains('laast'))return;p=e.pointerId;x=e.clientX;y=e.clientY;d=false;try{b.setPointerCapture(p)}catch(_){}});
 b.addEventListener('pointermove',e=>{if(p!==e.pointerId)return;const dx=e.clientX-x,dy=e.clientY-y;if(!d&&Math.hypot(dx,dy)<9)return;if(!d){d=true;b.classList.add('loeft');klang('luft')}b.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;const m=under(e.clientX,e.clientY,maal,b);if(m!==o){o&&o.classList.remove('over');o=m||null;o&&o.classList.add('over')}});
 b.addEventListener('pointerup',e=>{if(p!==e.pointerId)return;const m=d&&under(e.clientX,e.clientY,maal,b),dx=e.clientX-x,dy=e.clientY-y,f=d;ren();if(!f)return;stop=e.timeStamp+400;if(!m||slip(m,dx,dy)!==true)glid(b,dx,dy)});
 b.addEventListener('pointercancel',ren);b.addEventListener('click',e=>{if(e.detail&&e.timeStamp<stop){stop=0;e.preventDefault();e.stopImmediatePropagation()}},true)}
/* første gang viser en finger, hvad man gør, så de små ikke behøver at læse */
function visFinger(fra,til){if(!fra||!til||!fra.animate||ro())return;let vaek=false;const nej=()=>{vaek=true};addEventListener('pointerdown',nej,{capture:true,once:true});vent(900,()=>{removeEventListener('pointerdown',nej,true);if(vaek||!fra.isConnected||!til.isConnected)return;const a=fra.getBoundingClientRect(),c=til.getBoundingClientRect(),e=document.createElement('div'),x=c.x+c.width/2-a.x-a.width/2,y=c.y+c.height/2-a.y-a.height/2;e.className='nlfl finger';e.setAttribute('aria-hidden','true');e.textContent='👆';e.style.cssText=`left:${a.x+a.width/2-26}px;top:${a.y+a.height/2-10}px;width:52px;height:52px`;document.body.append(e);
 const v=()=>{e.remove();removeEventListener('pointerdown',v,true);removeEventListener('scroll',v,true)};addEventListener('pointerdown',v,true);addEventListener('scroll',v,true);e.animate([{transform:'none',opacity:0},{transform:'none',opacity:1,offset:.15},{transform:`translate(${x}px,${y}px)`,opacity:1,offset:.8},{transform:`translate(${x}px,${y}px)`,opacity:0}],{duration:1900,iterations:2,easing:'ease-in-out'}).onfinish=v})}

/* ---------- spil alene ---------- */
function hoer(el,g){const R=mix(ORD).slice(0,8);let i=0,s=0;(function ny(){if(i>=R.length)return slut(el,g,s);const o=R[i],op=mix([o,...andre(i<4?ORD:ORD.filter(x=>x.g===o.g),o,i<4?3:5,x=>x.em)]);
 el.innerHTML=bar(i,R.length,s)+`<div class="lgm hhr"><button class="stor hh" aria-label="Hør igen">🔊</button><p class="lgq">Flyt lygten rundt i mørket, og tryk på det, du hørte.</p></div><div class="nat n${op.length}"><i class="nmn" aria-hidden="true"></i>${op.map((x,k)=>`<button data-v0="${x.id}" aria-label="${x.da}" style="--dx:${(k*37%5-2)*7}%;--dy:${(k*53%5-2)*6}%">${x.em}</button>`).join('')}<i class="lygte" aria-hidden="true" data-nt><b>🔦</b></i></div><div class="sv" aria-live="polite"></div>`;
 el.querySelector('.hh').onclick=()=>sigOrd(o);sigOrd(o);
 const n=el.querySelector('.nat'),l=n.querySelector('.lygte');let X=0,Y=0,nk=null,roert=false;
 const til=(x,y)=>{const b=n.getBoundingClientRect();X=Math.max(0,Math.min(b.width,x-b.x));Y=Math.max(0,Math.min(b.height,y-b.y));l.style.transform=`translate(${X}px,${Y}px)`},midt=b=>{const r=b.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},
 lyst=b=>{const c=n.getBoundingClientRect(),m=midt(b);return Math.hypot(m[0]-c.x-X,m[1]-c.y-Y)<l.offsetWidth*.42};
 const foerst=n.querySelector('button');til(...midt(foerst));l.classList.add('blid');if(!i)[1,2,0].forEach((k,j)=>vent(1300*(j+1),()=>{if(!roert)til(...midt(n.querySelectorAll('button')[k]))}));
 const roer=()=>{if(!roert){roert=true;l.classList.remove('blid')}};
 n.addEventListener('pointerdown',e=>{roer();const b=e.target.closest('button');nk={b,ok:!b||lyst(b),x:e.clientX,y:e.clientY};til(e.clientX,e.clientY)});
 n.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||nk){roer();til(e.clientX,e.clientY)}});const slip=()=>setTimeout(()=>nk=null,60);n.addEventListener('pointerup',slip);n.addEventListener('pointercancel',slip);
 n.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){roert=true;l.classList.add('blid');til(...midt(e.target))}});
 /* et tryk i mørket tænder kun lyset; ligger tingen i lyset, er det et svar */
 n.addEventListener('click',e=>{if(e.detail&&nk&&(!nk.ok||Math.hypot(e.clientX-nk.x,e.clientY-nk.y)>12)){e.stopPropagation();e.preventDefault()}},true);
 valg(el,o.id,f=>{if(f)s++;i++;n.classList.add('dag');el.querySelector('.sv').innerHTML=`<span class="ar">${o.ar}</span> <i data-nt>${o.tr}</i> · <b>${o.da}</b>`;sigOrd(o);vent(2600,ny)})})()}

function mangler(el,g){let i=0,s=0;const af=6;(function ny(){if(i>=af)return slut(el,g,s);const n=Math.min(4+Math.floor(i/2),6),v=andre(ORD,{em:'-'},n,x=>x.em),v1=v[0];
 el.innerHTML=bar(i,af,s)+`<p class="lgq">Se godt efter. Hvad ligger der?</p><div class="bakke"><div class="hus">${mix(v).map(x=>`<span>${x.em}</span>`).join('')}</div><div class="klaede" aria-hidden="true"></div></div><div class="lgk"><button class="btn b1" id="kl">Jeg er klar</button></div>`;
 $('#kl').onclick=e=>{e.currentTarget.disabled=true;el.querySelector('.klaede').classList.add('ned');klang('luft');vent(ro()?50:950,()=>{const rest=mix(v.slice(1)),op=mix([v1,...andre(ORD.filter(x=>!v.includes(x)),v1,2,x=>x.em)]);
  el.innerHTML=bar(i,af,s)+`<p class="lgq">Hvad mangler?</p><div class="bakke"><div class="hus">${rest.map(x=>`<span>${x.em}</span>`).join('')}<span class="tom">?</span></div><div class="klaede op" aria-hidden="true"></div></div><div class="bil n3">${op.map(x=>`<button data-v0="${x.id}" aria-label="${x.da}">${x.em}</button>`).join('')}</div><div class="sv" aria-live="polite"></div>`;
  klang('luft');valg(el,v1.id,f=>{if(f)s++;i++;const tm=el.querySelector('.tom');flyv(el.querySelector('.bil .r'),tm,v1.em,()=>{tm.innerHTML=v1.em;tm.classList.add('fyldt')});el.querySelector('.sv').innerHTML=`<span class="ar">${v1.ar}</span> <i data-nt>${v1.tr}</i> · <b>${v1.da}</b>`;sigOrd(v1);vent(2300,ny)})})}})()}

function bobler(el,g){let i=0,s=0;const af=10,R=mix(ABC.map((_,k)=>k)).slice(0,af);(function ny(){if(i>=af)return slut(el,g,s);const k=R[i],op=mix([k,...andre(ABC.map((_,x)=>x),k,5,x=>ABC[x][1])]);
 el.innerHTML=bar(i,af,s)+`<div class="lgm"><button class="stor hh" aria-label="Hør igen">🔊</button><b class="nvn" data-nt>${ABC[k][1]}</b></div><div class="bob soe">${op.map((x,j)=>`<button data-v0="${x}" class="ar" style="--b:${j%3};animation-delay:-${((j<3?0:.5)+(j%3)*.17)*15}s" lang="ar">${ABC[x][0]}</button>`).join('')}</div>`;
 const sig=()=>lyt('bogstav-'+k,ANAME[k],'ar-SA');el.querySelector('.hh').onclick=sig;sig();el.querySelector('.bob').addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.style.transform=getComputedStyle(b).transform},true);valg(el,k,f=>{if(f)s++;i++;klang('vand');vent(1100,ny)})})()}

const RENS=t=>t.replace(/[\u064B-\u0652\u0670]/g,'');
function bygord(el,g){const P=ORD.concat(WORDS[0][2].map((w,wi)=>({g:0,ar:w[0],tr:w[1],da:w[2],em:w[3],id:'ord-0-'+wi}))).filter(o=>!/\s/.test(o.ar)&&RENS(o.ar).length>=2&&RENS(o.ar).length<=5),R=mix(P).slice(0,6).sort((a,b)=>RENS(a.ar).length-RENS(b.ar).length);let i=0,s=0;
 (function ny(){if(i>=R.length)return slut(el,g,s);const o=R[i],L=[...RENS(o.ar)];let k=0,fejl=0,T=mix(L.map((c,j)=>[c,j]));if(L.length>1&&T.every((x,j)=>x[0]===L[j]))T=T.reverse();
 el.innerHTML=bar(i,R.length,s)+`<div class="lgm"><div class="bgb moerk" style="--l:0">${o.em}</div><b class="bgo">${o.da}</b> <button class="lys hh" aria-label="Hør igen">🔊</button></div><div class="ordf ar" dir="rtl" lang="ar"><span></span>${L.map(()=>'<i></i>').join('')}</div><div class="bri" dir="rtl">${T.map(x=>`<button class="ar" lang="ar">${x[0]}</button>`).join('')}</div><div class="sv" aria-live="polite"></div>`;
 el.querySelector('.hh').onclick=()=>sigOrd(o);sigOrd(o);const f=el.querySelector('.ordf');
 el.querySelectorAll('.bri button').forEach(b=>b.onclick=()=>{if(k>=L.length||b.disabled)return;if(b.textContent!==L[k]){fejl++;klang('trae');b.classList.remove('ryst');void b.offsetWidth;b.classList.add('ryst');if(fejl>=2)[...el.querySelectorAll('.bri button')].find(x=>!x.disabled&&x.textContent===L[k]).classList.add('hj');return}
  b.disabled=true;el.querySelectorAll('.hj').forEach(x=>x.classList.remove('hj'));k++;klang('pop');flyv(b,f,`<b class="ar">${b.textContent}</b>`);el.querySelector('.bgb').style.setProperty('--l',k/L.length);f.querySelector('span').textContent=L.slice(0,k).join('');f.querySelector('i')?.remove();
  if(k===L.length){if(!fejl)s++;i++;gnist(el.querySelector('.bgb'));f.classList.add('ok');f.querySelector('span').textContent=o.ar;el.querySelector('.sv').innerHTML=`<i data-nt>${o.tr}</i> · <b>${o.da}</b>`;sigOrd(o);vent(2300,ny)}})})()}

function tael(el,g){let i=0,s=0;const R=mix([0,1,2,3,4,5,6,7,8,9]).slice(0,6).sort((a,b)=>(a>5)-(b>5));(function ny(){if(i>=R.length)return slut(el,g,s);const k=R[i],op=mix([k,...andre([0,1,2,3,4,5,6,7,8,9],k,2,x=>x)]),em=['🍎','🌷','🍊','🏮','🌙','🌴'][i%6];let n=0;
 el.innerHTML=bar(i,R.length,s)+`<p class="lgq tsp">Tryk på tingene, og læg dem i kurven. Stemmen tæller med.</p><div class="tae trk">${Array.from({length:k+1},(_,j)=>`<button aria-label="${j+1}" data-nt style="--v:${(j*47%19)-9}deg;animation-delay:-${j*.6}s">${em}</button>`).join('')}</div><div class="kurv" data-nt><div class="kin"></div><b class="ar" lang="ar"></b></div><div class="bil n3 tvg" hidden>${op.map(x=>`<button data-v0="${x}" class="ar" lang="ar">${NUMS[x][0]}</button>`).join('')}</div><div class="sv" aria-live="polite"></div>`;
 const kin=el.querySelector('.kin'),tl=el.querySelector('.kurv b');
 el.querySelectorAll('.trk button').forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;const j=n++;klang('trae');lyt('tal-'+j,NUMS[j][1],'ar-SA');const p=document.createElement('span');p.innerHTML=em;p.style.visibility='hidden';kin.append(p);flyv(b,p,em,()=>p.style.visibility='');b.classList.add('vaek');tl.textContent=NUMS[j][0];
  if(n===k+1)vent(1500,()=>{el.querySelector('.tsp').textContent='Hvor mange er der?';el.querySelector('.trk').hidden=true;tl.textContent='؟';const o=el.querySelector('.tvg');o.hidden=false;o.scrollIntoView({block:'nearest',behavior:'smooth'})})});
 valg(el.querySelector('.tvg'),k,f=>{if(f)s++;i++;tl.textContent=NUMS[k][0];el.querySelector('.sv').innerHTML=`<span class="ar">${NUMS[k][1]}</span> <i data-nt>${NUMS[k][2]}</i> · <b data-nt>${k+1}</b>`;lyt('tal-'+k,NUMS[k][1],'ar-SA');vent(2100,ny)})})()}

const ILL=(s,k)=>`/nour/ill/${s.id}-${k}.webp?v=7`;
let sidstR=null;
function raekke(el,g){const P=STORIES.map((s,i)=>i).filter(i=>!['tre','luqman'].includes(STORIES[i].id)&&i!==sidstR),i=mix(P)[0];sidstR=i;const s=STORIES[i],N=Math.min(4,s.p.length-1);let k=0,fejl=0;
 el.innerHTML=`<p class="lgq"><b>${s.t}</b></p><div class="rk">${mix(Array.from({length:N},(_,x)=>x)).map(x=>`<div class="rkk" data-k="${x}"><button class="rkb"><span class="glid"><img src="${ILL(s,x)}" alt="" width="720" height="480"></span><span class="nr" data-nt></span><p>${s.p[x]}</p></button><button class="lys" aria-label="Læs højt">🔊</button></div>`).join('')}</div>`;
 el.querySelectorAll('.rkk').forEach(c=>{const x=+c.dataset.k;c.querySelector('.lys').onclick=()=>lyt(`historie-${s.id}-${x+1}`,s.p[x]);
  c.querySelector('.rkb').onclick=()=>{if(c.classList.contains('ok'))return;if(x!==k){fejl++;klang('trae');c.classList.remove('ryst');void c.offsetWidth;c.classList.add('ryst');return}
   k++;klang('pop');gnist(c.querySelector('.nr'),['✨','⭐'],6);c.classList.add('ok');c.querySelector('.nr').textContent=k;if(k===N){vent(900,()=>minibog(el,s,N));const r=el.querySelector('.rk');[...r.children].sort((a,b)=>a.dataset.k-b.dataset.k).forEach(y=>r.append(y));const d=document.createElement('div');d.className='lgk';d.innerHTML='<button class="btn b2 sfi">🎬 Se som film</button><button class="btn b1 svi">Videre</button>';el.append(d);d.querySelector('.sfi').onclick=()=>{giv(fejl?2:3);ud();openFilm(i)};d.querySelector('.svi').onclick=()=>slut(el,g,fejl?2:3);}}})}
/* når billederne ligger rigtigt, bladrer historien sig selv, mens den læses op */
function minibog(el,s,N){const rk=el.querySelector('.rk');if(!rk)return;const d=document.createElement('div');d.className='mini';d.append(...[...rk.children].sort((a,b)=>a.dataset.k-b.dataset.k).map(c=>c.querySelector('img')),document.createElement('p'));rk.replaceWith(d);B().scrollTop=0;const I=d.querySelectorAll('img');(function vis(x){if(x>=N||!d.isConnected)return;I.forEach((m,j)=>m.classList.toggle('on',j===x));d.querySelector('p').textContent=s.p[x];let v=false;const f=()=>{if(!v){v=true;vis(x+1)}},t0=performance.now(),/* kommer stemmen ikke, bliver siden stående, så man selv kan læse */ videre=()=>vent(Math.max(500,1500+s.p[x].length*45-performance.now()+t0),f);lyt(`historie-${s.id}-${x+1}`,s.p[x],0,{end:videre,none:videre})})(0)}

/* puslespil: brikkerne ligger på hinandens pladser; to brikker bytter, og en brik på sin rette plads sidder fast */
function pusle(d,url,K,L,faerdig){const N=K*L;let pl;do{pl=mix([...Array(N).keys()])}while(pl.some((v,i)=>v===i));let valgt=null,slut=false;
 d.innerHTML=pl.map((_,i)=>`<button data-i="${i}" aria-label="Brik"></button>`).join('');d.style.setProperty('--k',K);const B=[...d.children];
 const mal=i=>{const v=pl[i],b=B[i];b.dataset.p=v;b.style.backgroundImage=`url("${url}")`;b.style.backgroundSize=`${K*100}% ${L*100}%`;b.style.backgroundPosition=`${v%K/(K-1)*100}% ${Math.floor(v/K)/(L-1)*100}%`;b.classList.toggle('laast',v===i)};
 const hel=()=>{if(slut)return;slut=true;d.classList.add('hel');B.forEach(b=>b.disabled=true);klang('pop');gnist(d);faerdig()};
 const byt=(a,b,traek)=>{const p=B[a].getBoundingClientRect(),q=B[b].getBoundingClientRect(),x=p.x-q.x,y=p.y-q.y;[pl[a],pl[b]]=[pl[b],pl[a]];mal(a);mal(b);glid(B[a],-x,-y);if(!traek)glid(B[b],x,y);const ok=[a,b].filter(i=>pl[i]===i);klang(ok.length?'pop':'trae');ok.forEach(i=>gnist(B[i],['✨'],5));if(pl.every((v,i)=>v===i))vent(ro()?0:350,hel)};
 B.forEach((b,i)=>{mal(i);b.onclick=()=>{if(slut||pl[i]===i)return;if(valgt===null){valgt=i;b.classList.add('valgt');return}B[valgt].classList.remove('valgt');const v=valgt;valgt=null;if(v!==i)byt(v,i)};
  traekbar(b,'.pus button:not(.laast)',m=>{if(valgt!==null){B[valgt].classList.remove('valgt');valgt=null}byt(i,+m.dataset.i,true);return true})});
 return{hel(){pl=pl.map((_,i)=>i);B.forEach((_,i)=>mal(i));hel()}}}
function hvilken(el,g){const R=mix(STORIES.map((_,i)=>i).filter(i=>STORIES[i].id!=='tre')).slice(0,6);let i=0,s=0;laer().catch(()=>({L:{}})).then(({L})=>{const t=tok;(function ny(){if(!lever(t))return;if(i>=R.length)return slut(el,g,s);const r=R[i],S=STORIES[r],op=mix([r,...andre(STORIES.map((_,x)=>x),r,2,x=>(STORIES[x].pr[0]||STORIES[x].id).replace(/ibrahim-ild/,'Ibrahim').replace(/musa-.*/,'Musa'))]);
 el.innerHTML=bar(i,R.length,s)+`<p class="lgq">Læg brikkerne på plads, så billedet bliver helt.</p><div class="pus"></div><div class="lgk"><button class="btn b2" id="helt">🖼️ <span>Vis hele billedet</span></button></div>`;
 const P=pusle(el.querySelector('.pus'),ILL(S,COVER[S.id]??0),i<3?2:3,2,()=>{el.querySelector('#helt').parentNode.remove();el.querySelector('.lgq').textContent='Hvilken historie er det?';const d=document.createElement('div');d.className='opts';d.innerHTML=op.map(x=>`<div class="ov"><button class="opt" data-v0="${x}">${STORIES[x].t}</button><button class="lys" data-h="${x}" aria-label="Læs højt">🔊</button></div>`).join('');el.append(d);d.scrollIntoView({block:'nearest',behavior:'smooth'});
  d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const q=STORIES[b.dataset.h];lyt(`historie-${q.id}-0`,q.t+'.')});
  valg(d,r,f=>{if(f)s++;i++;const e=document.createElement('div');e.className='qex';e.innerHTML=(L[S.id]?.h?`<span>${L[S.id].h}</span> `:'')+'<button class="btn b2 sfi">🎬 Se som film</button>';el.append(e);e.querySelector('.sfi').onclick=()=>{giv(s);ud();openFilm(r)};naeste(el,ny)})});
 el.querySelector('#helt').onclick=()=>P.hel();if(!i){const b=el.querySelectorAll('.pus button');visFinger(b[0],b[+b[0].dataset.p])}})()})}

/* duaer, der ligner hinanden, må ikke stå som muligheder på samme tid */
const NAER=[[1,6],[1,3],[0,4],[6,3],[4,11]];
function duaer(el,g){let H;const strid=h=>h.some(a=>h.some(b=>NAER.some(p=>a!==b&&p.includes(a)&&p.includes(b))));do{const r=mix(DUAS.map((_,i)=>i));H=[0,3,6,9].map(k=>r.slice(k,k+3))}while(H.some(strid));let i=0,s=0;
 (function ny(){if(i>=H.length)return slut(el,g,s);const h=H[i],hb=mix(h);let v=null,vd=null,n=0;const par=[],fejl=new Set();
 el.innerHTML=bar(i*3,12,s)+`<p class="lgq">Træk en streg fra det, der sker, til den dua, der passer. Du kan også trykke på dem begge.</p><div class="streg"><svg aria-hidden="true"></svg><div class="ss">${h.map(k=>`<button class="sit" data-k="${k}"><i aria-hidden="true" data-nt>${DUAIC[k]}</i><b>${DUAS[k].w}</b></button>`).join('')}</div><div class="ds">${hb.map(k=>`<div class="dkk"><button class="dm" data-k="${k}"><span class="ar${DUAS[k].ar.length>60?' lang':''}" lang="ar">${DUAS[k].ar}</span><i data-nt>${DUAS[k].tr.replace(/ – svar: .*/,'')}</i>${/^Koranen/.test(DUAS[k].s)?`<small class="kv">📖 <span>Vers fra Koranen</span></small>`:''}</button><button class="lys" data-h="${k}" aria-label="Hør">🔊</button></div>`).join('')}</div></div><div class="sforkl" aria-live="polite"></div>`;
 const d=el.querySelector('.streg'),sv=d.querySelector('svg'),sit=k=>d.querySelector(`.sit[data-k="${k}"]`),dm=k=>d.querySelector(`.dm[data-k="${k}"]`);
 const kant=(b,mod)=>{const c=d.getBoundingClientRect(),r=b.getBoundingClientRect(),h=mod.getBoundingClientRect().x>r.x;return[(h?r.right:r.left)-c.x,r.y+r.height/2-c.y]};
 const linje=(a,b,k)=>{const m=(a[0]+b[0])/2;return `<path class="${k}" d="M${a[0]} ${a[1]}C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}"/>`};
 const tegn=ex=>{sv.innerHTML=par.map(k=>linje(kant(sit(k),dm(k)),kant(dm(k),sit(k)),'ok')).join('')+(ex||'')};
 const ro2=new ResizeObserver(()=>d.isConnected?tegn():ro2.disconnect());ro2.observe(d);
 const nulst=()=>{v=vd=null;d.querySelectorAll('.valgt,.over').forEach(x=>x.classList.remove('valgt','over'))};
 const proev=(a,b)=>{nulst();const S=sit(a),D=dm(b);if(a!==b){fejl.add(a);klang('trae');tegn(linje(kant(S,D),kant(D,S),'nej'));S.classList.add('ryst');vent(600,()=>{S.classList.remove('ryst');tegn()});return}
  par.push(a);n++;S.disabled=D.disabled=true;S.classList.add('fundet');D.classList.add('fundet');tegn();klang('pop');gnist(D);navigator.vibrate&&navigator.vibrate(25);if(!fejl.has(a)){s++;flyvStjerne(D);const t=el.querySelector('.lgb b');if(t)vent(ro()?0:800,()=>t.textContent='⭐ '+s)}
  sigDua(a);el.querySelector('.sforkl').innerHTML=`<div class="qex"><span aria-hidden="true" data-nt>${DUAIC[a]}</span> <span>${DUAS[a].da}</span> <small>${DUAS[a].s}</small></div>`;if(n===3){i++;naeste(el,ny)}};
 d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>sigDua(+b.dataset.h));
 d.querySelectorAll('.sit').forEach(b=>{let p=null,x=0,y=0,tr=false,stop=0;const k=+b.dataset.k;
  b.onpointerdown=e=>{if(e.button||b.disabled)return;p=e.pointerId;x=e.clientX;y=e.clientY;tr=false;try{b.setPointerCapture(p)}catch(_){}};
  b.onpointermove=e=>{if(p!==e.pointerId)return;if(!tr&&Math.hypot(e.clientX-x,e.clientY-y)<9)return;if(!tr){tr=true;nulst();b.classList.add('valgt')}const c=d.getBoundingClientRect();tegn(linje(kant(b,d.querySelector('.dm')),[e.clientX-c.x,e.clientY-c.y],'nu'));const m=under(e.clientX,e.clientY,'.dkk',b);d.querySelectorAll('.over').forEach(o=>o.classList.remove('over'));const q=m&&m.querySelector('.dm:not(:disabled)');q&&q.classList.add('over')};
  b.onpointerup=e=>{if(p!==e.pointerId)return;p=null;if(!tr)return;stop=e.timeStamp+400;const m=under(e.clientX,e.clientY,'.dkk',b),q=m&&m.querySelector('.dm:not(:disabled)');if(q)proev(k,+q.dataset.k);else{nulst();tegn()}};b.onpointercancel=()=>{p=null;nulst();tegn()};
  b.onclick=e=>{if(e.detail&&e.timeStamp<stop){stop=0;return}if(vd!==null)return proev(k,vd);const f=v===k;nulst();if(!f){v=k;b.classList.add('valgt')}}});
 d.querySelectorAll('.dm').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(v!==null)return proev(v,k);const f=vd===k;nulst();if(!f){vd=k;b.classList.add('valgt')}});
 if(!i)visFinger(sit(h[0]),dm(h[0]))})()}


/* ---------- spil sammen ---------- */
const TEGN=['🌙','⭐','🌴','🌷','🌊','⛰️'],ALD=['2–6','7–12','13+'];
function vend(el,g){let n=1,l=0;(function op(){el.innerHTML=`<p class="lgq">Hvor mange er I?</p><div class="chip">${[1,2,3,4].map(x=>`<button data-n="${x}" class="${x===n?'on':''}" data-nt>${x}</button>`).join('')}</div><p class="lgq">Hvor svært skal det være?</p><div class="chip">${['Let','Mellem','Svær'].map((x,j)=>`<button data-l="${j}" class="${j===l?'on':''}">${x}</button>`).join('')}</div><div class="lgk"><button class="btn b1" id="go">▶ <span>Start</span></button></div>`;
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;op()});el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{l=+b.dataset.l;op()});$('#go').onclick=spil})();
 function spil(){const v=andre(ORD.filter(x=>x.g!==3),{em:'-'},[6,6,8][l],x=>x.em),K=mix(v.flatMap(o=>[{o,b:0},{o,b:l?1:0}])),P=Array(n).fill(0);let tur=0,aab=[],laas=false,par=0;
  el.innerHTML=`<div class="tur" data-nt aria-live="polite"></div><p class="lgq lil">Læg et kort oven på et andet, eller tryk på to kort.</p><div class="vk">${K.map((k,i)=>`<button data-i="${i}" aria-label="Vend kortet"><span class="fo">🌙</span><span class="ba">${k.b?`<span class="ar" lang="ar">${k.o.ar}</span>`:k.o.em}</span></button>`).join('')}</div>`;
  const vis=()=>el.querySelector('.tur').innerHTML=P.map((p,i)=>`<b class="${i===tur?'on':''}">${TEGN[i]} ${p}</b>`).join('');vis();
  const op=b=>{b.classList.add('op');klang('luft');sigOrd(K[b.dataset.i].o);aab.push(b);if(aab.length===2)doem()};
  /* et par mødes på midten og går hjem igen med grøn kant */
  const moed=(x,y)=>{if(ro()||!x.animate)return;const a=x.getBoundingClientRect(),c=y.getBoundingClientRect(),dx=(c.x-a.x)/2,dy=(c.y-a.y)/2,l=Math.hypot(dx,dy)||1,f=(l-a.width*.4)/l;[[x,1],[y,-1]].forEach(([b,r])=>{b.style.zIndex=5;b.animate([{transform:'none'},{transform:`translate(${dx*f*r}px,${dy*f*r}px) scale(1.12)`,offset:.35},{transform:`translate(${dx*f*r}px,${dy*f*r}px) scale(1.12)`,offset:.6},{transform:'none'}],{duration:1300,easing:'ease-in-out'}).onfinish=()=>b.style.zIndex=''})};
  const doem=()=>{const [x,y]=aab;aab=[];laas=true;
   if(K[x.dataset.i].o===K[y.dataset.i].o){vent(420,()=>{x.classList.add('ok','laast');y.classList.add('ok','laast');x.setAttribute('aria-label',K[x.dataset.i].o.da);y.setAttribute('aria-label',K[x.dataset.i].o.da);P[tur]++;par++;vis();moed(x,y);klang('pop');gnist(x,['✨','⭐'],6);gnist(y,['✨','⭐'],6);laas=false;if(par===v.length)vent(1900,()=>slut(el,g,Math.min(par,6),n>1?`<div class="tur" data-nt>${P.map((p,i)=>`<b>${TEGN[i]} ${p}</b>`).join('')}</div><p>I fandt alle par sammen.</p>`:''))})}
   else vent(1400,()=>{x.classList.remove('op');y.classList.remove('op');laas=false;tur=(tur+1)%n;vis()})};
  const kort=[...el.querySelectorAll('.vk button')];kort.forEach(b=>{b.onclick=()=>{if(!laas&&!b.classList.contains('op'))op(b)};
   traekbar(b,'.vk button:not(.ok)',m=>{if(laas)return;if(aab.length){const k=aab[0];if(k!==b&&!b.classList.contains('op'))op(b);else if(k===b&&!m.classList.contains('op'))op(m);return}op(b);laas=true;vent(ro()?200:750,()=>{laas=false;op(m)})})});visFinger(kort[0],kort[5])}}

function familie(el,g){let P=LS.get('nour_fam',null);if(!Array.isArray(P)||P.length<2||P.some(x=>!(x>=0&&x<3)))P=[0,2];let L1=null;const L0=laer().then(m=>L1=m.L).catch(()=>({}));
 (function op(){el.innerHTML=`<p class="lgq">Hvem er med? Vælg alder, så får alle spørgsmål, der passer.</p><div class="pl">${P.map((a,i)=>`<div><b data-nt>${TEGN[i]}</b><div class="chip" data-nt>${ALD.map((x,j)=>`<button data-p="${i}" data-a="${j}" class="${a===j?'on':''}">${x}</button>`).join('')}</div>${P.length>2?`<button class="fj" data-f="${i}" aria-label="Fjern spiller">✕</button>`:''}</div>`).join('')}</div><div class="lgk">${P.length<6?'<button class="btn b2" id="til">+ <span>En mere</span></button>':''}<button class="btn b1" id="go">▶ <span>Start</span></button></div>`;
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{P[b.dataset.p]=+b.dataset.a;op()});el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{P.splice(b.dataset.f,1);op()});if($('#til'))$('#til').onclick=()=>{P.push(1);op()};
  $('#go').onclick=()=>{LS.set('nour_fam',P);L1?spil(L1):L0.then(spil)}})();
 function spil(L){const t0=tok;const H=Object.entries(L).filter(x=>x[1].q).map(([k,x])=>({q:x.q,o:x.v,a:0,e:x.f,iq:`laer-${k}-q`,ie:`laer-${k}-f`})),Q=QZ.map((lv,l)=>lv.map((x,i)=>({...x,iq:`quiz-${l}-${i}-q`,ie:`quiz-${l}-${i}-e`,io:`quiz-${l}-${i}-`}))),D=[mix(Q[0].concat(H.slice())),mix(Q[1].concat(H.slice())),mix(Q[2])],brugt=new Set(),S=P.map(()=>0),R=P.length>3?3:4,af=R*P.length;let n=0;
  const hent=a=>{for(;;){if(!D[a].length)D[a]=mix(Q[a]),D[a].forEach(x=>brugt.delete(x.q));const x=D[a].pop();if(!brugt.has(x.q)){brugt.add(x.q);return x}}};
  (function ny(){if(!lever(t0))return;if(n>=af){const s=S.reduce((a,b)=>a+b,0);return slut(el,g,Math.min(10,s),`<div class="tur" data-nt>${S.map((p,i)=>`<b>${TEGN[i]} ⭐ ${p}</b>`).join('')}</div><p>I samlede stjernerne sammen. Giv hinanden et kram eller en high five!</p>`)}
   const i=n%P.length,x=hent(P[i]),al=x.o.map((t,j)=>({t,j})),op=mix(P[i]===0?[al[x.a],mix(al.filter(o=>o.j!==x.a))[0]]:al);
   el.innerHTML=bar(n,af,S.reduce((a,b)=>a+b,0),TEGN[i])+`<div class="famh"><span class="hvm"><b data-nt>${TEGN[i]}</b> <span>Din tur!</span></span><span class="fam" style="--l:${n/af}" aria-hidden="true" data-nt><i>🏮</i></span></div><p class="lgq lil">Træk svaret hen til lanternen, eller tryk på det.</p><div class="qq fq"><span>${x.q}</span> <button class="lys" aria-label="Læs højt">🔊</button></div><div class="opts">${op.map(o=>`<div class="ov"><button class="opt" data-v0="${o.j}">${o.t}</button><button class="lys" data-h="${o.j}" aria-label="Læs højt">🔊</button></div>`).join('')}</div><p class="note hjp" hidden>🤝 <span>Hjælp hinanden, og prøv igen.</span></p>`;
   const laes=()=>lyt(x.iq,x.q);el.querySelector('.fq .lys').onclick=laes;el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>lyt((x.io||x.iq+'-')+b.dataset.h,x.o[b.dataset.h]));if(P[i]===0)laes();B().scrollTop=0;if(!n)vent(60,()=>visFinger(el.querySelector('.opt'),el.querySelector('.fam')));
   el.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.v0!==String(x.a))el.querySelector('.hjp').hidden=false}));
   const fam=el.querySelector('.fam'),kn=[...el.querySelectorAll('.opt')];kn.forEach(b=>traekbar(b,'.famh',()=>{b.click()}));
   valg(el,x.a,()=>{S[i]++;n++;const r=el.querySelector('.opt.r');flyv(r,fam,'⭐');fam.style.setProperty('--l',n/af);el.querySelector('.hjp').hidden=true;const e=document.createElement('div');e.className='qex';e.innerHTML=`<span>${x.e}</span>`;el.append(e);if(P[i]===0)lyt(x.ie,x.e);naeste(el,ny)})})()}}

/* tre kort med bagsiden opad: man vælger selv, hvilket der vendes */
function traek(el,f){const d=document.createElement('div');d.className='kt';d.innerHTML=[0,1,2].map(()=>'<button aria-label="Vend kortet" data-nt><i>🌙</i></button>').join('');el.append(d);let v=false;d.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(v)return;v=true;klang('luft');b.classList.add('valgt');vent(ro()?0:520,f)})}
function forklar(el,g){let c=1;const KAT=[1,2,4,5];(function op(){el.innerHTML=`<p class="lgq">Vælg, hvad I vil gætte</p><div class="bil n4 kat">${KAT.map(x=>`<button data-c="${x}" class="${x===c?'on':''}"><span data-nt>${WORDS[x][1]}</span><small>${WORDS[x][0]}</small></button>`).join('')}</div><div class="lgk"><button class="btn b1" id="go">▶ <span>Start</span></button></div>`;
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{c=+b.dataset.c;op()});$('#go').onclick=()=>{const R=mix(ORD.filter(o=>o.g===c&&o.da!==ORD.find(x=>x.id==='ord-5-5').da));let i=0,s=0;const af=Math.min(6,R.length);
  (function ny(){if(s>=af||i>=R.length)return slut(el,g,s);const o=R[i];el.innerHTML=bar(s,af,s)+`<div class="lgm"><p class="lgq">Giv telefonen til den, der skal forklare. De andre kigger væk.</p><p class="lgq">Træk et kort.</p></div>`;
   traek(el,()=>{el.innerHTML=bar(s,af,s)+`<div class="lgm fkk"><div class="bgb">${o.em}</div><h4>${o.da}</h4><div class="ar" lang="ar">${o.ar}</div><i data-nt>${o.tr}</i><p class="note">Forklar med ord, uden at sige selve ordet.</p></div><div class="lgk"><button class="btn b2" id="nej">Et andet ord</button><button class="btn b1" id="ja">⭐ <span>Gættet!</span></button></div>`;$('#nej').onclick=()=>{i++;ny()};$('#ja').onclick=()=>{i++;s++;klang('pop');gnist($('#ja'));sigOrd(o);vent(ro()?0:700,ny)}})})()}})()}

function snakke(el,g){laer().then(({SNAK})=>{const t=tok,R=mix(STORIES.flatMap((s,si)=>(SNAK[s.id]||[]).filter(q=>paaSprog(q[0])).map(q=>({q,si})))).slice(0,5);let i=0,s=0;(function ny(){if(!lever(t))return;if(i>=R.length)return slut(el,g,s,'<p>Det bedste ved spillet er snakken.</p>');const {q,si}=R[i],S=STORIES[si];el.innerHTML=bar(i,R.length,s)+'<p class="lgq">Træk et kort.</p>';traek(el,()=>{
  el.innerHTML=bar(i,R.length,s)+`<div class="snk"><span class="glid"><img src="${ILL(S,COVER[S.id]??0)}" alt="" width="720" height="480"></span><small>${S.t}</small><h4>${q[0]}</h4><p class="sva" hidden>${q[1]}</p></div><div class="lgk"><button class="btn b2" id="lh">📖 Læs historien</button><button class="btn b1" id="se">💡 Se svaret</button></div>`;
  $('#lh').onclick=()=>{if(s)giv(s);ud();openStory(si)};$('#se').onclick=e=>{if(!el.querySelector('.sva').hidden){i++;s++;klang('luft');const c=el.querySelector('.snk');e.currentTarget.disabled=true;if(c.animate&&!ro())c.animate([{transform:'none',opacity:1},{transform:'translate(-120%,-30px) rotate(-14deg)',opacity:0}],{duration:380,easing:'ease-in',fill:'forwards'});return vent(ro()?0:360,ny)}klang('pop');el.querySelector('.sva').hidden=false;e.currentTarget.textContent='Næste →'}})})()}).catch(()=>slut(el,g,0))}

export const GODT=['Sig salam til alle derhjemme, før de siger det til dig.','Ryd op efter dig selv, uden at nogen beder om det.','Ring til en bedsteforælder eller en, I savner.','Del noget, du er glad for, med en anden.','Sig tak til den, der har lavet maden.','Vand en plante, eller sæt vand ud til fuglene.','Læs en kort sura sammen.','Sig undskyld til en, du har gjort ked af det.','Hjælp en i familien med en opgave.','Bed en bøn sammen.','Fortæl hinanden tre ting, I er taknemmelige for.','Saml et stykke skrald op, og smid det ud.'];
const dag=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
function gerning(el,g){const d=dag();let X=LS.get('nour_gg',null);if(!X||X.d!==d)X={d,x:[]};const T=[0,1,2].map(k=>(d*3+k)%GODT.length);
 const PL=['🌱','🌿','🌷','🌳'],plante=()=>{const v=el.querySelector('.vkst');v.dataset.n=X.x.length;v.querySelector('span').innerHTML=PL[X.x.length]||PL[3]};el.innerHTML=`<div class="vkst" aria-hidden="true" data-nt><span></span><i></i></div><div class="gg">${T.map(k=>`<div><button class="ggb" data-k="${k}" aria-pressed="${X.x.includes(k)}"><i aria-hidden="true"></i><span>${GODT[k]}</span></button><button class="lys" data-h="${k}" aria-label="Læs højt">🔊</button></div>`).join('')}</div><p class="note"><span>Vi gør det gode for Allahs skyld. Stjernerne er bare for hyggens skyld.</span> <span>I morgen er der tre nye.</span></p><p class="hdq"><span>${HAD[0].q}</span> <small>${HAD[0].s}</small></p>`;
 plante();el.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>lyt('godt-'+b.dataset.h,GODT[b.dataset.h]));
 el.querySelectorAll('.ggb').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(X.x.includes(k))return;X.x.push(k);LS.set('nour_gg',X);b.setAttribute('aria-pressed','true');giv(1);klang('vand');flyv(b.querySelector('i'),el.querySelector('.vkst span'),'💧',()=>{plante();gnist(el.querySelector('.vkst span'),['✨','🌸'],8)});if(X.x.length===3){const p=document.createElement('p');p.className='lgq';p.textContent='Alle tre er gjort. Må Allah tage imod det!';el.prepend(p)}})}

export const SPIL=[
{id:'hoer',ic:'👂',t:'Hør og find',r:'Lyt til det arabiske ord, og tryk på det rigtige billede.',a:1,vent:1,f:hoer},
{id:'mangler',ic:'🔎',t:'Hvad mangler?',r:'Husk tingene. En af dem bliver væk. Hvilken?',a:1,f:mangler},
{id:'bobler',ic:'🫧',t:'Fang bogstavet',r:'Lyt til bogstavet, og tryk på den rigtige boble.',a:1,vent:1,f:bobler},
{id:'tael',ic:'🔢',t:'Tæl på arabisk',r:'Tæl tingene, og find det rigtige arabiske tal.',a:1,f:tael},
{id:'bygord',ic:'🧩',t:'Byg ordet',r:'Sæt bogstaverne sammen til et ord. Begynd fra højre.',a:1,vent:1,f:bygord},
{id:'raekke',ic:'🖼️',t:'Byg historien',r:'Tryk på billederne i den rækkefølge, det skete.',a:1,f:raekke},
{id:'hvilken',ic:'📖',t:'Hvilken historie?',r:'Se på billedet, og find historien, det kommer fra.',a:1,f:hvilken},
{id:'duaer',ic:'🤲',t:'Find duaen',r:'Hvilken dua passer til det, der sker?',a:1,f:duaer},
{id:'familie',ic:'🏡',t:'Familiequiz',r:'Send telefonen rundt. Små og store får hver deres spørgsmål.',f:familie},
{id:'vend',ic:'🧠',t:'Vendespil',r:'Vend to kort, og find dem, der hører sammen.',f:vend},
{id:'forklar',ic:'💬',t:'Forklar ordet',r:'Forklar ordet for de andre, uden at sige det. Hvem kan gætte det?',f:forklar},
{id:'snakke',ic:'🫖',t:'Snakkekort',r:'Læs spørgsmålet højt, og snak om det, før I ser svaret.',f:snakke},
{id:'gerning',ic:'🌱',t:'Dagens gode gerninger',r:'Tre små ting, I kan gøre i dag. Tryk, når de er gjort.',f:gerning}];

function ud(){tok++;stopAll();B().className='mb'}
export function vis(){const ALDER={hoer:3,mangler:3,bobler:4,tael:3,bygord:6,raekke:5,hvilken:4,duaer:6,familie:2,vend:3,forklar:5,snakke:3,gerning:4},kort=g=>`<button class="spk" data-s="${g.id}"><i class="ald" dir="ltr" data-nt>${ALDER[g.id]}+</i><span class="spi" aria-hidden="true">${g.ic}</span><b>${g.t}</b><small>${g.r}</small></button>`;
 $('#legA').innerHTML=SPIL.filter(g=>g.a).map(kort).join('');$('#legS').innerHTML=SPIL.filter(g=>!g.a).map(kort).join('');
 $$('#leg .spk').forEach(b=>b.onclick=()=>start(SPIL.find(g=>g.id===b.dataset.s)));have();
 new MutationObserver(()=>{if(!M().classList.contains('on')&&B().classList.contains('leg')){ud();have()}}).observe(M(),{attributes:true,attributeFilter:['class']})}
/* ---------- dhikr-rejser: 3D-verdenerne ligger i dhikr.js og hentes først, når en rejse åbnes ---------- */
export const REJSER=[
{id:'is',g:"Tryk, og hop fra flage til flage.",n:1,ic:'❄️',t:"Fra is til forår",s:'Muslim 2702',f:"Profeten Muhammad ﷺ sagde, at han bad Allah om tilgivelse hundrede gange om dagen.",o:[{id:'dhikr-is-ar',ar:"أَسْتَغْفِرُ اللَّهَ",tr:"Astaghfirullah",da:"Jeg beder Allah om tilgivelse."}]},
{id:'regn',g:"Træk skyen hen over den tørre jord, så det regner.",ic:'🌧️',t:"Regn i ørkenen",s:'Tirmidhi 3383',f:"Profeten ﷺ sagde, at den bedste måde at huske Allah på er at sige: La ilaha illallah.",o:[{id:'dhikr-regn-ar',ar:"لَا إِلَهَ إِلَّا اللَّهُ",tr:"La ilaha illallah",da:"Der er ingen gud undtagen Allah."}]},
{id:'hav',g:"Styr båden med fingeren, og saml lanternerne op.",n:1,k:"De lærde forklarer, at det gælder de små synder. For de store synder skal man angre oprigtigt.",ic:'🌊',t:"Fra storm til stille hav",s:'Bukhari 6405 og Muslim 2691',f:"Den, der siger det hundrede gange på en dag, får sine synder slettet, også selv om de er som havets skum.",o:[{id:'dhikr-hav-ar',ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",tr:"SubhanAllahi wa bihamdihi",da:"Ophøjet er Allah, og al lovprisning er Hans."}]},
{id:'nat',g:"Træk fingeren fra stjerne til stjerne, og tegn billedet.",n:2,ic:'✨',t:"Stjerner før sengetid",s:'Bukhari 5362 og Muslim 2727',f:"Profeten ﷺ lærte sin datter Fatima (RA) at sige det, når hun gik i seng: SubhanAllah 33 gange, Alhamdulillah 33 gange og Allahu akbar 34 gange.",o:[{id:'dhikr-nat-1-ar',ar:"سُبْحَانَ اللَّهِ",tr:"SubhanAllah",da:"Ophøjet er Allah."},{id:'dhikr-nat-2-ar',ar:"الْحَمْدُ لِلَّهِ",tr:"Alhamdulillah",da:"Al lovprisning tilkommer Allah."},{id:'dhikr-nat-3-ar',ar:"اللَّهُ أَكْبَرُ",tr:"Allahu akbar",da:"Allah er størst."}]},
{id:'palme',g:"Tryk på dadlerne, så de falder ned i kurven.",ic:'🌴',t:"Palmelunden",s:'Bukhari 6682 og Muslim 2694',f:"Profeten ﷺ sagde, at de to sætninger er lette at sige, tunge på vægten og elsket af den Barmhjertige.",o:[{id:'dhikr-palme-ar',ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",tr:"SubhanAllahi wa bihamdihi, SubhanAllahil-Adhim",da:"Ophøjet er Allah, og al lovprisning er Hans. Ophøjet er Allah, den Vældige."}]},
{id:'bjerg',g:"Stryg opad, og løft stenene på plads. I bygger en moské.",ic:'⛰️',t:"Op ad bjerget",s:'Bukhari 6384 og Muslim 2704',f:"Profeten ﷺ kaldte disse ord en af Paradisets skatte.",o:[{id:'dhikr-bjerg-ar',ar:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",tr:"La hawla wa la quwwata illa billah",da:"Der er ingen kraft og ingen styrke uden hos Allah."}]},
{id:'lys',g:"Hold på lanternen, til den lyser. Slip, og lad den flyve.",ic:'🏮',t:"Lysenes vej",s:'Muslim 408',f:"Når nogen beder om velsignelse over Profeten ﷺ én gang, så velsigner Allah den person ti gange.",o:[{id:'dhikr-lys-ar',ar:"اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",tr:"Allahumma salli wa sallim ala nabiyyina Muhammad",da:"O Allah, send velsignelser og fred over vores Profet Muhammad ﷺ."}]},
{id:'have',g:"Drej vandhjulet rundt med fingeren, så haven får vand.",ic:'🌷',t:"Takkens have",s:'Muslim 223',f:"Profeten ﷺ sagde, at ordet Alhamdulillah fylder vægten.",o:[{id:'dhikr-have-ar',ar:"الْحَمْدُ لِلَّهِ",tr:"Alhamdulillah",da:"Al lovprisning tilkommer Allah."}]}];
function rejser(){const g=$('#legD');if(!g)return;g.innerHTML=REJSER.map((r,i)=>`<button class="spk dhkort" data-r="${i}" style="background-image:linear-gradient(transparent 35%,#0b1030e6 82%),url(/nour/ill/dhikr-${r.id}.webp?v=2)"><b>${r.t}</b><small lang="ar" dir="rtl" class="ar" data-nt>${r.o.length>1?r.o.map(o=>o.ar).join(' · '):r.o[0].ar}</small></button>`).join('');
 let v=false;$$('#legD .spk').forEach(b=>b.onclick=()=>{if(v)return;v=true;b.setAttribute('aria-busy','true');try{window.NCTX||(window.NCTX=new(window.AudioContext||window.webkitAudioContext)());NCTX.resume&&NCTX.resume()}catch(e){}
  import('/nour/dhikr.js?v=4').then(m=>m.aaben(REJSER,+b.dataset.r,{giv,luk:have})).catch(e=>{console.error(e);alert_(b)}).finally(()=>{v=false;b.removeAttribute('aria-busy')})})}
const alert_=b=>{const s=b.querySelector('small');s.removeAttribute('data-nt');s.removeAttribute('dir');s.className='';s.textContent='Det gik ikke igennem. Prøv igen senere.'};

vis();rejser();
