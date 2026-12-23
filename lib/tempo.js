/* Wasla tempo: holder 3D-sider hurtige på alle enheder.
   var t=waslaTempo(renderer,{max,min,set,el}); i løkken: if(!t(now,aktiv))return;
   aktiv = der sker noget (træk, flyvning). Ellers tegnes hvert andet billede. Uden for skærmen tegnes intet.
   Hakker det, sænkes opløsningen i små trin – og kun så længe det faktisk hjælper. */
window.waslaTempo=function(R,o){
 var pr=o.max,min=o.min||.75,vis=true,flip=false,last=0,acc=0,n=0,wait=1200,prev=0,stop=false;
 if(o.el&&'IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting},{rootMargin:'80px'}).observe(o.el);
 function set(v){pr=v;R.setPixelRatio(pr);if(o.set)o.set(pr);acc=n=0;wait=600}
 set(pr);
 return function(now,aktiv){
  var d=now-last;last=now;if(!vis||document.hidden)return false;
  if(!aktiv){acc=n=0;flip=!flip;return flip}
  if(d>250){acc=n=0;return true}
  if(wait>0){wait-=d;return true}
  acc+=d;if(++n<30)return true;var ms=acc/n;acc=n=0;
  if(ms>21&&!stop){if(prev&&ms>prev*.92){stop=true;set(Math.min(o.max,pr+.25));return true}prev=ms;if(pr>min)set(Math.max(min,+(pr-.25).toFixed(2)))}
  return true}};
