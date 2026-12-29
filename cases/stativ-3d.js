/* Bøjle: et tøjstativ, der opfører sig som et rigtigt. Hver bøjle er et pendul, og stoffet halter lidt bagefter. */
import * as T from '/lib/three160.js?v=745530';
const $=i=>document.getElementById(i),M='/media/toej/',clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,Q=new URLSearchParams(location.hash.slice(1));
/* h = højde i meter. arm = ærmet drejes ned, så jakken hænger: [skulder x, skulder y, vinkel], x og y som andel af højden */
const V=[
 {f:'floejl',h:.66,arm:[.38,.22,.8],p:1099},
 {f:'frakke',h:1.04,arm:[.24,.12,.6],p:1899,c:0x4f8a68},
 {f:'bomber',h:.7,arm:[.36,.24,.75],p:899},
 {f:'lam',h:.8,p:1799,own:1},
 {f:'haette',h:.94,p:549},
 {f:'laeder',h:.72,arm:[.3,.2,.72],p:2299},
 {f:'ternet',h:.82,p:499,own:1},
 {f:'fleece',h:.74,arm:[.31,.26,.75],p:699},
 {f:'felt',h:.92,arm:[.27,.14,.8],p:1599,hide:'T_Jacket2'},
 {f:'biker',h:.8,p:2499}];
const SETS=[{i:'saet-1',bg:'#f3b7b2',v:1,x:[['stoevle',1399],['laedertaske',1499]]},{i:'saet-2',bg:'#f2cf52',v:3,x:[['feltstoevle',1199],['laerredstaske',699]]},{i:'saet-3',bg:'#e9774f',v:7,x:[['derby',1299],['laedertaske',1499]]}];
const SIZES=['XS','S','M','L','XL'];
const X={
da:{n:['Orange fløjlsjakke','Grøn frakke','Rosa bomber','Jakke med lammeskind','Gul hættetrøje','Brun læderjakke','Ternet skjorte','Mørkeblå fleece','Feltjakke','Bikerjakke'],
 d:['Bred fløjl og to lommer, der kan bruges til noget.','Dobbeltradet, med bælte i taljen. Går til knæet.','Let bomuld med ribkant forneden.','Varmt for og krave. Den bliver kun pænere af at blive brugt.','Tung bomuld og en hætte, der bliver, hvor den er.','Blødt læder med lynlås og sort for.','Blød flonel med to brystlommer.','Høj krave og lynlås hele vejen op.','Snøre i taljen og fire lommer.','Kraftigt læder med nitter og bælte.'],
 e:{stoevle:'Lædertøvler med spænder',feltstoevle:'Feltstøvler i ruskind',derby:'Sorte derbysko',laedertaske:'Lædertaske',laerredstaske:'Lærredstaske'},
 load:'Hænger tøjet op …',menu:'Menu',cart:'Pose',h1:'Skub til stativet. Tag ned, hvad du kan lide.',size:'Størrelse',add:'Læg i posen',need:'Vælg størrelse',back:'Se bagsiden',front:'Se forsiden',zoom:'Kig tæt på',out:'Zoom ud',hang:'Hæng tilbage',prev:'Skub til venstre',next:'Skub til højre',cv:'Tøjstativ i 3D. Brug piletasterne til at skubbe og Enter til at tage tøjet i midten ned.',inbag:'Ligger i posen',
 t1:'Tre sæt fra stativet',t2:'Jakke, sko og taske, som vi selv ville sætte dem sammen.',s:['Når det regner','Når det fryser','Når der er møde'],sadd:p=>'Læg sættet i posen · '+p,sin:'Sættet ligger i posen',
 p1:'Jeres tøj på sådan et stativ?',p2:'De fleste webshops viser tøj i et gitter af små billeder. Her skubber kunden til stativet, tager noget ned, vender det om og ser stoffet på tæt hold.',p3:'Det kan laves med jeres egne varer, priser og farver. Skriv, hvad I sælger, så ser vi på det sammen.',p4:'Skriv til Wasla',p5:'Se flere cases',p6:'Bøjle er en demo. Butikken, varerne og priserne er opdigtede.',p7:'Hvem har lavet 3D-modellerne?',chg:'tilpasset',
 tot:'I alt',pay:'Til betaling',note:'Det her er en demo, så der bliver ikke bestilt noget. I jeres butik går kunden videre til betaling her.',empty:'Posen er tom. Tag noget ned fra stativet.',rem:'Hæng tilbage',remx:'Fjern',close:'Luk',lng:'Sprog',brand:'Prøv med jeres navn',shr:'Kopiér link',copied:'Linket er kopieret',str:'Str.',added:'er lagt i posen',list:'Alt på stativet',loc:'da-DK',kr:n=>n+' kr.'},
en:{n:['Orange cord jacket','Green coat','Pink bomber','Shearling jacket','Yellow hoodie','Brown leather jacket','Checked shirt','Navy fleece','Field jacket','Biker jacket'],
 d:['Wide cord and two pockets you can actually use.','Double-breasted, belted at the waist. Falls to the knee.','Light cotton with a ribbed hem.','Warm lining and collar. It only looks better with wear.','Heavy cotton and a hood that stays put.','Soft leather, zipped, with a black lining.','Soft flannel with two chest pockets.','High collar and a zip all the way up.','Drawstring waist and four pockets.','Heavy leather with studs and a belt.'],
 e:{stoevle:'Buckled leather boots',feltstoevle:'Suede field boots',derby:'Black derby shoes',laedertaske:'Leather bag',laerredstaske:'Canvas bag'},
 load:'Hanging up the clothes …',menu:'Menu',cart:'Bag',h1:'Give the rail a push. Take down what you like.',size:'Size',add:'Put in the bag',need:'Pick a size',back:'See the back',front:'See the front',zoom:'Look closer',out:'Zoom out',hang:'Hang it back',prev:'Push left',next:'Push right',cv:'Clothes rail in 3D. Use the arrow keys to push it and Enter to take down the piece in the middle.',inbag:'In your bag',
 t1:'Three sets from the rail',t2:'Jacket, shoes and bag, the way we would put them together.',s:['When it rains','When it freezes','When there is a meeting'],sadd:p=>'Put the set in the bag · '+p,sin:'The set is in the bag',
 p1:'Your clothes on a rail like this?',p2:'Most web shops show clothes as a grid of small pictures. Here customers push the rail, take something down, turn it over and see the fabric up close.',p3:'It can be made with your own products, prices and colours. Tell us what you sell and we will look at it together.',p4:'Write to Wasla',p5:'See more cases',p6:'Bøjle is a demo. The shop, the products and the prices are made up.',p7:'Who made the 3D models?',chg:'adapted',
 tot:'Total',pay:'Checkout',note:'This is a demo, so nothing is ordered. In your shop, the customer continues to payment here.',empty:'The bag is empty. Take something down from the rail.',rem:'Hang it back',remx:'Remove',close:'Close',lng:'Language',brand:'Try it with your name',shr:'Copy link',copied:'Link copied',str:'Size',added:'is in the bag',list:'Everything on the rail',loc:'en-GB',kr:n=>'DKK '+n},
ar:{n:['جاكيت مخمل برتقالي','معطف أخضر','جاكيت وردي','جاكيت بفرو الخروف','هودي أصفر','جاكيت جلد بني','قميص كاروهات','جاكيت فليس كحلي','جاكيت ميداني','جاكيت دراجات'],
 d:['مخمل مضلّع عريض وجيبان عمليان.','صفّا أزرار وحزام عند الخصر، ويصل إلى الركبة.','قطن خفيف بحافة مضلّعة.','بطانة وياقة دافئتان، ويزداد جمالاً مع الاستعمال.','قطن ثقيل وقبعة تبقى في مكانها.','جلد ناعم بسحّاب وبطانة سوداء.','فلانيل ناعم بجيبين على الصدر.','ياقة عالية وسحّاب كامل.','رباط عند الخصر وأربعة جيوب.','جلد سميك بمسامير معدنية وحزام.'],
 e:{stoevle:'حذاء جلدي بأبازيم',feltstoevle:'حذاء من الشمواه',derby:'حذاء ديربي أسود',laedertaske:'حقيبة جلد',laerredstaske:'حقيبة قماش'},
 load:'جارٍ تعليق الملابس …',menu:'القائمة',cart:'الكيس',h1:'ادفع العلّاقة، وخذ ما يعجبك.',size:'المقاس',add:'ضعه في الكيس',need:'اختر المقاس',back:'شاهد الظهر',front:'شاهد الأمام',zoom:'انظر عن قرب',out:'ابتعد',hang:'أعده إلى مكانه',prev:'ادفع يساراً',next:'ادفع يميناً',cv:'علّاقة ملابس ثلاثية الأبعاد. استخدم الأسهم للتحريك وEnter لأخذ القطعة في الوسط.',inbag:'في الكيس',
 t1:'ثلاثة أطقم من العلّاقة',t2:'جاكيت وحذاء وحقيبة كما نجمعها نحن.',s:['حين تمطر','حين يشتد البرد','حين يكون لديك اجتماع'],sadd:p=>'ضع الطقم في الكيس · '+p,sin:'الطقم في الكيس',
 p1:'ملابسكم على علّاقة كهذه؟',p2:'تعرض معظم المتاجر الملابس في شبكة من الصور الصغيرة. هنا يدفع الزبون العلّاقة ويأخذ قطعة ويقلبها ويرى القماش عن قرب.',p3:'يمكن تنفيذها بمنتجاتكم وأسعاركم وألوانكم. اكتبوا لنا ماذا تبيعون لننظر في الأمر معاً.',p4:'راسل Wasla',p5:'أعمال أخرى',p6:'Bøjle نموذج تجريبي. المتجر والمنتجات والأسعار من الخيال.',p7:'من صنع النماذج ثلاثية الأبعاد؟',chg:'مع تعديلات',
 tot:'المجموع',pay:'إلى الدفع',note:'هذا نموذج تجريبي، فلا يتم طلب أي شيء. في متجركم ينتقل الزبون من هنا إلى الدفع.',empty:'الكيس فارغ. خذ شيئاً من العلّاقة.',rem:'أعده إلى مكانه',remx:'إزالة',close:'إغلاق',lng:'اللغة',brand:'جرّبه باسم متجركم',shr:'انسخ الرابط',copied:'تم نسخ الرابط',str:'مقاس',added:'في الكيس',list:'كل ما على العلّاقة',loc:'en-GB',kr:n=>n+' كرونة'}};
X.da.e.stoevle='Læderstøvler med spænder';
const CRED=[['Corduroy Jacket','AutumnTullis','dfdeb2523f9548efa39981aec119233d'],['Coat','Lovric','6f1504578f9343d088643cdbce38903e'],['Cloth Jacket','ravenkumquat','f880b45cde9f41cf9b4afbfe25ce9887'],['Cheap Shearling Jacket','nebulousflynn','7a83e42df056449cae4465039a73a691'],['Hoodie','virtualpandora','97611a53e3b846f69e0655b210f72b2f'],['Jacket (Final)','CMenaTabuada','73237e73f8c34eaab22194b4c594df34'],['Checkered Jacket','artyomtarakanov','796531a764284083803f6f8d6030d249'],['Fleece Jacket','jonathanmillhauser','26e7c5710ca5471d9f5f977dd1499ea0'],['Jacket','nancythompson','2c940d298d7e417fabbb0bea3324f7b7'],['Rock Jacket','Teliri','25711a832a344c2dbe0b592c9d98707b'],['Leather shoes','tranhongdiep','8dccfbfa736a4368932b856d45f40f69'],['Military Shoes Scan','petar.gachev','bf94969c3cbd4a828c06771ca523dcea'],['Shoes','Cyril43','08158fa3333a4b288bd2746a6ba6f9e5'],['Leather Bag','maestronoov','c1969377971847a5aa98aab13613d424'],['Canvas Bag','RatATatKat','3316c1f3fc4e4f95adf05b1ee5478813']];
let L=Q.get('l');if(!X[L]){try{L=localStorage.getItem('boejle-lang');}catch(e){}if(!X[L])L='da';}
const t=()=>X[L],kr=n=>t().kr(n.toLocaleString(t().loc));let brand=(Q.get('n')||'').slice(0,14);

/* ---------- scene ---------- */
const cv=$('gl'),stage=$('stage'),WALL=0xb9d1ea,RED=0xd2300f;let R,W=1,H=1,PR=1,need=3;const dirty=()=>{need=3;};
try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});}catch(e){}
if(!R){waslaNoGL({l:L,img:'/media/case/stativ-3d.jpg',title:{da:'Bøjle: tøjstativet på nettet',en:'Bøjle: the clothes rail online',ar:'Bøjle: علّاقة الملابس على الإنترنت'}[L],text:{da:'Kunden skubber til stativet, tager tøjet ned, vender det om og lægger det i posen.',en:'Customers push the rail, take clothes down, turn them round and put them in the bag.',ar:'يدفع الزبون العلّاقة ويأخذ القطعة ويقلبها ويضعها في الكيس.'}[L]});throw new Error('ingen webgl');}
R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color(WALL);const cam=new T.PerspectiveCamera(22,1,.5,20);
{const e=new T.Scene();e.add(new T.Mesh(new T.SphereGeometry(8,20,10),new T.MeshBasicMaterial({color:0x9aa3ad,side:T.BackSide})));const box=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m);};box(-2,5,4,7,5,3.6);box(-6,1,3,2,5,2.6);box(6,1,2,2,5,1.8);const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.04).texture;g.dispose();}
const sun=new T.DirectionalLight(0xfff6ea,1.45);sun.position.set(-1.05,.75,3.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,1024);sun.shadow.radius=9;sun.shadow.blurSamples=12;sun.shadow.bias=-.0007;sun.shadow.normalBias=.012;S.add(sun,sun.target);
const wall=new T.Mesh(new T.PlaneGeometry(14,8),new T.MeshStandardMaterial({color:0xb7d0ea,roughness:1,envMapIntensity:1.05}));wall.position.set(0,-.8,-.36);wall.receiveShadow=true;S.add(wall);
const red=new T.MeshStandardMaterial({color:RED,roughness:.38,envMapIntensity:.8});
const rail=new T.Mesh(new T.CylinderGeometry(.014,.014,14,20),red);rail.rotation.z=Math.PI/2;rail.castShadow=true;S.add(rail);
/* navnet er malet på væggen og trykt på posen */
const paintC=document.createElement('canvas');paintC.width=2048;paintC.height=900;const paintT=new T.CanvasTexture(paintC);paintT.colorSpace=T.SRGBColorSpace;paintT.anisotropy=8;
const sign=new T.Mesh(new T.PlaneGeometry(1,.4395),new T.MeshStandardMaterial({map:paintT,transparent:true,roughness:1,envMapIntensity:1.05}));sign.position.z=-.355;sign.receiveShadow=true;S.add(sign);
const bagC=document.createElement('canvas');bagC.width=512;bagC.height=600;const bagT=new T.CanvasTexture(bagC);bagT.colorSpace=T.SRGBColorSpace;bagT.anisotropy=8;
const FF="700 100px Familjen,Kufi,'Arial Black',sans-serif";
function names(){const n=brand||'Bøjle';let g=paintC.getContext('2d');g.clearRect(0,0,2048,900);g.font=FF;try{g.letterSpacing='-5px';}catch(e){}let w=g.measureText(n).width,s=Math.min(2010/w*100,840);g.font=FF.replace('100px',s+'px');try{g.letterSpacing=-s*.05+'px';}catch(e){}g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#93b6d9';g.fillText(n,1024-s*.025,450+s*.28);paintT.needsUpdate=true;
 g=bagC.getContext('2d');g.fillStyle='#d2300f';g.fillRect(0,0,512,600);g.fillStyle='rgba(60,5,0,.16)';g.fillRect(0,0,512,46);g.font=FF;w=g.measureText(n).width;s=Math.min(400/w*100,170);g.font=FF.replace('100px',s+'px');g.textAlign='center';g.fillStyle='#dcebfa';g.fillText(n,256,360);bagT.needsUpdate=true;$('logo').textContent=n;dirty();}
const bag=new T.Group(),paper=new T.MeshStandardMaterial({color:RED,roughness:.8,side:T.DoubleSide,envMapIntensity:.8}),BW=.36,BH=.42,BD=.17;
{const P=(w,h,m,x,y,z,ry,rx=0)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(rx,ry,0);p.castShadow=p.receiveShadow=true;bag.add(p);};
 P(BW,BH,new T.MeshStandardMaterial({map:bagT,roughness:.8,side:T.DoubleSide,envMapIntensity:.8}),0,BH/2,BD/2,0);P(BW,BH,paper,0,BH/2,-BD/2,0);P(BD,BH,paper,BW/2,BH/2,0,Math.PI/2);P(BD,BH,paper,-BW/2,BH/2,0,Math.PI/2);P(BW,BD,paper,0,.002,0,0,Math.PI/2);
 const rope=new T.MeshStandardMaterial({color:0xf3e6d2,roughness:.9});for(const z of[BD/2,-BD/2]){const c=new T.CatmullRomCurve3([[-.08,BH-.03],[-.075,BH+.06],[0,BH+.11],[.075,BH+.06],[.08,BH-.03]].map(a=>new T.Vector3(a[0],a[1],z)));const m=new T.Mesh(new T.TubeGeometry(c,24,.0055,8),rope);m.castShadow=true;bag.add(m);}S.add(bag);}
bag.rotation.y=-.32;

/* ---------- tøjet: gøres klar i browseren ---------- */
function ready(scene,d){scene.updateMatrixWorld(true);const parts=[],b=new T.Box3();
 scene.traverse(m=>{if(!m.isMesh||m.material.name===d.hide)return;const g=m.geometry,n=g.attributes.position.count,P=new Float32Array(n*3),N=new Float32Array(n*3),v=new T.Vector3(),nm=new T.Matrix3().getNormalMatrix(m.matrixWorld),q=new T.BufferGeometry();
  for(let i=0;i<n;i++){v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m.matrixWorld);b.expandByPoint(v);v.toArray(P,i*3);if(g.attributes.normal)v.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(nm).normalize().toArray(N,i*3);}
  q.setAttribute('position',new T.BufferAttribute(P,3));q.setAttribute('normal',new T.BufferAttribute(N,3));if(g.attributes.uv)q.setAttribute('uv',g.attributes.uv);if(g.index)q.setIndex(g.index);if(!g.attributes.normal)q.computeVertexNormals();parts.push([q,m.material]);});
 const s=d.h/(b.max.y-b.min.y),cx=(b.max.x+b.min.x)/2,cz=(b.max.z+b.min.z)/2,a=d.arm;
 for(const[q]of parts){const P=q.attributes.position.array,N=q.attributes.normal.array;for(let i=0;i<P.length;i+=3){let x=(P[i]-cx)*s,y=(P[i+1]-b.max.y)*s;
  if(a){const k=x<0?-1:1,A=x*k,jx=a[0]*d.h,jy=-a[1]*d.h,w=sm((A-jx+.07*d.h)/(.17*d.h))*a[2],c=Math.cos(w),n=Math.sin(w),dx=A-jx,dy=y-jy;x=k*(jx+dx*c+dy*n);y=jy-dx*n+dy*c;const nx=N[i]*k,ny=N[i+1];N[i]=k*(nx*c+ny*n);N[i+1]=-nx*n+ny*c;}
  P[i]=x;P[i+1]=y;P[i+2]=(P[i+2]-cz)*s;}q.computeBoundingSphere();q.boundingSphere.radius*=1.25;}
 return parts;}
const hookG=(()=>{const c=[[0,-.1],[0,-.052],[.006,-.043],[.026,-.024],[.027,.004],[.01,.02],[-.012,.018],[-.02,.004]].map(a=>new T.Vector3(a[0],a[1],0));return new T.TubeGeometry(new T.CatmullRomCurve3(c),30,.0042,8);})(),barG=(()=>{const c=[[-.21,-.185],[-.15,-.155],[-.05,-.108],[0,-.098],[.05,-.108],[.15,-.155],[.21,-.185]].map(a=>new T.Vector3(a[0],a[1],0));return new T.TubeGeometry(new T.CatmullRomCurve3(c),40,.011,10);})();
const SP=.67,N=V.length,LEN=SP*N,I=V.map((d,i)=>{const piv=new T.Group(),cl=new T.Group(),hook=new T.Mesh(hookG,red),bar=new T.Mesh(barG,red);hook.castShadow=bar.castShadow=true;piv.add(hook,bar);bar.visible=false;cl.position.y=-.085;S.add(piv);S.add(cl);return{d,i,piv,cl,bar,u:{uS:{value:new T.Vector2()},uF:{value:0}},th:0,w:0,lg:0,lw:0,tw:0,tv:0,x:0,px:0,st:'rail',ok:false,k:0};});
const WC=new T.Color(WALL);
function bend(m,u){m.envMapIntensity=.85;m.onBeforeCompile=s=>{s.uniforms.uS=u.uS;s.uniforms.uF=u.uF;s.uniforms.uC={value:WC};s.vertexShader='uniform vec2 uS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat dd=max(0.,-transformed.y-.12);transformed.x+=uS.x*dd*dd;transformed.z+=uS.y*dd*dd;');s.fragmentShader='uniform float uF;uniform vec3 uC;\n'+s.fragmentShader.replace('#include <colorspace_fragment>','gl_FragColor.rgb=mix(gl_FragColor.rgb,uC,uF);\n#include <colorspace_fragment>');};m.customProgramCacheKey=()=>'boejle';return m;}
const gl=new T.GLTFLoader();gl.setMeshoptDecoder(T.MeshoptDecoder);let got=0;
const loadOne=async o=>{const g=await gl.loadAsync(M+o.d.f+'.glb?v=1');for(const[q,m0]of ready(g.scene,o.d)){const m=bend(m0.clone(),o.u);if(o.d.c)m.color.set(o.d.c);if(m.map)m.map.anisotropy=8;m.side=T.DoubleSide;m.shadowSide=T.DoubleSide;const e=new T.Mesh(q,m);e.castShadow=e.receiveShadow=true;o.cl.add(e);}o.ok=true;o.k=RM?1:0;o.w+=(Math.random()-.5)*1.2;got++;if(got>=3)$('load').classList.add('done');dirty();};
/* tøjet midt på skærmen først, resten bagefter */
const loaded=(async()=>{const q=[0,1,9,2,8,3,7,4,6,5].map(i=>I[i]);const go=async()=>{while(q.length)await loadOne(q.shift());};await Promise.all([go(),go(),go()]);})();
loaded.catch(()=>{$('load').classList.remove('done');$('load').textContent='Tøjet kunne ikke hentes. Genindlæs siden.';});

/* ---------- tilstand ---------- */
let s=RM?0:-1.5,sv=RM?0:2.2,sT=null,sel=-1,size='',cart=[],rot=0,rotT=0,rv=0,zm=0,zT=0,py=0,mob=false,VH=2,VW=3,dist=5,bagS=0,bagV=0,last=null;
const slots=()=>mob?{x:0,y:VH*.5-.09*VH-.06+camY(),k:Math.min(1,VW*.86/.78)*1.02}:{x:-VW*.17,y:camY()+VH*.5-.1*VH,k:1.32};
const camY=()=>mob?-.72:-.62;
function resize(){W=stage.clientWidth;H=stage.clientHeight;mob=W<=760;const m=Math.min(devicePixelRatio||1,mob?2:1.6);PR=resize.o?Math.min(PR,m):m;resize.o=1;R.setPixelRatio(PR);R.setSize(W,H,false);VH=mob?Math.max(1.75,Math.min(2.1,.98*H/W)):Math.max(1.72,Math.min(2.1,2.6*H/W));VW=VH*W/H;dist=VH/2/Math.tan(11*Math.PI/180);cam.aspect=W/H;cam.position.set(0,camY(),dist);cam.updateProjectionMatrix();
 const c=sun.shadow.camera,hw=VW/2+.7;Object.assign(c,{left:-hw,right:hw,top:1.5,bottom:-1.5,near:.5,far:8});c.updateProjectionMatrix();sun.target.position.set(0,camY(),0);const sw=Math.min(VW*(mob?1:.92),4.2);sign.scale.set(sw,sw,1);sign.position.y=mob?-1.2:-.92;SCR=0;dirty();}
let SCR=0;
const wrap=x=>((x+LEN/2)%LEN+LEN)%LEN-LEN/2;
const bagHome=()=>mob?{x:VW/2-.25,y:camY()-VH/2+.06,k:.92}:{x:VW/2-.42,y:camY()-VH/2+.07,k:1};
const bagDet=()=>mob?{x:VW/2-.2,y:camY()-VH/2+panelH()+.05,k:.62}:{x:VW*.075,y:camY()-VH/2+.1,k:1.08};
const panelH=()=>($('panel').offsetHeight+22)/H*VH;
const B={x:0,y:-3,k:1,set:false};
/* kald fra gren: lad stativet ånde */
function push(x,v,r=.3){for(const o of I){if(o.st!=='rail')continue;const d=Math.abs(o.x-x);if(d<r){const f=(1-d/r);o.w+=v*f*2.6;o.tv+=v*f*3.4;}}dirty();}

function phys(dt){let e=0;
 if(sT!==null){const d=sT-s;sv=d*6;if(Math.abs(d)<.002){sT=null;sv=0;}}
 if(!drag.on){s+=sv*dt;if(sT===null)sv*=Math.exp(-dt*1.9);if(Math.abs(sv)<.004&&sT===null)sv=0;}
 e+=Math.abs(sv);
 for(const o of I){let x=wrap(o.i*SP-s);const jump=Math.abs(x-o.x)>LEN/2;let sp=0;if(sel>=0&&sel!==o.i){const r=wrap(o.i*SP-sel*SP);sp=Math.sign(r)*.42*ease;}
  const nx=x+sp;const vx=jump||!o.seen?0:(nx-o.x)/dt,ax=clamp((vx-(o.vx||0))/dt,-60,60);o.vx=jump?0:vx;o.x=nx;o.seen=1;
  if(!RM){const n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let j=0;j<n;j++){o.w+=(-34*Math.sin(o.th)-1.9*o.w+ax*1.15*Math.cos(o.th))*h;o.w=clamp(o.w,-9,9);o.th+=o.w*h;o.lw+=(-60*(o.lg-o.th)-5*o.lw)*h;o.lg+=o.lw*h;o.tv+=(-22*o.tw-1.7*o.tv+o.w*2.2)*h;o.tw+=o.tv*h;}}
  o.th=clamp(o.th,-.75,.75);o.tw=clamp(o.tw,-.9,.9);if(o.k<1&&o.ok){o.k=Math.min(1,o.k+dt*2.4);e+=1;}
  e+=Math.abs(o.w)+Math.abs(o.th)*3+Math.abs(o.tv)*.5;}
 return e;}
let ease=0;
const home=new T.Vector3(),ta=new T.Vector3(),Z=new T.Vector3(0,0,1),qa=new T.Quaternion(),qb=new T.Quaternion(),eu=new T.Euler();
function place(dt){let e=0;const tgt=sel>=0?1:0,oe=ease;ease=RM?tgt:ease+(tgt-ease)*(1-Math.exp(-dt*7));if(Math.abs(tgt-ease)<.001)ease=tgt;if(ease!==oe)e=1;
 const D=slots();if(!drag.on&&!drag.spin){const o=rot;rot+=(rotT-rot)*(1-Math.exp(-dt*7));if(Math.abs(rv)>.02){rotT+=rv*dt;rv*=Math.exp(-dt*3);e=1;}if(Math.abs(rot-o)>.0004)e=1;}else rot=rotT;
 {const o=zm;zm+=(zT-zm)*(RM?1:1-Math.exp(-dt*7));if(Math.abs(zm-o)>.0004)e=1;}
 for(const o of I){o.piv.position.set(o.x,0,0);o.piv.rotation.set(0,o.tw-.22,o.th,'ZYX');const vis=Math.abs(o.x)<VW/2+.75;o.piv.visible=vis;
  const f=o.st==='rail'?(sel>=0?ease*.72:Math.max(o.u.uF.value-dt*3,0)):0;if(o.u.uF.value!==f){o.u.uF.value=f;}
  o.u.uS.value.set((o.lg-o.th)*1.5,-Math.abs(o.w)*.02);
  const c=o.cl;o.bar.visible=(o.st!=='rail'&&!o.d.own)||o.st==='bag'||o.st==='drop';if(!o.ok){c.visible=false;continue;}
  const r=.085;home.set(o.x+Math.sin(o.th)*r,-Math.cos(o.th)*r,0);eu.set(0,o.tw-.22,o.th,'ZYX');qa.setFromEuler(eu);
  if(o.st==='rail'&&o.a===undefined){c.visible=vis;c.position.copy(home);if(o.k<1)c.position.y+=(1-sm(o.k))*.25;c.quaternion.copy(qa);c.scale.setScalar(o.k<1?mix(.86,1,sm(o.k)):1);}
  else if(o.st==='rail'||o.st==='det'){ /* ned fra stativet og op igen */
   const g=o.st==='det'?1:0;o.a=RM?g:o.a+(g-o.a)*(1-Math.exp(-dt*(g?6.5:7.5)));if(Math.abs(g-o.a)<.002)o.a=g;else e=1;const k=o.a,fit=Math.min(1,(mob?(VH-panelH()-.2)/1.04:VH*.8/1.04)/(o.d.h*D.k)*(1.04))*1,sc=Math.min(D.k,(mob?VH-panelH()-.24*1:VH*.8)/o.d.h),zz=1+zm*1.25;
   const top=mob?camY()+VH/2-.09*VH:camY()+sc*o.d.h/2+.02;ta.set(D.x,top+zm*(o.d.h*sc*.62)+py*zm,.75);const pers=(dist-.75)/dist;ta.x*=pers;ta.y=camY()+(ta.y-camY())*pers;c.visible=true;c.position.lerpVectors(home,ta,k);c.position.z+=Math.sin(k*Math.PI)*.12;eu.set(0,rot+(RM?0:0),0,'ZYX');qb.setFromEuler(eu);c.quaternion.slerpQuaternions(qa,qb,k);if(k===1)c.quaternion.copy(qb);c.scale.setScalar(mix(1,sc*pers*zz,k));o.u.uS.value.multiplyScalar(1-k);if(o.st==='rail'&&o.a===0){o.a=undefined;o.w+=1.6;o.tv+=2.5;e=1;}}
  else if(o.st==='drop'){o.t=Math.min(1,o.t+dt/(RM?.01:.85));e=1;const p=o.t,k1=sm(p/.42),k2=p<.42?0:((p-.42)/.58)**2,sc=.4*B.k/Math.max(.72,o.d.h)*.98,topY=B.y+BH*B.k+.36;
   ta.set(B.x,topY,B.z||0);c.position.lerpVectors(o.from,ta,k1);c.position.y+=Math.sin(k1*Math.PI)*.12;c.position.y=mix(c.position.y,B.y+BH*B.k+.045,k2);c.scale.setScalar(mix(o.fs,sc,k1));c.scale.z*=1-.6*k1;eu.set(0,mix(o.fr,-.32,k1),Math.sin(p*9)*.12*(1-p));c.quaternion.setFromEuler(eu);if(p===1){o.st='bag';if(last&&last!==o)last.cl.visible=false;last=o;bagV=-3.2;}}
  else{ /* i posen: kun kraven stikker op */c.visible=last===o;if(c.visible){c.position.set(B.x,B.y+BH*B.k*(1+bagS)+.045,B.z||0);c.scale.setScalar(.4*B.k/Math.max(.72,o.d.h)*.98);c.scale.z*=.4;eu.set(0,-.32,.05);c.quaternion.setFromEuler(eu);}}
 }
 const h=bagHome(),d=bagDet(),bx=mix(h.x,d.x,ease),by=mix(h.y,d.y,ease),bk=mix(h.k,d.k,ease);B.z=.55*1;const pp=(dist-B.z)/dist;B.x=bx*pp;B.y=camY()+(by-camY())*pp;B.k=bk*pp;
 bagV+=(-190*bagS-9*bagV)*dt;bagS+=bagV*dt;if(Math.abs(bagS)+Math.abs(bagV)>.003)e=1;else bagS=bagV=0;bag.position.set(B.x,B.y,B.z);bag.scale.set(B.k*(1-bagS*.5),B.k*(1+bagS),B.k*(1-bagS*.5));
 return e;}
let lt=0,acc=0,cnt=0,wait=2,seen=true;new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;dirty();}).observe(stage);
function tick(dt){const e=phys(dt)+place(dt);if(e>.02)need=Math.max(need,2);tagPos();}
function frame(n){requestAnimationFrame(frame);if(document.hidden||!seen){lt=0;return;}const dt=lt?Math.min((n-lt)/1000,.04):.016;lt=n;if(need<=0)return;need--;tick(dt);R.render(S,cam);wait-=dt;if(wait<0){acc+=dt;if(++cnt>=24){const ms=acc/cnt*1000;acc=cnt=0;if(ms>25&&PR>.8){PR=Math.max(.8,PR-.25);if(PR<1.2&&sun.shadow.mapSize.x>1024){sun.shadow.mapSize.set(1024,512);sun.shadow.map?.dispose();sun.shadow.map=null;}resize();wait=1;}}}}

/* ---------- hånden ---------- */
const drag={on:false,spin:false,id:null};
const wx=e=>{const r=cv.getBoundingClientRect();return((e.clientX-r.left)/W-.5)*VW;},wy=e=>{const r=cv.getBoundingClientRect();return camY()+(.5-(e.clientY-r.top)/H)*VH;};
const hit=(x,y)=>{if(y>.06)return null;let b=null,m=.36;for(const o of I){const d=Math.abs(o.x+Math.sin(o.th)*.4-x);if(d<m&&(o.st!=='rail'?y>-.25:y>-o.d.h-.12)){m=d;b=o;}}return b;},inBag=(x,y)=>Math.abs(x-bagHome().x)<.23*bagHome().k&&y<bagHome().y+.52*bagHome().k;
let hv=null,hx=0,ht=0;
cv.addEventListener('pointerdown',e=>{if(e.button)return;drag.id=e.pointerId;drag.x0=drag.lx=e.clientX;drag.y0=drag.ly=e.clientY;drag.t=e.timeStamp;drag.v=0;drag.m=0;drag.py=py;sT=null;if(sel<0){sv=0;}else rv=0;dirty();});
cv.addEventListener('pointermove',e=>{const x=wx(e),y=wy(e);
 if(drag.id===e.pointerId){const dx=e.clientX-drag.lx,dt=Math.max(1,e.timeStamp-drag.t);drag.m=Math.max(drag.m,Math.abs(e.clientX-drag.x0),sel>=0?Math.abs(e.clientY-drag.y0):0);if(drag.m<6)return;if(!drag.on&&!drag.spin){try{cv.setPointerCapture(drag.id);}catch(_){}cv.classList.add('drag');}
  if(sel<0){drag.on=true;const d=-dx/W*VW;s+=d;drag.v=mix(drag.v,d/dt*1000,.45);}else{drag.spin=true;const d=dx/Math.min(W,700)*4.4;rotT+=d;drag.v=mix(drag.v,d/dt*1000,.4);if(zT){py=clamp(py-(e.clientY-drag.ly)/H*VH*1.2,-.75,.75);}}
  drag.lx=e.clientX;drag.ly=e.clientY;drag.t=e.timeStamp;tag(null);dirty();return;}
 if(e.pointerType==='mouse'&&sel<0){const dt=e.timeStamp-ht;if(dt>0&&dt<90&&y<0&&y>-1){const v=clamp((x-hx)/dt*1000,-3,3);if(Math.abs(v)>.25)push(x,v*.13);}hx=x;ht=e.timeStamp;const b=inBag(x,y),h=b?null:hit(x,y);cv.classList.toggle('over',!!(h||b));tag(h);}});
const up=e=>{if(drag.id!==e.pointerId)return;drag.id=null;cv.classList.remove('drag');const was=drag.on||drag.spin;if(e.timeStamp-drag.t>80)drag.v=0;if(drag.on)sv=clamp(drag.v,-7,7);if(drag.spin)rv=clamp(drag.v,-9,9);drag.on=drag.spin=false;dirty();
 if(!was&&drag.m<6&&e.type==='pointerup'){const x=wx(e),y=wy(e);if(sel>=0){if(Math.abs(x-slots().x)>.62)close();return;}if(inBag(x,y))return openCart();const h=hit(x,y);if(h)h.st==='rail'?pick(h.i):openCart();}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>tag(null));
cv.addEventListener('wheel',e=>{if(sel>=0||Math.abs(e.deltaX)<Math.abs(e.deltaY))return;e.preventDefault();sT=null;sv=clamp(sv+e.deltaX*.018,-6,6);dirty();},{passive:false});
function tag(o){if(hv===o)return;hv=o;$('tag').classList.toggle('on',!!o);if(o)$('tag').textContent=o.st==='rail'?t().n[o.i]+'  '+kr(o.d.p):t().inbag;}
function tagPos(){if(!hv)return;const y=hv.st==='rail'?-hv.d.h-.13:-.24;$('tag').style.transform=`translate(${(hv.x/VW+.5)*W}px,${(.5-(y-camY())/VH)*H}px) translate(-50%,0)`;}
const shove=d=>{if(sel>=0)return;sT=(sT===null?s:sT)+d*SP*(mob?1:2);sT=Math.round(sT/SP)*SP;dirty();};
$('pv').onclick=()=>shove(-1);$('nx').onclick=()=>shove(1);
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||/INPUT|SELECT/.test(e.target.tagName)||!seen)return;const k=e.key;if(k==='Escape'&&sel>=0)return close();if(sel>=0){if(k==='ArrowLeft')rotT-=.6;if(k==='ArrowRight')rotT+=.6;dirty();return;}if(k==='ArrowLeft')shove(-1);if(k==='ArrowRight')shove(1);if(k==='Enter'&&e.target===cv){const o=I.reduce((a,b)=>Math.abs(b.x)<Math.abs(a.x)?b:a);o.st==='rail'?pick(o.i):openCart();}});

/* ---------- tag ned, vend, læg i posen ---------- */
const sizes=V.map(()=>'');let from=null;
function pick(i){const o=I[i];if(!o.ok||sel>=0)return;sel=i;size=sizes[i];o.st='det';o.a=0;rot=rotT=0;rv=0;zm=zT=0;py=0;from=document.activeElement;tag(null);const c=wrap(i*SP-s);sT=s+c;sv=0;stage.classList.add('det');panel();(function f(n){if(sel!==i)return;$('pn').focus({preventScroll:true});if(document.activeElement!==$('pn')&&n)setTimeout(f,60,n-1);})(12);dirty();}
function close(){if(sel<0)return;const o=I[sel];o.st='rail';rot=Math.atan2(Math.sin(rot),Math.cos(rot));rotT=rot;zT=0;sel=-1;stage.classList.remove('det');(from&&from.focus?from:cv).focus({preventScroll:true});dirty();}
$('px').onclick=close;
$('back').onclick=()=>{const b=Math.cos(rotT)>0;rv=0;const base=Math.round((rotT-(b?0:Math.PI))/(2*Math.PI))*2*Math.PI;rotT=b?base+Math.PI:base+2*Math.PI;panel();dirty();};
$('zoom').onclick=()=>{zT=zT?0:1;py=0;panel();dirty();};
$('add').onclick=()=>{if(!size){const f=$('fs');f.classList.remove('need');void f.offsetWidth;f.classList.add('need');$('add').textContent=t().need;$('live').textContent=t().need;setTimeout(panel,1500);return;}
 const i=sel,o=I[i];cart.push({v:i,p:V[i].p,size});o.from=o.cl.position.clone();o.fs=o.cl.scale.x;o.fr=Math.atan2(Math.sin(rot),Math.cos(rot));o.t=0;o.a=undefined;o.st='drop';$('live').textContent=t().n[i]+' '+t().added;drawCart();dirty();setTimeout(()=>{if(sel===i){sel=-1;stage.classList.remove('det');cv.focus({preventScroll:true});dirty();}},RM?0:1150);};
function putBack(i){const o=I[i];cart=cart.filter(c=>c.v!==i);if(last===o){const r=cart.filter(c=>c.v!==undefined&&I[c.v].st==='bag').pop();last=r?I[r.v]:null;}o.st='rail';o.a=undefined;o.k=RM?1:0;o.w=RM?0:1.5;o.cl.visible=true;drawCart();dirty();}
function panel(){if(sel<0)return;const x=t();$('pn').textContent=x.n[sel];$('pp').textContent=kr(V[sel].p);$('pd').textContent=x.d[sel];$('add').textContent=x.add;$('back').textContent=Math.cos(rotT)>0?x.back:x.front;$('zoom').textContent=zT?x.out:x.zoom;[...$('sz').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===size));}

/* ---------- posen ---------- */
const el=(k,p={},...c)=>{const e=Object.assign(document.createElement(k),p);e.append(...c);return e;};
function openCart(){$('note').hidden=true;drawCart();$('cart').showModal();}
function drawCart(){const x=t();$('cn').textContent=cart.length;$('tot').textContent=kr(cart.reduce((a,c)=>a+c.p,0));$('pay').disabled=!cart.length;$('pay').style.opacity=cart.length?1:.45;
 $('items').replaceChildren(...(cart.length?cart.map(c=>{const own=c.v!==undefined,n=own?x.n[c.v]:x.e[c.e];return el('li',{},el('img',{src:M+'t-'+(own?V[c.v].f:c.e)+'.webp?v=1',alt:'',width:152,height:168}),el('div',{},el('b',{textContent:n}),...(own?[el('label',{},x.str+' ',(()=>{const k=el('select',{},...SIZES.map(z=>el('option',{value:z,textContent:z})));k.value=c.size;k.onchange=()=>{c.size=sizes[c.v]=k.value;};return k;})()),el('br')]:[]),el('button',{type:'button',textContent:own?x.rem:x.remx,onclick:()=>{own?putBack(c.v):(cart=cart.filter(a=>a!==c),drawCart());}})),el('strong',{textContent:kr(c.p)}));}):[el('p',{textContent:x.empty})]));drawSets();}
$('cb').onclick=openCart;$('mb').onclick=()=>$('menu').showModal();$('pay').onclick=()=>{$('note').hidden=false;$('note').scrollIntoView({block:'nearest'});};
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close();});
function drawSets(){const x=t();$('g').replaceChildren(...SETS.map((k,i)=>{const tot=V[k.v].p+k.x.reduce((a,b)=>a+b[1],0),all=cart.some(c=>c.v===k.v)&&k.x.every(e=>cart.some(c=>c.e===e[0])),b=el('button',{type:'button',className:'b',textContent:all?x.sin:x.sadd(kr(tot)),disabled:all});
 b.onclick=()=>{const o=I[k.v];if(!cart.some(c=>c.v===k.v)){cart.push({v:k.v,p:V[k.v].p,size:sizes[k.v]||'M'});if(sel===k.v)close();o.a=undefined;o.st='bag';if(last)last.cl.visible=false;last=o;}for(const e of k.x)if(!cart.some(c=>c.e===e[0]))cart.push({e:e[0],p:e[1]});openCart();dirty();};
 const li=(n,p)=>el('li',{},el('span',{textContent:n}),el('b',{textContent:kr(p)}));const a=el('article',{},el('img',{src:M+k.i+'.webp?v=1',alt:'',loading:'lazy',width:960,height:1080}),el('div',{},el('h3',{textContent:x.s[i]}),el('ul',{},li(x.n[k.v],V[k.v].p),...k.x.map(e=>li(x.e[e[0]],e[1]))),b));a.style.background=k.bg;return a;}));}

/* ---------- tekster ---------- */
$('sz').append(...SIZES.map(z=>el('button',{type:'button',textContent:z,onclick:()=>{size=sizes[sel]=z;panel();}})));
const TITEL=document.title;
function lang(){const x=t(),r=document.documentElement;r.lang=L;r.dir=L==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=x[e.dataset.t];});cv.setAttribute('aria-label',x.cv);$('pv').setAttribute('aria-label',x.prev);$('nx').setAttribute('aria-label',x.next);$('px').setAttribute('aria-label',x.hang);document.querySelectorAll('[data-x]').forEach(b=>b.setAttribute('aria-label',x.close));[...$('lang').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));{const p=L==='da'?'/':'/'+L+'/';document.querySelectorAll('a[href$="#kontakt"],a[href$="cases/"]').forEach(a=>{a.href=p+(a.hash||'cases/');});}document.title=L==='da'?TITEL:'Bøjle · '+x.h1.replace(/\.$/,'')+' · Wasla';$('bn').value=brand;
 $('list').setAttribute('aria-label',x.list);$('list').replaceChildren(...V.map((v,i)=>el('button',{type:'button',tabIndex:-1,textContent:x.n[i]+', '+kr(v.p),onclick:()=>{scrollTo(0,0);I[i].st==='rail'?pick(i):openCart();}})));
 $('cred').replaceChildren(...CRED.map(c=>{const a=el('a',{href:'https://sketchfab.com/3d-models/'+c[2],target:'_blank',rel:'noopener',textContent:'“'+c[0]+'”'});return el('li',{dir:'ltr'},a,` ${c[1]}, CC BY 4.0, ${x.chg}`);}));panel();drawCart();}
for(const b of $('lang').children)b.onclick=()=>{L=b.dataset.l;try{localStorage.setItem('boejle-lang',L);}catch(e){}lang();};
$('bn').oninput=e=>{brand=e.target.value.trim().slice(0,14);names();};
$('shr').onclick=async()=>{const q=new URLSearchParams({l:L});if(brand)q.set('n',brand);const u=location.origin+location.pathname+'#'+q;try{await navigator.clipboard.writeText(u);$('shr').textContent=t().copied;}catch(e){prompt(t().shr,u);}setTimeout(()=>{$('shr').textContent=t().shr;},2000);};

resize();lang();names();addEventListener('resize',()=>{resize();});document.fonts.load('700 100px Familjen').then(names);if(L==='ar'||/[\u0600-\u06ff]/.test(brand))document.fonts.load('700 100px Kufi','ب').then(names);
window.BOEJLE={T,S,R,cam,I,V,loaded,ready,gl,bend,pick,close,push,tick,shot(n=0,dt=.02){for(let i=0;i<n;i++)tick(dt);R.render(S,cam);},get s(){return s;}};
if(!window.BOEJLE_STOP)requestAnimationFrame(frame);
