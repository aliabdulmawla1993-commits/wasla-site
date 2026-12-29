/* Trin: én sko, én malekant. Kanten løber hen over skærmen og skifter sidens, navnets og skoens farve i samme streg. */
import * as T from '/lib/three160.js?v=745530';
const $=i=>document.getElementById(i),M='/media/sko/',clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),sm=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,Q=new URLSearchParams(location.hash.slice(1));
/* rækkefølge i farverne: overdel, stropper, striber, sål, snørebånd (og for), hælkappe */
const PRE=[
 {page:'#a80f3a',ink:'#ffe9e1',acc:'#ff9fb2',c:['#ee4d6b','#fff1e6','#ffb8c4','#fff1e6','#6d0a28','#7f0c30']},
 {page:'#f4cb14',ink:'#2a2400',acc:'#3f8f3a',c:['#fff07a','#ffffff','#5fb04f','#fffdf2','#24491f','#24491f']},
 {page:'#0e6480',ink:'#e9fbff',acc:'#ff8a66',c:['#78cbdc','#f2fbfc','#ff8a66','#f2fbfc','#ff7a50','#0a3645']},
 {page:'#1f4a34',ink:'#e8f4da',acc:'#d7f36b',c:['#86b254','#e6f3d8','#d7f36b','#eef0da','#10291b','#10291b']},
 {page:'#ef6a1c',ink:'#2b0f00',acc:'#ffe08a',c:['#ffc07a','#4a1800','#7a2a00','#fff3e4','#4a1800','#4a1800']},
 {page:'#1d1830',ink:'#ebe6ff',acc:'#c8ff3e',c:['#5a4f8c','#c8ff3e','#d9d2f5','#e4dcff','#c8ff3e','#0f0c1c']}];
const PAL=['#ffffff','#e9dfcc','#9a9a9a','#1b1b1d','#e1263c','#ee4d6b','#ffb8c4','#ff7a1f','#ffd21f','#c8ff3e','#3f8f3a','#10291b','#78cbdc','#1f5fe0','#6a3fd1'];
const X={
da:{n:['Rødgrød','Raps','Fjord','Tang','Havtorn','Natbus'],own:'Din egen',d:['Bær hele vejen rundt og fløde under foden.','Gul som en mark i maj, med grønt i kanten.','Koldt vand og orange snørebånd.','Grøn som det, der skyller op på stranden.','Syrlig orange med mørke snørebånd.','Til turen hjem. Neon, der er svær at overse.'],
 h1:'Swipe. Siden følger skoen.',load:'Henter skoen …',menu:'Menu',cart:'Kurv',size:'Størrelse',add:'Læg i kurven',need:'Vælg størrelse',prev:'Forrige farve',next:'Næste farve',
 k1:'Strikket i ét stykke',k2:'Ingen sømme over tæerne. Overdelen giver sig, når foden gør.',s1:'Vend den om',s2:'Rillerne går på tværs, så du står fast på våde fliser.',l1:'Hælen holder',l2:'Striberne på siden kan ses, når det bliver mørkt.',
 m1:'Bland din egen',m2:'Tryk på en del af skoen, og vælg en farve. Træk for at dreje den.',parts:['Overdel','Stropper','Striber','Sål','Snørebånd','Hælkappe'],
 pal:['Hvid','Sand','Grå','Sort','Rød','Bær','Lyserød','Orange','Gul','Neon','Grøn','Mørkegrøn','Lyseblå','Blå','Lilla'],pick:'Vælg din egen farve',rnd:'Overrask mig',shr:'Kopiér link',copied:'Linket er kopieret',addm:p=>'Læg i kurven · '+p,
 all:'Alle seks farver',p1:'Skal jeres varer have sådan en side?',p2:'Kunden ser varen fra alle sider, vælger farve og størrelse og kan lave sin egen. Siden skifter farve, så hver vare får sit eget rum.',p3:'Det virker også til tasker, møbler, cykler og alt andet, der findes i flere farver. Skriv, hvad I sælger, så ser vi på det sammen.',p4:'Skriv til Wasla',p5:'Se flere cases',p6:'Trin er en demo. Mærket, skoen, dens egenskaber og priserne er opdigtede. 3D-modellen bygger på en sko fra',p7:'med nye farver og uden logo.',
 tot:'I alt',pay:'Til betaling',note:'Det her er en demo, så der bliver ikke bestilt noget. I jeres butik går kunden videre til betaling her.',empty:'Kurven er tom.',less:'Færre',more:'Flere',close:'Luk',lng:'Sprog',brand:'Prøv med jeres navn',str:'Str.',added:'er lagt i kurven',loc:'da-DK',kr:n=>n+' kr.'},
en:{n:['Redberry','Mustard','Fjord','Kelp','Seabuck','Nightbus'],own:'Your own',d:['Berries all round, cream underfoot.','Yellow as a field in May, green at the edge.','Cold water and orange laces.','Green like whatever washes up on the beach.','Sharp orange with dark laces.','For the trip home. Neon that is hard to miss.'],
 h1:'Swipe. The page follows the shoe.',load:'Fetching the shoe …',menu:'Menu',cart:'Cart',size:'Size',add:'Add to cart',need:'Pick a size',prev:'Previous colour',next:'Next colour',
 k1:'Knitted in one piece',k2:'No seams across the toes. The upper stretches with your foot.',s1:'Turn it over',s2:'The grooves run crosswise, so you stay put on wet paving.',l1:'The heel holds',l2:'The stripes on the side show up after dark.',
 m1:'Mix your own',m2:'Tap a part of the shoe and pick a colour. Drag to turn it.',parts:['Upper','Pull tabs','Stripes','Sole','Laces','Heel patch'],
 pal:['White','Sand','Grey','Black','Red','Berry','Pink','Orange','Yellow','Neon','Green','Dark green','Light blue','Blue','Purple'],pick:'Pick any colour',rnd:'Surprise me',shr:'Copy link',copied:'Link copied',addm:p=>'Add to cart · '+p,
 all:'All six colours',p1:'Should your products get a page like this?',p2:'Customers see the product from every side, choose colour and size, and can make their own. The page changes colour, so each product gets a room of its own.',p3:'It works for bags, furniture, bikes and anything else that comes in several colours too. Tell us what you sell and we will look at it together.',p4:'Write to Wasla',p5:'See more cases',p6:'Trin is a demo. The brand, the shoe, its features and the prices are made up. The 3D model is based on a shoe from',p7:'recoloured and with the logo removed.',
 tot:'Total',pay:'Checkout',note:'This is a demo, so nothing is ordered. In your shop, the customer continues to payment here.',empty:'Your cart is empty.',less:'Fewer',more:'More',close:'Close',lng:'Language',brand:'Try it with your name',str:'Size',added:'added to cart',loc:'en-GB',kr:n=>'DKK '+n},
ar:{n:['توت','خردل','بحر','طحلب','برتقال','ليل'],own:'تصميمك',d:['لون التوت من كل جهة ونعل كريمي.','أصفر كحقل في الربيع مع لمسة خضراء.','ماء بارد ورباط برتقالي.','أخضر مثل ما يتركه البحر على الشاطئ.','برتقالي حاد مع رباط داكن.','لطريق العودة ليلاً. ألوان ساطعة تلفت النظر.'],
 h1:'اسحب، والصفحة تتبع الحذاء.',load:'جارٍ تحميل الحذاء …',menu:'القائمة',cart:'السلة',size:'المقاس',add:'أضف إلى السلة',need:'اختر المقاس',prev:'اللون السابق',next:'اللون التالي',
 k1:'منسوج من قطعة واحدة',k2:'لا خياطة فوق الأصابع. الجزء العلوي يتمدد مع حركة القدم.',s1:'اقلبه',s2:'الأخاديد عرضية، فتبقى ثابتاً على الأرض المبللة.',l1:'الكعب ثابت',l2:'الخطوط على الجانب تظهر في الظلام.',
 m1:'صمّم حذاءك',m2:'اضغط على جزء من الحذاء واختر لوناً. اسحب لتديره.',parts:['الجزء العلوي','الحلقات','الخطوط','النعل','الرباط','رقعة الكعب'],
 pal:['أبيض','رملي','رمادي','أسود','أحمر','توتي','وردي','برتقالي','أصفر','نيون','أخضر','أخضر داكن','أزرق فاتح','أزرق','بنفسجي'],pick:'اختر أي لون',rnd:'فاجئني',shr:'انسخ الرابط',copied:'تم نسخ الرابط',addm:p=>'أضف إلى السلة · '+p,
 all:'الألوان الستة',p1:'هل تريدون صفحة كهذه لمنتجاتكم؟',p2:'يرى الزبون المنتج من كل الجهات، ويختار اللون والمقاس، ويمكنه أن يصمم منتجه بنفسه. تتغير ألوان الصفحة فيصبح لكل منتج مكانه الخاص.',p3:'تصلح الفكرة أيضاً للحقائب والأثاث والدراجات وكل ما يتوفر بعدة ألوان. اكتبوا لنا ماذا تبيعون لننظر في الأمر معاً.',p4:'راسل Wasla',p5:'أعمال أخرى',p6:'Trin نموذج تجريبي. العلامة والحذاء ومواصفاته والأسعار من الخيال. النموذج ثلاثي الأبعاد مبني على حذاء من',p7:'بألوان جديدة ودون شعار.',
 tot:'المجموع',pay:'إلى الدفع',note:'هذا نموذج تجريبي، فلا يتم طلب أي شيء. في متجركم ينتقل الزبون من هنا إلى الدفع.',empty:'السلة فارغة.',less:'أقل',more:'أكثر',close:'إغلاق',lng:'اللغة',brand:'جرّبه باسم متجركم',str:'مقاس',added:'أضيف إلى السلة',loc:'en-GB',kr:n=>n+' كرونة'}};
let L=Q.get('l');if(!X[L]){try{L=localStorage.getItem('trin-lang');}catch(e){}if(!X[L])L='da';}
const t=()=>X[L],kr=n=>t().kr(n.toLocaleString(t().loc)),PRICE=1095,OWN=1295;

/* ---------- farver: siden regner selv sin farve ud fra en blandet sko ---------- */
const hex2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,gam=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;
function lch(h){const[r,g,b]=hex2(h).map(lin),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(A,B),Math.atan2(B,A)];}
function hex(Lr,C,H){for(let c=C;;c-=.01){const a=Math.max(c,0)*Math.cos(H),b=Math.max(c,0)*Math.sin(H),l=(Lr+.3963377774*a+.2158037573*b)**3,m=(Lr-.1055613458*a-.0638541728*b)**3,s=(Lr-.0894841775*a-1.291485548*b)**3,o=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];if(c<=0||o.every(v=>v>-.002&&v<1.002))return'#'+o.map(v=>Math.round(clamp(gam(clamp(v,0,1)),0,1)*255).toString(16).padStart(2,'0')).join('');}}
function theme(c){let[l,ch,h]=lch(c[0]),light;
 if(ch<.04||l<.42){let k=[c[2],c[1],c[3]].map(lch).sort((a,b)=>b[1]-a[1])[0];light=l<.6;if(k[1]>.05){h=k[2];ch=Math.min(k[1],.17);}else{ch=.012;}}
 else{const d=h*180/Math.PI;light=d>75&&d<130&&l>.7;ch=Math.min(ch,.17);}
 return{page:hex(light?.8:.4,ch,h),ink:light?hex(.21,Math.min(ch,.05),h):hex(.96,Math.min(ch,.03),h),acc:c[2],c};}

/* ---------- tilstand ---------- */
let cur=0,own=null,brand=(Q.get('n')||'').slice(0,18),size=0,part=0,cart=[];
{const c=parseInt(Q.get('c'),10);if(c>=1&&c<=6)cur=c-1;const z=(Q.get('z')||'').split('-');if(z.length===6&&z.every(v=>/^[0-9a-f]{6}$/i.test(v))){own=z.map(v=>'#'+v.toLowerCase());cur=-1;}}
const look=i=>i<0?{...theme(own),name:t().own,i}:{...PRE[i],name:t().n[i],i};
let A=look(cur),B=null,tr=null; /* tr={p,dir,goal,v,spin} */
const lay={A:$('layA'),B:$('layB'),C:$('layC')},SL=.2;let W=1,H=1;
const mc=document.createElement('canvas').getContext('2d');
function fit(el,name){const n=el.firstElementChild;n.textContent=name;mc.font='100px '+getComputedStyle(n).fontFamily;const w=mc.measureText(name).width||400,m=W<=760;n.style.fontSize=Math.min((W-(m?20:60))/w*100,H*(m?.25:.52))+'px';}
function paint(el,o){el.style.background=o.page;el.style.color=o.ink;fit(el,o.name);}
let shown='';function vars(o){const k=o.page+o.ink;if(k===shown)return;shown=k;const s=document.documentElement.style;s.setProperty('--page',o.page);s.setProperty('--ink',o.ink);document.querySelector('meta[name=theme-color]').content=o.page;}
function edge(){ /* samme kant til side, navn og sko */
 if(!tr){lay.B.style.visibility=lay.C.style.visibility='hidden';U.uE.value.set(-1e5,0,1);return;}
 const full=W+SL*H,E=tr.dir>0?(1-tr.p)*full:tr.p*full,bw=Math.min(W*.05,60)*Math.min(1,tr.p*8,(1-tr.p)*8),P=(e)=>tr.dir>0?`polygon(${e-SL*H}px 0,${W+9}px 0,${W+9}px 100%,${e}px 100%)`:`polygon(-9px 0,${e-SL*H}px 0,${e}px 100%,-9px 100%)`;
 lay.B.style.clipPath=P(E);lay.C.style.clipPath=P(E-tr.dir*bw);lay.B.style.visibility=lay.C.style.visibility='visible';U.uE.value.set(E*PR,SL,tr.dir);vars(tr.p>.5?B:A);}
function prep(o,dir,spin){B=o;tr={p:0,dir,goal:null,spin};paint(lay.B,o);lay.C.style.background=o.acc;o.c.forEach((c,i)=>U.uB.value[i].set(c));dirty();}
function land(){if(!tr)return;if(tr.goal===0){tr=null;B=null;vars(A);edge();dirty();return;}A=B;B=null;tr=null;paint(lay.A,A);A.c.forEach((c,i)=>U.uA.value[i].set(c));vars(A);edge();dirty();ui();}
function change(o,dir,spin=1){if(tr){if(tr.goal===null)tr.goal=0;land();}cur=o.i;ui(o);if(RM||!ready){B=o;tr={goal:1};land();return;}prep(o,dir,spin);tr.goal=1;}
const step=d=>{const f=cur<0?(d>0?-1:0):cur;change(look((f+d+6)%6),d);say();};
const say=()=>{$('live').textContent=cur<0?t().own:t().n[cur]+'. '+t().d[cur];};

/* ---------- scene ---------- */
let R,ready=false,PR=1,need=2;const dirty=()=>{need=2;};
const V3=()=>Array.from({length:6},()=>new T.Color()),U={uA:{value:V3()},uB:{value:V3()},uE:{value:new T.Vector3(-1e5,0,1)},uP:{value:new Array(6).fill(0)},tA:{value:null},tB:{value:null},tD:{value:null}};
A.c.forEach((c,i)=>U.uA.value[i].set(c));
try{R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true,powerPreference:'high-performance'});}catch(e){}
if(!R){waslaNoGL({l:L,img:'/media/case/sneaker-3d.jpg',title:{da:'Trin: siden følger skoen',en:'Trin: the page follows the shoe',ar:'Trin: الصفحة تتبع الحذاء'}[L],text:{da:'En skobutik, hvor hele siden skifter farve sammen med skoen, og hvor kunden kan blande sin egen.',en:'A shoe shop where the whole page changes colour with the shoe, and customers can mix their own.',ar:'متجر أحذية تتغير فيه ألوان الصفحة مع الحذاء، ويمكن للزبون أن يصمم حذاءه.'}[L]});throw new Error('ingen webgl');}
R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0,0);
const S=new T.Scene(),FOV=20,DZ=.5/Math.tan(FOV*Math.PI/360),cam=new T.PerspectiveCamera(FOV,1,.5,8);cam.position.z=DZ;
{ /* fotostudie: stort blødt loft, to sidelys og mørkt gulv */
 const e=new T.Scene();e.add(new T.Mesh(new T.SphereGeometry(10,24,12),new T.MeshBasicMaterial({color:0x6f6f74,side:T.BackSide})));
 const box=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m);};
 box(0,7,1,9,6,5.2);box(-7,2.5,4,3,6,4);box(7,3,3,3,6,2.6);box(0,2,-8,10,3,2.4);box(0,-7,0,12,12,.35);
 const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.03).texture;g.dispose();}
const key=new T.DirectionalLight(0xffffff,1.5);key.position.set(-.9,1.9,1.5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-.7,right:.7,top:.7,bottom:-.7,near:.5,far:4.5});key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=.004;S.add(key);
const root=new T.Group(),pit=new T.Group(),yaw=new T.Group(),hop=new T.Group();S.add(root);root.add(pit);pit.add(yaw);yaw.add(hop);
const mat=new T.MeshStandardMaterial({roughness:1,metalness:1,envMapIntensity:.92});
mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.fragmentShader='uniform vec3 uA[6],uB[6],uE;uniform float uP[6];uniform sampler2D tA,tB,tD;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec3 za=texture2D(tA,vNormalMapUv).rgb,zb=texture2D(tB,vNormalMapUv).rgb;
 float ee=gl_FragCoord.x+uE.y*gl_FragCoord.y,nw=uE.z>0.?smoothstep(uE.x-1.,uE.x+1.,ee):1.-smoothstep(uE.x-1.,uE.x+1.,ee);if(uE.x<-9e4)nw=0.;
 vec3 ca=uA[0]*za.r+uA[1]*za.g+uA[2]*za.b+uA[3]*zb.r+uA[4]*zb.g+uA[5]*zb.b,cb=uB[0]*za.r+uB[1]*za.g+uB[2]*za.b+uB[3]*zb.r+uB[4]*zb.g+uB[5]*zb.b;
 float sw=max(za.r+za.g+za.b+zb.r+zb.g+zb.b,.01),pu=uP[0]*za.r+uP[1]*za.g+uP[2]*za.b+uP[3]*zb.r+uP[4]*zb.g+uP[5]*zb.b;
 diffuseColor.rgb=mix(ca,cb,nw)/sw*(texture2D(tD,vNormalMapUv).r*2.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),pu*.55);`);};
const TL=new T.TextureLoader(),tex=(f,srgb)=>new Promise((ok,no)=>TL.load(M+f+'?v=1',x=>{x.flipY=false;x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());ok(x);},undefined,no));
let shoe,shad,zones;
const gl=new T.GLTFLoader();gl.setMeshoptDecoder(T.MeshoptDecoder);
const loaded=Promise.all([gl.loadAsync(M+'sko.glb?v=1'),tex('zone-a.webp'),tex('zone-b.webp'),tex('detalje.webp'),tex('normal.webp'),tex('orm.webp'),tex('skygge.webp')]).then(([g,a,b,d,n,o,s])=>{
 U.tA.value=a;U.tB.value=b;U.tD.value=d;mat.normalMap=n;mat.aoMap=mat.roughnessMap=mat.metalnessMap=o;mat.aoMapIntensity=1.1;
 g.scene.traverse(m=>{if(m.isMesh)shoe=m;});shoe.material=mat;shoe.castShadow=shoe.receiveShadow=true;
 const bx=new T.Box3().setFromObject(g.scene),c=bx.getCenter(new T.Vector3()),l=bx.max.x-bx.min.x,h=bx.max.y-bx.min.y;g.scene.position.sub(c);const w=new T.Group();w.add(g.scene);w.scale.setScalar(1/l);hop.add(w);
 shad=new T.Mesh(new T.PlaneGeometry(1.5,.75),new T.MeshBasicMaterial({color:0,alphaMap:s,transparent:true,depthWrite:false,toneMapped:false}));s.flipY=true;s.needsUpdate=true;shad.rotation.x=-Math.PI/2;shad.position.y=-h/l/2-.004;yaw.add(shad);
 const zc=document.createElement('canvas');zc.width=512;zc.height=256;const x=zc.getContext('2d',{willReadFrequently:true});x.drawImage(a.image,0,0,256,256);x.drawImage(b.image,256,0,256,256);zones=x.getImageData(0,0,512,256).data;
 ready=true;$('load').classList.add('done');dirty();});
loaded.catch(()=>{$('load').textContent='Skoen kunne ikke hentes. Genindlæs siden.';});

/* ---------- opstilling pr. afsnit: x,y i skærmhøjder, s = skoens længde ---------- */
function poses(){const a=W/H,m=W<=760,q=!m&&document.documentElement.dir==='rtl'?-1:1;/* på arabisk står teksten til højre, så skoen spejles til venstre */const o=m?{
 stage:{x:0,y:.075,s:Math.min(a*.93,.6),rx:.2,ry:-.42,sh:1},knit:{x:.02,y:.17,s:a*1.6,rx:.95,ry:-1.05,sh:0},sole:{x:0,y:.17,s:a*.88,rx:-1.25,ry:-.3,sh:0},heel:{x:-.02,y:.17,s:a*.95,rx:.12,ry:HEEL,sh:.8},mix:{x:0,y:MY(),s:Math.min(a*.86,.42),rx:.24,ry:-.5,sh:1}}
 :{stage:{x:-BUY().x,y:-.005+BUY().y,s:Math.min(a*.56,.98),rx:.2,ry:-.42,sh:1},knit:{x:a*.24,y:0,s:Math.min(a*.95,1.5),rx:.9,ry:-1.05,sh:0},sole:{x:a*.2,y:0,s:Math.min(a*.52,.95),rx:-1.25,ry:-.3,sh:0},heel:{x:a*.19,y:-.03,s:Math.min(a*.56,1),rx:.14,ry:HEEL,sh:.9},mix:{x:-a*.19,y:-.02,s:Math.min(a*.5,.92),rx:.24,ry:-.5,sh:1}};for(const k in o)o[k].x*=q;return o;}
/* lave skærme: ryk skoen fri af størrelserne */
const BUY=()=>{if(H>=860)return{x:0,y:0};const b=document.querySelector('.buy').getBoundingClientRect(),o=(W/2+Math.min(W/H*.56,.98)*H/2+14-(b.left>W/2?b.left:W-b.right))/H;return o>0?{x:Math.min(o,.12),y:.04}:{x:0,y:0};};
const HEEL=2.45,MY=()=>{const r=$('grab').offsetHeight/2+$('grab').offsetTop;return .5-r/H;};
const secs=[...document.querySelectorAll('[data-pose]')];let PS,P={},SCR=0;
function pose(){const mid=scrollY+innerHeight/2,c=secs.map(s=>{return s.offsetTop+Math.min(s.offsetHeight,innerHeight)/2;});let i=0;while(i<c.length-1&&mid>c[i+1])i++;
 const a=PS[secs[i].dataset.pose],b=PS[secs[Math.min(i+1,secs.length-1)].dataset.pose];let k=i<c.length-1?clamp((mid-c[i])/(c[i+1]-c[i]),0,1):0;const over=i===c.length-1?Math.max(0,mid-c[i]):0;k=sm(clamp((k-.18)/.64,0,1));for(const q in a)P[q]=mix(a[q],b[q],k);P.y+=over/H;P.i=k>.5?i+1:i;P.k=k;}

let dx=0,dv=0,held=false,sway=0,T0=0,last=0,acc=0,cnt=0,wait=1.5,PM=1;
function resize(){W=innerWidth;H=$('gl').clientHeight;PM=Math.min(devicePixelRatio||1,W<=760?2:1.75);PR=Math.min(PR>1?PR:PM,PM);if(!resize.o){PR=PM;resize.o=1;}R.setPixelRatio(PR);R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();document.documentElement.style.setProperty('--nt',W<=760?'74px':Math.round(H*.09)+'px');PS=poses();paint(lay.A,A);if(B)paint(lay.B,B);edge();SCR=-1;dirty();}
function place(){root.position.set(P.x,P.y,0);root.scale.setScalar(P.s);pit.rotation.x=P.rx;let h=0,sp=0;if(tr&&tr.spin){const e=sm(tr.p);sp=-tr.dir*e*Math.PI*2*tr.spin;h=Math.sin(tr.p*Math.PI)*.13;}
 yaw.rotation.y=P.ry+sp+dx+sway;hop.position.y=h;hop.rotation.z=tr&&tr.spin?Math.sin(tr.p*Math.PI*2)*-.1:0;if(shad)shad.material.opacity=P.sh*(1-h*3.6)*.8;}
function frame(n){requestAnimationFrame(frame);if(document.hidden){last=0;return;}const d=last?Math.min((n-last)/1000,.05):.016;last=n;
 if(scrollY!==SCR){SCR=scrollY;pose();$('logo').classList.toggle('off',scrollY>$('all').offsetTop-70);for(const k of['A','B'])lay[k].firstElementChild.style.transform=`translateY(${-SCR}px)`;dirty();}
 if(tr&&tr.goal!==null){const g=tr.goal;tr.v=Math.min((tr.v||.5)+d*6,1.75);const s=d*tr.v*(g?1-.55*Math.max(0,tr.p-.45)/.55:1.4);tr.p=clamp(tr.p+(g?s:-s),0,1);edge();dirty();if(tr.p===g)land();}
 if(!held&&(Math.abs(dv)>.001||Math.abs(dx)>.001)){dx+=dv*d;dv*=Math.exp(-d*3.2);if(P.i!==4){dx=((dx+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;dx*=Math.exp(-d*4);}if(Math.abs(dv)>.01||P.i!==4)dirty();}
 for(let i=0;i<6;i++)if(U.uP.value[i]>0){U.uP.value[i]=Math.max(0,U.uP.value[i]-d*2.2);dirty();}
 if(!RM&&ready&&!tr&&!held&&(P.i===0||P.i===4)&&P.y<.7){T0+=d;const s=Math.sin(T0*.7)*.09;if(Math.abs(s-sway)>.0022){sway=s;need=Math.max(need,1);}}
 if(need>0&&ready&&P.y<1.1){need--;place();R.render(S,cam);wait-=d;if(wait<0&&need>0){acc+=d;if(++cnt>=24){const ms=acc/cnt*1000;acc=cnt=0;if(ms>24&&PR>.8){PR=Math.max(.8,PR-.25);R.setPixelRatio(PR);R.setSize(W,H,false);edge();dirty();wait=.8;}}}}}

/* ---------- swipe på forsiden ---------- */
{let id=null,x0,y0,on=0,xl,tl,vx;const s=$('stage'),nxt=d=>look(((cur<0?(d>0?-1:0):cur)+d+6)%6);
 s.addEventListener('pointerdown',e=>{if(e.target.closest('#bar')||e.button)return;if(tr){if(tr.goal===null)tr.goal=0;land();}id=e.pointerId;x0=xl=e.clientX;y0=e.clientY;on=0;vx=0;tl=e.timeStamp;});
 s.addEventListener('pointermove',e=>{if(e.pointerId!==id||!ready)return;const X=e.clientX-x0;if(!on){if(Math.abs(X)<8||Math.abs(X)<Math.abs(e.clientY-y0))return;on=1;try{s.setPointerCapture(id);}catch(_){}s.classList.add('drag');}
  const dt=e.timeStamp-tl;if(dt>0){vx=mix(vx,(e.clientX-xl)/dt,.4);xl=e.clientX;tl=e.timeStamp;}
  const dir=X<0?1:-1;if(!tr||tr.dir!==dir){prep(nxt(dir),dir,1);}tr.p=clamp((Math.abs(X)-6)/Math.max(260,W*.8),0,.97);edge();dirty();});
 const up=e=>{if(e.pointerId!==id)return;id=null;s.classList.remove('drag');if(!on||!tr)return;const go=e.type!=='pointercancel'&&(tr.p>.3||-vx*tr.dir>.35);tr.goal=go?1:0;tr.v=.9;if(go){cur=B.i;if(RM){tr.p=1;land();}ui(B||A);say();}};
 s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);}
$('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||/INPUT|SELECT/.test(e.target.tagName)||scrollY>innerHeight*.6)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});

/* ---------- drej og tryk på skoen ---------- */
{let id=null,x0,xl,tl,mv,y0;const g=$('grab'),ray=new T.Raycaster(),v=new T.Vector2();
 g.addEventListener('pointerdown',e=>{if(e.button)return;id=e.pointerId;x0=xl=e.clientX;y0=e.clientY;tl=e.timeStamp;mv=0;held=true;dv=0;try{g.setPointerCapture(id);}catch(_){}});
 g.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const d=e.clientX-xl,dt=Math.max(1,e.timeStamp-tl);mv=Math.max(mv,Math.abs(e.clientX-x0),Math.abs(e.clientY-y0));if(mv<5)return;const k=5.2/Math.min(W,900);dx+=d*k;dv=d*k/dt*1000*.6;xl=e.clientX;tl=e.timeStamp;dirty();});
 const up=e=>{if(e.pointerId!==id)return;id=null;held=false;if(e.timeStamp-tl>90)dv=0;if(mv<5&&ready&&e.type==='pointerup'){v.set(e.clientX/W*2-1,1-e.clientY/H*2);place();S.updateMatrixWorld();ray.setFromCamera(v,cam);const h=ray.intersectObject(shoe)[0];if(h&&h.uv){const x=Math.floor((h.uv.x%1)*255),y=Math.floor((h.uv.y%1)*255),o=(y*512+x)*4,q=o+1024,z=[zones[o],zones[o+1],zones[o+2],zones[q],zones[q+1],zones[q+2]];choose(z.indexOf(Math.max(...z)));}}};
 g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);}

/* ---------- bland selv ---------- */
const ORD=[0,4,3,2,5,1],now=()=>(B&&tr&&tr.goal===1?B:A).c;
function choose(i){part=i;U.uP.value[i]=1;dirty();ui();}
function colour(h){const c=[...now()];c[part]=h;own=c;change(look(-1),1,0);}
$('rnd').onclick=()=>{const h=Math.random()*6.283,k=[2.1,3.14,.6,-.6][Math.random()*4|0],r=(a,b)=>a+Math.random()*(b-a),dk=Math.random()<.3,up=dk?hex(r(.25,.36),.07,h):hex(r(.62,.86),r(.11,.18),h),ac=hex(r(.72,.88),.17,h+k),d=hex(.24,.05,Math.random()<.5?h:h+k);
 own=[up,Math.random()<.5?ac:hex(.95,.02,h),ac,Math.random()<.75?hex(.96,.015,h):hex(.86,.08,h+k),d,d];change(look(-1),1,RM?0:1);};

/* ---------- kurv ---------- */
const CV=document.createElement('canvas');
function snap(c,w=560,h=420,ry=-.42,s=.98,rx=.2){if(!ready)return'';const keep=[P,tr,dx,sway,PR];const ua=U.uA.value.map(x=>x.clone());c.forEach((v,i)=>U.uA.value[i].set(v));U.uE.value.set(-1e5,0,1);tr=null;dx=sway=0;P={x:0,y:.0,s:s*w/h,rx,ry,sh:1};
 R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();place();R.render(S,cam);CV.width=w;CV.height=h;CV.getContext('2d').drawImage(R.domElement,0,0);const u=CV.toDataURL('image/webp',.86);
 [P,tr,dx,sway,PR]=keep;U.uA.value.forEach((x,i)=>x.copy(ua[i]));R.setPixelRatio(PR);R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();edge();place();R.render(S,cam);dirty();return u;}
function add(isOwn){if(!size){const e=isOwn?$('ss').parentNode:$('sz');e.classList.remove('need');void e.offsetWidth;e.classList.add('need');$('live').textContent=t().need;(isOwn?$('addm'):$('add')).textContent=t().need;setTimeout(ui,1600);(isOwn?$('ss'):$('sg').firstElementChild).focus();return;}
 if(tr){tr.goal=1;land();}const k=A.c.join()+size,f=cart.find(i=>i.k===k);if(f)f.q++;else cart.push({k,i:cur,c:A.c,page:A.page,size,q:1,p:cur<0?OWN:PRICE,img:snap(A.c,336,252)});$('note').hidden=true;bag();$('cart').showModal();$('live').textContent=(cur<0?t().own:t().n[cur])+' '+t().added;}
$('add').onclick=()=>add(false);$('addm').onclick=()=>add(true);
function bag(){const n=cart.reduce((a,i)=>a+i.q,0);$('cn').textContent=n;$('tot').textContent=kr(cart.reduce((a,i)=>a+i.q*i.p,0));$('pay').disabled=!n;$('pay').style.opacity=n?1:.45;
 $('items').replaceChildren(...(n?cart.map(i=>{const d=document.createElement('div');d.className='it';const im=new Image();im.src=i.img;im.alt='';im.style.background=i.page;const m=document.createElement('div'),b=document.createElement('b');b.textContent=i.i<0?t().own:t().n[i.i];const s=document.createElement('span');s.textContent=t().str+' '+i.size;const q=document.createElement('div');q.className='q';const bt=(x,l,f)=>{const e=document.createElement('button');e.type='button';e.textContent=x;e.setAttribute('aria-label',l+': '+b.textContent);e.onclick=f;return e;};const c=document.createElement('span');c.textContent=i.q;q.append(bt('−',t().less,()=>{if(!--i.q)cart=cart.filter(x=>x!==i);bag();}),c,bt('+',t().more,()=>{i.q++;bag();}));m.append(b,s,q);const p=document.createElement('strong');p.textContent=kr(i.p*i.q);d.append(im,m,p);return d;}):[Object.assign(document.createElement('p'),{textContent:t().empty})]));}
$('cb').onclick=()=>{$('note').hidden=true;bag();$('cart').showModal();};$('pay').onclick=()=>{$('note').hidden=false;$('note').scrollIntoView({block:'nearest'});};
$('mb').onclick=()=>$('menu').showModal();
for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close();});}

/* ---------- tekster og knapper ---------- */
const mk=(tag,p,...k)=>{const e=Object.assign(document.createElement(tag),p);e.append(...k);return e;};
$('dots').append(...PRE.map((p,i)=>{const b=mk('button',{type:'button'},mk('i',{}));b.firstChild.style.cssText=`--a:${p.c[0]};--b:${p.page}`;b.onclick=()=>{if(i===cur&&!tr)return;change(look(i),cur>=0&&i<cur?-1:1);say();};return b;}));
const setSize=n=>{size=n;$('ss').value=n||'';ui();};
$('sg').append(...Array.from({length:10},(_,i)=>{const b=mk('button',{type:'button',textContent:36+i});b.onclick=()=>setSize(36+i);return b;}));
$('ss').append(mk('option',{value:'',textContent:'–'}),...Array.from({length:10},(_,i)=>mk('option',{value:36+i,textContent:36+i})));$('ss').onchange=e=>setSize(+e.target.value);
$('parts').append(...ORD.map(i=>{const b=mk('button',{type:'button'},mk('i',{}),mk('span',{}));b.onclick=()=>choose(i);b._i=i;return b;}));
const inp=mk('input',{type:'color'});let ct;inp.oninput=()=>{clearTimeout(ct);ct=setTimeout(()=>colour(inp.value),160);};
$('pal').append(...PAL.map(h=>{const b=mk('button',{type:'button'});b.style.background=h;b._h=h;b.onclick=()=>colour(h);return b;}),mk('label',{className:'own',textContent:'+'},inp));
$('all').append(...PRE.map((p,i)=>{const im=mk('img',{src:`${M}still-${i+1}.webp?v=1`,alt:'',loading:'lazy',width:800,height:600}),b=mk('button',{type:'button'},mk('b',{}),im,mk('span',{}));b.style.cssText=`background:${p.page};color:${p.ink}`;b.onclick=()=>{scrollTo({top:0,behavior:RM?'auto':'smooth'});setTimeout(()=>{if(i!==cur)change(look(i),1);$('nx').focus({preventScroll:true});say();},RM?0:650);};return b;}));
function ui(o=A){const x=t(),i=cur;$('ds').textContent=i<0?'':x.d[i];$('pr').textContent=kr(i<0?OWN:PRICE);[...$('dots').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));[...$('sg').children].forEach(b=>b.setAttribute('aria-pressed',+b.textContent===size));
 const c=o.c;for(const b of $('parts').children){b.setAttribute('aria-pressed',b._i===part);b.firstChild.style.background=c[b._i];}for(const b of $('pal').children)if(b._h)b.setAttribute('aria-pressed',b._h===c[part]);inp.value=c[part];$('add').textContent=x.add;$('addm').textContent=x.addm(kr(i<0?OWN:PRICE));}
const TITEL=document.title;
function lang(){const x=t(),r=document.documentElement;r.lang=L;r.dir=L==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=x[e.dataset.t];});$('h1').textContent=x.h1;$('logo').textContent=brand||'Trin';$('bn').value=brand;$('pv').setAttribute('aria-label',x.prev);$('nx').setAttribute('aria-label',x.next);inp.setAttribute('aria-label',x.pick);$('all').setAttribute('aria-label',x.all);
 document.querySelectorAll('[data-x]').forEach(b=>b.setAttribute('aria-label',x.close));[...$('dots').children].forEach((b,i)=>b.setAttribute('aria-label',x.n[i]));[...$('parts').children].forEach(b=>b.lastChild.textContent=x.parts[b._i]);[...$('pal').children].forEach((b,i)=>b._h&&b.setAttribute('aria-label',x.pal[i]));[...$('all').children].forEach((b,i)=>{b.firstChild.textContent=x.n[i];b.lastChild.textContent=kr(PRICE);});[...$('lang').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
 A.name=cur<0?x.own:x.n[cur];paint(lay.A,A);ui();bag();SCR=-1;PS=poses();dirty();{const p=L==='da'?'/':'/'+L+'/';document.querySelectorAll('a[href$="#kontakt"],a[href$="cases/"]').forEach(a=>{a.href=p+(a.hash||'cases/');});}if(L!=='da')document.title='Trin · '+x.h1.replace(/\.$/,'')+' · Wasla';else document.title=TITEL;}
for(const b of $('lang').children)b.onclick=()=>{L=b.dataset.l;try{localStorage.setItem('trin-lang',L);}catch(e){}if(tr){tr.goal=1;land();}lang();};
$('bn').oninput=e=>{brand=e.target.value.trim().slice(0,18);$('logo').textContent=brand||'Trin';};
async function share(b){const q=new URLSearchParams({l:L});if(cur<0)q.set('z',now().map(c=>c.slice(1)).join('-'));else q.set('c',cur+1);if(brand)q.set('n',brand);const u=location.origin+location.pathname+'#'+q;try{await navigator.clipboard.writeText(u);b.textContent=t().copied;}catch(e){prompt(t().shr,u);}setTimeout(()=>{b.textContent=t().shr;},2000);}
$('shr').onclick=e=>share(e.currentTarget);$('shr2').onclick=e=>share(e.currentTarget);

vars(A);resize();lang();addEventListener('resize',resize);document.fonts.ready.then(()=>paint(lay.A,A));document.fonts.load('100px Bagel').then(()=>paint(lay.A,A));if(L==='ar')document.fonts.load('100px Lalezar','توت').then(()=>paint(lay.A,A));
window.TRIN={loaded,snap,PRE,change,look,get P(){return P;},hold(p,i,d=1){prep(look(i),d,1);tr.p=p;edge();dirty();}};
requestAnimationFrame(frame);
