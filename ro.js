/* Wasla skabeloner – fælles script: kurv, booking og formularer. Demo: intet sendes. */
(function(){
var D=window.D||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var kr=function(n){return n.toLocaleString('da-DK')+' kr.'};
var DN=['søndag','mandag','tirsdag','onsdag','torsdag','fredag','lørdag'],DS=['søn','man','tir','ons','tor','fre','lør'],MN=['jan.','feb.','mar.','apr.','maj','jun.','jul.','aug.','sep.','okt.','nov.','dec.'];
var now=new Date();
/* fade in */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px 8% 0px"});$$('.fade').forEach(function(el){io.observe(el)})}
else $$('.fade').forEach(function(el){el.classList.add('in')});
/* days and times */
var open=D.open||[10,18],closed=D.closed||[],step=D.step||60;
function days(n){var out=[];for(var i=0;out.length<n&&i<30;i++){var d=new Date(now);d.setDate(now.getDate()+i);if(closed.indexOf(d.getDay())>-1)continue;if(i===0&&now.getHours()>=open[1]-1)continue;out.push(d)}return out}
function times(){var t=[];for(var m=open[0]*60;m<open[1]*60;m+=step)t.push(String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'));return t}
function free(d,t){var h=+t.slice(0,2),mi=+t.slice(3);if(d.toDateString()===now.toDateString()&&h*60+mi<=now.getHours()*60+now.getMinutes()+45)return false;return(d.getDate()*7+h*3+mi)%5!==0}
function dayLabel(d){return(d.toDateString()===now.toDateString()?'I dag':DS[d.getDay()])}
function chips(el,items,cur,label,dis,on){el.innerHTML=items.map(function(x,i){return'<button type="button" aria-pressed="'+(i===cur)+'"'+(dis&&dis(x)?' disabled':'')+'>'+label(x)+'</button>'}).join('');$$('button',el).forEach(function(b,i){b.onclick=function(){on(i)}})}
/* booking */
var bk=$('#bookform');
if(bk){var DD=days(10),T=times(),di=0,ti=-1;
 var draw=function(){chips($('#bdays'),DD,di,function(d){return dayLabel(d)+'<small>'+d.getDate()+'. '+MN[d.getMonth()]+'</small>'},null,function(i){di=i;ti=-1;draw()});
  if(ti<0||!free(DD[di],T[ti])){ti=-1;for(var k=0;k<T.length;k++)if(free(DD[di],T[k])){ti=k;break}}
  chips($('#btimes'),T,ti,function(t){return t},function(t){return!free(DD[di],t)},function(i){ti=i;draw()})};
 draw();
 bk.onsubmit=function(e){e.preventDefault();var o=$('#bdone');if(ti<0){o.textContent='Der er ingen ledige tider den dag. Vælg en anden dag.';o.classList.add('on');return}
  var d=DD[di],s=$('#bserv'),nm=($('#bname').value||'').trim().split(' ')[0];
  o.innerHTML='<b>Tak, '+nm+'.</b><br>'+(s?s.value+' er booket ':'Du er booket ')+DN[d.getDay()]+' d. '+d.getDate()+'. '+MN[d.getMonth()]+' kl. '+T[ti]+'. Vi sender en sms til '+$('#bphone').value+'.<br><span class="sm mut">Eksempel – der bliver ikke sendt noget.</span>';o.classList.add('on');bk.reset();draw()}}
/* basket / order */
var cart=[],ob=$('#orderform');
function render(){var ul=$('#basket');if(!ul)return;var tot=0,n=0;
 ul.innerHTML=cart.length?cart.map(function(c,i){tot+=c.p*c.q;n+=c.q;return'<li><span>'+c.n+'</span><span class="q"><button type="button" data-i="'+i+'" data-d="-1" aria-label="Fjern én">−</button>'+c.q+'<button type="button" data-i="'+i+'" data-d="1" aria-label="Tilføj én">+</button><b style="font-weight:500;min-width:76px;text-align:right">'+kr(c.p*c.q)+'</b></span></li>'}).join(''):'<li class="mut">Kurven er tom. Tryk på “Tilføj” ved det, du vil have.</li>';
 var fee=(D.fee&&tot&&tot<(D.freeFrom||1e9))?D.fee:0;$('#total').innerHTML='<span>I alt'+(fee?' inkl. levering '+kr(fee):'')+'</span><span>'+kr(tot+fee)+'</span>';
 $$('button',ul).forEach(function(b){b.onclick=function(){var c=cart[+b.dataset.i];c.q+=+b.dataset.d;if(c.q<1)cart.splice(+b.dataset.i,1);render()}});
 var mb=$('#minibar');if(mb){mb.classList.toggle('on',n>0);$('#minicount').textContent=n+' stk. · '+kr(tot)}}
$$('.row .add').forEach(function(b){b.onclick=function(){var r=b.closest('.row'),nm=r.dataset.n,p=+r.dataset.p,f=cart.filter(function(c){return c.n===nm})[0];if(f)f.q++;else cart.push({n:nm,p:p,q:1});render();b.textContent='Tilføjet';setTimeout(function(){b.textContent='Tilføj'},900)}});
if(ob){render();var pt=$('#otime');if(pt){var T2=times().filter(function(t){return free(now,t)});pt.innerHTML='<option>Hurtigst muligt</option>'+T2.map(function(t){return'<option>I dag kl. '+t+'</option>'}).join('')}
 ob.onsubmit=function(e){e.preventDefault();var o=$('#odone');if(!cart.length){o.textContent='Læg mindst én ting i kurven først.';o.classList.add('on');return}
  var nm=($('#oname').value||'').trim().split(' ')[0],tot=cart.reduce(function(a,c){return a+c.p*c.q},0);
  o.innerHTML='<b>Tak, '+nm+'.</b><br>Din bestilling på '+kr(tot)+' er modtaget'+(pt?' ('+pt.value.toLowerCase()+')':'')+'. Du får en sms, når den er klar.<br><span class="sm mut">Eksempel – der bliver ikke sendt noget.</span>';o.classList.add('on');cart=[];render();ob.reset()}}
/* contact */
var cf=$('#contactform');
if(cf)cf.onsubmit=function(e){e.preventDefault();var o=$('#cdone'),nm=($('#cname').value||'').trim().split(' ')[0];o.innerHTML='<b>Tak, '+nm+'.</b><br>Vi har fået din besked og vender tilbage inden for én hverdag.<br><span class="sm mut">Eksempel – der bliver ikke sendt noget.</span>';o.classList.add('on');cf.reset()};
/* year */
$$('.yr').forEach(function(e){e.textContent=now.getFullYear()});
})();
