// Filmen. tegn(t) tegner billedet ved t sekunder. 18 sekunder i alt
const cv=document.getElementById('c'), X=cv.getContext('2d'); X.imageSmoothingQuality='high';
const SW=[1.8,2.6,3.3,3.9,4.42,4.87], SD=[.62,.56,.48,.42,.38,.66], BUND=5.52, ZOOM=7.25, FLOEJT=7.98, TRAEVL=8.36, LAND=8.9, QA=[9.85,11,12.15], SLUT=13.3, VOV=[17.0375,17.325], LANG=18;
const MB=10,MH=9.2,KOL=72, Y0=1062; let troeje,troejeH,troejeQ,LT,POS={},GULV,CAM,bag1,bag2,storH,HV=[],aerme,bagben,halen,haand,maal;
const RK=[1180-40]; // (ikke brugt)
function lavTroeje(){ const R=[]; const ny=(n,v=0)=>{for(let i=0;i<n;i++)R.push(new Array(KOL).fill(v))}; const T=(s,navn,f=1)=>{const r=R.length; ny(8); skriv(R,s,r,f); POS[navn||s]=r;}; const M=(m,f,luft)=>{const r=R.length; ny(MO[m].length); motiv(R,MO[m],r,f,luft);}; const zig=(f,f2)=>{const r=R.length; ny(9); for(let i=0;i<9;i++)for(let k=0;k<KOL;k++){const a=((k+i)%12+12)%12,b=((k-i)%12+12)%12; if(a<2||b<2)R[r+i][k]=f;}};
 const S=(...l)=>{for(const [n,f] of l)ny(n,f)};
 ny(13); T('VELKOMMEN'); ny(8); S([2,2]); ny(3); M('hjerte',1,5); ny(3); S([2,2]); ny(9);
 T('HJERTELIG'); ny(4); T('VELKOMMEN','V2'); ny(8); S([2,3],[1,0],[2,1],[1,0],[2,3]); ny(9);
 T('OM OS'); ny(9); S([2,2]); ny(2); M('ben',1,6); ny(2); S([2,2]); ny(9); T('MERE OM OS','MERE'); ny(9);
 { const r=R.length; ny(21,2); motiv(R,MO.stjerne,r+4,1,5); for(const q of[1,19])for(let k=0;k<KOL;k++)if(k%4<2)R[r+q][k]=0; } ny(9);
 T('VORES'); ny(4); T('HISTORIE'); ny(11); S([2,3]); for(const a of['1987','1988','1989','1990','1991','1992']){ ny(7); T(a); ny(7); S([2,a%2?2:3]); } ny(9);
 T('VORES','VO2'); ny(4); T('VÆRDIER'); ny(8); zig(2); ny(8); T('VEJRET'); ny(4); T('I DAG'); ny(9); S([2,3]); ny(3); M('pote',1,6); ny(3); S([2,3]); ny(9);
 T('DU ER'); ny(4); T('GÆST NR.'); ny(4); T('42','GNR',2); ny(9); S([2,2],[1,0],[2,1],[1,0],[2,2]); ny(9); T('NYT FRA'); ny(4); T('2019'); ny(9); zig(3); ny(9); T('NÆSTEN'); ny(4); T('FREMME'); ny(12); S([3,2]); ny(6);
 for(let r=0;r<R.length;r++)for(const s of[0,1]){ } LT=R.length*MH;
 const ren=strik(R,[F.blaa,F.creme,F.abr,F.sky],MB,MH); troeje=laer(KOL*MB,LT,x=>{ x.drawImage(ren,0,0); const g=x.createLinearGradient(0,0,KOL*MB,0); g.addColorStop(0,'rgba(8,8,70,.62)'); g.addColorStop(.10,'rgba(8,8,70,.24)'); g.addColorStop(.28,'rgba(8,8,70,0)'); g.addColorStop(.42,'rgba(255,255,255,.07)'); g.addColorStop(.62,'rgba(8,8,70,0)'); g.addColorStop(.88,'rgba(8,8,70,.28)'); g.addColorStop(1,'rgba(8,8,70,.68)'); x.fillStyle=g; x.fillRect(0,0,KOL*MB,LT); });
 troejeH=laer(KOL*MB/2,LT/2,x=>x.drawImage(troeje,0,0,KOL*MB/2,LT/2)); troejeQ=laer(KOL*MB/4,LT/4,x=>x.drawImage(troejeH,0,0,KOL*MB/4,LT/4)); }
function lavBag(farve){ return laer(W,H,x=>{ x.fillStyle=farve; x.fillRect(0,0,W,H); x.fillStyle=x.createPattern(FIB,'repeat'); x.globalAlpha=.9; x.fillRect(0,0,W,H); }); }
function lavRest(){ const pal=PELS[0];
 aerme=laer(300,520,x=>{ x.translate(150,60); const pote=new Path2D('M-62,300 C-70,372 -58,430 0,434 C58,430 70,372 62,300Z'); filt(x,pote,pal.t,{sting:ton(pal.t,-.28),ind:10,tyk:3.5,dash:[11,9]}); x.strokeStyle=ton(pal.t,-.45); x.lineWidth=6; x.lineCap='round'; for(const s of[-1,1]){ x.beginPath(); x.moveTo(s*19,392); x.lineTo(s*20,424); x.stroke(); }
  const a=new Path2D('M-64,-20 C-76,80 -80,180 -72,262 L72,262 C80,180 76,80 60,-30 C30,-52 -36,-50 -64,-20Z'); x.save(); x.shadowColor='rgba(20,10,60,.45)'; x.shadowBlur=18; x.shadowOffsetY=8; x.fillStyle=F.blaa; x.fill(a); x.restore(); x.save(); x.clip(a); const n=tomt(36,18); stribe(n,20,2,2); stribe(n,24,2,1); stribe(n,28,2,2); x.drawImage(strik(n,[F.blaa,F.creme,F.abr],MB,MH),-90,-56); const g=x.createLinearGradient(-80,0,80,0); g.addColorStop(0,'rgba(8,8,70,.5)'); g.addColorStop(.35,'rgba(8,8,70,0)'); g.addColorStop(.7,'rgba(8,8,70,.05)'); g.addColorStop(1,'rgba(8,8,70,.55)'); x.fillStyle=g; x.fillRect(-90,-60,180,340); x.restore();
  x.save(); x.translate(-80,252); const m=new Path2D(); m.roundRect(0,0,160,62,16); rib(x,m,160,62,F.abr,{d:14}); x.restore(); });
 bagben=laer(820,620,x=>{ x.translate(410,40); // mave, baglaar og foedder. Toppen skjules af troejen
  for(const s of[-1,1]){ const f=new Path2D(); f.ellipse(s*178,420,128,62,s*.08,0,TAU); filt(x,f,pal.t,{sting:ton(pal.t,-.28),ind:10,tyk:4}); x.strokeStyle=ton(pal.t,-.45); x.lineWidth=6; x.lineCap='round'; for(const q of[-1,0,1]){ x.beginPath(); x.moveTo(s*178+q*34,444); x.lineTo(s*178+q*37,472); x.stroke(); } }
  const k=new Path2D('M-322,-30 C-340,120 -330,300 -250,388 C-180,430 -70,400 0,372 C70,400 180,430 250,388 C330,300 340,120 322,-30Z'); filt(x,k,pal.p,{sting:ton(pal.p,.38)}); const b=new Path2D('M-120,-30 C-150,120 -120,290 0,330 C120,290 150,120 120,-30Z'); filt(x,b,pal.t,{skygge:3,blur:8,sting:ton(pal.t,-.26),ind:11,tyk:4,dash:[12,10]}); });
 halen=laer(560,520,x=>{ x.translate(40,480); const p=new Path2D('M-30,-30 C90,-20 210,-70 268,-220 C296,-300 340,-372 376,-362 C420,-346 400,-210 330,-96 C250,26 90,60 -20,50Z'); filt(x,p,pal.p,{sting:ton(pal.p,.38),ind:12}); });
 haand=laer(420,1100,x=>{ x.translate(190,60); const hud='#e2a273', sm=ton(hud,-.30); const tom=new Path2D('M-50,300 C-130,300 -170,380 -140,450 C-118,500 -60,520 -10,500Z'); filt(x,tom,hud,{sting:sm,ind:10,tyk:3.5}); const h=new Path2D('M-52,20 C-52,-30 52,-30 52,20 L56,250 C90,232 128,244 134,276 C168,262 200,282 200,318 C226,330 232,360 222,400 C214,470 196,520 176,560 L-16,560 C-46,500 -62,440 -56,360Z'); filt(x,h,hud,{sting:sm,ind:10,tyk:3.5,skygge:14,blur:26}); x.strokeStyle=ton(hud,-.34); x.lineWidth=5; x.lineCap='round'; for(const [a,b,c] of[[56,262,350],[134,286,372],[200,322,392]]){ x.beginPath(); x.moveTo(a,b); x.quadraticCurveTo(a+5,(b+c)/2,a-2,c); x.stroke(); } const ng=new Path2D(); ng.roundRect(-30,-4,60,72,28); filt(x,ng,'#f8d9c0',{sting:null,skygge:2,blur:3}); x.save(); x.translate(-42,540); const m=new Path2D(); m.roundRect(0,0,244,92,20); const ar=new Path2D('M8,60 L236,60 L262,560 L-22,560Z'); x.save(); x.shadowColor='rgba(40,10,10,.4)'; x.shadowBlur=22; x.shadowOffsetY=10; x.fillStyle=F.roed; x.fill(ar); x.restore(); x.save(); x.clip(ar); const n=tomt(64,30); for(let r=14;r<64;r+=12)stribe(n,r,2,1); x.drawImage(strik(n,[F.roed,F.creme],MB,MH),-28,50); x.restore(); rib(x,m,244,92,F.roed,{d:15}); x.restore(); });
 }
/** troejen i strimler, saa den kan svaje. fra/til i sidens maal */
function tegnTroeje(x,t,z,A,til,fra=0){ const k=z>.62?troeje:z>.3?troejeH:troejeQ, f=z>.62?1:z>.3?2:4, d=z>.62?8:z>.3?16:28; const m=x.getTransform(), y1=Math.max(fra,(-m.f)/m.d-Y0-d), y2=Math.min(til,(H-m.f)/m.d-Y0+d); for(let y=Math.max(0,Math.floor(y1/d)*d);y<y2;y+=d){ const hh=Math.min(d,til-y); if(hh<=0)break; const s=sv(y,t,A), br=1+.016*Math.sin(y/210+1), hw=y<150?le(236,360,Math.sqrt(1-((150-y)/150)**2)):360; x.drawImage(k,(360-hw)/f,y/f,2*hw/f,hh/f,540-hw*br+s,Y0+y,2*hw*br,hh+.9); } }
const sv=(y,t,A)=>A*Math.sin(y*.0043-t*5.2)*kl(y/500);
const cam=t=>{ let c=CAM[0]; for(let i=0;i<6;i++) c=le(c,CAM[i+1],ud3(trin(t,SW[i],SW[i]+SD[i]))); return c; };
const fart=t=>(cam(t+.008)-cam(t-.008))/.016;
function maaleband(x,a,b){ const X0=34,BR=84, l=Y0-60, n=GULV+10; x.save(); x.shadowColor='rgba(60,30,0,.35)'; x.shadowBlur=14; x.shadowOffsetX=3; x.fillStyle='#ffd23f'; x.fillRect(X0,Math.max(l,a),BR,Math.min(n,b)-Math.max(l,a)); x.restore(); x.fillStyle=F.navy; x.font='700 34px Fam'; x.textAlign='center'; for(let y=Math.max(l,Math.floor((a-l)/20)*20+l);y<Math.min(n,b);y+=20){ const c=Math.round((y-l)/10); x.fillRect(X0,y-1.5,c%10===0?30:c%5===0?30:18,3.5); x.fillRect(X0+BR-(c%10===0?0:c%5===0?30:18),y-1.5,c%10===0?0:c%5===0?30:18,3.5); if(c%10===0&&c>0) x.fillText(c,X0+BR/2+8,y+12); } if(l>a-60){ x.fillStyle='#b9bfca'; x.fillRect(X0-4,l-34,BR+8,40); x.fillStyle='rgba(255,255,255,.55)'; x.fillRect(X0-4,l-34,BR+8,10); } }
/** hele den lange hund i sidens maal */
function langHund(x,t,z,A,o={}){ const til=o.til??LT, q=o.q||{};
 if(!o.udenBund){ const g=GULV; x.save(); x.fillStyle='rgba(90,40,10,.25)'; x.beginPath(); x.ellipse(540,g-6,420,34,0,0,TAU); x.fill(); x.restore(); const s=sv(LT,t,A);
  const lo=Math.sin(t*17)*.15, hx=540+230+s, hy=GULV-250; x.save(); x.translate(hx,hy); x.rotate(lo); x.drawImage(halen,-40,-480); x.restore();
  x.drawImage(bagben,540-410+s,GULV-482-40);
  o.tag=()=>{ const ms=o.ms??1, tx=hx+372*Math.cos(lo)+352*Math.sin(lo), ty=hy+372*Math.sin(lo)-352*Math.cos(lo); x.save(); x.translate(tx,ty); x.rotate(-Math.sin(t*17-.9)*.10); x.scale(ms,ms); x.strokeStyle=F.roed; x.lineWidth=5; x.lineCap='round'; x.beginPath(); x.moveTo(-8,-6); x.quadraticCurveTo(-34,30,-70,70); x.stroke(); maerkat(x,-112,140,['Klipning','295 kr.'],{st:54,pad:40,farve:'#fffaf0',traad:F.abr}); x.restore(); }; }
 if(til>240) for(const s of[-1,1]){ x.save(); x.translate(540+s*292,Y0+84); x.scale(s,1); x.rotate(-Math.PI+.36+.10*Math.sin(t*9+s)); x.drawImage(aerme,-150,-60); x.restore(); }
 tegnTroeje(x,t,z,A,til);
 if(til>20&&!o.udenBund||o.kant){ const s=sv(til,t,A); x.save(); x.translate(540-372+s,Y0+til-30); const p=new Path2D('M10,0 L734,0 C742,40 742,74 730,96 C500,112 240,112 14,96 C2,74 2,40 10,0Z'); rib(x,p,744,104,F.abr,{d:16}); x.restore(); }
 { x.save(); x.translate(540-262,Y0-96); const p=new Path2D('M20,10 C160,48 364,48 504,10 C526,60 528,104 516,140 C360,176 164,176 8,140 C-4,104 -2,60 20,10Z'); rib(x,p,524,180,F.abr,{d:16}); x.restore(); }
 if(o.tag) o.tag();
 { const hs=o.hs||1; x.save(); x.translate(540,690+(q.hy||0)+(hs-1)*300*0); x.rotate(q.rot||0); x.scale(hs,hs); hoved(x,storH,q); x.restore(); } }
function boble(x,tekst,cy,s=1,o={}){ if(s<=.01)return; x.save(); x.translate(540,cy); x.scale(s,s); const p=new Path2D(); p.roundRect(-450,-62,900,124,62); filt(x,p,'#fffdf9',{sting:'#c9cfe8',ind:12,tyk:3.5,dash:[14,10],skygge:10,blur:24,fib:.5}); x.strokeStyle=F.blaa; x.lineWidth=10; x.lineCap='round'; x.beginPath(); x.arc(-382,-5,21,0,TAU); x.moveTo(-366,12); x.lineTo(-350,29); x.stroke(); x.font='700 54px Fam'; x.textAlign='left'; x.fillStyle=F.navy; x.fillText(tekst,-322,18); const b=x.measureText(tekst).width; if(o.ekstra){ x.fillStyle=F.roed; [...o.ekstra].forEach((c,i)=>{ const u=o.nyu&&i===o.ekstra.length-1?o.nyu:1; x.save(); x.translate(-322+b+i*30+14,0); x.scale(u,u); x.textAlign='center'; x.fillText(c,0,18); x.restore(); }); } if(o.streg){ x.fillStyle=F.blaa; x.fillRect(-322+b+6+(o.ekstra?o.ekstra.length*30:0),-30,5,60); } x.restore(); }
const pop=(t,a,d=.28)=>t<a?0:hop(trin(t,a,a+d));
const vaek=(t,a,d=.16)=>1-trin(t,a,a+d)**2;
const STAB=n=>1705-(4-n)*276, HOEJ=622;
const KX=[130,335,540,745,950], PL=[3,1,0,2,4], NAVN=['Forside','Priser','Booking','Om os','Kontakt'];
const SV=[['Hvad koster en klipning?',1,'295 kr.'],['Har I tid i morgen?',2,'Ja, kl. 14.30'],['Hvor ligger I?',4,'Lige ved stationen']];
function traek(x,t,hx,hy){ // garnet, der bliver trukket ud til hoejre
 const ex=1130,ey=620; x.save(); x.lineCap='round'; x.lineJoin='round'; const P=new Path2D(); const N=90; for(let i=0;i<=N;i++){ const u=i/N, a=Math.sin(Math.PI*u); const px=le(hx,ex,u)+Math.sin(u*120)*5, py=le(hy,ey,u)+a*120*Math.sin(t*26+u*9)*.55+Math.cos(u*120)*7; i?P.lineTo(px,py):P.moveTo(px,py); } x.shadowColor='rgba(20,10,60,.3)'; x.shadowBlur=8; x.shadowOffsetY=5; x.strokeStyle=ton(F.blaa,-.35); x.lineWidth=13; x.stroke(P); x.shadowColor='transparent'; x.strokeStyle=ton(F.blaa,.22); x.lineWidth=7.5; x.stroke(P); x.restore(); }
function straaler(x,cx,cy,r,n,u,farve,v0=0,v1=TAU){ if(u<=0||u>=1)return; x.save(); x.strokeStyle=farve; x.lineWidth=10*(1-u)+2; x.lineCap='round'; for(let i=0;i<n;i++){ const v=le(v0,v1,(i+.5)/n), a=r*(1+.35*ud3(u)), b=r*(1.05+.75*ud3(u)); x.beginPath(); x.moveTo(cx+Math.cos(v)*a,cy+Math.sin(v)*a); x.lineTo(cx+Math.cos(v)*b,cy+Math.sin(v)*b); x.stroke(); } x.restore(); }
function pleje(x,t){ // det store maerkat til sidst
 const u=pop(t,SLUT+.02,.42); if(u<=0)return; const b=880,h=800; x.save(); x.translate(540,214); x.scale(1,u); x.rotate(.0); x.save(); x.shadowColor='rgba(5,5,50,.5)'; x.shadowBlur=34; x.shadowOffsetY=16; x.fillStyle=F.hvid; x.beginPath(); x.roundRect(-b/2,0,b,h,8); x.fill(); x.restore(); x.save(); x.beginPath(); x.roundRect(-b/2,0,b,h,8); x.clip(); x.strokeStyle='rgba(60,40,70,.05)'; x.lineWidth=1.2; x.beginPath(); for(let y=0;y<h;y+=5){ x.moveTo(-b/2,y); x.lineTo(b/2,y); } for(let k=-b/2;k<b/2;k+=6.5){ x.moveTo(k,0); x.lineTo(k,h); } x.stroke(); x.restore(); x.strokeStyle=F.roed; x.lineWidth=5; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); let n=0; for(let k=-b/2+16;k<=b/2-14;k+=14,n++) x[n?'lineTo':'moveTo'](k,26+(n%2?8:-8)); x.stroke();
 x.textAlign='center'; x.fillStyle=F.navy; x.font='700 92px Fam'; x.letterSpacing='-2px'; x.fillText('Giv hver ting',0,150); x.fillText('sin egen side.',0,246); x.letterSpacing='-.5px'; x.font='700 56px Fam'; x.fillText('Hjemmeside fra 9.495 kr.',0,354); x.font='400 44px Fam'; x.fillText('ekskl. moms. Op til 5 sider er med.',0,414);
 const p=new Path2D(); p.roundRect(-300,462,600,132,66); x.fillStyle=F.blaa; x.fill(p); x.fillStyle='#fff'; x.font='700 88px Fam'; x.letterSpacing='-1.5px'; x.fillText('wasla.dk',0,558); x.letterSpacing='0px'; x.fillStyle=F.navy; x.font='700 54px Fam'; x.fillText('60 48 44 70',0,668); x.strokeStyle='#c9cfe2'; x.lineWidth=3; x.beginPath(); x.moveTo(-b/2+60,702); x.lineTo(b/2-60,702); x.stroke(); x.fillStyle='#545e86'; x.font='400 34px Fam'; x.fillText('Pris, tid og sted er opfundet. Ingen hunde blev klippet.',0,756); x.restore(); }
window.klar=async()=>{ await document.fonts.load('700 50px Fam'); await document.fonts.load('400 50px Fam'); await document.fonts.ready; lavFibre(); lavTroeje(); storH=lavHoved(PELS[0]); lavRest(); bag1=lavBag(F.fersk); bag2=lavBag(F.blaa);
 HV=[lavHvalp(1,'W',F.abr,F.navy),lavHvalp(4,'A',F.creme,F.blaa),lavHvalp(0,'S',F.sky,F.navy),lavHvalp(3,'L',F.abr,F.navy),lavHvalp(2,'A',F.creme,F.blaa)]; for(const h of HV){ }
 GULV=Y0+LT+70+430; const py=n=>Y0+POS[n]*MH; CAM=[0,py('HJERTELIG')-760,py('MERE')-760,py('1987')-640,py('VO2')-760,py('DU ER')-700,GULV-1560]; return [LT,GULV,CAM]; };
window.tegn=t=>{ const x=X; x.setTransform(1,0,0,1,0,0); x.globalAlpha=1;
 const c=cam(t), v=fart(t), A=9+Math.min(30,v/190);
 if(t<TRAEVL+.5){ // ---- den lange hund
  const u=io(trin(t,ZOOM,ZOOM+.62)), zf=1470/(GULV-440), z=Math.exp(le(0,Math.log(zf),u));
  const py=u>0?0:-(c%900); x.fillStyle=F.fersk; x.fillRect(0,0,W,H); x.save(); const fy=-(Math.min(c,CAM[6])%900); x.translate(0,fy); x.fillStyle=x.createPattern(FIB,'repeat'); x.globalAlpha=.9; x.fillRect(0,0,W,H+900); x.restore();
  const qy=le(1560,1705,u); const tr=()=>{ const pan=-215*io(trin(t,BUND-.05,BUND+.45))*(1-u); if(u<=0) x.setTransform(1,0,0,1,pan,-c); else x.setTransform(z,0,0,z,540-540*z+pan,qy-GULV*z); };
  const ru=io(trin(t,TRAEVL,TRAEVL+.5)), til=le(LT,0,ru), optr=t>=TRAEVL;
  tr(); { // gulv og maaleband
   x.fillStyle=ton(F.abr,-.06); x.fillRect(-3000,GULV-26,8000,3000); x.strokeStyle='rgba(255,255,255,.6)'; x.lineWidth=4; x.setLineDash([22,16]); x.beginPath(); x.moveTo(-3000,GULV+6); x.lineTo(5000,GULV+6); x.stroke(); x.setLineDash([]); const m=x.getTransform(); maaleband(x,-m.f/m.d,(H-m.f)/m.d); }
  x.setTransform(1,0,0,1,0,0);
  const wu=ud3(trin(t,TRAEVL+.06,TRAEVL+.52)); if(wu>0){ x.save(); x.beginPath(); x.arc(1130,620,wu*1900,0,TAU); x.clip(); x.drawImage(bag2,0,0); gulv2(x,1500); x.restore(); }
  tr();
  const sidst=SW.filter(s=>t>=s).length; const fl=Math.sin(t*9)*.05+kl(v/5200)*.9;
  const q={kig:[t<1.2?.0:.75*Math.sin(t*2.2),t<1.35?-.75:.55],luk:Math.max(blink(t,.62),blink(t,2.3)),oeV:.10+fl,oeH:.10+fl*.9,tunge:.10*Math.sin(t*8),rot:.03*Math.sin(t*3),hy:5*Math.sin(t*6)};
  if(t>ZOOM){ q.kig=[.5,t>FLOEJT?-.2:.9]; if(t>FLOEJT){ q.oeV=q.oeH=.62; } q.rot=.02*Math.sin(t*9); }
  if(optr){ x.setTransform(1,0,0,1,0,0); const hs=(Y0+til)*z+(qy-GULV*z); x.save(); x.beginPath(); x.rect(0,hs-10,W,H); x.clip(); stabel(x,t); x.restore(); tr(); langHund(x,t,z,A*.9,{til,udenBund:1,kant:til>30,q,hs:1+.55*trin(ru,.86,1)}); x.setTransform(1,0,0,1,0,0); if(ru<1) traek(x,t,540+110*Math.sin(t*70),hs+6); }
  else { const ms=t>BUND?1+.38*hop(trin(t,BUND+.1,BUND+.42))*(1-u):1; langHund(x,t,z,A,{q,ms}); }
  x.setTransform(1,0,0,1,0,0);
  // det faste oeverst
  const ind=pop(t,-.3,.3), ud=1-trin(t,BUND+.02,BUND+.2); if(ud>0){ const n=Math.min(6,1+sidst), sid=sidst?SW[sidst-1]:-9; const ry=(1-ud)*-420; maerkat(x,540,222+ry,'Kunden vil bare vide én ting:',{st:46,pad:44}); boble(x,'Hvad koster en klipning',352+ry,1+.035*Math.sin(Math.PI*trin(t,sid,sid+.2)),{ekstra:'?'.repeat(n),nyu:sidst?le(1.7,1,trin(t,sid,sid+.2)):1}); }
  if(t>BUND+.3&&t<ZOOM+.2){ const s=pop(t,BUND+.32)*vaek(t,ZOOM); maerkat(x,540,352,'Prisen stod ved halen.',{st:78,pad:58,s,rot:-.02}); }
  if(t>ZOOM+.5&&t<TRAEVL+.1){ const s=pop(t,ZOOM+.5,.24)*vaek(t,TRAEVL-.08); maerkat(x,232,820,['Én lang','side'],{st:78,pad:44,s,rot:-.06}); }
  if(t>FLOEJT&&t<TRAEVL+.25){ const u2=trin(t,FLOEJT,FLOEJT+.38); maerkat(x,850,1290,'Fløjt!',{st:84,pad:50,s:pop(t,FLOEJT,.16)*vaek(t,TRAEVL+.02),rot:.10+.05*Math.sin(t*60)*(1-u2)}); straaler(x,850,1290,150,12,u2,F.roed); }
  delop(x,t); haanden(x,t); }
 else { // ---- de fem hvalpe
  x.drawImage(bag2,0,0); const e=io(trin(t,SLUT,SLUT+.4)), base=le(1500,1560,e), sk=le(.50,.575,e);
  gulv2(x,base);
  pleje(x,t);
  const orden=[0,1,2,3,4]; const P=orden.map(i=>plads(i,t,base,sk)); orden.sort((a,b)=>P[a].z-P[b].z);
  // navneskilte som faner
  for(let i=0;i<5;i++){ const s=pop(t,LAND+.70+i*.05,.20)*vaek(t,SLUT-.06,.14); if(s>.01) maerkat(x,KX[i],base-.5*HOEJ-60,NAVN[i],{st:37,pad:28,h:70,s,farve:aktiv(t)===i?F.abr:F.hvid,traad:aktiv(t)===i?F.blaa:F.roed}); }
  for(const i of orden){ const p=P[i]; hvalp(x,HV[i],p.x,p.y,p.s,p.q); }
  delop(x,t); const k=QA.findIndex((a,i)=>t>=a-.02&&t<(QA[i+1]??SLUT)-.02);
  if(k>=0){ const [sp,i,svar]=SV[k],a=QA[k]; const n=Math.ceil(sp.length*trin(t,a-.02,a+.17)); boble(x,sp.slice(0,n),316,k===0?pop(t,a-.02,.2):1-(k===2?trin(t,SLUT-.14,SLUT-.03):0),{streg:n<sp.length}); const s=pop(t,a+.36,.22)*vaek(t,(QA[k+1]??SLUT)-.16,.12); if(s>.01){ for(const v of[Math.PI*.95,-Math.PI*.19]) straaler(x,540,760,330,5,trin(t,a+.40,a+.78),F.abr,v,v+Math.PI*.24); maerkat(x,540,872,svar,{st:svar.length>14?76:96,pad:58,s,rot:.012*Math.sin(t*9),traad:F.abr}); } }
  if(t>VOV[0]-.02){ const a=t>=VOV[1]-.01?1:0, s=pop(t,VOV[a]-.01,.14); if(!a) maerkat(x,300,1150,'Vov!',{st:60,pad:34,s,rot:-.12,farve:F.abr,traad:F.blaa}); else { maerkat(x,300,1150,'Vov!',{st:60,pad:34,rot:-.12,farve:F.abr,traad:F.blaa}); maerkat(x,790,1140,'Vov!',{st:60,pad:34,s,rot:.10,farve:F.abr,traad:F.blaa}); } }
 } };
function gulv2(x,base){ x.save(); x.fillStyle=ton(F.blaa,-.30); x.fillRect(0,base-22,W,H); x.fillStyle=x.createPattern(FIB,'repeat'); x.globalAlpha=.8; x.fillRect(0,base-22,W,H); x.globalAlpha=1; x.strokeStyle=F.abr; x.lineWidth=4; x.setLineDash([20,15]); x.beginPath(); x.moveTo(0,base+2); x.lineTo(W,base+2); x.stroke(); x.restore(); }
function delop(x,t){ if(t>TRAEVL+.20&&t<QA[0]+.02){ const s=pop(t,TRAEVL+.22,.26)*vaek(t,QA[0]-.12,.12); maerkat(x,832,545,['Del den','op.'],{st:100,pad:54,s,rot:.045}); } }
const blink=(t,a)=>{const u=(t-a)/.16;return u<0||u>1?0:Math.sin(Math.PI*u)};
const aktiv=t=>{ for(let k=0;k<3;k++) if(t>=QA[k]+.14&&t<(QA[k+1]??SLUT)-.06) return SV[k][1]; return -1; };
function stabel(x,t){ for(let n=4;n>=0;n--){ const i=PL.indexOf(n); const y=STAB(n); hvalp(x,HV[i],540+6*Math.sin(t*40+n),y,.60,{kig:[.3*Math.sin(t*7+n),-.2],luk:0,gab:.0,oeV:.35,oeH:.35,logre:Math.sin(t*20+n),skygge:0}); } }
function plads(i,t,base,sk){ const n=PL[i], t0=LAND-.04+n*.08, d=.50, u=trin(t,t0,t0+d); let x=KX[i],y=base,s=sk,z=i,q={oeV:.12,oeH:.12,logre:Math.sin(t*15+i*1.3),kig:[0,0],luk:blink((t+i*.37)%2.3,1.1),tunge:.08*Math.sin(t*7+i)};
 if(u<1){ const y0=STAB(n); x=le(540,KX[i],u); y=le(y0,base,u*u*.55+u*.45)-Math.sin(Math.PI*u)*(150+40*(4-n)); s=le(.60,sk,u); q.rot=(KX[i]-540)/540*.5*Math.sin(Math.PI*u); q.oeV=q.oeH=.7*Math.sin(Math.PI*u)+.3; z=20+n; q.skygge=0; q.gab=.7; }
 else { const w=t-t0-d; q.klem=.24*Math.exp(-w*13)*Math.cos(w*30); q.oeV=q.oeH=.12+.3*Math.exp(-w*9)*Math.cos(w*22); }
 const a=aktiv(t); if(a>=0&&a!==i) q.kig=[kl((540-KX[i])/300,-1,1)*.8,-.8]; if(t>SLUT) q.kig=[kl((540-KX[i])/300,-1,1)*.5,-.7]; if(t>SLUT+1.1) q.kig=[0,0];
 for(let k=0;k<3;k++) if(SV[k][1]===i){ const a0=QA[k]+.14, a1=(QA[k+1]??SLUT)-.10, f=io(trin(t,a0,a0+.27)), b=io(trin(t,a1,a1+.26)); const g=f*(1-b); if(f>0&&b<1){ x=le(KX[i],540,g); y=le(base,1046,g)-Math.sin(Math.PI*(b>0?b:f))*130; s=le(sk,.97,g); z=40; q.rot=(b>0?-1:1)*(540-KX[i])/540*.22*Math.sin(Math.PI*(b>0?b:f)); const w=t-a0-.27; if(w>0&&b<=0){ q.klem=.13*Math.exp(-w*12)*Math.cos(w*28); q.gab=w<.16?.9:0; } q.kig=[0,.3]; q.oeV=q.oeH=.12+.5*Math.sin(Math.PI*(b>0?b:f)); if(g>.1)q.skygge=0; } }
 VOV.forEach((a,k)=>{ const w=t-a; if(w>-.05&&w<.24){ const h=Math.sin(Math.PI*(w+.05)/.29); if(k===1||i===1||i===3){ y-=h*38; q.gab=h; q.oeV=q.oeH=.12+.4*h; q.hrot=(i%2?-.06:.06)*h; } } });
 return {x,y,s,z,q}; }
function haanden(x,t){ let fr=null; for(let i=0;i<6;i++){ const a=SW[i]; if(t>=a-.02&&t<a+.17){ const u=ud3(trin(t,a-.02,a+.17)); fr=[820-30*u,1340-620*u,0]; } } if(!fr){ if(t<SW[0]){ const u=ud3(trin(t,1.25,1.62)); if(u<=0)return; fr=[le(980,820,u),le(2100,1340,u),1-u*.0]; } else if(t>SW[5]+.17){ const u=trin(t,SW[5]+.17,SW[5]+.62); if(u>=1)return; fr=[le(790,1050,u*u),le(720,2150,u*u),u]; } else { const i=SW.filter(s=>t>=s).length-1, u=io(trin(t,SW[i]+.17,SW[i+1]-.03)); fr=[790+30*u+Math.sin(Math.PI*u)*46,720+620*u,Math.sin(Math.PI*u)]; } }
 x.save(); x.translate(fr[0],fr[1]); x.rotate(-.20+.05*Math.sin(t*5)); const s=.98+.05*fr[2]; x.scale(s,s); x.drawImage(haand,-190,-60); x.restore(); }
