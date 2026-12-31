/* Wasla skabeloner – dybe branchefunktioner. Demo: intet sendes, ingen betaling, ingen persondata gemmes. */
(function(){
var W=window.W||{},D=window.D||{};
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var kr=function(n){return Math.round(n).toLocaleString('da-DK')+' kr.'};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var DS=['søn','man','tir','ons','tor','fre','lør'],MN=['jan.','feb.','mar.','apr.','maj','jun.','jul.','aug.','sep.','okt.','nov.','dec.'];
var now=new Date();
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function toast(m){var t=$('#dtoast');if(!t){t=document.createElement('div');t.id='dtoast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},2600)}
function sheet(html,onOpen){var o=document.createElement('div');o.className='dsheet';o.innerHTML='<div class="dbox" role="dialog" aria-modal="true"><button class="dx" type="button" aria-label="Luk">✕</button>'+html+'</div>';document.body.appendChild(o);
  var close=function(){o.remove();document.removeEventListener('keydown',k)},k=function(e){if(e.key==='Escape')close()};document.addEventListener('keydown',k);
  o.onclick=function(e){if(e.target===o)close()};$('.dx',o).onclick=close;onOpen&&onOpen(o,close);var f=$('button,input,select',$('.dbox',o).children[1]?$('.dbox',o):o);f&&f.focus();return close}
function days(n,closed){closed=closed||D.closed||[];var out=[];for(var i=0;out.length<n&&i<40;i++){var d=new Date(now);d.setHours(0,0,0,0);d.setDate(d.getDate()+i);if(closed.indexOf(d.getDay())>-1)continue;out.push(d)}return out}
function dlab(d){return(d.toDateString()===now.toDateString()?'I dag':DS[d.getDay()])+'<small>'+d.getDate()+'. '+MN[d.getMonth()]+'</small>'}
function hm(m){return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function orderNo(){return 'W'+String(100000+Math.floor(Math.random()*899999)).slice(0,6)}

/* ============ BESTILLING (mad) ============ */
var cart=[];
function cartCount(){return cart.reduce(function(a,c){return a+c.q},0)}
function cartSum(){return cart.reduce(function(a,c){return a+c.p*c.q},0)}
function renderCart(){
  var ul=$('#dcart');if(!ul)return;
  if(!cart.length){ul.innerHTML='<li class="mut">Kurven er tom. Vælg noget fra '+(W.mode==='shop'?'udvalget':'menuen')+'.</li>'}
  else ul.innerHTML=cart.map(function(c,i){return '<li><div><b>'+esc(c.n)+'</b>'+(c.o?'<small>'+esc(c.o)+'</small>':'')+'</div><div class="dq"><button type="button" data-i="'+i+'" data-d="-1" aria-label="Færre">−</button><span>'+c.q+'</span><button type="button" data-i="'+i+'" data-d="1" aria-label="Flere">+</button></div><b class="dp">'+kr(c.p*c.q)+'</b></li>'}).join('');
  $$('.dq button',ul).forEach(function(b){b.onclick=function(){var c=cart[+b.dataset.i];c.q+=+b.dataset.d;if(c.q<=0)cart.splice(+b.dataset.i,1);renderCart()}});
  var sub=cartSum(),fee=shipFee(sub),tot=sub+fee;
  $('#dsum').innerHTML='<div><span>Varer</span><b>'+kr(sub)+'</b></div><div><span>'+(W.mode==='shop'?'Fragt':'Levering')+'</span><b>'+(fee?kr(fee):'0 kr.')+'</b></div>'+(W.free&&sub>0&&sub<W.free&&fee?'<p class="dhint">Køb for '+kr(W.free-sub)+' mere, så er '+(W.mode==='shop'?'fragten':'leveringen')+' gratis.</p>':'')+'<div class="dtot"><span>I alt</span><b>'+kr(tot)+'</b></div>';
  var mc=$('#dmini');if(mc){mc.hidden=!cart.length;$('span',mc).textContent=cartCount()+' · '+kr(tot)}
}
function shipFee(sub){var r=$('input[name=dship]:checked');var f=r?+r.dataset.fee:0;if(W.free&&sub>=W.free)f=0;return sub?f:0}
function addCart(n,p,o){var key=n+'|'+(o||'');for(var i=0;i<cart.length;i++)if(cart[i].k===key){cart[i].q++;renderCart();bump();return}cart.push({k:key,n:n,p:p,o:o,q:1});renderCart();bump()}
function bump(){toast('Lagt i kurven');var mc=$('#dmini');if(mc){mc.classList.remove('bump');void mc.offsetWidth;mc.classList.add('bump')}}

function optSheet(name,base,group){
  var O=(W.opts||{})[name]||(W.opts||{})[group];
  if(!O){addCart(name,base,'');return}
  var html='<h3>'+esc(name)+'</h3><p class="mut">'+kr(base)+(W.allerg&&W.allerg[name]?' · Allergener: '+esc(W.allerg[name]):'')+'</p>';
  O.forEach(function(g,gi){html+='<fieldset><legend>'+esc(g[0])+'</legend>'+g[2].map(function(c,ci){var add=c[1],lbl=typeof add==='string'?'':(add?' +'+kr(add):'');
    return '<label><input type="'+(g[1]==='one'?'radio':'checkbox')+'" name="g'+gi+'" value="'+ci+'"'+(g[1]==='one'&&ci===0?' checked':'')+'> '+esc(c[0])+'<span>'+lbl+'</span></label>'}).join('')+'</fieldset>'});
  html+='<button class="btn dadd2" type="button" style="width:100%">Læg i kurven · <span></span></button>';
  sheet(html,function(o,close){
    var calc=function(){var p=base,mult=1,lab=[];O.forEach(function(g,gi){$$('input[name=g'+gi+']:checked',o).forEach(function(i){var c=g[2][+i.value];if(typeof c[1]==='string')mult=+c[1].slice(1);else p+=c[1];lab.push(c[0])})});return{p:p*mult,l:lab.join(', ')}};
    var upd=function(){$('.dadd2 span',o).textContent=kr(calc().p)};$$('input',o).forEach(function(i){i.onchange=upd});upd();
    $('.dadd2',o).onclick=function(){var r=calc();addCart(name,r.p,r.l);close()};
  });
}

function initOrder(){
  $$('#priser .row').forEach(function(r){
    var n=r.dataset.n,p=+r.dataset.p,g=r.dataset.g||'';
    if(W.allerg&&W.allerg[n]){var d=$('.d',r);if(d)d.insertAdjacentHTML('beforeend','<i class="dal"> · '+esc(W.allerg[n])+'</i>')}
    var b=$('.add',r);if(b){b.classList.remove('add');b.classList.add('dadd');b.onclick=function(){optSheet(n,p,g)}}
  });
  // tider
  var sel=$('#dtime');if(sel){var o=D.open||[11,21],t=new Date(),m=Math.max(o[0]*60,Math.ceil((t.getHours()*60+t.getMinutes()+20)/15)*15),opts=['<option>Hurtigst muligt</option>'];
    for(;m<=o[1]*60-15;m+=15)opts.push('<option>I dag kl. '+hm(m)+'</option>');if(opts.length<3)opts.push('<option>I morgen kl. '+hm(o[0]*60+30)+'</option>');sel.innerHTML=opts.join('')}
  $$('input[name=dship]').forEach(function(i){i.onchange=function(){var a=$('#daddrw');if(a)a.hidden=i.dataset.fee==='0'||!i.checked&&true;var any=$('input[name=dship]:checked');if(a)a.hidden=!any||any.dataset.addr!=='1';renderCart()}});
  renderCart();
  var f=$('#dcheckout');if(f)f.onsubmit=function(e){e.preventDefault();if(!cart.length){toast('Kurven er tom');return}
    var no=orderNo(),tot=cartSum()+shipFee(cartSum()),ship=$('input[name=dship]:checked'),deliver=ship&&ship.dataset.addr==='1';
    var steps=W.mode==='shop'?['Ordre modtaget','Pakkes','Sendt','Leveret']:(deliver?['Modtaget','Tilberedes','På vej','Leveret']:['Modtaget','Tilberedes','Klar til afhentning']);
    $('#dflow').innerHTML='<div class="ddone"><div class="dok">✓</div><h3>Tak, '+esc(($('#dname').value||'').split(' ')[0])+'!</h3><p class="mut">Ordre '+no+' · '+kr(tot)+' · '+esc((ship&&ship.dataset.l)||'')+'</p><ol class="dtrack">'+steps.map(function(s,i){return '<li'+(i===0?' class="on"':'')+'><i></i><span>'+s+'</span></li>'}).join('')+'</ol><p class="dnote">Demo: ingen betaling er trukket, og intet er sendt. Hos en rigtig kunde får køkkenet eller lageret bestillingen med det samme.</p><button class="btn" type="button" id="dagain">Ny bestilling</button></div>';
    var k=0,li=$$('#dflow .dtrack li');var tm=setInterval(function(){k++;if(k>=li.length){clearInterval(tm);return}li[k].classList.add('on')},2200);
    $('#dagain').onclick=function(){clearInterval(tm);location.reload()};cart=[];var mc=$('#dmini');if(mc)mc.hidden=true;$('#dflow').scrollIntoView({behavior:'smooth',block:'center'})};
}

/* ============ WEBSHOP ============ */
function initShop(){
  var grid=$('#dgrid');if(!grid)return;var P=W.products||[],cat='Alle',sort='pop';
  var stock=function(p){var h=hash(p.n)%10;return h<1?0:h<3?2:9};
  var draw=function(){var L=P.filter(function(p){return cat==='Alle'||p.c===cat});
    if(sort==='asc')L=L.slice().sort(function(a,b){return a.p-b.p});if(sort==='desc')L=L.slice().sort(function(a,b){return b.p-a.p});
    grid.innerHTML=L.map(function(p){var s=stock(p);return '<button class="dprod" type="button" data-n="'+esc(p.n)+'"><span class="dimg"><img src="'+p.img+'" alt="" loading="lazy" width="600" height="600"></span><b>'+esc(p.n)+'</b><span class="mut">'+esc(p.d)+'</span><span class="dpr">'+kr(p.p)+'<em class="'+(s===0?'out':s<3?'low':'in')+'">'+(s===0?'Udsolgt':s<3?'Få på lager':'På lager')+'</em></span></button>'}).join('')||'<p class="mut">Ingen varer.</p>';
    $$('.dprod',grid).forEach(function(b){b.onclick=function(){prod(P.filter(function(p){return p.n===b.dataset.n})[0])}})};
  $$('#dcats button').forEach(function(b){b.onclick=function(){cat=b.dataset.c;$$('#dcats button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()}});
  var so=$('#dsort');if(so)so.onchange=function(){sort=so.value;draw()};draw();
  function prod(p){var s=stock(p),V=W.var,ud=function(v){return hash(p.n+v)%7===0},di=V?(V[1].length>3?2:0):0;if(V&&ud(V[1][di]))di=V[1].findIndex(function(v){return !ud(v)});
    var html='<div class="dpm"><div class="dimg"><img src="'+p.img.replace('w=600','w=900')+'" alt="" width="900" height="900"></div><div><h3>'+esc(p.n)+'</h3><p class="mut">'+esc(p.d)+'</p><p class="dbig" id="dpp">'+kr(p.p)+'</p>'+
      (V?'<fieldset><legend>'+esc(V[0])+'</legend><div class="dchips">'+V[1].map(function(v,i){var out=ud(v);return '<label><input type="radio" name="dv" value="'+esc(v)+'"'+(i===di?' checked':'')+(out?' disabled':'')+'><span>'+esc(v)+'</span></label>'}).join('')+'</div></fieldset>':'')+
      '<p class="dstock '+(s===0?'out':s<3?'low':'in')+'">'+(s===0?'Udsolgt – skriv dig op, så giver vi besked':s<3?'Kun '+s+' tilbage':'På lager · sendes i dag')+'</p>'+
      (s===0?'<form class="dnotify"><input type="email" required placeholder="Din mail" autocomplete="email" aria-label="Din mail"><button class="btn" type="submit">Giv besked</button></form>':'<button class="btn dadd2" type="button" style="width:100%">Læg i kurven</button>')+'</div></div>';
    sheet(html,function(o,close){
      var price=function(){var v=$('input[name=dv]:checked',o),m=(W.varp||{})[v&&v.value]||0;return Math.round(p.p*(1+m))};
      $$('input[name=dv]',o).forEach(function(i){i.onchange=function(){$('#dpp',o).textContent=kr(price())}});$('#dpp',o).textContent=kr(price());
      var a=$('.dadd2',o);if(a)a.onclick=function(){var v=$('input[name=dv]:checked',o);if(V&&!v){toast('Vælg '+V[0].toLowerCase());return}addCart(p.n,price(),v?v.value:'');close()};
      var nf=$('.dnotify',o);if(nf)nf.onsubmit=function(e){e.preventDefault();toast('Demo: du ville få en mail, når varen er tilbage');close()};
    })}
  initOrder();
}

/* ============ BOOKING (guide) ============ */
function initBook(){
  var box=$('#dbook');if(!box)return;
  var S=W.svc||[],T=W.team||[],st={s:0,t:-1,d:0,time:null,people:2},DD=days(14);
  var step=1;
  var o=D.open||[9,17],stepM=D.step||30;
  var busy=function(d,m,t){return hash(d.toDateString()+m+(t<0?'x':T[t][0]))%4===0};
  var slots=function(){var d=DD[st.d],dur=S[st.s][1],out=[];for(var m=o[0]*60;m+dur<=o[1]*60;m+=stepM){
      if(d.toDateString()===now.toDateString()&&m<=now.getHours()*60+now.getMinutes()+60)continue;
      var cap=W.cap?Math.max(0,W.cap-(hash(d.toDateString()+m)%(W.cap+3))):null;
      var free=W.cap?cap>0:(st.t<0?T.some(function(_,i){return!busy(d,m,i)})||!T.length&&!busy(d,m,-1):!busy(d,m,st.t));out.push({m:m,free:free,cap:cap})}return out};
  var head=function(n,t){return '<div class="dsteps">'+['Vælg','Hvornår','Dig','Bekræft'].map(function(s,i){return '<span class="'+(i+1<n?'done':i+1===n?'on':'')+'">'+(i+1)+'. '+s+'</span>'}).join('')+'</div><h3>'+t+'</h3>'};
  var draw=function(){
    var h='';
    if(step===1){h=head(1,W.cta||'Book tid')+'<div class="dsvc">'+S.map(function(s,i){return '<button type="button" aria-pressed="'+(i===st.s)+'" data-i="'+i+'"><b>'+esc(s[0])+'</b><span>'+(s[1]>=60?(s[1]/60)+' t.':s[1]+' min.')+(s[2]?' · '+kr(s[2]):'')+'</span></button>'}).join('')+'</div>';
      if(W.people)h+='<label class="dlab" for="dppl">Antal personer</label><div class="dq big"><button type="button" id="dpm" aria-label="Færre">−</button><span id="dpn">'+st.people+'</span><button type="button" id="dpp2" aria-label="Flere">+</button></div>';
      if(T.length&&!W.people&&!W.cap)h+='<label class="dlab">Hvem?</label><div class="dstaff"><button type="button" aria-pressed="'+(st.t<0)+'" data-t="-1"><i>★</i><span>Første ledige</span></button>'+T.map(function(t,i){return '<button type="button" aria-pressed="'+(st.t===i)+'" data-t="'+i+'"><i>'+esc(t[0][0])+'</i><span>'+esc(t[0])+'<small>'+esc(t[1])+'</small></span></button>'}).join('')+'</div>';
      h+='<button class="btn dnext" type="button">Vælg tid →</button>'}
    if(step===2){var sl=slots();h=head(2,'Vælg dag og tid')+'<div class="dchips dd">'+DD.map(function(d,i){return '<button type="button" aria-pressed="'+(i===st.d)+'" data-d="'+i+'">'+dlab(d)+'</button>'}).join('')+'</div>'+
      '<div class="dchips dt">'+(sl.length?sl.map(function(x){return '<button type="button" '+(x.free?'':'disabled ')+'aria-pressed="'+(st.time===x.m)+'" data-m="'+x.m+'">'+hm(x.m)+(x.cap!=null?'<small>'+(x.cap?x.cap+' ledige':'Fuldt')+'</small>':'')+'</button>'}).join(''):'<p class="mut">Ingen ledige tider. Vælg en anden dag.</p>')+'</div>'+
      '<div class="drow"><button class="link dback" type="button">← Tilbage</button><button class="btn dnext" type="button"'+(st.time==null?' disabled':'')+'>Næste →</button></div>'}
    if(step===3){h=head(3,'Dine oplysninger')+'<form id="dbf"><label for="dbn">Navn</label><input id="dbn" required autocomplete="name"><label for="dbp">Telefon</label><input id="dbp" type="tel" required autocomplete="tel" placeholder="12 34 56 78"><label for="dbm">'+(W.people?'Allergier eller ønsker':'Besked (valgfri)')+'</label><textarea id="dbm" rows="2"></textarea>'+
      (W.deposit?'<p class="dhint">'+esc(W.deposit)+'</p>':'')+'<div class="drow"><button class="link dback" type="button">← Tilbage</button><button class="btn" type="submit">Bekræft booking</button></div></form>'}
    if(step===4){var d=DD[st.d],s=S[st.s],who=st.t<0?(T.length&&!W.people&&!W.cap?'Første ledige':''):T[st.t][0];
      h='<div class="ddone"><div class="dok">✓</div><h3>Du er booket</h3><p><b>'+esc(s[0])+'</b>'+(W.people?' · '+st.people+' personer':'')+'<br>'+DS[d.getDay()]+'. '+d.getDate()+'. '+MN[d.getMonth()]+' kl. '+hm(st.time)+(who?' · '+esc(who):'')+(s[2]?'<br>'+kr(s[2]*(W.people?1:1)):'')+'</p>'+
      '<div class="drow c"><button class="btn" type="button" id="dics">Tilføj til kalender</button><button class="link" type="button" id="dnew">Ny booking</button></div><p class="dnote">Demo: der er hverken sendt sms eller mail, og tiden er ikke reserveret. Kalenderfilen virker dog i din egen kalender.</p></div>'}
    box.innerHTML=h;
    $$('.dsvc button',box).forEach(function(b){b.onclick=function(){st.s=+b.dataset.i;st.time=null;draw()}});
    $$('.dstaff button',box).forEach(function(b){b.onclick=function(){st.t=+b.dataset.t;st.time=null;draw()}});
    $$('.dd button',box).forEach(function(b){b.onclick=function(){st.d=+b.dataset.d;st.time=null;draw()}});
    $$('.dt button',box).forEach(function(b){b.onclick=function(){st.time=+b.dataset.m;draw()}});
    var pm=$('#dpm',box);if(pm){pm.onclick=function(){st.people=Math.max(1,st.people-1);draw()};$('#dpp2',box).onclick=function(){st.people=Math.min(W.maxp||20,st.people+1);draw()}}
    var n=$('.dnext',box);if(n)n.onclick=function(){step++;if(step===2&&st.time==null){for(var g=0;g<DD.length;g++){st.d=(st.d+0)%DD.length;if(slots().some(function(x){return x.free}))break;st.d=(st.d+1)%DD.length}}draw();box.scrollIntoView({behavior:'smooth',block:'nearest'})};
    var b=$('.dback',box);if(b)b.onclick=function(){step--;draw()};
    var f=$('#dbf',box);if(f)f.onsubmit=function(e){e.preventDefault();step=4;draw()};
    var ic=$('#dics',box);if(ic)ic.onclick=function(){var d=DD[st.d],s=S[st.s],a=new Date(d);a.setMinutes(st.time);var z=new Date(a.getTime()+s[1]*60000);
      var f2=function(x){return x.getFullYear()+String(x.getMonth()+1).padStart(2,'0')+String(x.getDate()).padStart(2,'0')+'T'+String(x.getHours()).padStart(2,'0')+String(x.getMinutes()).padStart(2,'0')+'00'};
      var ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Wasla//Demo//DA\r\nBEGIN:VEVENT\r\nUID:'+Date.now()+'@wasla.dk\r\nDTSTAMP:'+f2(new Date())+'\r\nDTSTART:'+f2(a)+'\r\nDTEND:'+f2(z)+'\r\nSUMMARY:'+s[0]+' – '+(W.name||'')+' (demo)\r\nLOCATION:'+(W.addr||'')+'\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n';
      var u=URL.createObjectURL(new Blob([ics],{type:'text/calendar'})),l=document.createElement('a');l.href=u;l.download='booking.ics';document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},2000)};
    var nw=$('#dnew',box);if(nw)nw.onclick=function(){step=1;st.time=null;draw()};
  };
  draw();
}

/* ============ EKSTRA MODULER ============ */
function initExtras(){
  // FAQ
  $$('.dfaq button').forEach(function(b){b.onclick=function(){var x=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!x);b.nextElementSibling.hidden=x}});
  // ordrestatus (reparation/vaskeri)
  var tf=$('#dtrackf');if(tf)tf.onsubmit=function(e){e.preventDefault();var v=($('#dtrackn').value||'').trim().toUpperCase();var S=W.track||['Modtaget','I gang','Klar til afhentning'];
    var k=v?hash(v)%S.length:0;$('#dtrackr').innerHTML='<p><b>Ordre '+esc(v||'DEMO')+'</b></p><ol class="dtrack">'+S.map(function(s,i){return '<li class="'+(i<=k?'on':'')+'"><i></i><span>'+esc(s)+'</span></li>'}).join('')+'</ol><p class="dnote">Demo: status er tilfældig. Hos en rigtig kunde kommer den fra værkstedets system.</p>'};
  // prisberegner (vaskeri)
  var cf=$('#dcalc');if(cf){var up=function(){var t=0;$$('input[type=number]',cf).forEach(function(i){t+=(+i.value||0)*(+i.dataset.p)});var pk=$('#dpick',cf);if(pk&&pk.checked&&t)t+=+pk.dataset.p;$('#dcalcr').textContent=kr(t)};$$('input',cf).forEach(function(i){i.oninput=up;i.onchange=up});up();
    cf.onsubmit=function(e){e.preventDefault();toast('Demo: afhentningen ville nu blive booket')}}
  // klippekort (sauna)
  var cc=$('#dcard');if(cc){var used=0;var draw=function(){$('#dcardg').innerHTML=Array.from({length:10},function(_,i){return '<i class="'+(i<used?'u':'')+'">'+(i<used?'✓':i+1)+'</i>'}).join('');$('#dcardt').textContent=(10-used)+' klip tilbage'};draw();
    $('#dcardb').onclick=function(){if(used<10){used++;draw();toast('Klip brugt – god tur i saunaen')}else toast('Kortet er brugt op')}}
  // gavekort
  var gf=$('#dgift');if(gf){$$('#dgift [name=gv]').forEach(function(i){i.onchange=function(){$('#dgiftv').textContent=kr(+i.value)}});
    var t=$('#dgiftto');t.oninput=function(){$('#dgiftn').textContent=t.value||'Til en, du holder af'};gf.onsubmit=function(e){e.preventDefault();toast('Demo: gavekortet ville nu blive sendt på mail')}}
  // biler: lager + filter + finansiering
  var cars=$('#dcars');if(cars){var C=W.cars||[],fuel='Alle';var dr=function(){var mx=+$('#dcmax').value;$('#dcmaxv').textContent=kr(mx);cars.innerHTML=C.filter(function(c){return(fuel==='Alle'||c.f===fuel)&&c.p<=mx}).map(function(c){return '<article class="dcar"><span class="dimg"><img src="'+c.img+'" alt="" loading="lazy" width="600" height="400"></span><div><b>'+esc(c.n)+'</b><span class="mut">'+c.y+' · '+c.km.toLocaleString('da-DK')+' km · '+esc(c.f)+'</span><span class="dpr">'+kr(c.p)+'</span><div class="drow"><button class="btn sm" type="button" data-n="'+esc(c.n)+'" data-a="test">Book prøvetur</button><button class="link" type="button" data-p="'+c.p+'" data-a="fin">Beregn ydelse</button></div></div></article>'}).join('')||'<p class="mut">Ingen biler matcher. Prøv et andet filter.</p>';
      $$('[data-a=fin]',cars).forEach(function(b){b.onclick=function(){$('#dfp').value=b.dataset.p;fin();$('#dfin').scrollIntoView({behavior:'smooth',block:'center'})}});
      $$('[data-a=test]',cars).forEach(function(b){b.onclick=function(){var D2=days(6,[0]);sheet('<h3>Prøvetur: '+esc(b.dataset.n)+'</h3><div class="dchips">'+D2.map(function(d,i){return '<button type="button" aria-pressed="'+(i===0)+'">'+dlab(d)+'</button>'}).join('')+'</div><div class="dchips">'+['10:00','11:30','13:00','14:30','16:00'].map(function(t,i){return '<button type="button" aria-pressed="'+(i===0)+'">'+t+'</button>'}).join('')+'</div><label for="dtn">Navn</label><input id="dtn" autocomplete="name"><label for="dtp">Telefon</label><input id="dtp" type="tel" autocomplete="tel"><button class="btn" type="button" id="dtok" style="width:100%;margin-top:12px">Book prøvetur</button><p class="dnote">Demo – der bookes ikke rigtigt.</p>',function(o,close){$$('.dchips',o).forEach(function(g){$$('button',g).forEach(function(x){x.onclick=function(){$$('button',g).forEach(function(y){y.setAttribute('aria-pressed',y===x)})}})});$('#dtok',o).onclick=function(){close();toast('Demo: prøveturen ville nu være booket')}})}})};
    $$('#dfuel button').forEach(function(b){b.onclick=function(){fuel=b.dataset.f;$$('#dfuel button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});dr()}});$('#dcmax').oninput=dr;dr()}
  var fin=function(){var p=+$('#dfp').value||0,u=+$('#dfu').value||0,n=+$('#dfn').value,r=(W.rate||6.95)/100/12,L=Math.max(0,p-u*p/100),y=r?L*r/(1-Math.pow(1+r,-n)):L/n;
    $('#dfuv').textContent=u+' %';$('#dfnv').textContent=n+' mdr.';$('#dfr').innerHTML='<b>'+kr(y)+'</b> pr. md.<small>Lån '+kr(L)+' · rente '+(W.rate||6.95).toString().replace('.',',')+' % (eksempel) · '+n+' mdr.</small>'};
  if($('#dfin')){$$('#dfin input').forEach(function(i){i.oninput=fin});fin()}
  // klub: tilmelding
  var cl=$('#dclub');if(cl){var y=$('#dclby'),T=W.teams||[];var up2=function(){var a=now.getFullYear()-(+y.value);var t=T.filter(function(t){return a>=t[1]&&a<=t[2]})[0];$('#dclr').innerHTML=t?'<b>'+esc(t[0])+'</b><span>'+esc(t[3])+' · '+kr(t[4])+' pr. halvår</span>':'<span class="mut">Vælg fødselsår</span>'};y.onchange=up2;up2();cl.onsubmit=function(e){e.preventDefault();toast('Demo: tilmeldingen ville nu blive sendt til klubben')}}
  // studie: tilbudsberegner + filer
  var sf=$('#dstudio');if(sf){var u3=function(){var n=+$('#dsn').value||1,typ=$('input[name=dst]:checked',sf),ex=$('#dsx',sf).checked;var p=n*(+typ.dataset.p);if(n>=5)p*=.9;if(ex)p*=1.3;$('#dsr').textContent=kr(p)+(n>=5?' (10 % rabat ved 5+ numre)':'')};$$('input',sf).forEach(function(i){i.oninput=u3;i.onchange=u3});u3();
    var fi=$('#dsf',sf);fi.onchange=function(){$('#dsfl').innerHTML=[].map.call(fi.files,function(f){return '<li>'+esc(f.name)+' <span class="mut">'+(f.size/1048576).toFixed(1)+' MB</span></li>'}).join('')};
    sf.onsubmit=function(e){e.preventDefault();toast('Demo: filerne bliver ikke sendt – de forlader ikke din enhed')}}
  // bureau: projektberegner
  var af=$('#dagency');if(af){var u4=function(){var t=0,w=0;$$('input:checked',af).forEach(function(i){t+=+i.dataset.p;w+=+(i.dataset.w||0)});$('#dar').innerHTML='<b>'+kr(t)+'</b><small>ekskl. moms · ca. '+Math.max(2,w)+' uger</small>'};$$('input',af).forEach(function(i){i.onchange=u4});u4();af.onsubmit=function(e){e.preventDefault();toast('Demo: forespørgslen ville nu blive sendt')}}
  // boliger: filter
  var hl=$('#dhomes');if(hl){var H=W.homes||[],ty='Alle',fv=[],fo=false;try{fv=JSON.parse(localStorage.getItem('w_hfav')||'[]')}catch(e){}
    var d5=function(){var r=+$('#dhr').value,mx=+($('#dhp')||{}).value||0;$('#dhrv').textContent=r+'+';
      var L=H.filter(function(h){return(ty==='Alle'||h.t===ty)&&h.r>=r&&(!mx||h.p<=mx)&&(!fo||fv.indexOf(h.a)>=0)});
      hl.innerHTML=L.map(function(h){var on=fv.indexOf(h.a)>=0,vb=h.v==='film'?'<em class="dvb">▶ Boligfilm</em>':h.v==='3d'?'<em class="dvb">◰ 3D-tur</em>':'';
        return '<article class="dcar'+(h.u?' dlink':'')+'"'+(h.u?' data-u="'+h.u+'" tabindex="0"':'')+'><span class="dimg"><img src="'+h.img+'" alt="" loading="lazy" width="600" height="400">'+(h.s?'<em class="dtag">'+esc(h.s)+'</em>':'')+vb+'<button type="button" class="dhrt'+(on?' on':'')+'" data-f="'+esc(h.a)+'" aria-label="Gem som favorit">'+(on?'♥':'♡')+'</button></span><div><b>'+esc(h.a)+'</b><span class="mut">'+esc(h.t)+' · '+h.m+' m² · '+h.r+' vær.</span><span class="dpr">'+kr(h.p)+'</span>'+(h.u?'<span class="dgo">'+(h.v==='film'?'Se boligfilmen':'Gå rundt i 3D')+' →</span>':'')+'</div></article>'}).join('')||'<p class="mut">'+(fo?'Ingen favoritter endnu. Tryk på ♡ på en bolig.':'Ingen boliger matcher.')+'</p>'};
    hl.addEventListener('click',function(e){var f=e.target.closest('[data-f]');if(f){e.stopPropagation();var k=f.dataset.f,i=fv.indexOf(k);i<0?fv.push(k):fv.splice(i,1);try{localStorage.setItem('w_hfav',JSON.stringify(fv))}catch(x){}var fb=$('#dhfav');if(fb)fb.textContent=(fv.length?'♥ ':'♡ ')+'Favoritter'+(fv.length?' ('+fv.length+')':'');d5();return}var c=e.target.closest('[data-u]');if(c)location.href=c.dataset.u});
    hl.addEventListener('keydown',function(e){var c=e.target.closest&&e.target.closest('[data-u]');if(c&&e.key==='Enter')location.href=c.dataset.u});
    var hp=$('#dhp');if(hp)hp.onchange=d5;var fb=$('#dhfav');if(fb){fb.textContent=(fv.length?'♥ ':'♡ ')+'Favoritter'+(fv.length?' ('+fv.length+')':'');fb.onclick=function(){fo=!fo;fb.setAttribute('aria-pressed',fo);d5()}}
    $$('#dhtype button').forEach(function(b){b.onclick=function(){ty=b.dataset.t;$$('#dhtype button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});d5()}});$('#dhr').oninput=d5;d5()}
  var vf=$('#dval');if(vf)vf.onsubmit=function(e){e.preventDefault();var er=function(t){var x=$('#dvalr');x.innerHTML='<p class="derr" style="color:#b03a2e;margin-top:10px">'+t+'</p>'};var mm=+(($('#dvm')||{}).value||0);if($('#dvm')&&!(mm>=20&&mm<=1000))return er('Skriv boligarealet i m²');if($('#dva').value.trim().length<4)return er('Skriv adressen');if($('#dvn').value.trim().length<2)return er('Skriv dit navn');if($('#dvp').value.replace(/\D/g,'').length!==8)return er('Telefonnummeret skal være 8 cifre');$('#dvalr').innerHTML='<div class="ddone"><div class="dok">✓</div><p>Tak! En mægler ringer inden for én hverdag og aftaler en gratis vurdering.</p><p class="dnote">Demo – intet er sendt. Vi viser ikke en automatisk pris, fordi en ærlig vurdering kræver, at vi ser boligen.</p></div>'};
  // grunde (nybyggeri)
  var pl=$('#dplots');if(pl){var G=W.plots||[];pl.innerHTML=G.map(function(g,i){return '<button type="button" class="dplot '+g[2]+'" data-i="'+i+'" style="grid-area:'+g[3]+'"><b>'+esc(g[0])+'</b><small>'+esc({fri:'Ledig',res:'Reserveret',solgt:'Solgt'}[g[2]])+'</small></button>'}).join('');
    $$('.dplot',pl).forEach(function(b){b.onclick=function(){var g=G[+b.dataset.i];$$('.dplot',pl).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#dplotr').innerHTML='<b>Grund '+esc(g[0])+'</b><span>'+g[1]+' m² · '+({fri:'Ledig',res:'Reserveret',solgt:'Solgt'}[g[2]])+'</span>'+(g[2]==='fri'?'<a class="btn sm" href="#book">Book rundvisning</a>':'')}})}
  // kurser: kalender
  var cs=$('#dcourses');if(cs){var K=W.courses||[];var rows=[];K.forEach(function(k,ki){for(var j=0;j<3;j++){var d=new Date(now);d.setDate(d.getDate()+7+ki*5+j*18);while(d.getDay()===0||d.getDay()===6)d.setDate(d.getDate()+1);var cap=k[3],left=Math.max(0,cap-(hash(k[0]+j)%(cap+2)));rows.push({k:k,d:d,left:left,cap:cap})}});rows.sort(function(a,b){return a.d-b.d});
    cs.innerHTML=rows.map(function(r,i){return '<li><div class="ddate"><b>'+r.d.getDate()+'</b><span>'+MN[r.d.getMonth()]+'</span></div><div><b>'+esc(r.k[0])+'</b><span class="mut">'+(r.k[2]>1?r.k[2]+' dage':'1 dag')+(r.k[1]?' · '+kr(r.k[1]):'')+'</span><span class="dbar"><i style="width:'+Math.round((r.cap-r.left)/r.cap*100)+'%"></i></span><small>'+(r.left?r.left+' af '+r.cap+' pladser ledige':'Fuldt booket')+'</small></div><button class="btn sm" type="button" data-i="'+i+'">'+(r.left?'Tilmeld':'Venteliste')+'</button></li>'}).join('');
    $$('button',cs).forEach(function(b){b.onclick=function(){var r=rows[+b.dataset.i];sheet('<h3>'+(r.left?'Tilmelding':'Venteliste')+': '+esc(r.k[0])+'</h3><p class="mut">Start '+DS[r.d.getDay()]+'. '+r.d.getDate()+'. '+MN[r.d.getMonth()]+'</p><label for="dcn">Navn</label><input id="dcn" autocomplete="name"><label for="dcp">Telefon</label><input id="dcp" type="tel" autocomplete="tel"><label class="dcheck"><input type="checkbox" id="dcf"> Min arbejdsgiver betaler</label><div id="dcfw" hidden><label for="dcc">Firma og CVR</label><input id="dcc"></div><button class="btn" type="button" id="dcok" style="width:100%;margin-top:12px">'+(r.left?'Tilmeld':'Skriv mig på listen')+'</button><p class="dnote">Demo – intet sendes.</p>',function(o,close){$('#dcf',o).onchange=function(){$('#dcfw',o).hidden=!this.checked};$('#dcok',o).onclick=function(){close();toast(r.left?'Demo: du ville nu være tilmeldt':'Demo: du ville nu stå på ventelisten')}})}})}
  // specialbestilling (guldsmed)
  var sp=$('#dspecial');if(sp){var u5=function(){var m=$('input[name=dmet]:checked',sp),s=$('input[name=dsten]:checked',sp),w=+$('#dw',sp).value;var p=(+m.dataset.p)*w/4+(+s.dataset.p);$('#dspr').textContent='Fra '+kr(Math.round(p/100)*100)+' · ca. 3 uger'};$$('input',sp).forEach(function(i){i.oninput=u5;i.onchange=u5});u5();sp.onsubmit=function(e){e.preventDefault();toast('Demo: forespørgslen ville nu blive sendt til guldsmeden')}}
}

/* status-panel toggle */
function initStatus(){var b=$('#dstat');if(b)b.onclick=function(){var p=$('#dstatp');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)}}

if(W.mode==='order')initOrder();
if(W.mode==='shop')initShop();
if(W.mode==='book')initBook();
initExtras();initStatus();
var mb=$('#dmini');if(mb)mb.onclick=function(){$('#bestil').scrollIntoView({behavior:'smooth'})};
})();
