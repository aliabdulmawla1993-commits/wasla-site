/* Wasla tempo: holder 3D-sider hurtige på alle enheder.
   var t=waslaTempo(renderer,{max,min,set,el}); i løkken: if(!t(now,aktiv))return;
   aktiv = der sker noget (træk, flyvning). Ellers tegnes hvert andet billede. Uden for skærmen tegnes intet.
   Hakker det, sænkes opløsningen i små trin – og kun så længe det faktisk hjælper.
   vagt:1 = mister telefonen billedet og får det ikke igen, hentes siden igen (højst to gange på to minutter). */
window.waslaTempo=function(R,o){
 var pr=o.max,min=o.min||.75,vis=true,flip=false,last=0,acc=0,n=0,wait=1200,prev=0,stop=false;
 if(o.el&&'IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting},{rootMargin:'80px'}).observe(o.el);
 function set(v){pr=v;R.setPixelRatio(pr);if(o.set)o.set(pr);acc=n=0;wait=600}
 set(pr);
 if(o.vagt){var c=R.domElement,tid=0,se=function(){
  if(document.hidden){document.addEventListener('visibilitychange',function(){tid=setTimeout(se,4000)},{once:true});return}
  if(!R.getContext().isContextLost())return;
  var g=[];try{g=JSON.parse(sessionStorage.getItem('w3d')||'[]').filter(function(t){return Date.now()-t<12e4})}catch(e){g=[0,0]}
  if(g.length>=2)return;g.push(Date.now());try{sessionStorage.setItem('w3d',JSON.stringify(g))}catch(e){}location.reload()};
  c.addEventListener('webglcontextlost',function(){clearTimeout(tid);tid=setTimeout(se,4000)})}
 return function(now,aktiv){
  var d=now-last;last=now;if(!vis||document.hidden)return false;
  if(!aktiv){acc=n=0;flip=!flip;return flip}
  if(d>250){acc=n=0;return true}
  if(wait>0){wait-=d;return true}
  acc+=d;if(++n<30)return true;var ms=acc/n;acc=n=0;
  if(ms>21&&!stop){if(prev&&ms>prev*.92){stop=true;set(Math.min(o.max,pr+.25));return true}prev=ms;if(pr>min)set(Math.max(min,+(pr-.25).toFixed(2)))}
  return true}};
