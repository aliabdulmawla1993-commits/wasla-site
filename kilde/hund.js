// Hunden: hoved, oerer, hale, poter og de fem hvalpe
const PELS=[{p:'#8a5230',o:'#5f3419',t:'#e0a468'},{p:'#cb7a40',o:'#9c5426',t:'#f6cd9a'},{p:'#e8bd8b',o:'#c08c55',t:'#fff0d6'},{p:'#a5663f',o:'#74401f',t:'#eeb987'},{p:'#f3dcbc',o:'#d3aa78',t:'#fff8ea'}];
const spejl=(f)=>{const p=new Path2D();f(p,1);f(p,-1);return p};
const HP={ // alle maal i hovedets egne enheder, midten er x=0, oejnene ligger omkring y=0
 kranie:(()=>{const p=new Path2D('M0,-232 C118,-232 190,-152 190,-44 C190,58 128,104 112,186 C100,284 84,352 0,358 C-84,352 -100,284 -112,186 C-128,104 -190,58 -190,-44 C-190,-152 -118,-232 0,-232Z');return p})(),
 snude:new Path2D('M0,26 C38,26 48,92 66,148 C96,224 98,346 0,352 C-98,346 -96,224 -66,148 C-48,92 -38,26 0,26Z'),
 oere:new Path2D('M-34,-26 C34,-62 92,6 108,130 C124,262 84,352 18,350 C-58,346 -74,206 -66,104 C-62,42 -60,-6 -34,-26Z'),
 tunge:new Path2D('M-34,-10 L34,-10 C40,40 44,92 0,112 C-44,92 -40,40 -34,-10Z')};
function lavHoved(pal){ const Z=1, o={}; const S=(w,h,ox,oy,f)=>{const c=laer(w,h,x=>{x.translate(ox,oy);f(x)});c.ox=ox;c.oy=oy;return c};
 o.kranie=S(460,660,230,262,x=>{ filt(x,HP.kranie,pal.p,{sting:ton(pal.p,.38)}); filt(x,HP.snude,pal.t,{skygge:3,blur:7,sting:ton(pal.t,-.26),ind:11,tyk:4,dash:[12,10]}); for(const s of[-1,1]){ const e=new Path2D(); e.ellipse(s*78,-92,31,20,-s*.34,0,TAU); filt(x,e,pal.t,{skygge:2,blur:4,sting:null}); } });
 o.oere=S(260,470,96,76,x=>filt(x,HP.oere,pal.o,{sting:ton(pal.o,.42)}));
 o.naese=S(190,140,95,62,x=>{ const n=new Path2D('M0,-38 C52,-40 72,-14 58,14 C44,42 18,46 0,46 C-18,46 -44,42 -58,14 C-72,-14 -52,-40 0,-38Z'); filt(x,n,'#2a1b1f',{sting:null,skygge:4,blur:8,fib:.35}); x.save(); x.clip(n); x.strokeStyle='rgba(255,255,255,.10)'; x.lineWidth=2; for(let k=-70;k<70;k+=6){ x.beginPath(); x.moveTo(k,-50); x.lineTo(k+5,60); x.stroke(); } x.fillStyle='rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-20,-18,18,8,-.25,0,TAU); x.fill(); x.restore(); });
 o.tunge=S(120,160,60,28,x=>{ filt(x,HP.tunge,'#f0768a',{sting:null,skygge:3,blur:6}); x.strokeStyle='rgba(150,20,50,.45)'; x.lineWidth=4; x.lineCap='round'; x.beginPath(); x.moveTo(0,4); x.lineTo(0,62); x.stroke(); });
 o.pal=pal; return o; }
const saet=(x,c,dx=0,dy=0)=>x.drawImage(c,dx-c.ox,dy-c.oy);
/** hoved(x, dele, {kig:[x,y], luk:0-1, gab:0-1, oeV, oeH, tunge, glad}) med midten mellem oejnene i 0,0 */
function hoved(x,d,q={}){ const pal=d.pal, gab=q.gab||0, kig=q.kig||[0,0]; saet(x,d.kranie);
 // oejne
 for(const s of[-1,1]){ x.save(); x.translate(s*80,-22); x.save(); x.shadowColor='rgba(40,16,4,.4)'; x.shadowBlur=7; x.shadowOffsetY=3; x.fillStyle='#fffdf8'; x.beginPath(); x.ellipse(0,0,45,49,0,0,TAU); x.fill(); x.restore(); x.save(); x.beginPath(); x.ellipse(0,0,45,49,0,0,TAU); x.clip(); x.fillStyle='#241519'; x.beginPath(); x.arc(kig[0]*15-s*5,kig[1]*16+4,31,0,TAU); x.fill(); x.fillStyle='#fff'; x.beginPath(); x.arc(kig[0]*15-s*5-10,kig[1]*16-8,10.5,0,TAU); x.fill(); x.beginPath(); x.arc(kig[0]*15-s*5+12,kig[1]*16+14,5,0,TAU); x.fill();
  const l=kl(q.luk||0); if(l>.01){ x.fillStyle=ton(pal.p,-.10); x.beginPath(); x.rect(-60,-60,120,(l*1.02)*110); x.fill(); x.strokeStyle=ton(pal.p,-.5); x.lineWidth=7; x.beginPath(); x.moveTo(-60,-60+l*112); x.quadraticCurveTo(0,-60+l*112+14*l,60,-60+l*112); x.stroke(); } x.restore(); x.restore(); }
 // mund
 const my=262; if(gab>.02){ x.save(); x.translate(0,my+18); x.scale(1,gab); x.fillStyle='#5b1622'; x.beginPath(); x.moveTo(-64,0); x.bezierCurveTo(-58,92,58,92,64,0); x.bezierCurveTo(30,12,-30,12,-64,0); x.fill(); x.fillStyle='#f0768a'; x.beginPath(); x.ellipse(0,58,34,22,0,0,TAU); x.fill(); x.restore(); }
 else if(q.tunge!==0){ x.save(); x.translate(q.tx||8,my+30); x.rotate(q.tunge||0); x.scale(.94,q.tl||1); saet(x,d.tunge); x.restore(); }
 x.strokeStyle='#3a2020'; x.lineWidth=7.5; x.lineCap='round'; x.beginPath(); x.moveTo(0,232); x.lineTo(0,my); x.moveTo(-64,my+2); x.quadraticCurveTo(-36,my+34,0,my); x.quadraticCurveTo(36,my+34,64,my+2); x.stroke();
 saet(x,d.naese,0,206);
 // oerer
 for(const s of[1,-1]){ x.save(); x.scale(s,1); x.translate(150,-132); x.rotate(-(s>0?(q.oeH??.10):(q.oeV??.10))); saet(x,d.oere); x.restore(); } }
/** en siddende hvalp, 0,0 er gulvet midt under den. Hoejde ca. 590 */
const KROP=new Path2D('M-98,-300 C-64,-336 64,-336 98,-300 C150,-206 168,-92 150,-26 C96,8 -96,8 -150,-26 C-168,-92 -150,-206 -98,-300Z');
function lavHvalp(i,bog,farve,bf){ const d={h:lavHoved(PELS[i]),pal:PELS[i],bog}; const sw=10,sh=9.2,K=34,R=38,net=tomt(R,K); stribe(net,3,2,2); stribe(net,31,2,2); skriv(net,bog,12,1,2); const t=strik(net,[farve,bf,ton2(farve,bf)],sw,sh);
 d.krop=laer(420,440,x=>{ x.translate(210,380); x.save(); x.shadowColor='rgba(10,8,50,.42)'; x.shadowBlur=18; x.shadowOffsetY=8; x.fillStyle=farve; x.fill(KROP); x.restore(); x.save(); x.clip(KROP); x.drawImage(t,-K*sw/2,-338); const g=x.createLinearGradient(-165,0,165,0); g.addColorStop(0,'rgba(10,10,60,.38)'); g.addColorStop(.25,'rgba(10,10,60,.02)'); g.addColorStop(.7,'rgba(10,10,60,.02)'); g.addColorStop(1,'rgba(10,10,60,.42)'); x.fillStyle=g; x.fillRect(-180,-360,360,400); x.restore(); });
 d.pote=laer(150,110,x=>{ x.translate(75,50); const p=new Path2D(); p.ellipse(0,0,56,35,0,0,TAU); filt(x,p,PELS[i].t,{sting:null,skygge:5,blur:10}); x.strokeStyle=ton(PELS[i].t,-.4); x.lineWidth=5; x.lineCap='round'; for(const s of[-1,1]){ x.beginPath(); x.moveTo(s*17,8); x.lineTo(s*19,30); x.stroke(); } });
 d.hale=laer(260,300,x=>{ x.translate(40,260); const p=new Path2D('M-20,10 C40,10 110,-30 130,-120 C140,-170 160,-196 176,-190 C196,-180 190,-110 160,-50 C120,24 40,46 -10,44Z'); filt(x,p,PELS[i].p,{sting:ton(PELS[i].p,.38),ind:9,tyk:3.5,dash:[11,9]}); }); return d; }
const ton2=(a,b)=>{const p=rgb(a),q=rgb(b);return '#'+p.map((v,i)=>Math.round(v*.45+q[i]*.55).toString(16).padStart(2,'0')).join('')};
function hvalp(x,d,px,py,s,q={}){ x.save(); x.translate(px,py); x.rotate(q.rot||0); const k=q.klem||0; x.scale(s*(1+k*.5)*(q.vend||1),s*(1-k));
 x.save(); x.translate(128,-46); x.rotate((q.logre||0)*.38); x.drawImage(d.hale,-40,-260); x.restore();
 if(q.skygge!==0){ x.save(); x.fillStyle='rgba(8,6,50,.28)'; x.beginPath(); x.ellipse(0,2,150,20,0,0,TAU); x.fill(); x.restore(); }
 x.drawImage(d.krop,-210,-380); x.drawImage(d.pote,-62-75,-20-50); x.drawImage(d.pote,62-75,-20-50);
 x.save(); x.translate((q.hx||0),-476+(q.hy||0)); x.rotate(q.hrot||0); x.scale(.62,.62); hoved(x,d.h,{tl:.62,...q}); x.restore(); x.restore(); }
