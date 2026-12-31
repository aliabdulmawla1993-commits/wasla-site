/* Wasla tempo: holder 3D-sider hurtige på alle enheder.
   var t=waslaTempo(renderer,{max,min,set,el}); i løkken: if(!t(now,aktiv))return;
   aktiv = der sker noget (træk, flyvning). Ellers tegnes hvert andet billede. Uden for skærmen tegnes intet.
   Hakker det, sænkes opløsningen i små trin – og kun så længe det faktisk hjælper.
   vagt = mister telefonen billedet (sker, når den mangler hukommelse), hentes siden igen, så lys og overflader er med. Funktionen giver det link, der husker, hvor man var. */
window.waslaTempo=function(R,o){
 var pr=o.max,min=o.min||.75,vis=true,flip=false,last=0,acc=0,n=0,wait=1200,prev=0,stop=false;
 if(o.el&&'IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting},{rootMargin:'80px'}).observe(o.el);
 function set(v){pr=v;R.setPixelRatio(pr);if(o.set)o.set(pr);acc=n=0;wait=600}
 set(pr);
 if(o.vagt){var faerdig=false,igen=function(){if(faerdig)return;if(document.hidden){document.addEventListener('visibilitychange',igen,{once:true});return}faerdig=true;
  var g=[];try{g=JSON.parse(sessionStorage.getItem('w3d')||'[]').filter(function(t){return Date.now()-t<12e4})}catch(e){g=[0,0]}
  if(g.length>=2)return;g.push(Date.now());try{sessionStorage.setItem('w3d',JSON.stringify(g))}catch(e){}
  try{var h=o.vagt();if(h)history.replaceState(null,'','#'+h)}catch(e){}location.reload()};
  R.domElement.addEventListener('webglcontextlost',function(e){e.preventDefault();setTimeout(igen,1200)})}
 return function(now,aktiv){
  var d=now-last;last=now;if(!vis||document.hidden)return false;
  if(!aktiv){acc=n=0;flip=!flip;return flip}
  if(d>250){acc=n=0;return true}
  if(wait>0){wait-=d;return true}
  acc+=d;if(++n<30)return true;var ms=acc/n;acc=n=0;
  if(ms>21&&!stop){if(prev&&ms>prev*.92){stop=true;set(Math.min(o.max,pr+.25));return true}prev=ms;if(pr>min)set(Math.max(min,+(pr-.25).toFixed(2)))}
  return true}};
/* gør en scene klar, før den vises, så siden ikke står stille: grafikprogrammerne bygges i baggrunden, og billederne sendes til grafikkortet lidt ad gangen.
   await waslaKlar(renderer,scene,kamera,maal,ms). maal: når der tegnes til et andet lærred end skærmen. Kun det, kameraet kan se (layers), tages med */
window.waslaKlar=async function(R,S,cam,maal,ms){
 var L=[],T=new Set(),f=R.getRenderTarget(),p=null,t0=performance.now();ms=ms||9000;
 S.traverse(function(o){if(!o.material||!o.layers.test(cam.layers))return;L.push(o);[].concat(o.material).forEach(function(m){var v,k;for(k in m){v=m[k];if(v&&v.isTexture)T.add(v)}for(k in m.uniforms||{}){v=m.uniforms[k]&&m.uniforms[k].value;if(v&&v.isTexture)T.add(v)}})});
 R.setRenderTarget(maal||null);try{p=R.compileAsync({traverse:function(g){L.forEach(g)},traverseVisible:function(){}},cam,S).catch(function(){})}catch(e){}R.setRenderTarget(f);
 var t=performance.now();for(var x of T){if(x.isRenderTargetTexture||!x.image)continue;try{R.initTexture(x)}catch(e){}if(performance.now()-t>16){await new Promise(function(r){var c=new MessageChannel();c.port1.onmessage=function(){r()};c.port2.postMessage(0)});t=performance.now()}}
 if(p)await Promise.race([p,new Promise(function(r){setTimeout(r,Math.max(0,ms-(performance.now()-t0)))})])};
