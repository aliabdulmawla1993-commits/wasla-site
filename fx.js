/* Wasla fx */
(function(){
var d=document,w=window,B=d.body,still=w.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}

/* Kinetisk h1: del i ord */
var h=d.querySelector('.hero h1');
if(h&&!still){
  (function split(el){$$('*',el).length;Array.prototype.slice.call(el.childNodes).forEach(function(n){
    if(n.nodeType===3){var f=d.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(t){
      if(!t)return;if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(t));return}
      var o=d.createElement('span');o.className='kw';var i=d.createElement('span');i.textContent=t;
      /* sidste punktum må ikke falde alene ned på en ny linje */if(!n.nextSibling&&n.previousSibling&&/^[.,!?:;]$/.test(n.textContent))o.style.cssText='width:0;overflow:visible';o.appendChild(i);f.appendChild(o)});n.parentNode.replaceChild(f,n)}
    else if(n.nodeType===1)split(n)})})(h);
  h.classList.add('js-k');
  $$('.kw>span',h).forEach(function(s,i){s.style.transitionDelay=(i*22)+'ms'});
  requestAnimationFrame(function(){setTimeout(function(){h.classList.add('k-in')},20)});
}
/* Kæmpe navn: tilpas bredden */
var mega=d.querySelector('.mega');
function fit(){if(!mega)return;var box=mega.clientWidth;mega.style.fontSize='100px';var r=box/mega.scrollWidth;mega.style.fontSize=Math.max(40,Math.min(320,100*r*.98))+'px'}
fit();w.addEventListener('resize',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);

/* Navnet i toppen: krymper på små telefoner i stedet for at blive klippet over */
var br=d.querySelector('.top .brand');
function fitB(){if(!br)return;br.style.fontSize='';if(br.scrollWidth>br.clientWidth+1)br.style.fontSize=Math.max(13,parseFloat(getComputedStyle(br).fontSize)*br.clientWidth/br.scrollWidth*.98)+'px'}
fitB();w.addEventListener('resize',fitB);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fitB);

/* Nøgletal i den lille boks: skriften tilpasses, så det længste ord står helt. Kun på de smalleste skærme må ordet deles, og så med bindestreg */
var nt=d.querySelector('.bt-s .cnt');
function fitN(){if(!nt)return;var z=nt.style;z.fontSize=z.hyphens=z.webkitHyphens='';var b=nt.clientWidth,p=parseFloat(getComputedStyle(nt).fontSize);if(!b)return;
  z.overflowWrap='normal';z.width='min-content';var l=Math.max(nt.offsetWidth,nt.scrollWidth);z.overflowWrap=z.width='';
  if(l>=b){var n=p*b/l*.97;z.fontSize=Math.max(16,n)+"px";if(n<16)z.hyphens=z.webkitHyphens='auto'}}
fitN();w.addEventListener('resize',fitN);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fitN);

/* Herfra er det kun bevægelse */
if(still)return;
function splitEl(el){Array.prototype.slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3){var f=d.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(t));return}var o=d.createElement('span');o.className='kw';var i=d.createElement('span');i.textContent=t;o.appendChild(i);f.appendChild(o)});n.parentNode.replaceChild(f,n)}else if(n.nodeType===1)splitEl(n)})}
requestAnimationFrame(function(){setTimeout(function(){B.classList.add('loaded')},20)});

/* Afsløring ved scroll */
B.classList.add('js-r');
$$('.list').forEach(function(l){$$('.row',l).forEach(function(r,i){r.style.setProperty('--i',Math.min(i,10))})});
$$('.sec h2').forEach(function(h2){splitEl(h2);$$('.kw>span',h2).forEach(function(s,i){s.style.transitionDelay=(i*18)+'ms'})});
var targets=$$('.zoom, .list, .mega, .sec h2');
if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.tagName==='H2')e.target.classList.add('k-in');if(e.target.querySelector('.cnt'))count(e.target)}})},{threshold:.02,rootMargin:'0px 0px 6% 0px'});
  targets.forEach(function(t){io.observe(t)});
  var s=d.querySelector('.bt-s');if(s)io.observe(s)}
else targets.forEach(function(t){t.classList.add('in')});

/* Tæl op */
function count(box){var c=box.querySelector('.cnt');if(!c||c.dataset.done)return;c.dataset.done=1;
  var m=c.textContent.match(/^(\d+)(.*)$/);if(!m)return;var n=+m[1],rest=m[2],t0=null;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/800);c.textContent=Math.round(n*(1-Math.pow(1-p,3)))+rest;if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step)}

/* Scroll: bar, header, parallakse */
var ly=0,DH=0,stk=d.querySelector('.hero .sticker'),prog=d.querySelector('.prog'),top=d.querySelector('.top'),hi=d.querySelector('.hero .photo img'),tick=false;
function onScroll(){tick=false;var y=w.scrollY,H=DH-w.innerHeight;
  if(prog)prog.style.transform='scaleX('+(H>0?y/H:0)+')';
  if(top){top.classList.toggle('sc',y>20);if(!B.classList.contains('home'))top.classList.toggle('hide',y>ly&&y>300);ly=y}
  if(stk)stk.style.transform='rotate('+(-12+y*.15)+'deg)';
  if(hi&&y<w.innerHeight*1.2)hi.style.transform='translateY('+(y*.12)+'px) scale(1.08)'}
/* sidens højde måles kun, når den ændrer sig – ikke ved hvert scroll */
function mh(){DH=d.documentElement.scrollHeight}mh();if('ResizeObserver' in w)new ResizeObserver(mh).observe(B);
w.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* Markør og magnetiske knapper (kun mus) */
if(w.matchMedia('(pointer: fine)').matches){
  var cur=d.createElement('div');cur.className='cur';B.appendChild(cur);
  var x=-99,yy=-99,cx=-99,cy=-99,on=0;w.addEventListener('mousemove',function(e){if(x<0){cx=e.clientX;cy=e.clientY}x=e.clientX;yy=e.clientY;if(!on){on=1;requestAnimationFrame(loop)}},{passive:true});
  /* kører kun, mens musen bevæger sig */
  function loop(){cx+=(x-cx)*.35;cy+=(yy-cy)*.35;cur.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)';if(Math.abs(x-cx)+Math.abs(yy-cy)>.3)requestAnimationFrame(loop);else on=0}
  d.addEventListener('mouseover',function(e){cur.classList.toggle('big',!!e.target.closest('a,button,.zoom,input,select,textarea'))});
  $$('.btn').forEach(function(b){
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''})});
}
})();
