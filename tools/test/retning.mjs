import fs from 'fs';import {b,w,kam,dif,three,P,kun} from './retning-faelles.mjs';
const klik=(g,re)=>g.evaluate(r=>{const x=[...document.querySelectorAll('button,a')].find(x=>new RegExp(r).test(x.textContent.trim())&&x.offsetParent);x&&x.click();return !!x},re);
const saede=async g=>{/* tryk på en ledig stol i 3D, som en gæst gør */for(const [fx,fy] of [[.5,.62],[.45,.66],[.55,.58],[.4,.6],[.6,.66],[.5,.7]]){const r=await g.evaluate(()=>{const c=[...document.querySelectorAll('canvas')].map(c=>c.getBoundingClientRect()).filter(r=>r.width>200)[0];return[c.left,Math.max(0,c.top),c.width,Math.min(innerHeight,c.height)]});const a=await kam(g);await g.touchscreen.tap(r[0]+r[2]*fx,r[1]+r[3]*fy).catch(()=>g.mouse.click(r[0]+r[2]*fx,r[1]+r[3]*fy));await w(g,6000);const q=await kam(g);if(Math.hypot(q.p[0]-a.p[0],q.p[1]-a.p[1],q.p[2]-a.p[2])>4)return}console.log('intet sæde fundet')};
const S={
 butik:{u:'/cases/butik-3d.html',hjul:'frem',knib:'frem'},
 legetoej:{u:'/cases/legetoej-3d.html',hjul:'frem',knib:'frem'},
 bio:{u:'/cases/bio.html',taster:0,hjul:'zoom',knib:'zoom',ind:async g=>{await saede(g)}},
 stadion:{u:'/cases/stadion.html',taster:0,hjul:'zoom',knib:'zoom',ind:async g=>{await klik(g,'^Din plads')}},
 taarn:{u:'/cases/bolig-3d.html#e=5&b=5-tv&r=stue',hjul:'zoom',knib:'zoom'},
 villa:{u:'/cases/ferie-3d.html',taster:0,hjul:0,knib:0,ind:async g=>{await klik(g,'^Værelse');await w(g,12000)}},
 maalfast:{u:'/cases/indret-3d.html',taster:0,hjul:'zoom',knib:'zoom',ind:async g=>{await g.mouse.click(700,300);await w(g,1500);await klik(g,'^I rummet');await w(g,3000)}},
 bolig:{u:'/boliger/boegevej/',taster:1,hjul:0,knib:0,ind:async g=>{await klik(g,'^Start 3D');await w(g,12000);await klik(g,'^Stue og køkken');await w(g,9000)}},
 park:{u:'/cases/feriepark-3d.html#hytte=12',hjul:'frem',knib:0,ind:async g=>{await g.evaluate(()=>window.__klar&&window.__klar.gaaUd&&window.__klar.gaaUd('fac'));await w(g,9000)}},
};
let fejl=0,ok=0;const T=(n,navn,x,v)=>{x?ok++:fejl++;console.log((x?'ok  ':'FEJL')+' '+n.padEnd(9)+navn.padEnd(34)+JSON.stringify(v))};
for(const n of (kun?kun.split(','):Object.keys(S)))for(const fing of [0,1]){const s=S[n],vp=fing?{width:390,height:780}:{width:1100,height:700},c=await b.newContext({viewport:vp,hasTouch:!!fing,isMobile:!!fing,deviceScaleFactor:1,reducedMotion:n==='villa'?'reduce':'no-preference'}),g=await c.newPage(),m=n+(fing?'/tlf':'/pc');
 g.on('pageerror',e=>T(m,'fejl på siden',false,e.message.slice(0,100)));
 try{await g.route(/three160\.js/,r=>r.fulfill({contentType:'text/javascript',body:three}));const t170=fs.readFileSync(''+(process.argv[2]||'.')+'/cases/feriepark/three.module.min.js','utf8').replace('this.render=function(t,e){if(void 0!==e','this.render=function(t,e){if(e&&e.isPerspectiveCamera&&t.children.length>2)globalThis.__K=e;if(void 0!==e');await g.route(/feriepark\/three/,r=>r.fulfill({contentType:'text/javascript',body:t170}));await g.goto(`http://localhost:${P}${s.u}`);await w(g,15000);if(s.ind)await s.ind(g);await w(g,2500);
 const cd=await c.newCDPSession(g),bx=await g.evaluate(()=>{const c=[...document.querySelectorAll('canvas')].map(c=>c.getBoundingClientRect()).filter(r=>r.width>200).sort((a,b)=>b.width*b.height-a.width*a.height)[0];return{x:c.left+c.width/2,y:Math.max(60,c.top)+Math.min(innerHeight-60,c.height)*.42}});const X=bx.x,Y=bx.y;
 const traek=async(dx,dy)=>{const a=await kam(g);if(fing){await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:X,y:Y}]});for(let i=1;i<=8;i++){await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:X+dx*i/8,y:Y+dy*i/8}]});await w(g,40)}await w(g,120);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else{await g.mouse.move(X,Y);await g.mouse.down();for(let i=1;i<=8;i++){await g.mouse.move(X+dx*i/8,Y+dy*i/8);await w(g,40)}await w(g,120);await g.mouse.up()}await w(g,1500);return dif(a,await kam(g))};
 let d=await traek(100,0);T(m,'træk højre = kig til højre',d.drej>1,d);d=await traek(-100,0);T(m,'træk venstre = kig til venstre',d.drej<-1,d);
 d=await traek(0,-60);T(m,'træk op = kig op',d.nik>.7,d);d=await traek(0,60);T(m,'træk ned = kig ned',d.nik<-.7,d);
 if(!fing&&s.taster!==0){const t=async k=>{const a=await kam(g);await g.keyboard.down(k);await w(g,900);await g.keyboard.up(k);await w(g,900);return dif(a,await kam(g))};
  if(n==='bolig')await g.evaluate(()=>[...document.querySelectorAll('canvas')].find(c=>c.width>200).focus());
  d=await t('w');T(m,'W = frem',d.frem>.05,d);d=await t('s');T(m,'S = tilbage',d.frem<-.05,d);d=await t('d');T(m,'D = til højre',d.side>.05,d);d=await t('a');T(m,'A = til venstre',d.side<-.05,d);
  d=await t('ArrowUp');T(m,'pil op = frem',d.frem>.05,d);d=await t('ArrowDown');T(m,'pil ned = tilbage',d.frem<-.05,d);}
 if(!fing){const t=async k=>{const a=await kam(g);for(let i=0;i<4;i++){await g.keyboard.down(k);await w(g,150);await g.keyboard.up(k)}await w(g,900);return dif(a,await kam(g))};await g.evaluate(()=>{const c=[...document.querySelectorAll('canvas')].filter(c=>c.getBoundingClientRect().width>200)[0];c.focus()});
  if(n!=='maalfast'){d=await t('ArrowRight');T(m,'pil højre = kig til højre',d.drej>1,d);d=await t('ArrowLeft');T(m,'pil venstre = kig til venstre',d.drej<-1,d);}}
 if(!fing&&s.hjul){const h=async y=>{const a=await kam(g);await g.mouse.move(X,Y);for(let i=0;i<3;i++){await g.mouse.wheel(0,y);await w(g,120)}await w(g,1200);return dif(a,await kam(g))};d=await h(-100);T(m,'hjul op = tættere på',s.hjul==='frem'?d.frem>.05:d.fov<-.3,d);d=await h(100);T(m,'hjul ned = længere væk',s.hjul==='frem'?d.frem<-.05:d.fov>.3,d);}
 if(fing&&s.knib){const k=async(f,t)=>{const a=await kam(g),q=r=>[{x:X-r,y:Y,id:1},{x:X+r,y:Y,id:2}];await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:q(f)});for(let i=1;i<=8;i++){await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:q(f+(t-f)*i/8)});await w(g,40)}await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await w(g,1300);return dif(a,await kam(g))};d=await k(40,110);T(m,'spred to fingre = tættere på',s.knib==='frem'?d.frem>.05:d.fov<-.3,d);d=await k(110,40);T(m,'saml to fingre = længere væk',s.knib==='frem'?d.frem<-.05:d.fov>.3,d);}
 }catch(e){T(m,'kunne ikke måles',false,e.message.split('\n')[0].slice(0,120))}
 await g.screenshot({path:`/tmp/retning_${n}_${fing}.png`}).catch(()=>{});await c.close();}
console.log('I ORDEN',ok,'FEJL',fejl);await b.close();
