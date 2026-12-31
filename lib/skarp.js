/* Wasla skarp: holder 3D-sider skarpe og jævne uden at ændre udseendet, mens kunden går rundt.
   var k=waslaSkarp(renderer,{max,min,set(pr),klar(),fejl()}); i løkken: k(dt,aktiv)
   - Der måles kun, når alt er hentet (klar) og noget bevæger sig (aktiv). Hak under hentning tæller ikke.
   - Opløsningen sænkes kun, hvis det hjælper. En telefon i strømsparetilstand viser 30 billeder i sekundet uanset hvad: så går den tilbage til fuld skarphed og bliver der.
   - Er der luft igen, går den op igen.
   - Mister telefonen grafikken (sker, når den mangler hukommelse), hentes siden igen i stedet for at stå sort. */
window.waslaSkarp=function(R,o){
 var max=o.max,min=Math.min(o.min||.9,max),nu=max,loft=max,L=[],vent=1,foer=null,forgaeves=0,laast=false,ro=0,op=0,tung=0;
 function saet(v){nu=Math.round(Math.max(min,Math.min(loft,v))*100)/100;o.set(nu);L=[];vent=.5}
 var c=R.domElement,faerdig=false;
 function igen(){if(faerdig)return;if(document.hidden){document.addEventListener('visibilitychange',igen,{once:true});return}faerdig=true;
  var n=[];try{n=JSON.parse(sessionStorage.getItem('w3d')||'[]').filter(function(t){return Date.now()-t<12e4})}catch(e){n=[0,0]}
  if(n.length>=2){if(o.fejl)o.fejl();return}
  n.push(Date.now());try{sessionStorage.setItem('w3d',JSON.stringify(n))}catch(e){}location.reload()}
 c.addEventListener('webglcontextlost',function(e){e.preventDefault();setTimeout(igen,1200)});
 return function(dt,aktiv){
  if(o.klar&&!o.klar())return;
  if(!aktiv){vent=Math.max(vent,.3);return}
  if(vent>0){vent-=dt;return}
   /* meget langsom computer: otte tunge billeder i træk, og så hjælpes der med det samme */
  if(dt>=.1){L=[];if(document.hasFocus&&!document.hasFocus())return;if(++tung>=8){tung=0;if(!laast&&nu>min){foer=null;loft=nu-.25;saet(nu-.25)}}return}
  tung=0;
  L.push(dt*1000);if(L.length<40||laast)return void(laast&&(L=[]));
  var ms=L.sort(function(a,b){return a-b})[20];L=[];
  if(foer){ /* lige sænket: hjalp det? */
   if(ms<foer.ms*.88){foer=null;forgaeves=0}
   else if(++forgaeves<2&&nu>min){saet(nu-.25);return}
   else{laast=true;saet(foer.pr);foer=null;return}}
  if(ms>22){ro=0;if(nu>min){foer={ms:ms,pr:nu};forgaeves=0;if(op){loft=Math.max(min,nu-.25)}op=0;saet(nu-.25)}}
  else if(ms<18&&nu<loft&&++ro>=4){ro=0;op=1;saet(nu+.25)}
 }};
