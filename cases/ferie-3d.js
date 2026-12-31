/* Solvig – ferieø i 3D. Alt er tegnet i kode: ingen eksterne modeller eller billeder. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {groent} from '/cases/ferie-groent.js?v=1';
import {lysLoekke,lysSkygge} from '/lib/lys.js?v=1';lysLoekke(THREE);lysSkygge(THREE);
const $=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const coarse=matchMedia('(pointer:coarse)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};

/* ---------- tekster ---------- */
const T={da:{pk:['Lav et postkort','Send et postkort','Din hilsen','Vi ses på stranden','Del postkortet','Gem','Hilsen fra Solvig','Postkortet er lavet her i din browser og er ikke sendt nogen steder hen.'],back:'Alle cases',day:'Dag',eve:'Solnedgang',night:'Nat',by:'Fiktiv demo fra',stages:['Øen','Stranden','Villa','Værelse','Udsigt','Terrasse','Havet'],strand:['Strandbaren','Et par minutter fra villaen. Bålet bliver tændt, når solen går ned.','Tilbage til øen'],bk:'Book',ret:'Ret dato',mere:'Vis dato og pris',fold:'Vis mindre',gulv:'Tryk på gulvet for at gå derhen.',
 facts:v=>`Villa ${v.no} · ${v.m2} m² · ${v.pers} personer`,total:(n,g)=>`${n} ${n===1?'nat':'nætter'} · ${g} ${g===1?'gæst':'gæster'}`,g:g=>`${g} ${g===1?'gæst':'gæster'}`,full:'Optaget på de datoer',small:v=>`Plads til højst ${v.pers}`,next:d=>`Vis ledig fra ${d}`,bigger:'Vis en større villa',book:'Book villaen',
 hint:'Træk for at se dig omkring. Rul for at gå videre.',dh:'Sådan ser bookingen ud',rows:['Villa','Ankomst','Afrejse','Gæster','Villa i alt'],sum:'I alt',
 demo:'Solvig er en opdigtet ferieø, og der er ikke booket noget.',call:'Ring 60 48 44 70',write:'Skriv til Wasla',prev:'Forrige villa',nxt:'Næste villa',close:'Luk',pin:(v,f)=>`Villa ${v.no}, ${v.n}${f?', optaget':''}`,rail:'Gå gennem villaen',
 plan:'Dato, gæster og tilvalg',ch:'Vælg jeres ophold',tip:'Tryk på ankomst og derefter afrejse.',tip2:'Vælg nu afrejsedagen.',guests:'Gæster',less:'Færre gæster',more:'Flere gæster',extras:'Tilvalg',done:'Vis villaen',wd:['ma','ti','on','to','fr','lø','sø'],pm:'Forrige måned',nm:'Næste måned',
 ex:['Morgenmad på terrassen','Vandfly fra fastlandet','Snorkeltur med guide'],exu:['pr. person pr. dag','pr. person','pr. person'],tour:'Se turen',stop:'Stop turen',menu:'Menu',lng:'Sprog',snd:'Havlyd',share:'Kopiér link til denne visning',copied:'Linket er kopieret',brand:'Prøv med jeres navn',bh:'Skriv navnet på jeres hotel. Det kommer med i linket, når I deler det.',load:'Gør øen klar …',
 cap:['Tolv villaer. Tryk på den, I vil se.','Gå hele vejen rundt om villaen, før I booker.','Kig ind i værelset.','Det er den udsigt, I vågner til.','Terrassen, mens solen går ned.','Og et hop i lagunen, lige fra stigen.','Strandbaren, når bålet er tændt.','Sådan ser villaen ud om aftenen.'],
 types:{s:['Strandvilla','Trin direkte ned i sandet. Palmerne giver skygge om eftermiddagen.'],l:['Lagunevilla','På pæle over det lave vand, med glasgulv og stige ned til lagunen.'],h:['Horisontvilla','Yderst på broen med egen pool, badekar og frit udsyn til havet.']}},
en:{pk:['Make a postcard','Send a postcard','Your message','See you on the beach','Share the postcard','Save','Greetings from Solvig','The postcard is made here in your browser and has not been sent anywhere.'],back:'All cases',day:'Day',eve:'Sunset',night:'Night',by:'Fictional demo by',stages:['Island','Beach','Villa','Room','View','Terrace','Sea'],strand:['The beach bar','A few minutes from the villa. The fire is lit as the sun goes down.','Back to the island'],bk:'Book',ret:'Change dates',mere:'Show dates and price',fold:'Show less',gulv:'Tap the floor to walk there.',
 facts:v=>`Villa ${v.no} · ${v.m2} m² · sleeps ${v.pers}`,total:(n,g)=>`${n} night${n===1?'':'s'} · ${g} guest${g===1?'':'s'}`,g:g=>`${g} guest${g===1?'':'s'}`,full:'Taken on those dates',small:v=>`Sleeps ${v.pers} at most`,next:d=>`Show free from ${d}`,bigger:'Show a larger villa',book:'Book this villa',
 hint:'Drag to look around. Scroll to move on.',dh:'This is what booking looks like',rows:['Villa','Arrival','Departure','Guests','Villa total'],sum:'Total',
 demo:'Solvig is a made-up island, and nothing has been booked.',call:'Call +45 60 48 44 70',write:'Write to Wasla',prev:'Previous villa',nxt:'Next villa',close:'Close',pin:(v,f)=>`Villa ${v.no}, ${v.n}${f?', taken':''}`,rail:'Walk through the villa',
 plan:'Dates, guests and extras',ch:'Choose your stay',tip:'Tap your arrival, then your departure.',tip2:'Now choose the departure day.',guests:'Guests',less:'Fewer guests',more:'More guests',extras:'Extras',done:'Show the villa',wd:['Mo','Tu','We','Th','Fr','Sa','Su'],pm:'Previous month',nm:'Next month',
 ex:['Breakfast on the terrace','Seaplane from the mainland','Guided snorkel trip'],exu:['per person per day','per person','per person'],tour:'Play the tour',stop:'Stop the tour',menu:'Menu',lng:'Language',snd:'Sea sounds',share:'Copy link to this view',copied:'Link copied',brand:'Try it with your name',bh:'Type the name of your hotel. It is included in the link when you share it.',load:'Getting the island ready …',
 cap:['Twelve villas. Tap the one you want to see.','Walk all the way around it before you book.','Take a look inside the room.','This is the view you wake up to.','The terrace as the sun goes down.','And a dip in the lagoon, straight from the ladder.','The beach bar, once the fire is lit.','This is the villa in the evening.'],
 types:{s:['Beach villa','Steps straight down to the sand. The palms give shade in the afternoon.'],l:['Lagoon villa','On stilts above the shallow water, with a glass floor and a ladder to the lagoon.'],h:['Horizon villa','At the end of the jetty, with a private pool, a bathtub and open sea ahead.']}},
ar:{pk:['اصنع بطاقة بريدية','أرسل بطاقة بريدية','رسالتك','نلتقي على الشاطئ','شارك البطاقة','حفظ','تحية من سولفيغ','صُنعت البطاقة هنا في متصفحك ولم تُرسل إلى أي مكان.'],back:'كل الأعمال',day:'نهار',eve:'غروب',night:'ليل',by:'عرض خيالي من',stages:['الجزيرة','الشاطئ','الفيلا','الغرفة','الإطلالة','الشرفة','البحر'],strand:['بار الشاطئ','على بعد دقائق من الفيلا. تُشعل النار عند الغروب.','العودة إلى الجزيرة'],bk:'احجز',ret:'غيّر التاريخ',mere:'اعرض التاريخ والسعر',fold:'اعرض أقل',gulv:'اضغط على الأرضية لتمشي إليها.',
 facts:v=>`فيلا ${v.no} · ${v.m2} م² · حتى ${v.pers} أشخاص`,total:(n,g)=>`الليالي: ${n} · الضيوف: ${g}`,g:g=>`الضيوف: ${g}`,full:'محجوزة في هذه التواريخ',small:v=>`تتسع لـ ${v.pers} كحد أقصى`,next:d=>`متاحة من ${d}`,bigger:'اعرض فيلا أكبر',book:'احجز الفيلا',
 hint:'اسحب لتنظر حولك. مرّر للمتابعة.',dh:'هكذا يبدو الحجز',rows:['الفيلا','الوصول','المغادرة','الضيوف','سعر الفيلا'],sum:'المجموع',
 demo:'سولفيغ جزيرة خيالية، ولم يتم حجز أي شيء.',call:'اتصل \u206660 48 44 70\u2069',write:'اكتب إلى Wasla',prev:'الفيلا السابقة',nxt:'الفيلا التالية',close:'إغلاق',pin:(v,f)=>`فيلا ${v.no}، ${v.n}${f?'، محجوزة':''}`,rail:'تجوّل في الفيلا',
 plan:'التاريخ والضيوف والإضافات',ch:'اختر إقامتك',tip:'اضغط على يوم الوصول ثم يوم المغادرة.',tip2:'اختر الآن يوم المغادرة.',guests:'الضيوف',less:'ضيوف أقل',more:'ضيوف أكثر',extras:'إضافات',done:'اعرض الفيلا',wd:['إث','ثل','أر','خم','جم','سب','أح'],pm:'الشهر السابق',nm:'الشهر التالي',
 ex:['فطور على الشرفة','طائرة مائية من البر','جولة غطس مع مرشد'],exu:['للشخص في اليوم','للشخص','للشخص'],tour:'شاهد الجولة',stop:'أوقف الجولة',menu:'القائمة',lng:'اللغة',snd:'صوت البحر',share:'انسخ رابط هذا المشهد',copied:'تم نسخ الرابط',brand:'جرّبه باسمكم',bh:'اكتب اسم فندقكم. سيظهر في الرابط عند مشاركته.',load:'نجهّز الجزيرة …',
 cap:['اثنتا عشرة فيلا. اضغط على التي تريد رؤيتها.','تجوّل حول الفيلا قبل أن تحجز.','ألقِ نظرة داخل الغرفة.','هذه هي الإطلالة التي تستيقظ عليها.','الشرفة عند الغروب.','وقفزة في البحيرة مباشرة من السلّم.','بار الشاطئ حين تُشعل النار.','هكذا تبدو الفيلا في المساء.'],
 types:{s:['فيلا الشاطئ','درجات تنزل مباشرة إلى الرمل، والنخيل يمنح الظل بعد الظهر.'],l:['فيلا البحيرة','على أعمدة فوق الماء الضحل، بأرضية زجاجية وسلّم إلى البحيرة.'],h:['فيلا الأفق','في نهاية الجسر، بمسبح خاص وحوض استحمام وإطلالة مفتوحة على البحر.']}}};
const Q=new URLSearchParams(location.hash.slice(1));
let L='da';try{L=localStorage.getItem('solvig-lang');}catch(e){}if(T[Q.get('l')])L=Q.get('l');if(!T[L])L='da';
const t=()=>T[L];

/* ---------- øens form ---------- */
const coast=a=>64+13*Math.sin(2*a+.5)+6*Math.sin(3*a+2.2)+2.5*Math.sin(7*a+1);
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
/* gitterets tilfældige tal gemmes, så hvert kun regnes ud én gang – samme ø, men hurtigere */
const gem=new Float64Array(512*512).fill(-1),gi=(i,j)=>{const a=i+256,b=j+256;if(a<0||b<0||a>511||b>511)return hash(i,j);const k=b*512+a;let v=gem[k];if(v<0)v=gem[k]=hash(i,j);return v;};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(0,1,x-i),v=sm(0,1,y-j);return mix(mix(gi(i,j),gi(i+1,j),u),mix(gi(i,j+1),gi(i+1,j+1),u),v);};
/* pause: giver skærmen lov at tegne midt i det tunge arbejde */
let pT0=performance.now();const pause=async()=>{if(performance.now()-pT0<14)return;await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0);});pT0=performance.now();};
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+9,y*2.1)*.3+noise(x*4.3,y*4.3+5)*.15;
const ISL=[[-150,-105,17],[135,-128,12],[-178,40,9]];
function H(x,z){const d=Math.hypot(x,z),a=Math.atan2(z,x);
 const e=(d,s)=>d<0?Math.min(-d*.13,1.5)+sm(8,34,-d)*s*(.55+fbm(x*.035,z*.035)*.95)
  :d<10?-d*.12:-1.2-sm(10,95,d)*2.1-fbm(x*.03,z*.03)*.9*sm(10,30,d);
 let h=e(d-coast(a),7.5);
 for(const[ix,iz,r]of ISL){const q=Math.hypot(x-ix,z-iz)-r*(1+.18*Math.sin(3*Math.atan2(z-iz,x-ix)+ix));if(q<34)h=q<0?e(q,2.6):mix(e(q,2.6),h,sm(4,34,q));}
 const rr=205+9*Math.sin(a*5)+6*Math.sin(a*11+1);            /* rev, derefter dybt hav */
 h+=Math.exp(-Math.pow((d-rr)/9,2))*2.7;if(d>rr+6)h=mix(h,-42,sm(rr+6,rr+75,d));
 if(h>1.1&&d<90)for(const v of PLAN){              /* strandvillaerne står på plant sand: bakken må ikke gå op gennem gulvet */
  const c=Math.cos(v.ry),s=Math.sin(v.ry),lx=(x-v.x)*c-(z-v.z)*s,lz=(x-v.x)*s+(z-v.z)*c,q=Math.hypot(Math.max(0,Math.abs(lx)-(v.k==='b'?8.6:7.6)),lz>0?Math.max(0,lz-7):Math.max(0,-lz-(v.k==='b'?5.5:9)));if(q<14)h=Math.min(h,1.1+q*.5+q*q*.05);}
 return h;}

/* ---------- villaer ---------- */
const VIL=[],add=(k,a,r,m2,pers,pr)=>{const x=Math.cos(a)*r,z=Math.sin(a)*r;VIL.push({k,a,x,z,m2,pers,pr,y:k==='s'?1.55:2.05,ry:Math.atan2(Math.cos(a),Math.sin(a))});};
const RAD=Math.PI/180,JR=108,VR=123;
for(const g of[204,176])add('s',g*RAD,coast(g*RAD)-13,64,2,2450);
for(const g of[143,128,113,98,83])add('l',g*RAD,VR,72,3,3250);
for(const g of[66,50,34])add('h',g*RAD,VR+1,96,4,4650);
for(const g of[10,-16])add('s',g*RAD,coast(g*RAD)-13,64,2,2450);
const BAR={k:'b',a:71*RAD,y:1.32};{const q=coast(BAR.a)-15.5;BAR.x=Math.cos(BAR.a)*q;BAR.z=Math.sin(BAR.a)*q;BAR.ry=Math.atan2(Math.cos(BAR.a),Math.sin(BAR.a));BAR.q=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),BAR.ry);BAR.w=p=>p.clone().applyQuaternion(BAR.q).add(V(BAR.x,BAR.y,BAR.z));}
const PLAN=[...VIL.filter(v=>v.k==='s'),BAR];
VIL.forEach((v,i)=>{v.no=i+1;v.q=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),v.ry);v.w=p=>p.clone().applyQuaternion(v.q).add(V(v.x,v.y,v.z));});

/* ---------- renderer ---------- */
let R;
function fejl3d(){window.waslaNoGL&&waslaNoGL({img:'/media/fallback/ferie-3d.webp',title:'Solvig – ferievilla i 3D',text:'Gæsten flyver ned over øen, går ind i villaen og ser udsigten, før der bookes.',links:[]});}
try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});R.debug.checkShaderErrors=false;}
catch(e){fejl3d();throw e;}
const PRMAX=Math.min(devicePixelRatio||1,coarse?1.5:1.6);let PR=PRMAX;R.setPixelRatio(PR);
R.toneMapping=THREE.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.12,4000);
scene.fog=new THREE.Fog(0xcfe9ee,600,3400);

const U={uT:{value:0}};
/* ---------- teksturer ---------- */
function tex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;if(rep)x.repeat.set(rep,rep);x.colorSpace=THREE.SRGBColorSpace;return x;}
const planks=(base,gap)=>tex(512,512,(g,w,h)=>{for(let i=0;i<8;i++){const l=base[2]+rnd()*9-4;g.fillStyle=`hsl(${base[0]+rnd()*6-3} ${base[1]}% ${l}%)`;g.fillRect(0,i*64,w,64);
  for(let k=0;k<46;k++){g.strokeStyle=`hsla(${base[0]} ${base[1]}% ${l-14+rnd()*24}% / .2)`;g.lineWidth=.6+rnd()*1.6;const y=i*64+rnd()*64,b=rnd()*5;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+b,w*.7,y-b,w,y);g.stroke();}
  g.fillStyle=gap;g.fillRect(0,i*64,w,3);}});
const tDeck=planks([31,30,62],'rgba(50,34,22,.75)'),tWall=planks([32,38,60],'rgba(70,46,24,.45)');
const tThatch=tex(256,256,(g,w,h)=>{g.fillStyle='#a58a5e';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.strokeStyle=`hsla(${34+rnd()*9} ${26+rnd()*18}% ${26+rnd()*44}% / .55)`;g.lineWidth=.6+rnd()*1.4;const x=rnd()*w,y=rnd()*h,l=12+rnd()*30;for(const o of[0,-h]){g.beginPath();g.moveTo(x,y+o);g.lineTo(x+rnd()*5-2.5,y+l+o);g.stroke();}}for(let i=0;i<4;i++){const q=g.createLinearGradient(0,i*64,0,i*64+64);q.addColorStop(0,'rgba(60,40,18,0)');q.addColorStop(1,'rgba(60,40,18,.38)');g.fillStyle=q;g.fillRect(0,i*64,w,64);}});
const tSand=tex(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const s=205+rnd()*50|0;g.fillStyle=`rgba(${s},${s-6},${s-16},.5)`;g.fillRect(rnd()*w,rnd()*h,1.6,1.6);}});
const tCloth=tex(128,128,(g,w,h)=>{g.fillStyle='#f7f5ef';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){g.fillStyle=`rgba(120,110,90,${.04+rnd()*.05})`;g.fillRect(i,0,1,h);g.fillRect(0,i,w,1);}});
const tRug=tex(256,256,(g,w,h)=>{g.fillStyle='#e6dcc6';g.fillRect(0,0,w,h);g.fillStyle='#1c6b77';for(let i=0;i<6;i++)for(let j=0;j<6;j++)if((i+j)%2){g.beginPath();g.ellipse(i*w/6+21,j*h/6+21,8,17,(i%2?1:-1)*.6,0,7);g.fill();}g.strokeStyle='#1c6b77';g.lineWidth=7;g.strokeRect(9,9,w-18,h-18);});
/* bølge-normaler */
const tN=(()=>{const n=256,hh=new Float32Array(n*n),w=[];for(let i=0;i<34;i++){const a=rnd()*6.283,f=2+Math.floor(rnd()*rnd()*20);w.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),rnd()*6.283,1/(2+f*.8)]);}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0;for(const q of w)s+=Math.sin((q[0]*x+q[1]*y)/n*6.28318+q[2])*q[3];hh[y*n+x]=s;}
 const d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=hh[y*n+(x+1)%n]-hh[y*n+(x+n-1)%n],dy=hh[((y+1)%n)*n+x]-hh[((y+n-1)%n)*n+x],i=(y*n+x)*4;d[i]=128+clamp(dx*160,-127,127);d[i+1]=128+clamp(dy*160,-127,127);d[i+2]=128+clamp(hh[y*n+x]*60,-127,127);d[i+3]=255;}
 const x=new THREE.DataTexture(d,n,n);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.magFilter=THREE.LinearFilter;x.minFilter=THREE.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=8;x.needsUpdate=true;return x;})();

/* ---------- materialer ---------- */
/* tåge: over vandet dis i horisonten; under vandet forsvinder det røde først, og det blå er lysest opad (samme formel som i ferie-hav.js) */
THREE.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 if(fogNear<1.){float hu=0.;
 #if defined(STANDARD)||defined(PHONG)||defined(LAMBERT)
 hu=dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz));
 #endif
 vec3 hv=fogColor*mix(vec3(.50,.58,.66),vec3(1.9,1.5,1.36),smoothstep(-.6,.8,hu));float hd=max(0.,vFogDepth-.5);
 gl_FragColor.rgb=gl_FragColor.rgb*exp(-hd*vec3(.150,.050,.040))+hv*(1.-exp(-hd*.088));}
 else gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
#endif`;
const S=(o)=>new THREE.MeshStandardMaterial({roughness:.85,envMapIntensity:.35,...o});
const M={deck:S({map:tDeck}),wall:S({map:tWall,roughness:.7}),thatch:S({map:tThatch,roughness:1,side:2}),dark:S({color:0x9a7248}),white:S({map:tCloth}),teal:S({color:0x1c6b77}),coral:S({color:0xe4633f}),tile:S({color:0x57c9cb,roughness:.3}),
 glass:new THREE.MeshStandardMaterial({color:0xa9cdd4,roughness:.04,metalness:.1,transparent:true,opacity:.34,depthWrite:false,envMapIntensity:1.9}),
 lamp:new THREE.MeshStandardMaterial({color:0xfff1d6,emissive:0xffb765,emissiveIntensity:.25}),rug:S({map:tRug,roughness:1}),leaf:S({color:0x3e7d3a,side:2,roughness:.6}),pot:S({color:0xf0ebe0}),
 pool:new THREE.MeshStandardMaterial({color:0x0fb4c6,roughness:.22,metalness:.05,transparent:true,opacity:.72,normalMap:tN,normalScale:new THREE.Vector2(.07,.07),envMapIntensity:1.3})};

const TON={dark:new THREE.Color(0x9a7248),deck:new THREE.Color(1,1,1),wall:new THREE.Color(1,1,1)};M.curt=S({map:tCloth,side:2});M.kant=S({color:0x86683e,side:2,roughness:1});
const wind=(m,body)=>{m.onBeforeCompile=q=>{q.uniforms.uT=U.uT;q.vertexShader='uniform float uT;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip=instanceMatrix[3].xyz;\n'+body+'\n#endif');};m.customProgramCacheKey=()=>body;return m;};
const SWAY='float k=clamp(position.y/7.,0.,1.2);k*=k;float a=uT*.9+ip.x*.06+ip.z*.05;transformed.x+=(sin(a)*.22+sin(a*2.3+ip.x)*.07)*k;transformed.z+=cos(a*.8+1.)*.16*k;';
wind(M.curt,'float k=1.-clamp(position.y/2.7,0.,1.);transformed.z+=(sin(uT*1.1+ip.x+position.x*2.)*.16+.1)*k*k;');
/* stråtag i lag: hver række ligger lidt oven på den under, med ujævn kant og skygge under kanten */
function taglag(put,ox,z0,z1,y0,yt,rx,n=10){const zc=(z0+z1)/2,A=V(-ox,y0,z0),B=V(ox,y0,z0),C=V(ox,y0,z1),D=V(-ox,y0,z1),E=V(-rx,yt,zc),G=V(rx,yt,zc),p=[],u=[],nn=[],ned=[],nu=[];
 for(const[a,b,ga,gb]of[[D,C,E,G],[B,A,G,E],[C,B,G,G],[A,D,E,E]]){const e=b.clone().sub(a).normalize(),no=V().crossVectors(e,ga.clone().sub(a)).normalize(),op=V().crossVectors(no,e);
  for(let i=0;i<n;i++){const f0=i/n,f1=Math.min(1,(i+1.35)/n),q0=[a.clone().lerp(ga,f0),b.clone().lerp(gb,f0)],q1=[a.clone().lerp(ga,f1),b.clone().lerp(gb,f1)],L=q0[0].distanceTo(q0[1]),m=Math.max(2,Math.round(L/.62)),U0=[];
   for(let j=0;j<=m;j++){const t=j/m,h=(j%m?hash(i*7.3+j,L)*.13:.04),c=q0[0].clone().lerp(q0[1],t).addScaledVector(op,-h).addScaledVector(no,.075+hash(j,i+L)*.022),d=q1[0].clone().lerp(q1[1],t).addScaledVector(no,.02);U0.push([c,d,c.clone().addScaledVector(no,-.06).addScaledVector(op,.03),t*L+i*.37]);}
   for(let j=0;j<m;j++){const[c,d,k,x]=U0[j],[c2,d2,k2,x2]=U0[j+1];for(const[v,uu,vv]of[[c,x,0],[c2,x2,0],[d2,x2,.55],[c,x,0],[d2,x2,.55],[d,x,.55]]){p.push(v.x,v.y,v.z);u.push(uu/2.1,vv/2.1+i*.31);nn.push(no.x,no.y,no.z);}
    for(const v of[k,k2,c2,k,c2,c]){ned.push(v.x,v.y,v.z);nu.push(0,0);}}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));put('thatch',g);
 const s=new THREE.BufferGeometry();s.setAttribute('position',new THREE.Float32BufferAttribute(ned,3));s.setAttribute('uv',new THREE.Float32BufferAttribute(nu,2));s.computeVertexNormals();put('kant',s);
 const r=new THREE.CylinderGeometry(.2,.2,rx*2+.5,9).rotateZ(Math.PI/2);r.translate(0,yt+.08,zc);put('thatch',r);}
/* ---------- byg én villa pr. type og gentag den ---------- */
/* årerne i træet følger stolpens længde */
const aare=(g,h,r)=>{const u=g.attributes.uv,o=hash(h*7.1,r*31)*3;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i)*h/1.6+o,u.getX(i)*6.283*r/1.6+o*.7);return g;};
function vaerk(){const P={};const put=(m,g)=>{(P[m]??=[]).push(g.index?g.toNonIndexed():g);};
 const box=(m,x0,x1,y0,y1,z0,z1,s=1.6,turn)=>{const w=x1-x0,h=y1-y0,d=z1-z0,g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let i=0;i<4;i++){const a=u.getX(f*4+i)*D[f][0]/s,b=u.getY(f*4+i)*D[f][1]/s;turn?u.setXY(f*4+i,b,a):u.setXY(f*4+i,a,b);}g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);put(m,g);};
 const cyl=(m,x,z,y0,y1,r,r2=r,n=10)=>{const g=aare(new THREE.CylinderGeometry(r2,r,y1-y0,n),y1-y0,r);g.translate(x,(y0+y1)/2,z);put(m,g);};
 const soft=(m,x,y,z,w,h,d,p=.35)=>{const g=new THREE.SphereGeometry(1,18,12),a=g.attributes.position,e=v=>Math.sign(v)*Math.pow(Math.abs(v),p);for(let i=0;i<a.count;i++)a.setXYZ(i,e(a.getX(i))*w/2,e(a.getY(i))*h/2,e(a.getZ(i))*d/2);g.computeVertexNormals();g.translate(x,y,z);put(m,g);};
 return{P,put,box,cyl,soft};}
function build(k){const{P,put,box,cyl,soft}=vaerk();
 const water=k!=='s',big=k==='h',W=big?5.4:4.6,F=big?8.2:6.6,DW=W+1.5;
 /* gulv, terrasse, pool */
 if(k==='l'){const a=2.05,b=3.85,c=-4.5,d=-2.7;box('deck',-W,a,-.24,0,-7,0,1.7);box('deck',b,W,-.24,0,-7,0,1.7);box('deck',a,b,-.24,0,-7,c,1.7);box('deck',a,b,-.24,0,d,0,1.7);box('glass',a,b,-.05,-.005,c,d);for(const q of[a,b])box('dark',q-.05,q+.05,-.06,.02,c-.05,d+.05);for(const q of[c,d])box('dark',a,b,-.06,.02,q-.05,q+.05);}
 else box('deck',-W,W,-.24,0,-7,0,1.7);
 if(big){const g=new THREE.LatheGeometry([[0,.1],[.42,.1],[.5,.2],[.6,.62],[.64,.64],[.62,.66],[.55,.6],[.44,.24],[0,.2]].map(q=>new THREE.Vector2(...q)),36);g.scale(.82,1,1.5);g.translate(-W+1.05,0,-4.9);put('pot',g);cyl('dark',-W+.45,-3.9,0,.95,.025,.025,8);box('dark',-W+.42,-W+.72,.92,.97,-3.93,-3.87);const w=new THREE.CircleGeometry(.5,30);w.rotateX(-Math.PI/2);w.scale(.86,1,1.5);w.translate(-W+1.05,.52,-4.9);put('pool',w);}
 const px0=big?1.1:99,px1=big?5.9:99,pz0=2.4,pz1=6.9;
 if(big){box('deck',-DW,px0,-.24,0,0,F,1.7);box('deck',px1,DW,-.24,0,0,F,1.7);box('deck',px0,px1,-.24,0,0,pz0,1.7);box('deck',px0,px1,-.24,0,pz1,F,1.7);
  box('tile',px0,px1,-1.5,-1.4,pz0,pz1);box('tile',px0-.06,px0,-1.5,.03,pz0,pz1);box('tile',px1,px1+.06,-1.5,.03,pz0,pz1);box('tile',px0,px1,-1.5,.03,pz0-.06,pz0);box('tile',px0,px1,-1.5,.03,pz1,pz1+.06);
  box('dark',px0-.16,px1+.16,-1.62,-1.5,pz0-.16,pz1+.16);for(const q of[px0-.16,px1+.07])box('dark',q,q+.09,-1.55,-.24,pz0-.16,pz1+.16);for(const q of[pz0-.16,pz1+.07])box('dark',px0-.16,px1+.16,-1.55,-.24,q,q+.09);
  const g=new THREE.PlaneGeometry(px1-px0,pz1-pz0);g.rotateX(-Math.PI/2);g.translate((px0+px1)/2,-.09,(pz0+pz1)/2);put('pool',g);}
 else box('deck',-DW,DW,-.24,0,0,F,1.7);
 if(water){for(const x of[-W+.3,0,W-.3])for(const z of[-6.6,-3.3,.2])cyl('dark',x,z,-7,-.2,.15);for(const x of[-DW+.3,0,DW-.3])cyl('dark',x,F-.4,-7,-.2,.14);
  box('dark',-DW,DW,-.42,-.24,F-.2,F);box('dark',-DW,DW,-.42,-.24,0,.2);
  for(const x of[-DW+.6,-DW+1.3])cyl('dark',x,F+.05,-3.55,.95,.035,.035,8);for(let y=-3.44;y<.1;y+=.36)box('deck',-DW+.6,-DW+1.3,y,y+.05,F-.02,F+.14);
  box('deck',-.85,.85,-.22,0,-14.2,-7,1.7,1);for(const z of[-9,-12])for(const x of[-.7,.7])cyl('dark',x,z,-7,-.2,.1);}
 else{box('dark',-W+.2,W-.2,-1.4,-.2,-6.8,F-.4);for(let i=0;i<4;i++)box('deck',-1.6,1.6,-.24-i*.26,-.1-i*.26,F+i*.36,F+.42+i*.36,1.7);}
 /* vægge og glas */
 const Y=2.75;box('wall',-W,W,0,Y,-7,-6.82);
 for(const s of[-1,1]){const a=s<0?-W:W-.18,b=a+.18;box('wall',a,b,0,Y,-7,-4.6);box('wall',a,b,0,.55,-4.6,-2);box('wall',a,b,2.3,Y,-4.6,-2);box('wall',a,b,0,Y,-2,0);box('glass',a+.07,b-.07,.55,2.3,-4.6,-2);
  box('dark',s<0?-W:W-.2,s<0?-W+.2:W,0,Y,-.2,0);box('dark',s*2.35-.06,s*2.35+.06,0,Y,-.13,-.01);
  const x0=s<0?-W+.2:2.41,x1=s<0?-2.41:W-.2;box('glass',x0,x1,.05,Y-.05,-.09,-.05);
  /* gardin */const g=new THREE.PlaneGeometry(.75,Y-.1,30,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*42)*.055);g.computeVertexNormals();g.translate(s*2.05,Y/2,-.36);put('curt',g);}
 box('dark',-W,W,Y,Y+.2,-.22,.02);box('dark',-W,W,Y,Y+.2,-7,-6.8);
 /* stråtag: valm med udhæng */
 const roof=(m,ox,z0,z1,y0,yt,rx,s)=>{const zc=(z0+z1)/2,A=[-ox,y0,z0],B=[ox,y0,z0],C=[ox,y0,z1],D=[-ox,y0,z1],E=[-rx,yt,zc],G=[rx,yt,zc],p=[],u=[];const f=(...q)=>{const a=V(...q[0]),e=V(...q[1]).sub(a).normalize(),n=V().crossVectors(e,V(...q[q.length-1]).sub(a)).normalize(),g=V().crossVectors(n,e);for(const i of q.length===4?[0,1,2,0,2,3]:[0,1,2]){p.push(...q[i]);const d=V(...q[i]).sub(a);u.push(d.dot(e)/s,d.dot(g)/s);}};
  f(D,C,G,E);f(B,A,E,G);f(C,B,G);f(A,D,E);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();return put(m,g);};
 const top=big?6.5:6.1;taglag(put,W+1.05,-8,1.75,Y+.02,top,1.7);
 roof('wallIn',W+.02,-7,0,Y+.12,top-.62,1.6,1.7);
 for(const x of[-W+.9,-W/2+.3,0,W/2-.3,W-.9])box('dark',x-.05,x+.05,Y+.02,Y+.16,-6.9,-.1);
 for(const s of[-1,1])cyl('dark',s*(W+.55),1.35,0,Y+.1,.09);box('dark',-W-.7,W+.7,Y-.02,Y+.12,1.27,1.43);
 /* værelse */
 box('dark',-1.25,1.25,.12,.32,-6.6,-4.15);box('wall',-2.3,2.3,.1,1.35,-6.81,-6.68,1.4);soft('white',0,.52,-5.4,2.25,.46,2.45,.22);soft('teal',0,.6,-4.72,2.33,.37,.95,.25);
 for(const s of[-1,1]){soft('white',s*.55,.86,-6.25,.86,.3,.52,.55);box('dark',s*1.72-.28,s*1.72+.28,.28,.5,-6.6,-6.1);cyl('pot',s*1.72,-6.36,.5,.72,.07,.05);const g=new THREE.CylinderGeometry(.12,.18,.26,18,1);g.translate(s*1.72,.86,-6.36);put('lamp',g);}
 soft('coral',.18,.84,-5.98,.55,.26,.34,.55);
 {const g=new THREE.TorusGeometry(.46,.05,10,40);g.translate(0,2.02,-6.76);put('dark',g);const q=new THREE.CircleGeometry(.44,40);q.translate(0,2.02,-6.79);put('rug',q);}
 {const g=new THREE.PlaneGeometry(3.6,2.3);g.rotateX(-Math.PI/2);g.translate(0,.012,-2.7);put('rug',g);}
 {const g=new THREE.SphereGeometry(.34,24,16);g.scale(1,.72,1);g.translate(0,2.62,-2.9);put('lamp',g);cyl('dark',0,-2.9,2.84,top-.7,.012,.012,5);}
 soft('white',-W+1.15,.42,-2.2,1,.34,.95,.35);soft('white',-W+.72,.8,-2.2,.28,.75,.95,.4);for(const s of[-1,1])soft('white',-W+1.12,.55,-2.2+s*.5,.95,.38,.18,.4);soft('coral',-W+.95,.76,-2.2,.18,.4,.45,.5);
 const plant=(x,z,h)=>{cyl('pot',x,z,0,.44,.2,.27,16);for(let i=0;i<13;i++){const a=i*2.4,l=h*(.6+rnd()*.5),g=new THREE.PlaneGeometry(.2,l,2,5),p=g.attributes.position;for(let j=0;j<p.count;j++){const v=p.getY(j)/l+.5,w=Math.sin(Math.PI*clamp(v*.92+.06,0,1));p.setXYZ(j,p.getX(j)*w,v*l*(1-.22*v),v*v*l*.62+Math.abs(p.getX(j))*.2);}g.rotateY(a);g.translate(x,.4,z);g.computeVertexNormals();put('leaf',g);}};
 plant(W-.75,-.95,1.25);plant(-DW+.7,.9,1.05);
 /* terrasse */
 const lounge=(x,z)=>{box('dark',x-.36,x+.36,.2,.28,z-.75,z+1.15);for(const a of[-.32,.32])for(const b of[-.6,1])box('dark',x+a-.03,x+a+.03,0,.22,z+b-.03,z+b+.03);soft('white',x,.35,z+.42,.7,.15,1.45,.2);const g=new THREE.BoxGeometry(.7,.13,.85);g.rotateX(.85);g.translate(x,.62,z-.6);put('white',g);soft('coral',x,.86,z-.72,.44,.2,.16,.5);};
 const lz=big?4.2:3.4;lounge(-DW+1.5,lz);lounge(-DW+3.1,lz);cyl('dark',-DW+2.3,lz-.7,0,2.55,.03);{const g=new THREE.ConeGeometry(1.55,.5,10,1,true);g.translate(-DW+2.3,2.5,lz-.7);put('white',g);const q=g.clone();q.index.array.reverse();q.computeVertexNormals();put('white',q);}
 cyl('wall',-DW+2.3,lz+.25,0,.42,.22,.24,18);cyl('coral',-DW+2.36,lz+.2,.42,.56,.035,.045,10);
 if(!big){box('dark',2.5,3.9,.66,.72,3,4.2);cyl('dark',3.2,3.6,0,.66,.07);for(const s of[-1,1]){soft('white',3.2+s*1.1,.42,3.6,.55,.16,.55,.35);box('dark',3.2+s*1.1-.24,3.2+s*1.1+.24,.28,.36,3.36,3.84);for(const a of[-.2,.2])for(const b of[-.2,.2])cyl('dark',3.2+s*1.1+a,3.6+b,0,.3,.02,.02,6);box('dark',3.2+s*1.36-.03,3.2+s*1.36+.03,.3,.95,3.36,3.84);}}
 for(const s of[-1,1]){box('dark',s*(DW-.2)-.07,s*(DW-.2)+.07,0,.5,F-.28,F-.14);const g=new THREE.BoxGeometry(.2,.24,.2);g.translate(s*(DW-.2),.6,F-.21);put('lamp',g);}
 return P;}
M.wallIn=S({map:tWall,roughness:.7,side:2});
const vm=new THREE.Matrix4(),ENKEL={};
for(const k of'slh'){const L2=VIL.filter(v=>v.k===k),P=build(k);ENKEL[k]=[];L2.forEach((v,i)=>{v.nr=i;});for(const m in P){const g=mergeGeometries(P[m].map(x=>{for(const n in x.attributes)if(!['position','normal','uv'].includes(n))x.deleteAttribute(n);return x;}));const im=new THREE.InstancedMesh(g,M[m],L2.length);L2.forEach((v,i)=>{vm.compose(V(v.x,v.y,v.z),v.q,V(1,1,1));im.setMatrixAt(i,vm);});im.castShadow=!['glass','pool','lamp'].includes(m);im.receiveShadow=m!=='glass';im.renderOrder=m==='glass'?6:m==='pool'?4:0;im.frustumCulled=false;ENKEL[k].push(im);scene.add(im);}}

/* ---------- bro ---------- */
{const p=[],u=[],ix=[],quad=(a,b,c,d,ua,ub)=>{const n=p.length/3;p.push(...a,...b,...c,...d);u.push(0,ua,1.6,ua,1.6,ub,0,ub);ix.push(n,n+1,n+2,n,n+2,n+3);};
 const y=2.03,strip=(f,n)=>{let len=0,A=f(0);for(let i=1;i<=n;i++){const B=f(i/n),l=Math.hypot(B[0][0]-A[0][0],B[0][2]-A[0][2])/1.7;quad(A[1],A[0],B[0],B[1],len,len+l);const dn=q=>[q[0],q[1]-.3,q[2]];quad(A[0],dn(A[0]),dn(B[0]),B[0],0,1);quad(dn(A[1]),A[1],B[1],dn(B[1]),0,1);A=B;len+=l;}};
 const a0=147*RAD,a1=31*RAD,am=90*RAD;strip(q=>{const a=mix(a0,a1,q),c=Math.cos(a),s=Math.sin(a);return[[c*(JR+1.3),y,s*(JR+1.3)],[c*(JR-1.3),y,s*(JR-1.3)]];},130);
 const rs=coast(am)-9;strip(q=>{const r=mix(rs,JR,q),yy=mix(1.35,y-.01,sm(0,.35,q));return[[1.4,yy,r],[-1.4,yy,r]];},24);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();const m=new THREE.Mesh(g,S({map:tDeck,side:2}));m.castShadow=m.receiveShadow=true;scene.add(m);
 const st=[],lp=[];for(let i=0;i<=44;i++){const a=mix(a0,a1,i/44);for(const o of[-1.1,1.1])st.push([Math.cos(a)*(JR+o),Math.sin(a)*(JR+o)]);if(i%2===0)lp.push([Math.cos(a)*(JR-1.15),Math.sin(a)*(JR-1.15)]);}for(let r=coast(am);r<JR-2;r+=4.5){st.push([1.2,r],[-1.2,r]);lp.push([-1.25,r]);}
 const inst=(g,m,l,y)=>{const im=new THREE.InstancedMesh(g,m,l.length);l.forEach((q,i)=>im.setMatrixAt(i,vm.makeTranslation(q[0],y,q[1])));im.castShadow=m!==M.lamp;im.frustumCulled=false;scene.add(im);};
 inst(new THREE.CylinderGeometry(.13,.13,8,7),M.dark,st,-2.2);inst(new THREE.CylinderGeometry(.05,.05,.8,6),M.dark,lp,2.4);inst(new THREE.BoxGeometry(.2,.24,.2),M.lamp,lp,2.9);window.__lp=lp;}

/* ---------- øen ---------- */
const LAND=[],GRUND=[];
{const cS=new THREE.Color(0xf3e3c1),cW=new THREE.Color(0xcdb688),cG=new THREE.Color(0x6f9a4a),cD=new THREE.Color(0x3f6f36),c=new THREE.Color();
 const land=(cx,cz,s,n)=>{const g=new THREE.PlaneGeometry(s,s,n,n);g.rotateX(-Math.PI/2);g.translate(cx,0,cz);const p=g.attributes.position,co=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=H(x,z);p.setY(i,Math.max(h,-5));
   const gr=sm(1.45,2.3,h+(fbm(x*.09,z*.09)-.5)*1.3);c.copy(cW).lerp(cS,sm(.02,.35,h)).lerp(cG,gr).lerp(cD,gr*sm(.35,.7,fbm(x*.06+4,z*.06)));co.set([c.r,c.g,c.b],i*3);}
  g.setAttribute('color',new THREE.BufferAttribute(co,3));const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/5,p.getZ(i)/5);g.computeVertexNormals();const m=new THREE.Mesh(g,S({vertexColors:true,map:tSand,roughness:1}));m.receiveShadow=true;GRUND.push(m);scene.add(m);};
 land(0,0,196,coarse?150:210);for(const[x,z,r]of ISL)land(x,z,r*3.2,44);
 }
/* palmer og jungle: ferie-groent.js. fri() holder villaer, trapper og broen fri */
const fri=(x,z,r)=>{const b=V(x-BAR.x,0,z-BAR.z).applyQuaternion(BAR.q.clone().invert());return Math.abs(b.x)<(b.z>3?20:8)+r&&b.z>-5.4-r&&b.z<22;};
const fri0=(x,z,r)=>fri(x,z,r)||VIL.some(v=>{const q=V(x-v.x,0,z-v.z).applyQuaternion(v.q.clone().invert());return Math.abs(q.x)<7+r&&q.z>-9-r&&q.z<(v.k==='s'?34:10)+r;})||(Math.abs(x)<3+r&&z>40);
const GR=await groent({R,scene,H,VIL,BAR,ISL,coast,coarse,U,fri:fri0,LAND});

/* ---------- vand ---------- */
const SZ=620,HN=coarse?448:640;
await pause();
const hTex=await(async()=>{const d=new Uint16Array(HN*HN*4),f=THREE.DataUtils.toHalfFloat,sh=new Float32Array(HN*HN),lt=new Float32Array(HN*HN),px=SZ/HN;
 const blot=(A,x,z,r,k)=>{const cx=(x+SZ/2)/px,cz=(z+SZ/2)/px,R2=r/px;for(let j=Math.max(0,cz-R2|0);j<Math.min(HN,cz+R2+1);j++)for(let i=Math.max(0,cx-R2|0);i<Math.min(HN,cx+R2+1);i++){const q=Math.hypot(i-cx,j-cz)/R2;if(q<1)A[j*HN+i]+=k*(1-q)*(1-q);}};
 for(const v of VIL)if(v.k!=='s')for(let x=-5;x<=5;x+=1.2)for(let z=-6;z<=7;z+=1.2){const w=v.w(V(x,0,z));blot(sh,w.x-1.2,w.z+.4,2.2,.16);}
 for(const v of VIL)if(v.k!=='s'){const w=v.w(V(0,0,8));blot(lt,w.x,w.z,17,1);}for(const q of window.__lp)blot(lt,q[0],q[1],6,.35);
 for(let j=0;j<HN;j++){await pause();for(let i=0;i<HN;i++){const x=(i+.5)*px-SZ/2,z=(j+.5)*px-SZ/2,h=H(x,z),k=(j*HN+i)*4;const co=sm(.52,.68,fbm(x*.055+20,z*.055))*sm(-1.3,-2.2,h)*sm(-11,-5,h);d[k]=f(h);d[k+1]=f(Math.min(1,sh[j*HN+i]));d[k+2]=f(co);d[k+3]=f(Math.min(1.2,lt[j*HN+i]));}}
 const x=new THREE.DataTexture(d,HN,HN,THREE.RGBAFormat,THREE.HalfFloatType);x.magFilter=x.minFilter=THREE.LinearFilter;x.needsUpdate=true;return x;})();
const U0=0;Object.assign(U,{uT:U.uT,uH:{value:hTex},uN:{value:tN},uSun:{value:V(0,1,0)},uSunC:{value:new THREE.Color()},uZ:{value:new THREE.Color()},uHz:{value:new THREE.Color()},uLit:{value:1},uNight:{value:0},uTint:{value:new THREE.Color(1,1,1)}});
const sea=new THREE.Mesh(new THREE.RingGeometry(.01,3600,96,40).rotateX(-Math.PI/2),new THREE.ShaderMaterial({uniforms:U,transparent:true,
 vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:`uniform float uT,uLit,uNight;uniform sampler2D uH,uN;uniform vec3 uSun,uSunC,uZ,uHz,uTint;varying vec3 w;
 void main(){vec2 p=w.xz;vec2 q=p/${SZ.toFixed(1)}+.5;float edge=smoothstep(.5,.47,max(abs(q.x-.5),abs(q.y-.5)));vec4 b=texture2D(uH,clamp(q,0.,1.));float h=mix(-42.,b.r,edge);float d=max(0.,-h);
 vec3 a1=texture2D(uN,p*.021+uT*vec2(.006,.004)).xyz-.5,a2=texture2D(uN,p*.067+uT*vec2(-.013,.009)).xyz-.5,a3=texture2D(uN,p*.23+uT*vec2(.02,-.026)).xyz-.5;
 vec3 v=cameraPosition-w;float D=length(v);v/=D;float near=1./(1.+D*.006);vec2 s=(a1.xy*.55+a2.xy*.6+a3.xy*.45*near)*mix(.42,.62,smoothstep(2.,20.,d));vec3 n=normalize(vec3(-s.x,1.,-s.y));
 float dd=d+a1.z*.35;vec3 c=mix(vec3(.80,.93,.80),vec3(.075,.74,.70),smoothstep(0.,1.3,dd));c=mix(c,vec3(.004,.42,.54),smoothstep(1.4,4.2,dd));c=mix(c,vec3(.002,.075,.22),smoothstep(4.,24.,dd));
 c=mix(c,vec3(.01,.25,.30),b.b*edge*.62);
 float ca=pow(clamp(1.-abs(a2.z+a3.z*.8)*1.9,0.,1.),7.);c+=ca*.11*near*smoothstep(3.6,.4,d)*vec3(1.,1.,.85);
 c*=1.-b.g*edge*.5;c*=uTint*uLit;
 vec3 r=reflect(-v,n);r.y=abs(r.y);float F=.02+.72*pow(1.-max(dot(n,v),0.),4.5);vec3 sky=mix(uHz,uZ,pow(r.y,.5));c=mix(c,sky,F);
 float sp=max(dot(r,uSun),0.);c+=uSunC*(pow(sp,700.)*5.+pow(sp,90.)*.16);
 c+=vec3(1.,.62,.28)*b.a*edge*uNight*(.12+max(0.,a2.z+a3.z)*.45);
 float wv=sin(d*9.+uT*.9+a1.z*9.)*.5+.5;float fo=smoothstep(.34,.04,d)*(.45+.55*wv)*smoothstep(.2,-.12,a2.z-.1);float rf=edge*smoothstep(172.,196.,length(p))*smoothstep(1.7,.5,d)*smoothstep(-.12,.22,a2.z+a1.z);
 c=mix(c,vec3(1.)*mix(.95,.16,uNight)*uTint,clamp(fo+rf,0.,.9));
 c=mix(c,uHz,smoothstep(500.,3000.,D));
 float al=mix(1.,smoothstep(-.02,.75,d)*.86+.1,step(d,2.)*(1.-F));if(h>.06)discard;gl_FragColor=vec4(c,clamp(al+fo,0.,1.));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));sea.renderOrder=2;scene.add(sea);

/* ---------- himmel ---------- */
const skyM=new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position*3400.+cameraPosition*step(.5,1.),1.);}`,
 fragmentShader:`uniform vec3 uSun,uSunC,uZ,uHz,uTint;uniform float uNight,uT;uniform sampler2D uN;varying vec3 d;
 float ha(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*no(p);p=p*2.03+7.;a*=.5;}return s;}
 void main(){vec3 r=normalize(d);float y=max(r.y,0.);vec3 c=mix(uHz,uZ,pow(y,.5));float s=max(dot(r,uSun),0.);
 c+=uSunC*(pow(s,8.)*.10+pow(s,60.)*.22+smoothstep(.9994,.9997,s)*7.);
 if(r.y>.01){vec2 q=r.xz/(r.y+.16)*1.7+uT*.004;float k=fb(q);float cl=smoothstep(.5,.78,k)*smoothstep(.01,.13,r.y)*(1.-uNight*.75);float li=clamp((k-fb(q+uSun.xz*.22))*2.6+.72,0.,1.);c=mix(c,mix(uZ*.55+uHz*.42,vec3(1.04)*uTint,li),cl*.86);
  vec2 g=r.xz/(1.+r.y)*170.;vec2 f=fract(g)-.5;float st=step(.955,ha(floor(g)))*smoothstep(.22,0.,length(f));c+=st*uNight*(.35+ha(floor(g)+3.))*smoothstep(.02,.25,r.y);}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(1,48,24),skyM);sky.frustumCulled=false;sky.renderOrder=-1;scene.add(sky);

/* ---------- lampeskær om aftenen ---------- */
{const pos=[],sz=[];for(const q of window.__lp){pos.push(q[0],3.05,q[1]);sz.push(1.5);}
 for(const v of VIL){const b=v.k==='h',W=b?6.9:6.1,F=b?8.2:6.6;for(const[x,y,z,s]of[[-W+.2,.65,F-.2,1.7],[W-.2,.65,F-.2,1.7],[0,2.55,-2.9,3.4],[-1.72,.9,-6.3,1.5],[1.72,.9,-6.3,1.5]]){const w=v.w(V(x,y,z));pos.push(w.x,w.y,w.z);sz.push(s);}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('s',new THREE.Float32BufferAttribute(sz,1));
 const m=new THREE.ShaderMaterial({uniforms:{uNight:U.uNight,uH2:{value:800}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'attribute float s;uniform float uH2;varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float d=-m.z;gl_PointSize=clamp(s*uH2*projectionMatrix[1][1]/d,3.,260.);f=smoothstep(1.,5.,d);}',fragmentShader:'uniform float uNight;varying float f;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.6);gl_FragColor=vec4(vec3(1.,.62,.26)*a*uNight*f*.75,1.);}'});
 var glow=new THREE.Points(g,m);glow.frustumCulled=false;glow.renderOrder=7;scene.add(glow);}

/* ---------- både, vandflyver, fugle ---------- */
const mWh=S({color:0xf6f4ee,roughness:.45}),mNavy=S({color:0x123f52}),mSail=S({color:0xfbf8f0,side:2}),mWood=S({map:tDeck});
const part=(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);g.add(q);return q;};
const hull=(l,w,h)=>{const g=new THREE.BoxGeometry(w,h,l,6,3,14),a=g.attributes.position;for(let i=0;i<a.count;i++){const z=clamp(a.getZ(i)/l+.5,0,1),y=clamp(a.getY(i)/h+.5,0,1),k=(z>.45?Math.sqrt(Math.max(0,1-Math.pow((z-.45)/.55,2.2))):.82+.4*z)*mix(.35,1,Math.sqrt(y));a.setX(i,a.getX(i)*k);a.setY(i,a.getY(i)+(z>.5?(z-.5)*(z-.5)*h*1.3*y:0));}g.computeVertexNormals();return g;};
const wakeM=new THREE.ShaderMaterial({uniforms:{uT:U.uT,uN:U.uN,uLit:U.uLit},transparent:true,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float uT,uLit;uniform sampler2D uN;void main(){float x=abs(u.x-.5)*2.,w=mix(.12,1.,1.-u.y),n=texture2D(uN,u*vec2(1.,2.5)+vec2(0.,uT*.3)).z;float a=smoothstep(w,w*.72,x)*smoothstep(w*.35,w*.85,x)+smoothstep(.3,0.,x)*.6;gl_FragColor=vec4(vec3(1.)*(.25+.75*uLit),a*u.y*u.y*smoothstep(.3,.62,n)*.8);}'});
const wake=(g,w,l)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,l).rotateX(-Math.PI/2).rotateY(Math.PI),wakeM);q.position.set(0,.06,-l/2+1);q.renderOrder=3;g.add(q);};
const sail=()=>{const g=new THREE.Group();part(g,hull(13,3.4,1.7),mWh,0,.45,0);part(g,new THREE.BoxGeometry(2.1,.1,9),mWood,0,1.33,-1);part(g,new THREE.BoxGeometry(1.5,.6,3.4),mWh,0,1.6,.3);part(g,new THREE.CylinderGeometry(.07,.09,15,8),mWh,0,8.4,1.3);part(g,new THREE.CylinderGeometry(.06,.06,6.4,6),mWh,0,2.5,-1.9,Math.PI/2);
 const tri=(a,b,c,bow)=>{const N=8,p=[];const P=(u,v)=>{const q=V(...a).multiplyScalar(1-u-v).addScaledVector(V(...b),u).addScaledVector(V(...c),v);q.x+=bow*4*u*(1-u-v)*1+bow*3*v*(1-u-v);return[q.x,q.y,q.z];};for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){p.push(...P(i/N,j/N),...P((i+1)/N,j/N),...P(i/N,(j+1)/N));if(j<N-i-1)p.push(...P((i+1)/N,j/N),...P((i+1)/N,(j+1)/N),...P(i/N,(j+1)/N));}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));q.computeVertexNormals();part(g,q,mSail);};
 tri([0,2.9,1.1],[0,15.3,1.2],[0,2.9,-4.8],.55);tri([0,2.2,6.1],[0,13.4,1.5],[0,2.3,1.8],.5);wake(g,6,17);return g;};
/* vandtaxaen: hvid med petroleumsblå kant, træbænke og soltag af sejldug */
const speed=()=>{const g=new THREE.Group(),kant=S({color:0x1c6b77,roughness:.5});part(g,hull(8.4,2.3,1.15),mWh,0,.40,0);part(g,hull(8.48,2.38,.17),kant,0,.90,0);part(g,new THREE.BoxGeometry(1.66,.07,5.9),mWood,0,.97,-.9);for(const z of[-2.9,-1.6,-.3])part(g,new THREE.BoxGeometry(1.6,.30,.44),mWood,0,1.14,z);
 const t=new THREE.PlaneGeometry(2.25,4.3,8,6).rotateX(-Math.PI/2),q=t.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i)/1.125,z=q.getZ(i)/2.15;q.setY(i,-.24*x*x-.06*(1-Math.cos(z*Math.PI*2))*(1-x*x));}t.computeVertexNormals();part(g,t,mSail,0,2.62,-1.5);for(const x of[-.98,.98])for(const z of[-3.4,.4])part(g,new THREE.CylinderGeometry(.03,.03,1.5,6),mWh,x,1.68,z);
 part(g,new THREE.BoxGeometry(.44,.66,.40),kant,0,1.12,-4.35);const w=part(g,new THREE.BoxGeometry(1.7,.55,.04),M.glass,0,1.35,1.25,-.45);w.renderOrder=6;wake(g,5.5,26);return g;};
const plane=()=>{const g=new THREE.Group(),b=new THREE.CapsuleGeometry(.85,6.4,6,16).rotateX(Math.PI/2),a=b.attributes.position;for(let i=0;i<a.count;i++){const z=a.getZ(i);if(z<0){const k=1-.72*Math.pow(-z/4.1,1.4);a.setX(i,a.getX(i)*k);a.setY(i,a.getY(i)*k+.35*Math.pow(-z/4,2));}}b.computeVertexNormals();part(g,b,mWh);part(g,new THREE.BoxGeometry(12.6,.16,1.6),mWh,0,1,.7);part(g,new THREE.BoxGeometry(4.4,.12,1),mWh,0,.6,-3.6);part(g,new THREE.BoxGeometry(.13,1.9,1.2),M.coral,0,1.5,-3.6,-.25);part(g,new THREE.BoxGeometry(1.74,.5,2.6),mNavy,0,.35,1.3);
 for(const s of[-1,1]){part(g,hull(6,.62,.6),M.coral,s*1.35,-1.9,.3);for(const z of[1.2,-1])part(g,new THREE.CylinderGeometry(.05,.05,1.5,6),mWh,s*1,-1.1,z,0,0,s*.45);part(g,new THREE.CylinderGeometry(.05,.05,3.1,6),mWh,s*2.1,.25,.7,0,0,-s*1.05);}
 const p=part(g,new THREE.CircleGeometry(1.25,24),new THREE.MeshBasicMaterial({color:0x9fb4b8,transparent:true,opacity:.28,side:2,depthWrite:false}),0,0,4.15);p.renderOrder=6;return g;};
const boats=[[sail(),262,.0105,.6],[sail(),300,-.0085,2.7],[speed(),168,.06,.2]],fly=plane();
for(const b of boats){b[0].traverse(o=>{o.castShadow=false;});scene.add(b[0]);}scene.add(fly);
const NB=coarse?12:20,birds=(()=>{const p=[];for(const s of[-1,1])p.push(0,0,.32,s*.62,.0,.1,0,0,-.2, s*.62,0,.1,s*1.25,0,-.22,s*.5,0,-.14);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();const m=wind(new THREE.MeshBasicMaterial({color:0xf4f6f4,side:2}),'float fl=sin(uT*5.+ip.y*3.+float(gl_InstanceID)*1.7);float ax=abs(position.x);transformed.y+=ax*fl*.42-ax*ax*fl*.12;');const i=new THREE.InstancedMesh(g,m,NB);i.frustumCulled=false;scene.add(i);return i;})();

/* ---------- under vandet: bund, koraller og dyr ligger i ferie-hav.js ---------- */
let HAV=null,ST=null,GA=null,FO=null;const fm=new THREE.Matrix4(),fv=V(),fs=V(),fq=new THREE.Quaternion();
const havKlar=()=>{if(HAV)HAV.stil(VIL[sel],dive(VIL[sel]),kig5(VIL[sel]));};
let _un=null;const uwC=new THREE.Color();
function deep(){const u=cam.position.y<-.02;uwC.setRGB(.0055,.225,.335).multiplyScalar(.13+.87*Math.min(1,cur.lit*1.05)).multiply(cur.ti);
 if(u!==_un){const first=_un===null;_un=u;if(HAV){HAV.g.visible=u;if(u){havKlar();if(!first&&!still)HAV.plask(cam.position);}}sky.visible=sea.visible=glow.visible=birds.visible=fly.visible=!u;ST&&ST.vis(!u);FO&&FO.vis(!u);for(const b of boats)b[0].visible=!u;document.body.classList.toggle('deep',u);R.shadowMap.needsUpdate=true;if(!first&&!still){const f=$('splash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');}wet&&wet(u);}
 if(u){scene.background=uwC;scene.fog.color.copy(uwC);scene.fog.near=.5;scene.fog.far=23;M.dark.color.setHex(0x6d6a48);hemi.color.setRGB(.58,.90,.96);hemi.intensity=cur.hi*.80;sun.intensity=cur.si*.95;for(const o of LAND)o.visible=false;}else{M.dark.color.copy(TON.dark).multiply(cur.kd);sun.intensity=cur.si;for(const o of LAND)o.visible=true;scene.background=null;scene.fog.color.copy(cur.h);scene.fog.near=600;scene.fog.far=3400;hemi.color.copy(cur.hs);hemi.intensity=cur.hi;}}
let wet=null;
function life(dt){const T=T0;deep();if(HAV&&p>2.6&&swT>=1)havKlar();
 if(_un){if(HAV){HAV.liv(dt,cam,uwC);HAV.O.visible=false;}}
 else{if(HAV){const o=HAV.O,v=VIL[sel];o.visible=p>1.4&&swT>=1&&v.k!=='s'&&cur.lit>.3;if(o.visible)o.liv(dt,v,T);}ST&&ST.liv(T,cur.ni);if(FO&&FO.liv(T,dt,cur.ni))R.shadowMap.needsUpdate=true;for(const[b,R0,sp,ph]of boats){const a=T*sp+ph;b.position.set(Math.cos(a)*R0,Math.sin(T*.9+ph)*.12-.1,Math.sin(a)*R0);b.rotation.set(Math.sin(T*.8+ph)*.025,Math.atan2(-Math.sin(a)*sp,Math.cos(a)*sp),R0>200?Math.sin(T*.5+ph)*.04+.07:Math.sin(T+ph)*.02);}
  const a=T*.085+3.6,R1=215;fly.position.set(Math.cos(a)*R1,46+Math.sin(a*2)*12,Math.sin(a)*R1*.8+10);fly.rotation.set(0,Math.atan2(-Math.sin(a),Math.cos(a)*.8),0);fly.rotateZ(.28);
  for(let i=0;i<NB;i++){const g=i%3,a=T*(.1+g*.02)+g*2.2+Math.floor(i/3)*.055,R2=62+g*32+(i%4)*2.5;fv.set(Math.cos(a)*R2+8,19+g*5+Math.sin(T*.6+i)*1.2,Math.sin(a)*R2+22);fq.setFromAxisAngle(UP,Math.atan2(-Math.sin(a),Math.cos(a)));fs.setScalar(1.15);birds.setMatrixAt(i,fm.compose(fv,fq,fs));}birds.instanceMatrix.needsUpdate=true;}}

/* ---------- lys ---------- */
const sun=new THREE.DirectionalLight(0xffffff,3),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1),pIn=new THREE.PointLight(0xffb46b,0,15,1.6),pOut=new THREE.PointLight(0xffb46b,0,16,1.7);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;scene.add(sun,sun.target,hemi,pIn,pOut);
const C=h=>new THREE.Color(h),K=(a,b,c)=>new THREE.Color(a,b,c);
const MODE=[{z:C(0x0f63bd),h:C(0xa9dcec),sd:V(-.42,.74,.52),sc:C(0xffefcf),si:3.9,hs:C(0xdff2ff),hg:C(0xd8cda8),hi:1.05,lit:1,ni:0,ti:C(0xffffff),lamp:.25,pin:5,ex:.92,vs:K(1.45,1.56,1.72),va:K(3.1,2.85,2.4),vb:K(0,0,0),vl:K(.40,.29,.19),vo:.45,vk:K(.42,.52,.48),kt:K(1,1,1),kd:K(1,1,1),oj:1.12,lu:3.3},
 {z:C(0x4a5f9c),h:C(0xffb184),sd:V(-.2,.12,.98),sc:C(0xff9a52),si:2.9,hs:C(0xdcc8d2),hg:C(0xd9a884),hi:1.12,lit:.66,ni:.3,ti:C(0xffd2b4),lamp:1.6,pin:16,ex:.95,vs:K(1.0,.78,.76),va:K(0,0,0),vb:K(3.4,1.66,.70),vl:K(2.6,1.75,1.06),vo:1,vk:K(.55,.30,.14),kt:K(1.5,2.35,2.1),kd:K(1.25,1.75,1.6),oj:1.05,lu:1.75},
 {z:C(0x050d26),h:C(0x1b3357),sd:V(-.35,.5,.8),sc:C(0xa9c3ff),si:.5,hs:C(0x54709f),hg:C(0x24344f),hi:.5,lit:.13,ni:1,ti:C(0x8fb0dd),lamp:3.2,pin:30,ex:1.12,vs:K(.12,.16,.31),va:K(.11,.17,.34),vb:K(0,0,0),vl:K(5.6,3.75,2.25),vo:1,vk:K(.03,.045,.07),kt:K(1,1,1),kd:K(1,1,1),oj:1.05,lu:1.35}];
MODE.forEach(m=>m.sd.normalize());
const cur={...MODE[0]};for(const k in cur)if(cur[k].clone)cur[k]=cur[k].clone();
let mode=0,mT=1,from=null,FV=null,rumE=null,sondeK='';const pm=new THREE.PMREMGenerator(R),envS=new THREE.Scene();{const q=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false})),rt=new THREE.WebGLRenderTarget(1,1),tm=R.toneMapping;R.toneMapping=THREE.NoToneMapping;R.setRenderTarget(rt);R.compile(q,cam);R.setRenderTarget(null);R.toneMapping=tm;rt.dispose();}/* three.js smider programmet til himlens bagtæppe væk efter hvert lysbillede og bygger det igen næste gang. Den her holder fast i det */envS.add(new THREE.Mesh(sky.geometry,skyM));let envRT=null;envS.children[0].frustumCulled=false;
function env(){envDrej=drej;const e=pm.fromScene(envS,0,.1,5000);scene.environment=e.texture;envRT&&envRT.dispose();envRT=e;rumE=null;sondeK='';FV&&FV.omgivelser(null,e.texture,false);}
/* solen følger den villa, man står i: aftensolen går altid ned foran terrassen, og det bagte lys passer */
let drej=0,envDrej=0,oje=1,lukke=1.3;const solMod=(o,a)=>o.copy(cur.sd).normalize().applyAxisAngle(UP,a);
const skL={matrixWorld:new THREE.Matrix4(),target:{matrixWorld:new THREE.Matrix4()}},skM=sun.shadow.updateMatrices.bind(sun.shadow);sun.shadow.updateMatrices=()=>skM(skL);
function solFoelg(){const a=VIL[prevSel].ry,b=VIL[sel].ry;let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));drej=p<0?BAR.ry*sm(.15,.95,-p):(a+d*(swT<1?sm(0,1,swT):1))*sm(.15,.95,p);solMod(U.uSun.value,drej);sun.position.copy(sun.target.position).addScaledVector(U.uSun.value,100);
 if(mT>=1&&swT>=1&&Math.abs(p-pT)<.02&&Math.abs(drej-envDrej)>.01)env();}
function applyLight(){U.uZ.value.copy(cur.z);U.uHz.value.copy(cur.h);solMod(U.uSun.value,drej);U.uSunC.value.copy(cur.sc).multiplyScalar(cur.si/3.9);U.uLit.value=cur.lit;U.uNight.value=cur.ni;U.uTint.value.copy(cur.ti);scene.fog.color.copy(cur.h);sun.color.copy(cur.sc);sun.intensity=cur.si;hemi.color.copy(cur.hs);hemi.groundColor.copy(cur.hg);hemi.intensity=cur.hi;M.thatch.color.copy(cur.kt);M.kant.color.setHex(0x86683e).multiply(cur.kt);M.deck.color.copy(cur.kd).multiply(TON.deck);M.wall.color.copy(cur.kd).multiply(TON.wall);M.lamp.emissiveIntensity=cur.lamp;pIn.intensity=cur.pin*LF;pOut.intensity=LF>1?(cur.ni>.05?14+cur.ni*22:0):cur.ni*18;M.pool.emissive.setRGB(.02,.5,.55);M.pool.emissiveIntensity=cur.ni*.75;R.toneMappingExposure=cur.ex*oje;}
function setMode(i){mode=i;from={};for(const k in cur)from[k]=cur[k].clone?cur[k].clone():cur[k];mT=still?1:0;if(still)lerpMode(1);for(const b of $('tod').children)b.setAttribute('aria-pressed',b.dataset.m==i);}
function lerpMode(q){const m=MODE[mode];for(const k in cur)cur[k].isColor||cur[k].isVector3?cur[k].copy(from[k]).lerp(m[k],q):cur[k]=mix(from[k],m[k],q);applyLight();if(q===1)env();shadowFor(true);}
let shKey='';const skD=V(0,1,0);
function shadowFor(force){const near=Math.abs(pT)>.45,k=pT<-.45?'b':near?'v'+sel:'o';if(k===shKey&&!force)return;shKey=k;const v=pT<-.45?BAR:VIL[sel];GR&&GR.taet(v.x,v.z,coarse?34:48);const c=near?V(v.x,1.5,v.z):V(0,0,18),r=near?21:138,s=sun.shadow.camera;sun.target.position.copy(c);sun.position.copy(c).addScaledVector(U.uSun.value,100);solMod(skD,near?v.ry:0);skL.target.matrixWorld.makeTranslation(c.x,c.y,c.z);skL.matrixWorld.makeTranslation(c.x+skD.x*(near?70:320),c.y+skD.y*(near?70:320),c.z+skD.z*(near?70:320));s.left=s.bottom=-r;s.right=s.top=r;s.near=1;s.far=near?150:640;s.updateProjectionMatrix();sun.shadow.normalBias=near?.03:.35;sun.shadow.bias=near?-.0004:-.0012;sun.target.updateMatrixWorld();R.shadowMap.needsUpdate=true;}

/* ---------- kamera: 0 øen · 1 villaen · 2 værelset · 3 udsigten · 4 terrassen ---------- */
let intro=still?1:0,sel=5,prevSel=5,swT=1,p=0,pT=0,az=.12,el=.36,zoom=1,lx=0,ly=0,lxT=0,lyT=0,auto=!still;
const mL=new THREE.Matrix4(),UP=V(0,1,0),look=(a,b)=>new THREE.Quaternion().setFromRotationMatrix(mL.lookAt(a,b,UP));
const portrait=()=>innerWidth/innerHeight<.85;
const dive=v=>v.k==='s'?[-6,53]:v.k==='h'?[-9,13]:[-8.5,11.5],kig5=v=>{const o=dive(v);return[o[0]+7,o[1]-2.6];};
function pose(s,v){const W=v.k==='h'?5.4:4.6,big=v.k==='h';
 if(s===-1){const a=BAR.w(V(...(portrait()?[2.6,.95,15.6]:[4.6,.80,13.4]))),b=BAR.w(V(...(portrait()?[-.35,.72,2]:[-.5,.86,1])));return[a,look(a,b),portrait()?64:56];}
 if(s===5){const o=dive(v),a=v.w(V(o[0],0,o[1]));a.y=-1.18;const b=v.w(V(o[0]+7,0,o[1]-2.6));b.y=-1.9;return[a,look(a,b),portrait()?80:66];}
 if(s===0){const d=(portrait()?345:276)*zoom*(1+1.25*Math.pow(1-intro,3)),t=V(0,2,portrait()?30:26),q=V(Math.sin(az)*Math.cos(el)*d,Math.sin(el+.3*Math.pow(1-intro,2))*d,Math.cos(az)*Math.cos(el)*d).add(t);return[q,look(q,t),portrait()?46:42];}
 const L=s===1?(portrait()?[[8,7.6,27.5],[0,1.0,.4],52]:[[11,6.6,20],[.4,1.1,0],44]):s===2?[[.55,1.62,.9],[-.05,1.05,-6.4],portrait()?76:62]:s===3?[[W-1.7,1.58,-6.1],[-.7,1.02,4],portrait()?80:70]:[[big?.7:1.1,1.68,.35],[-1.3,big?.55:.7,9],portrait()?78:70];
 const a=v.w(V(...L[0])),b=v.w(V(...L[1]));return[a,look(a,b),L[2]];}
const qa=new THREE.Quaternion(),pa=V();let fov=42;
function camAt(x,v){if(x<0){const e=sm(0,1,-x),A=pose(0,v),B=pose(-1,v),h=Math.pow(1-e,1.6);pa.lerpVectors(B[0],A[0],h);pa.y=mix(B[0].y,A[0].y,Math.pow(1-e,1.25));qa.slerpQuaternions(A[1],B[1],e);fov=mix(A[2],B[2],e);return[pa.clone(),qa.clone()];}
 const i=Math.min(4,Math.floor(x)),f=x-i,e=sm(0,1,f),A=pose(i,v),B=pose(i+1,v);
 if(i===0){const h=Math.pow(1-e,1.6);pa.lerpVectors(B[0],A[0],h);pa.y=mix(B[0].y,A[0].y,Math.pow(1-e,1.25));qa.slerpQuaternions(A[1],B[1],e);}
 else if(i===1){const m=v.w(V(3.2,3,10));pa.set(0,0,0).addScaledVector(A[0],(1-e)*(1-e)).addScaledVector(m,2*e*(1-e)).addScaledVector(B[0],e*e);qa.slerpQuaternions(A[1],B[1],e);}
 else if(i===2){const m=v.w(V(2.2,1.6,-1.6));pa.set(0,0,0).addScaledVector(A[0],(1-e)*(1-e)).addScaledVector(m,2*e*(1-e)).addScaledVector(B[0],e*e);qa.slerpQuaternions(A[1],B[1],sm(.12,1,e));}
 else if(i===4){const o=dive(v),m=v.w(V(o[0]*.5,3.6,o[1]+1));pa.set(0,0,0).addScaledVector(A[0],(1-e)*(1-e)).addScaledVector(m,2*e*(1-e)).addScaledVector(B[0],e*e);qa.slerpQuaternions(A[1],B[1],sm(.25,1,e));}
 else{const m=v.w(V(1.7,1.62,-2.4));pa.set(0,0,0).addScaledVector(A[0],(1-e)*(1-e)).addScaledVector(m,2*e*(1-e)).addScaledVector(B[0],e*e);qa.slerpQuaternions(A[1],B[1],e);}
 fov=mix(A[2],B[2],e);return[pa.clone(),qa.clone()];}
const eu=new THREE.Euler(0,0,0,'YXZ'),gO=V(),e2=new THREE.Euler(0,0,0,'YXZ');
/* hvor man kan gå: i værelset, ved udsigten, på terrassen og på stranden */
const gaaSted=blot=>{const s=Math.round(pT);if(pT!==s||_un||swT<1||tour||!(s>=2&&s<=4||s===-1))return null;if(!blot&&Math.abs(p-pT)>.03)return null;return s===-1?BAR:VIL[sel];};
/* drej blikket mod en ting */
function kigMod(d,k){const q=camAt(p,VIL[sel])[1];e2.setFromQuaternion(q);let y=Math.atan2(-d.x,-d.z)-e2.y-lxT;y=Math.atan2(Math.sin(y),Math.cos(y));const x=Math.atan2(d.y,Math.hypot(d.x,d.z))-e2.x;lxT+=y*k;lyT+=(clamp(x,-1.0,.8)-lyT)*k;}
function camera(dt){p+=(pT-p)*(still?1:1-Math.exp(-dt*(pT<=0||p<1?2.1:2.7)));if(Math.abs(pT-p)<.0006)p=pT;
 let[a,q]=camAt(p,VIL[sel]);
 if(swT<1){swT=Math.min(1,swT+dt/(still?.001:1.9));const e=sm(0,1,swT),[a0,q0]=camAt(p,VIL[prevSel]);const lift=Math.sin(Math.PI*e)*sm(.4,1,p)*(8+a.distanceTo(a0)*.16);a.lerpVectors(a0,a,e);a.y+=lift;q=q0.slerp(q,e);if(swT===1)shadowFor();}
 if(GA){const w=GA.takt(dt);if(w)gO.copy(w).sub(a);else if(gO.lengthSq()>1e-6)gO.multiplyScalar(Math.exp(-dt*2.8));else gO.set(0,0,0);a.add(gO);}
 const k=1-Math.exp(-dt*9);lx+=(lxT-lx)*k;ly+=(lyT-ly)*k;const w=sm(.55,1,Math.abs(p));
 cam.position.copy(a);eu.setFromQuaternion(q);eu.y+=lx*w;eu.x=clamp(eu.x+ly*w,-1.2,1.1);eu.z=0;cam.quaternion.setFromEuler(eu);
 const u=sm(0,1,Math.abs(p));if(cam.fov!==fov||Math.abs(u-udsK)>.0005){cam.fov=fov;udsnit(u);}}
let udsK=0;function udsnit(k){udsK=k;const w=innerWidth,h=innerHeight;if(w>760)cam.setViewOffset(w,h,-Math.min(170,w*.065)*(1-k*.8),0,w,h);else cam.setViewOffset(w,h,0,h*mix(.1,-.012,k),w,h);cam.updateProjectionMatrix();}
function go(s,keep){if(!keep)endTour();GA&&GA.slip();s=clamp(s,-1,5);if(s*pT<0){blid(1);p=s;}pT=s;lxT=lyT=0;document.body.classList.add('moved');auto=false;rail();lights();shadowLater();if(s===0)zoom=1;if(GA&&!set.g&&(s===-1||s>=2&&s<=4)){set.g=1;document.body.classList.remove('moved');}}
const set={};
let shT=0;function shadowLater(){clearTimeout(shT);shT=setTimeout(()=>shadowFor(),still?0:pT!==0?260:900);}
let LF=1;function lights(){const v=VIL[sel];LF=pT<0?1.9:1;pOut.distance=pT<0?22:16;if(pT<0){pIn.position.copy(BAR.w(V(0,2.35,.1)));pOut.position.copy(BAR.w(V(0,.55,9.6)));pIn.intensity=cur.pin*LF;pOut.intensity=(cur.ni>.05?14+cur.ni*22:0);return;}pIn.intensity=cur.pin;pOut.intensity=cur.ni*18;pIn.position.copy(v.w(V(0,2.3,-3)));pOut.position.copy(v.w(V(0,2.2,3.4)));}
function pick(i,fly){endTour();GA&&GA.slip();i=(i+VIL.length)%VIL.length;if(i!==sel){prevSel=sel;sel=i;swT=p<.02||still?1:0;lights();shKey='';shadowLater();}lxT=lyT=0;ui();if(fly&&pT===0)go(1);}

/* ---------- styring ---------- */
/* zoom ind går tættere på (øen, villaen, værelset ...), zoom ud går tilbage. Samme regel for hjul, pegeplade og to fingre */
const naermere=ind=>{if(pT<0){if(!ind)go(0);}else if(ind||pT>0)go(Math.round(pT)+(ind?1:-1));};
const cv=$('gl');let dr=null,pt=new Map(),pd=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);dr={x:e.clientX,y:e.clientY,m:0,t:performance.now(),n:pt.size};cv.classList.add('drag');auto=false;endTour();intro=1;if(pt.size===2){const[a,b]=[...pt.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1]);}});
cv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;pt.set(e.pointerId,[e.clientX,e.clientY]);
 if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!pd)return;if(pT===0&&!(zoom<=.551&&d>pd)){zoom=clamp(zoom*pd/d,.55,1.25);pd=d;}else if(d>pd*1.25||d<pd*.8){naermere(d>pd);pd=0;}return;}
 const dx=e.clientX-dr.x,dy=e.clientY-dr.y;dr.x=e.clientX;dr.y=e.clientY;dr.m+=Math.abs(dx)+Math.abs(dy);if(dr.m>12)document.body.classList.add('moved');
 if(pT===0){az-=dx*.0025;el=clamp(el+dy*.0025,.16,1.15);}else{const k=.0022*cam.fov/45*1.4;lxT-=dx*k;lyT=clamp(lyT-dy*k,-.9,.9);if(pT===1){lxT=clamp(lxT,-.7,.7);}}});
const up=e=>{const et=pt.size===1;pt.delete(e.pointerId);if(!pt.size)cv.classList.remove('drag');if(GA&&et&&e.type==='pointerup'&&dr&&dr.m<9&&performance.now()-dr.t<450&&!(FO&&FO.tryk(e.clientX,e.clientY)))GA.tryk(e.clientX,e.clientY);};cv.addEventListener('pointerup',up);
if(!coarse){let pg=0;cv.addEventListener('pointermove',e=>{if(GA&&!pt.size&&e.timeStamp-pg>40){pg=e.timeStamp;GA.peg(e.clientX,e.clientY);}});cv.addEventListener('pointerleave',()=>GA&&GA.fri());}cv.addEventListener('pointercancel',up);
let wa=0,wl=0;cv.addEventListener('wheel',e=>{e.preventDefault();const n=performance.now();if(n-wl<650)return;wa=n-(cv._w||0)>250?0:wa;cv._w=n;wa+=e.deltaY*(e.deltaMode?30:1);if(Math.abs(wa)>45){wl=n;naermere(wa<0);wa=0;}},{passive:false});
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[.14,0],ArrowRight:[-.14,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(k){e.preventDefault();auto=false;if(pT===0){az+=k[0];el=clamp(el-k[1],.16,1.15);}else{lxT+=k[0];lyT=clamp(lyT+k[1],-.9,.9);}}else if(e.key==='Enter')go(pT<0?0:Math.round(pT)+1);else if(e.key==='Escape')go(0);});

/* ---------- booking (demo) ---------- */
const DAY=864e5,iso=d=>new Date(d-new Date(d).getTimezoneOffset()*6e4).toISOString().slice(0,10),mid=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12).getTime();},plus=(d,n)=>{const q=new Date(d);q.setDate(q.getDate()+n);return q.getTime();},DN=d=>Math.round((d-new Date(d).getTimezoneOffset()*6e4)/DAY);
const today=mid(iso(Date.now())),LAST=plus(today,540);let start=plus(today,35),nights=7,guests=2,ext=[true,false,false],picking=false;
const EX=[145,1450,395],exP=i=>EX[i]*guests*(i?1:nights);
const taken=(v,d)=>hash(v.no*3.7,Math.floor((DN(d)+v.no*2)/9)*1.3)<.13;
const free=(v,s,n)=>{for(let i=0;i<n;i++)if(taken(v,plus(s,i)))return false;return true;};
const nextFree=(v,s,n)=>{for(let i=1;i<400;i++)if(free(v,plus(s,i),n))return plus(s,i);return s;};
const LOC=()=>({da:'da-DK',en:'en-GB',ar:'ar-u-nu-latn-ca-gregory'})[L];
const kr=n=>L==='en'?'DKK '+n.toLocaleString('en-GB'):n.toLocaleString('da-DK')+(L==='ar'?' كرونة':' kr.'),dt=(d,y)=>new Date(d).toLocaleDateString(LOC(),{day:'numeric',month:'long',...(y?{year:'numeric'}:{})}),ds=d=>new Date(d).toLocaleDateString(LOC(),{day:'numeric',month:'short'});
const okv=v=>v.pers>=guests&&free(v,start,nights),sumv=v=>v.pr*nights+EX.reduce((a,_,i)=>a+(ext[i]?exP(i):0),0);
const PIN=VIL.map((v,i)=>{const b=document.createElement('button');b.type='button';b.className='pin';b.textContent=v.no;b.onclick=()=>pick(i,true);$('pins').append(b);return b;});
const STOP=[0,-1,1,2,3,4,5];let aaben=false;const slank=()=>{const c=document.body.classList;c.toggle('slank',pT>0&&!aaben);c.toggle('inde',pT>0);c.toggle('strand',pT<0);};
const barPin=document.createElement('button');barPin.type='button';barPin.className='pin bar';barPin.onclick=()=>go(-1);$('pins').append(barPin);
const hint=()=>{const x=t(),s=Math.round(pT);$('hint').textContent=GA&&(s===-1||s>=2&&s<=4)?x.gulv:x.hint;};
function rail(){slank();hint();[...$('rail').children].forEach((b,i)=>STOP[i]===Math.round(pT)?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));$('pins').classList.toggle('off',pT!==0);}
function ui(){const v=VIL[sel],x=t(),fit=v.pers>=guests,ok=okv(v);for(const w of VIL)w.n=x.types[w.k][0];
 $('vn').textContent=v.n;$('vf').textContent=x.facts(v);$('vd').textContent=x.types[v.k][1];$('pd').textContent=`${ds(start)} – ${ds(plus(start,nights))}`;$('pg').textContent=x.g(guests);
 $('sum').className='sum'+(ok?'':' no');$('tot').textContent=ok?kr(sumv(v)):fit?x.full:x.small(v);$('pn').textContent=ok?x.total(nights,guests):'';$('cta').textContent=ok?x.book:fit?x.next(dt(nextFree(v,start,nights))):x.bigger;
 $('sn').textContent=v.n;$('sp').textContent=ok?`${kr(sumv(v))} · ${x.total(nights,guests).split(' · ')[0]}`:fit?x.full:x.small(v);$('sb').textContent=ok?x.bk:x.ret;
 PIN.forEach((b,i)=>{const f=!okv(VIL[i]);b.classList.toggle('full',f);b.setAttribute('aria-pressed',i===sel);b.setAttribute('aria-label',x.pin(VIL[i],f));});if($('cal').open)cal();}
/* kalender */
let cm=null;
function cal(focus){const x=t(),v=VIL[sel];cm??=new Date(new Date(start).getFullYear(),new Date(start).getMonth(),1,12);
 $('cmn').textContent=cm.toLocaleDateString(LOC(),{month:'long',year:'numeric'});$('ctip').textContent=picking?x.tip2:x.tip;$('cv').textContent=`${v.n} · ${v.no}`;
 const g=$('grid'),L2=[];x.wd.forEach(w=>{const e=document.createElement('span');e.className='wd';e.textContent=w;L2.push(e);});
 for(let i=(cm.getDay()+6)%7;i--;)L2.push(document.createElement('span'));
 const n=new Date(cm.getFullYear(),cm.getMonth()+1,0).getDate(),end=plus(start,nights);
 for(let i=1;i<=n;i++){const d=new Date(cm.getFullYear(),cm.getMonth(),i,12).getTime(),b=document.createElement('button');b.type='button';b.textContent=i;const past=d<=today||d>LAST,tk=taken(v,d),endable=picking&&d>start&&(d-start)/DAY<28.5&&free(v,start,Math.round((d-start)/DAY));b.disabled=past||(tk&&!endable);
  const c=[];if(tk)c.push('tk');if(d===start)c.push('a');if(!picking&&d===end)c.push('b');if(!picking&&d>start&&d<end)c.push('in');b.className=c.join(' ');b.setAttribute('aria-label',dt(d,1)+(tk?', '+x.full:''));if(d===start||d===end&&!picking)b.setAttribute('aria-pressed','true');
  b.onclick=()=>{if(endable){nights=Math.round((d-start)/DAY);picking=false;}else{start=d;nights=1;picking=true;}ui();[...g.querySelectorAll('button')].find(q=>q.textContent==i)?.focus();};L2.push(b);}
 g.replaceChildren(...L2);$('pm').disabled=cm.getTime()<=today;$('nmo').disabled=plus(cm.getTime(),31)>LAST;
 $('gn').textContent=guests;$('gm').disabled=guests<=1;$('gp').disabled=guests>=4;
 [...$('exs').children].forEach((l,i)=>{l.querySelector('input').checked=ext[i];l.querySelector('b').textContent=x.ex[i];l.querySelector('small').textContent=`${kr(EX[i])} ${x.exu[i]}`;});
 const ok=okv(v);$('ct').textContent=ok?kr(sumv(v)):v.pers<guests?x.small(v):x.full;$('ctn').textContent=ok?x.total(nights,guests):'';}
const shift=n=>{cm=new Date(cm.getFullYear(),cm.getMonth()+n,1,12);cal();};
$('pm').onclick=()=>shift(-1);$('nmo').onclick=()=>shift(1);$('gm').onclick=()=>{guests=Math.max(1,guests-1);ui();};$('gp').onclick=()=>{guests=Math.min(4,guests+1);ui();};
[...$('exs').children].forEach((l,i)=>l.querySelector('input').onchange=e=>{ext[i]=e.target.checked;ui();});
$('plan').onclick=()=>{endTour();cm=null;picking=false;$('cal').showModal();cal();};$('cok').onclick=()=>{picking=false;$('cal').close();ui();};$('cx').onclick=()=>$('cok').onclick();
$('cta').onclick=()=>{endTour();const v=VIL[sel],x=t();if(v.pers<guests){let b=VIL.findIndex(w=>okv(w));if(b<0)b=VIL.findIndex(w=>w.pers>=guests);return pick(b);}if(!free(v,start,nights)){start=nextFree(v,start,nights);return ui();}
 $('dh').textContent=x.dh;const R1=[[x.rows[0],`${v.no} · ${v.n}`],[x.rows[1],dt(start,1)],[x.rows[2],dt(plus(start,nights),1)],[x.rows[3],guests],[x.rows[4],kr(v.pr*nights)],...EX.flatMap((_,i)=>ext[i]?[[x.ex[i],kr(exP(i))]]:[]),[x.sum,kr(sumv(v))]];
 $('dd').replaceChildren(...R1.flatMap(([a,b])=>{const m=document.createElement('dt'),n=document.createElement('dd');m.textContent=a;n.textContent=b;return[m,n];}));$('dlg').showModal();};
$('si').onclick=()=>{endTour();aaben=true;slank();$('fold').focus();};$('fold').onclick=()=>{aaben=false;slank();$('si').focus();};$('sb').onclick=()=>okv(VIL[sel])?$('cta').onclick():$('plan').onclick();$('spr').onclick=()=>pick(sel-1);$('sne').onclick=()=>pick(sel+1);$('op').onclick=()=>go(0);
$('dx').onclick=()=>$('dlg').close();for(const d of['dlg','cal'])$(d).addEventListener('click',e=>{if(e.target===$(d))d==='cal'?$('cok').onclick():$(d).close();});

/* ---------- automatisk rundtur ---------- */
let tour=null;const STEPS=[[0,0,5.5],[1,0,6],[2,0,5.5],[3,0,6],[4,1,7],[5,0,8],[-1,1,7],[1,2,7],[0,1,5.5]];
function startTour(){if(intro<1)intro=1;tour={i:-1,t:0};document.body.classList.add('tour');auto=true;}
function endTour(){if(!tour)return;tour=null;document.body.classList.remove('tour');$('cap').textContent='';auto=false;}
function tourStep(dt){if(!tour)return;if((tour.t-=dt)<=0){tour.i++;const s=STEPS[tour.i];if(!s){endTour();return;}tour.t=s[2];go(s[0],true);auto=true;if(mode!==s[1])setMode(s[1]);const c=t().cap;$('cap').textContent=c[tour.i]||'';}
 if(pT!==0&&Math.abs(pT-p)<.05)lxT+=dt*(pT===5?-.03:.022);}
$('play').onclick=()=>tour?endTour():startTour();$('stop').onclick=endTour;

/* ---------- havlyd, lavet i browseren ---------- */
let AC=null,snd=false;
function sound(on){snd=on;if(on&&!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*9,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l=(l+.022*(Math.random()*2-1))/1.022;d[i]=l*3.2;}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k);}}
  const out=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;out.gain.value=0;lp.connect(out).connect(AC.destination);
  [[1,.11,.32],[.72,.073,.4]].forEach(([r,f,g])=>{const s=AC.createBufferSource(),v=AC.createGain(),o=AC.createOscillator(),og=AC.createGain();s.buffer=b;s.loop=true;s.loopEnd=(n-4000)/AC.sampleRate;s.playbackRate.value=r;v.gain.value=g;o.frequency.value=f;og.gain.value=g*.7;o.connect(og).connect(v.gain);s.connect(v).connect(lp);s.start(0,r*3);o.start();});
  AC._o=out;AC._f=lp;}
 if(AC){AC.resume();AC._o.gain.setTargetAtTime(on?.8:0,AC.currentTime,.5);wet(_un);}for(const i of['snd','snd2'])$(i).setAttribute('aria-pressed',on);}
/* fugle om dagen, fårekyllinger om natten, og bålet der knitrer på stranden */
function pip(f0,f1,l,v,type){const c=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,c);o.frequency.exponentialRampToValueAtTime(f1,c+l);g.gain.setValueAtTime(0,c);g.gain.linearRampToValueAtTime(v,c+l*.2);g.gain.exponentialRampToValueAtTime(.0001,c+l);o.connect(g).connect(AC._o);o.start(c);o.stop(c+l+.02);}
setInterval(()=>{if(!snd||!AC||document.hidden||_un||AC.state!=='running')return;const s=Math.round(pT),land=s<=0||VIL[sel].k==='s',n=land?1:.32,r=Math.random();if(mode===0&&r<.34*n+.05){const f=2300+Math.random()*2200,k=2+(Math.random()*4|0);for(let i=0;i<k;i++)setTimeout(()=>snd&&pip(f*(1+.12*Math.random()),f*(.72+.7*Math.random()),.07+Math.random()*.08,.020*n),i*(95+Math.random()*70));}
 if(mode===2&&land)for(let i=0;i<4;i++)setTimeout(()=>snd&&pip(4300,4250,.045,.010,'triangle'),i*62);if(s===-1&&mode>0)for(let i=0;i<3;i++)if(Math.random()<.7)setTimeout(()=>snd&&pip(900+Math.random()*2600,120,.018,.05,'square'),Math.random()*620);},680);
wet=u=>{if(AC)AC._f.frequency.setTargetAtTime(u?260:2400,AC.currentTime,.15);};
document.addEventListener('visibilitychange',()=>{if(AC&&snd)document.hidden?AC.suspend():AC.resume();});
$('snd').onclick=$('snd2').onclick=()=>sound(!snd);

/* ---------- menu, sprog, jeres navn, delelink ---------- */
let brand=(Q.get('n')||'').slice(0,24);
const menu=o=>{$('menu').hidden=!o;$('mb').setAttribute('aria-expanded',o);};$('mb').onclick=e=>{e.stopPropagation();menu($('menu').hidden);};
document.addEventListener('pointerdown',e=>{if(!$('menu').hidden&&!$('menu').contains(e.target)&&!$('mb').contains(e.target))menu(false);});$('menu').addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);$('mb').focus();}});
const name=()=>{$('logo').textContent=brand||'Solvig';$('logo').dir='auto';};
$('bn').value=brand;$('bn').oninput=e=>{brand=e.target.value.trim().slice(0,24);name();};
function url(){const q=new URLSearchParams({v:sel+1,s:Math.round(pT),m:mode,d:iso(start),k:nights,g:guests,e:ext.reduce((a,b,i)=>a+(b?1<<i:0),0),l:L});if(brand)q.set('n',brand);return location.origin+location.pathname+'#'+q;}
$('share').onclick=async()=>{const u=url();history.replaceState(null,'',u);try{await navigator.clipboard.writeText(u);$('share').textContent=t().copied;}catch(e){prompt(t().share,u);}setTimeout(()=>$('share').textContent=t().share,2200);};
function lang(){const x=t();document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=x[e.dataset.t]);for(const b of $('lang').children)b.setAttribute('aria-pressed',b.dataset.l===L);hint();
 $('rail').setAttribute('aria-label',x.rail);$('rail').replaceChildren(...x.stages.map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=()=>go(STOP[i]);return b;}));
 for(const[i,k]of[['prev','prev'],['next','nxt'],['gm','less'],['gp','more'],['dx','close'],['cx','close'],['pm','pm'],['nmo','nm'],['mb','menu'],['spr','prev'],['sne','nxt'],['si','mere'],['fold','fold'],['snd2','snd'],['pkx','close']])$(i).setAttribute('aria-label',x[k]);$('pkb').setAttribute('aria-label',x.pk[0]);$('pkb').title=x.pk[0];$('pkh').textContent=x.pk[1];$('pkl').firstChild.textContent=x.pk[2];$('pkt').placeholder=x.pk[3];$('pkd').textContent=x.pk[4];$('pkg').textContent=x.pk[5];$('pkn').textContent=x.pk[7];$('pkc').alt=x.pk[1];$('stn').textContent=x.strand[0];$('std').textContent=x.strand[1];$('op').textContent=x.strand[2];barPin.textContent=x.strand[0];name();rail();ui();}
for(const b of $('lang').children)b.onclick=()=>{L=b.dataset.l;try{localStorage.setItem('solvig-lang',L);}catch(e){}lang();};
$('prev').onclick=()=>pick(sel-1);$('next').onclick=()=>pick(sel+1);for(const b of $('tod').children)b.onclick=()=>{endTour();setMode(+b.dataset.m);};
/* start fra delelink */
{const n=(k,a,b)=>{const q=parseInt(Q.get(k),10);return q>=a&&q<=b?q:null;},v=n('v',1,VIL.length),d=Q.get('d');if(v)sel=prevSel=v-1;const g=n('g',1,4),k=n('k',1,28);if(g)guests=g;const e=n('e',0,7);if(e!==null)ext=ext.map((_,i)=>!!(e>>i&1));if(k)nights=k;if(/^\d{4}-\d\d-\d\d$/.test(d||'')){const q=mid(d);if(q>today&&q<LAST)start=q;}else if(!free(VIL[sel],start,nights))start=nextFree(VIL[sel],start,nights);
 const st=n('s',-1,5),m=n('m',0,2);if(st){p=pT=st;intro=1;auto=false;}if(m)setTimeout(()=>setMode(m),0);}

/* ---------- villaen tæt på: den fine udgave afløser den enkle, når den er hentet ---------- */
const FINE={},NUL=new THREE.Matrix4().makeScale(0,0,0);let fin=null;
const enkel=(v,vis)=>{vis?vm.compose(V(v.x,v.y,v.z),v.q,V(1,1,1)):vm.copy(NUL);for(const m of ENKEL[v.k]){m.setMatrixAt(v.nr,vm);m.instanceMatrix.needsUpdate=true;}};
function hentFin(k){if(!FV||FINE[k]!==undefined)return;FINE[k]=null;FV.hent(k,cam,scene,kuT).then(g=>{if(k===VIL[sel].k)blid();FINE[k]=g;nyt=true;}).catch(()=>{setTimeout(()=>{FINE[k]===null&&delete FINE[k];},15000);});}
/* spejlinger i værelset: rummet fotograferes i seks retninger, én pr. billede */
const kuT=new THREE.WebGLCubeRenderTarget(256,{type:THREE.HalfFloatType}),kuK=new THREE.CubeCamera(.05,5000,kuT);kuK.coordinateSystem=R.coordinateSystem;kuK.updateCoordinateSystem();let sj=0,rumRT=null;
function sonde(){if(!fin||p<1.05||_un||mT<1||swT<1||Math.abs(drej-envDrej)>.02)return;const k=fin.no+':'+mode;if(sondeK===k)return;const U2=FV.UV,b=U2.uBox.value,med=new Set([FINE[fin.k],sky,sea,...GRUND]),vis=scene.children.filter(o=>!o.isLight&&!med.has(o)).map(o=>[o,o.visible]);
 for(const q of vis)q[0].visible=false;U2.uBox.value=0;kuK.position.copy(fin.w(V(0,1.5,-3.2)));kuK.updateMatrixWorld(true);const nu=R.shadowMap.needsUpdate;R.shadowMap.needsUpdate=false;R.setRenderTarget(kuT,sj);R.clear();R.render(scene,kuK.children[sj]);R.setRenderTarget(null);R.shadowMap.needsUpdate=nu;for(const q of vis)q[0].visible=q[1];U2.uBox.value=b;
 if(++sj===6){sj=0;const e=pm.fromCubemap(kuT.texture);rumRT&&rumRT.dispose();rumRT=e;rumE=e.texture;sondeK=k;FV.omgivelser(rumE,scene.environment,inde);}}
/* den fine villa toner ind over den enkle, hvis man allerede står der */
let slet=0;function blid(alt){if(still||!alt&&(p<.3||!nytB))return;const f=$('blid');f.width=cv.width;f.height=cv.height;R.render(scene,cam);try{f.getContext('2d').drawImage(cv,0,0);}catch(e){return;}f.style.transition='none';f.style.opacity=1;void f.offsetWidth;f.style.transition='opacity .8s ease';f.style.opacity=0;clearTimeout(slet);slet=setTimeout(()=>{f.width=f.height=1;},1000);}
let inde=false,nytB=false;const lp=V(),ld=V();
function fineVilla(dt){if(!FV)return;const v=p>.12?VIL[swT<.5?prevSel:sel]:null;if(pT>0||p>.12)hentFin(VIL[sel].k);
 const g=v&&FINE[v.k];if(g?fin!==v:fin){if(fin){enkel(fin,true);FINE[fin.k].visible=false;}fin=null;sj=0;if(g){fin=v;enkel(v,false);g.position.set(v.x,v.y,v.z);g.rotation.y=v.ry;g.visible=true;g.updateMatrixWorld(true);const W=v.k==='h'?5.4:4.6,q=FV.UV;q.uYaw.value.set(Math.cos(v.ry),Math.sin(v.ry));q.uB0.value.set(-W+.18,0,-6.82);q.uB1.value.set(W-.18,3.4,0);q.uVand.value=v.k==='s'?-99:-v.y;}shKey='';shadowFor(true);sondeK='';}
 const q=FV.UV,u=_un;q.uT.value=T0;q.uSky.value.copy(cur.vs);q.uSun.value.copy(cur.va);q.uSunB.value.copy(cur.vb);q.uLamp.value.copy(cur.vl);q.uTaend.value=cur.vo;q.uKaus.value.copy(cur.vk).multiplyScalar(fin&&fin.k!=='s'?1:0);
 if(u){q.uSky.value.multiply(ld.set(.30,.72,.80));q.uSun.value.multiply(ld.set(.3,.62,.66));q.uSunB.value.multiply(ld.set(.3,.5,.5));q.uKaus.value.multiplyScalar(1.6);}
 let o=1,i=false;if(fin&&!u){lp.copy(cam.position).sub(fin).applyAxisAngle(UP,-fin.ry);cam.getWorldDirection(ld).applyAxisAngle(UP,-fin.ry);const W=fin.k==='h'?5.4:4.6;i=lp.z<0&&lp.z>-7&&Math.abs(lp.x)<W&&lp.y<4;if(i||(Math.abs(lp.x)<W&&lp.z<2&&lp.z>=0&&ld.z<-.3&&lp.y<3))o=cur.oj;}const lu=o!==1||i?cur.lu:mix(1,cur.lu,.22);
 q.uBox.value=rumE&&fin?1:0;if(i!==inde){inde=i;FV.omgivelser(rumE,scene.environment,inde);}
 {const k=still?1:1-Math.exp(-dt*2.2);oje+=(o-oje)*k;lukke+=(lu-lukke)*k;q.uInd.value=lukke;}R.toneMappingExposure=cur.ex*oje;sonde();}

/* ---------- løkke ---------- */
let nyt=false;
function resize(){nyt=true;const w=innerWidth,h=innerHeight;R.setPixelRatio(PR);R.setSize(w,h,false);cam.aspect=w/h;
 udsnit(sm(0,1,Math.abs(p)));}
addEventListener('resize',resize);
/* ---------- postkortet: et billede af det, man ser nu, med en hilsen (ferie-kort.js) ---------- */
function snap(w,h){const f=cam.fov,a=cam.aspect,hf=2*Math.atan(Math.tan(f*Math.PI/360)*a)*(a<1?1.5:.9);/* større først, så kanterne bliver bløde */const s=coarse?1.6:2,b=Math.round(w*s),k=Math.round(h*s);R.setPixelRatio(1);R.setSize(b,k,false);cam.clearViewOffset();cam.aspect=w/h;cam.fov=Math.min(64,Math.max(24,2*Math.atan(Math.tan(Math.min(hf,1.9)/2)*h/w)*180/Math.PI));cam.updateProjectionMatrix();cam.updateMatrixWorld();R.render(scene,cam);const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(cv,0,0,b,k,0,0,w,h);cam.fov=f;resize();R.render(scene,cam);return c;}
/* billedet vises som et rigtigt billede, så man også kan holde fingeren på det og gemme det */
let pkF=null,pkM=null,pkT=0;const pkK=document.createElement('canvas');const pkTegn=async()=>{if(!pkF)return;pkM=pkM||await import('/cases/ferie-kort.js?v=1');const d=new Date(),x={pk:t().pk,by:t().by,dato:[d.toLocaleDateString(L==='da'?'da-DK':'en-GB',{day:'numeric',month:'short'}).replace('.','').toUpperCase(),String(d.getFullYear())]};await pkM.tegn(pkK,pkF,$('pkt').value,x,L);$('pkc').src=pkK.toDataURL('image/jpeg',.88);};
$('pkb').onclick=()=>{endTour();try{pkF=snap(1112,952);}catch(e){return;}$('pk').showModal();pkTegn();};$('pkx').onclick=()=>$('pk').close();$('pkt').oninput=()=>{clearTimeout(pkT);pkT=setTimeout(pkTegn,160);};
/* filen laves af billedet, der allerede er vist, så der kan deles med det samme, man trykker */
const pkFil=()=>{const r=atob($('pkc').src.split(',')[1]),b=new Uint8Array(r.length);for(let i=0;i<r.length;i++)b[i]=r.charCodeAt(i);return new File([b],'postkort-solvig.jpg',{type:'image/jpeg'});},pkGem=f=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
$('pkg').onclick=()=>pkGem(pkFil());$('pkd').onclick=async()=>{const f=pkFil();if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return;}catch(e){if(e&&e.name==='AbortError')return;}}pkGem(f);};
const tv=V();function pins(){if(pT!==0&&Math.abs(p)>.3)return;cam.updateMatrixWorld();const w=innerWidth,h=innerHeight;VIL.forEach((v,i)=>{tv.set(v.x,v.y+8,v.z).project(cam);PIN[i].style.transform=`translate(${(tv.x+1)/2*w}px,${(1-tv.y)/2*h}px) translate(-50%,-100%)`;PIN[i].style.display=tv.z<1?'':'none';});
 tv.set(BAR.x,BAR.y+9,BAR.z).project(cam);barPin.style.transform=`translate(${(tv.x+1)/2*w}px,${(1-tv.y)/2*h}px) translate(-50%,-100%)`;}
let last=0,T0=0;
const skarp=waslaSkarp(R,{max:PRMAX,min:.7,klar:()=>!!window.SOLVIG_OK,fejl:fejl3d,set:v=>{PR=v;resize();}});
function step(dt,skip){if(!still)T0+=dt;U.uT.value=T0;M.pool.normalMap.offset.set(0,0);if(intro<1)intro=Math.min(1,intro+dt/5);if(auto&&pT===0)az+=dt*.022;tourStep(dt);if(mT<1){mT=Math.min(1,mT+dt/1.6);lerpMode(sm(0,1,mT));}camera(dt);solFoelg();life(dt);fineVilla(dt);pins();if(!skip)R.render(scene,cam);}
let halv=false,sidst=performance.now()+6000;['pointerdown','pointermove','wheel','keydown','touchmove'].forEach(k=>addEventListener(k,()=>{sidst=performance.now();},{passive:true}));
function frame(n){requestAnimationFrame(frame);if(document.hidden){last=0;return;}
 /* i ro: hvert andet billede (under vandet er der altid liv). Alt bevæger sig stadig, men telefonen bliver ikke varm */
 const rolig=!_un&&n-sidst>2500&&Math.abs(p-pT)<.001&&mT>=1;if(rolig&&!nyt&&(halv=!halv))return;
 const d=last?Math.min((n-last)/1000,.1):.016;last=n;skarp(d,!rolig);nyt=false;step(d);}
pT0=0;await pause();applyLight();env();pT0=0;await pause();resize();lang();lights();deep();shadowFor(true);
window.SOLVIG={H,cam,gang:()=>GA,fine:()=>FINE,strand:()=>ST,folk:()=>FO,BAR,hav:()=>!!HAV,havG:()=>HAV&&HAV.g,tour:()=>startTour(),tick:n=>{for(let i=0;i<n;i++)step(.05,1);step(.01);},go,pick,setMode,step,jump(s,i,m){auto=false;intro=1;if(i!=null){sel=prevSel=i;swT=1;lights();ui();}if(m!=null){setMode(m);mT=1;lerpMode(1);}pT=p=s;_un=null;GA&&GA.slip();gO.set(0,0,0);lights();lx=ly=lxT=lyT=0;shKey='';shadowFor(true);rail();step(.001);},info:()=>R.info.render,fra:(a,b,f)=>{cam.position.copy(a);cam.lookAt(b);cam.fov=f;cam.clearViewOffset();cam.updateProjectionMatrix();cam.updateMatrixWorld();FO&&FO.liv(T0,.05,cur.ni);R.shadowMap.needsUpdate=true;R.render(scene,cam);},fin:()=>fin&&fin.no,sonde:()=>sondeK,kig:(a,b)=>{lx=lxT=a;ly=lyT=b;},get p(){return p}};
/* havet, gæsterne og huset indefra kommer senere. Deres skygger skal være klar nu, ellers står de bagerst i køen, og siden står stille imens */
const KAST=(()=>{const g=new THREE.BoxGeometry(),a=new THREE.MeshBasicMaterial(),b=new THREE.MeshBasicMaterial({map:new THREE.Texture()}),i=new THREE.InstancedMesh(g,a,1),f=new THREE.InstancedMesh(g,a,1);f.setColorAt(0,new THREE.Color());return[new THREE.Mesh(g,a),new THREE.Mesh(g,b),i,f,new THREE.SkinnedMesh(g,a)];})();
await waslaVarm(R,scene,cam,THREE,null,KAST);step(.016);$('load').classList.add('done');
if(!window.SOLVIG_STOP)requestAnimationFrame(frame);window.SOLVIG_OK=true;
/* et materiale får nye billeder: programmet bygges først på en kopi, så siden ikke standser, når de sættes på */
function byg3(l){const f=R.getRenderTarget();R.setRenderTarget(null);try{R.compile({traverse:g=>l.forEach(o=>o.traverse(g)),traverseVisible(){}},cam,scene);}catch(e){}R.setRenderTarget(f);}
async function faerdige(ms=6000){const t=performance.now();do await new Promise(r=>setTimeout(r,40));while(performance.now()-t<ms&&R.info.programs.some(p=>!p.isReady()));}
async function nytMat(q,aendr){const k=q.clone(),l=[];k.onBeforeCompile=q.onBeforeCompile;k.customProgramCacheKey=q.customProgramCacheKey;aendr(k);scene.traverse(o=>{if(o.material===q)l.push(o);});l.forEach(o=>{o.material=k;});byg3(l);l.forEach(o=>{o.material=q;});await faerdige();aendr(q);q.needsUpdate=true;}
import('/cases/ferie-villa.js?v=3').then(m=>{m.start(R,tN,still);FV=m;if(m.del)for(const[a,b,f,n]of[['thatch','straa',2.1,1.1],['deck','terrasse',1.7/1.96,.7],['wall','panel',1.6/1.3,.6],['dark','planke',1,.35]])m.del(b,f).then(async([t,k])=>{await nytMat(M[a],q=>{q.map=t;q.normalMap=k;q.normalScale=new THREE.Vector2(n,n);});if(a==='wall')TON.wall.setRGB(.74,.53,.35);if(a==='deck')TON.deck.setRGB(.92,.83,.72);if(a==='dark')TON.dark.setRGB(.98,.84,.66);applyLight();nyt=true;}).catch(()=>{});m.omgivelser(null,scene.environment,false);for(const o of [sky,sea,...GRUND])m.forMaal(()=>R.compileAsync(o,cam,scene),kuT);nytB=true;if(!(navigator.connection&&navigator.connection.saveData)||pT>0)hentFin(VIL[sel].k);}).catch(()=>{});
import('/cases/ferie-strand.js?v=2').then(async m=>{const s=m.strand({scene,H,coast,M,S,U,vaerk,aare,taglag,hull,BAR,coarse,skaer:glow.material});s.vis(false);byg3(s.G);await faerdige();ST=s;ST.vis(!_un);ST.liv(T0,cur.ni);shKey='';shadowFor(true);nyt=true;
 /* gæsterne kommer til sidst */
 if(navigator.connection&&navigator.connection.saveData)return;return import('/cases/ferie-folk.js?v=1').then(m=>m.folk({scene,R,cam,H,BAR,ST,S,coarse,still})).then(f=>{FO=f;FO.vis(!_un);shKey='';shadowFor(true);nyt=true;});}).catch(e=>{console.warn('stranden kunne ikke hentes',e&&e.message);});
import('/cases/ferie-gang.js?v=1').then(m=>m.gang({scene,cam,H,BAR,kan:gaaSted,sprog:()=>L,klar:kigMod,rolig:()=>!!tour||$('cal').open||$('dlg').open,still,gor:n=>n==='stige'?go(5):n==='trin'?go(-1):n==='baal'?setMode(1):0,aabnet:n=>{if(n==='glas'&&HAV)HAV.O.t=0;}})).then(g=>{GA=g;hint();}).catch(e=>{console.warn('gang kunne ikke hentes',e&&e.message);});
import('/cases/ferie-hav.js?v=1').then(m=>m.hav({R,U,tN,tSand,H,coarse,still,pause})).then(async h=>{h.stil(VIL[sel],dive(VIL[sel]),kig5(VIL[sel]));await h.varm(cam,scene).catch(()=>{});scene.add(h.g,h.O);HAV=h;_un=null;}).catch(e=>{console.warn('havet kunne ikke hentes',e&&e.message);});
