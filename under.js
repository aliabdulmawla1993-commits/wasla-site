/* Undersider: prisberegner og kontaktformular (demo, sender intet) */
(function(){
 var kr=function(n){return Math.round(n).toLocaleString('da-DK')+' kr.'};
 document.querySelectorAll('.ube').forEach(function(b){
  var c=JSON.parse(b.dataset.c),q=b.querySelector('[type=range]'),t=b.querySelector('output.t'),d=b.querySelector('.d'),n=b.querySelector('.qn');
  function r(){
   var a=+q.value,v=c.v[+b.querySelector('[type=radio]:checked').value],s,x;
   if(c.m==='laan'){var i=.0495/12;s=v[1]*i/(1-Math.pow(1+i,-a));x='pr. måned i '+a+' måneder. Eksempel med 4,95 % i rente og uden udbetaling. Det er ikke et tilbud.'}
   else if(c.m==='del'){s=v[1]/a;x=a>1?'pr. rate, '+a+' gange. Ingen renter.':'betalt på én gang.'}
   else if(c.m==='pct'){s=v[1]*a/100;x=a+' % af '+kr(v[1])+' Resten lånes i banken.'}
   else{s=typeof c.m==='number'?v[1]+a*c.m:v[1]*a;
    b.querySelectorAll('[type=checkbox]:checked').forEach(function(k){var e=c.t[+k.value];s+=e[2]==='stk'?e[1]*a:e[1]});
    x=v[0]+', '+c.q.toLowerCase()+': '+a+'.'}
   n.textContent=a;t.textContent=kr(s);d.textContent=x;q.setAttribute('aria-valuetext',c.q+': '+a);
  }
  b.addEventListener('input',r);r();
  b.querySelector('.send').addEventListener('click',function(){this.textContent='Tak, sådan ville den blive sendt';b.querySelector('.dm').hidden=false});
 });
 document.querySelectorAll('form.uform').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var o=f.querySelector('.unote');o.textContent='Tak, '+f.elements.navn.value.trim()+'. Det her er et eksempel, så beskeden er ikke sendt.';o.setAttribute('role','status')})});
 var a=document.querySelector('.umenu [aria-current]');if(a&&a.offsetParent)a.parentNode.scrollLeft=a.offsetLeft-18;
})();
