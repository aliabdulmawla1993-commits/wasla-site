/* PageSpeed Insights API-nøgle. Se README.md. Tom = brug Googles fælles kvote (giver ofte fejl 429). */
var PSI_KEY=(window.WASLA_CONFIG&&WASLA_CONFIG.PSI_KEY)||'';
/* wasla.dk forside */
(function(){
var d=document,w=window;
/* Rail: knapper + træk med musen */
var rail=d.querySelector('.rail');
if(rail){
  d.querySelectorAll('.rb').forEach(function(b){b.addEventListener('click',function(){rail.scrollBy({left:(+b.dataset.d)*Math.min(rail.clientWidth*.8,640),behavior:'smooth'})})});
  var down=false,sx=0,sl=0,moved=false;
  rail.addEventListener('mousedown',function(e){down=true;moved=false;sx=e.pageX;sl=rail.scrollLeft;rail.classList.add('drag')});
  w.addEventListener('mouseup',function(){down=false;rail.classList.remove('drag')});
  rail.addEventListener('mousemove',function(e){if(!down)return;var dx=e.pageX-sx;if(Math.abs(dx)>5)moved=true;rail.scrollLeft=sl-dx});
  rail.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}},true);
}
/* Tråden i "Sådan foregår det" tegnes, når man scroller */
var wire=d.querySelector('.wire path'),steps=d.querySelector('.steps');
function draw(){if(!wire)return;var r=steps.getBoundingClientRect(),vh=w.innerHeight;var p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.8)));wire.style.setProperty('--draw',1-p)}
w.addEventListener('scroll',draw,{passive:true});draw();
/* Tal tæller op */
var nums=d.querySelectorAll('.nums .cnt');
if('IntersectionObserver' in w&&nums.length){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,n=+el.textContent,t0=null;
  function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1300);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)})},{threshold:.4});nums.forEach(function(n){io.observe(n)})}
})();

/* Preloader */
(function(){var p=document.getElementById('pre'),c=document.getElementById('prec');if(!p)return;
if(sessionStorage&&(function(){try{return sessionStorage.getItem('wpre')}catch(e){return 0}})()){p.classList.add('out');return}
try{sessionStorage.setItem('wpre',1)}catch(e){}
var t0=performance.now();function st(t){var k=Math.min(1,(t-t0)/1100);c.textContent=Math.round(100*(1-Math.pow(1-k,2)));if(k<1)requestAnimationFrame(st);else setTimeout(function(){p.classList.add('out')},150)}requestAnimationFrame(st)})();

/* Netværk: virksomheder og kunder, der forbindes */
(function(){var cv=document.getElementById('net');if(!cv||!cv.getContext)return;var x=cv.getContext('2d'),W,H,mob,dpr,gap,sidst=0;
var N=window.innerWidth<700?140:230,P=[],E=[],SP=(document.documentElement.lang||'da').slice(0,2),KU={en:'Customer',ar:'عميل'}[SP]||'Kunde',L={en:['Pizzeria','Hairdresser','Sauna','Bakery',KU,KU,'Google','Instagram','Booking',KU,'Driving school','Web shop'],ar:['بيتزا','حلاق','ساونا','مخبز',KU,KU,'Google','Instagram','حجز',KU,'مدرسة قيادة','متجر']}[SP]||['Pizzeria','Frisør','Sauna','Bageri',KU,KU,'Google','Instagram','Booking',KU,'Køreskole','Webshop'];
var g=Math.PI*(3-Math.sqrt(5));for(var i=0;i<N;i++){var y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),t=g*i;P.push({x:Math.cos(t)*r,y:y,z:Math.sin(t)*r,h:-1})}
for(var k=0;k<L.length;k++)P[Math.floor((k+.5)*N/L.length)].h=k;
for(i=0;i<N;i++){var ds=[];for(var j=0;j<N;j++)if(j!==i){var a=P[i],b=P[j];ds.push([(a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y)+(a.z-b.z)*(a.z-b.z),j])}ds.sort(function(m,n){return m[0]-n[0]});for(k=0;k<3;k++)if(i<ds[k][1])E.push([i,ds[k][1]])}
var pulses=[];function spawn(){var e=E[Math.random()*E.length|0];pulses.push({e:e,t:0,s:.006+Math.random()*.012})}
function size(){mob=window.innerWidth<860;dpr=Math.min(1.5,window.devicePixelRatio||1);gap=mob?48:31;var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}size();window.addEventListener('resize',function(){size();if(still)start()});
var mx=0,my=0,tx=0,ty=0,rot=0,vis=true;window.addEventListener('mousemove',function(e){tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[es.length-1].isIntersecting;start()}).observe(cv);
document.addEventListener('visibilitychange',function(){start()});
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,Q=[];
function proj(p,cy,sy,cx,sx){var X=p.x*cy-p.z*sy,Z=p.x*sy+p.z*cy,Y=p.y*cx-Z*sx;Z=p.y*sx+Z*cx;var f=2.6/(2.6+Z),R=Math.min(W,H)*.42;return{x:W/2+X*R*f,y:H/2+Y*R*f,z:Z,f:f}}
/* tegnes 20-30 gange i sekundet med samme fart som før; streger og prikker samles efter styrke, så telefonen ikke arbejder i ro */
function bundt(m,fn){for(var b in m){x.beginPath();fn(b,m[b])}}
/* løkken stopper helt, når netværket ikke ses, fanen er skjult, eller brugeren har valgt mindre bevægelse */
var kører=0;function start(){cancelAnimationFrame(kører);kører=0;if(vis&&!document.hidden){sidst=performance.now()-gap;kører=requestAnimationFrame(frame)}}
function frame(k){if(!vis||document.hidden){kører=0;return}kører=still?0:requestAnimationFrame(frame);if(k-sidst<gap-4&&!still)return;var st=Math.max(0,Math.min(6,(k-sidst)/16.7));sidst=k;if(!still)rot+=.0016*st;var fo=1-Math.pow(.96,st);mx+=(tx-mx)*fo;my+=(ty-my)*fo;
var ay=rot+mx*.9,ax=-.25+my*.6,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);x.clearRect(0,0,W,H);
for(i=0;i<N;i++)Q[i]=proj(P[i],cy,sy,cx,sx);
var A,B,al,m={};x.lineWidth=1;for(i=0;i<E.length;i++){A=Q[E[i][0]];B=Q[E[i][1]];al=Math.round(Math.max(0,.5-(A.z+B.z)*.35)*.55*16);if(al)(m[al]=m[al]||[]).push(A,B)}
bundt(m,function(b,l){x.strokeStyle='rgba(255,176,124,'+b/16+')';for(var n=0;n<l.length;n+=2){x.moveTo(l[n].x,l[n].y);x.lineTo(l[n+1].x,l[n+1].y)}x.stroke()});
if(!still&&Math.random()<.35*st&&pulses.length<60)spawn();
for(i=pulses.length-1;i>=0;i--){var pu=pulses[i];pu.t+=pu.s*st;if(pu.t>=1){pulses.splice(i,1);continue}A=Q[pu.e[0]];B=Q[pu.e[1]];var px=A.x+(B.x-A.x)*pu.t,py=A.y+(B.y-A.y)*pu.t,fr=(A.f+B.f)/2;x.fillStyle='rgba(255,226,206,'+(.9*Math.min(1,fr)).toFixed(2)+')';x.beginPath();x.arc(px,py,2.2*fr,0,7);x.fill()}
var q;m={};for(i=0;i<N;i++){if(P[i].h>=0)continue;q=Q[i];al=Math.round(Math.min(1,Math.max(.15,.85-q.z*.6))*10);(m[al]=m[al]||[]).push(q)}
bundt(m,function(b,l){x.fillStyle='rgba(238,242,250,'+b/10+')';l.forEach(function(q){x.moveTo(q.x+1.6*q.f,q.y);x.arc(q.x,q.y,1.6*q.f,0,7)});x.fill()});
if(W<560||mob)return;x.font='600 13px "Schibsted Grotesk",system-ui,sans-serif';x.textBaseline='middle';x.textAlign='left';x.direction='ltr';
for(i=0;i<N;i++){if(P[i].h<0)continue;q=Q[i];if(q.z>.35)continue;var lab=L[P[i].h],tw=x.measureText(lab).width,a2=Math.min(1,(.35-q.z)*1.6);
x.globalAlpha=a2;x.fillStyle=lab===KU?'#eef2fa':'#ffb07c';x.beginPath();x.arc(q.x,q.y,4.5*q.f,0,7);x.fill();
x.fillStyle='rgba(22,42,160,.85)';var bx=q.x+10,by=q.y-13;x.beginPath();x.roundRect?x.roundRect(bx,by,tw+20,26,13):x.rect(bx,by,tw+20,26);x.fill();x.strokeStyle=lab===KU?'#eef2fa':'#ffb07c';x.stroke();
x.fillStyle=lab===KU?'#eef2fa':'#ffb07c';x.fillText(lab,bx+10,q.y);x.globalAlpha=1}}
start()})();

/* Scrollytelling: telefonen følger historien */
(function(){var steps=document.querySelectorAll('.ss'),fr=document.getElementById('sframe');if(!steps.length||!fr)return;
var ov0=document.querySelector('.ov0'),ov4=document.querySelector('.ov4'),cur=-1;
function go(n){if(n===cur)return;cur=n;steps.forEach(function(s){s.classList.toggle('on',+s.dataset.s===n)});
if(ov0)ov0.classList.toggle('on',n===0);if(ov4)ov4.classList.toggle('on',n===4);
try{var w=fr.contentWindow,d=w.document,top=0;
 if(n===2){var e=d.getElementById('priser');top=e?e.offsetTop-60:0}
 if(n>=3){e=d.getElementById('btimes');var r0=e?e.getBoundingClientRect().top+w.scrollY:0;top=Math.max(0,r0-260);var c=d.querySelectorAll('#btimes button:not([disabled])');if(c[1])c[1].click()}
 w.scrollTo({top:top,behavior:'smooth'})}catch(e){}}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)go(+e.target.dataset.s)})},{rootMargin:'-45% 0px -45% 0px'});steps.forEach(function(s){io.observe(s)})}
else go(0)})();

/* Pris-faner */
(function(){var tabs=document.querySelectorAll('.ptabs button');tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===b)});document.querySelectorAll('.pset').forEach(function(p){var on=p.dataset.t===b.dataset.t;p.classList.toggle('on',on);if(on)p.querySelectorAll('.fade').forEach(function(f){f.classList.add('in')})})})})})();

/* Gratis tjek med Google PageSpeed */
(function(){var AL=(document.documentElement.lang||'da').slice(0,2),AT={da:['Måler ',' … det tager 15–30 sekunder.','Hastighed på mobil','Google-venlig','Tilgængelighed','Der er plads til forbedring. <a href="#kontakt">Skriv til Ali</a>, så gennemgår vi resultatet gratis med jer.','Flot! Siden er i god form. Vil I have flere kunder fra den, så <a href="#kontakt">skriv til Ali</a>.','Vi kunne ikke måle siden automatisk lige nu. ','Se målingen hos Google',' i stedet, eller <a href="#kontakt">skriv til Ali</a>, så gennemgår vi den gratis med jer.'],en:['Measuring ',' … this takes 15–30 seconds.','Mobile speed','Google-friendly','Accessibility','There is room for improvement. <a href="#kontakt">Write to Ali</a>, and we will go through the result with you for free.','Great! The site is in good shape. Want more customers from it? <a href="#kontakt">Write to Ali</a>.','We could not measure the site automatically right now. ','See the result at Google',' instead, or <a href="#kontakt">write to Ali</a>, and we will go through it for free.'],ar:['جارٍ قياس ',' … يستغرق ذلك 15–30 ثانية.','السرعة على الجوال','ملاءمة جوجل','سهولة الوصول','هناك مجال للتحسين. <a href="#kontakt">اكتب إلى علي</a> وسنراجع النتيجة معك مجانًا.','رائع! الموقع في حالة جيدة. تريد عملاء أكثر منه؟ <a href="#kontakt">اكتب إلى علي</a>.','تعذر قياس الموقع تلقائيًا الآن. ','شاهد النتيجة لدى جوجل',' بدلًا من ذلك، أو <a href="#kontakt">اكتب إلى علي</a> وسنراجعها معك مجانًا.']}[AL]||[];var f=document.getElementById('audit');if(!f)return;var r=document.getElementById('ares');
f.addEventListener('submit',async function(e){e.preventDefault();var u=document.getElementById('aurl').value.trim();if(!/^https?:\/\//i.test(u))u='https://'+u;
r.innerHTML='<p>'+AT[0]+u.replace(/</g,'')+AT[1]+'</p>';
try{var api='https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&category=performance&category=seo&category=accessibility&url='+encodeURIComponent(u);
if(PSI_KEY)api+='&key='+PSI_KEY;var rs=await fetch(api);if(!rs.ok)throw 0;var j=await rs.json();if(!j.lighthouseResult)throw 0;var c=j.lighthouseResult.categories;
function g(k,n){var v=Math.round((c[k]&&c[k].score||0)*100);return '<div class="g '+(v>=90?'ok':v>=50?'mid':'bad')+'"><b>'+v+'</b><span>'+n+'</span></div>'}
var low=['performance','seo','accessibility'].some(function(k){return c[k]&&c[k].score<.9});
r.innerHTML='<div class="sc">'+g('performance',AT[2])+g('seo',AT[3])+g('accessibility',AT[4])+'</div><p>'+(low?AT[5]:AT[6])+'</p>'}
catch(x){var gl='https://pagespeed.web.dev/analysis?url='+encodeURIComponent(u);r.innerHTML='<p>'+AT[7]+'<a href="'+gl+'" target="_blank" rel="noopener">'+AT[8]+'</a>'+AT[9]+'</p>'}})})();

/* "Hvad leder du efter?" fylder formularen */
(function(){var L=document.querySelector('.tlook');if(!L)return;L.addEventListener('click',function(e){var b=e.target.closest('[data-look]');if(!b)return;L.querySelectorAll('[data-look]').forEach(function(x){x.classList.toggle('on',x===b)});var ta=document.getElementById('b');if(ta){var t=b.textContent.trim();ta.value=(document.documentElement.lang==='en'?'I am looking for: ':document.documentElement.lang==='ar'?'أبحث عن: ':'Jeg leder efter: ')+t+'\n';}var n=document.getElementById('n');if(n)n.focus({preventScroll:false})})})();
