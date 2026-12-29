// Ferievillaen: alt, hvad der sker i reelen, billede for billede. 30 pr. sekund, 14 billeder pr. slag (128,6 slag/min), 56 pr. takt, 10 takter = 560
export const N=588;
export const SIDE='('+(function(){
const S=window.SOLVIG,T=S.T,V=S.V,kl=(v,a,b)=>Math.max(a,Math.min(b,v)),mi=(a,b,t)=>a+(b-a)*t,bl=t=>{t=kl(t,0,1);return t*t*(3-2*t);},ud=t=>1-Math.pow(1-kl(t,0,1),3),ie=t=>{t=kl(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},GR=Math.PI/180;
const css=`
@font-face{font-family:Pen;src:url(/film/pen.woff2)}
@font-face{font-family:Tryk;src:url(/fonts/marcellus-latin-400-normal.woff2)}
.top>.logo,.tools .mb,#rail,.panel,.hint,.br,#load,.splash,#blid{display:none!important}
.top{padding:0!important;position:static!important}
#gl{left:-28px!important;right:auto!important;width:calc(100% + 56px)!important}
#pins{transition:none!important;opacity:0;visibility:visible!important}
.pin{transition:none!important;font-size:21px!important;height:42px!important;min-width:42px!important;padding:0 11px!important;border-radius:13px!important}
#tod{position:fixed!important;left:50%!important;bottom:236px!important;transform-origin:50% 100%;transform:translateX(-50%) scale(1.5);opacity:0;z-index:20;box-shadow:0 8px 26px rgba(0,40,50,.3)}
#tod button{transition:none!important}
#film{position:fixed;inset:0;z-index:50;pointer-events:none;overflow:hidden;color:#123f46;font-family:Tryk,serif}
#film .side{position:absolute;inset:0;background:#f8f2e4 url(/film/papir.png) 0 0/270px 270px}
#film .side::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(90,60,20,.20),rgba(90,60,20,.05) 5%,rgba(90,60,20,0) 13%,rgba(90,60,20,0) 90%,rgba(90,60,20,.05))}
#film .hv{position:absolute;left:34px;right:34px;display:flex;justify-content:space-between;align-items:baseline;font-size:17px;letter-spacing:.05em}
#film .pen{position:absolute;left:32px;font-family:Pen;color:#1d3fae;white-space:nowrap;line-height:1}
#film .pen span{display:block;width:max-content}
#film .ramme{position:absolute;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(60,40,10,.18)}
#film .lap{position:absolute;left:30px;top:138px;font:62px/1 Pen;color:#1d3fae;background:#fffdf6;padding:12px 24px 9px 20px;box-shadow:0 10px 26px rgba(0,35,45,.28);transform-origin:0 50%;white-space:nowrap;display:none}
#film .adr{position:absolute;left:34px;top:112px;font:600 17px/1 'Bricolage Grotesque',sans-serif;color:#fff;text-shadow:0 1px 8px rgba(0,30,40,.55);opacity:0}
#film .tap{position:absolute;left:0;top:0;width:0;height:0;display:none}#film .tap i{position:absolute;border-radius:50%;transform:translate(-50%,-50%);width:56px;height:56px}
#film .tap .p{background:rgba(255,255,255,.66);box-shadow:0 0 0 2.5px #fff,0 8px 24px rgba(0,30,40,.4)}#film .tap .b{border:3px solid #fff}
#film .kugle{position:absolute;left:0;top:0;transform-origin:0 0;filter:drop-shadow(14px 16px 7px rgba(60,40,10,.28))}
#film .stor{position:absolute;left:34px;color:#123f46;white-space:nowrap}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const F=document.createElement('div');F.id='film';document.body.append(F);
const LAP=[[86,122,'Et badekar.',-2.2],[140,177,'Hele havet.',1.4],[190,224,'En pool.',-1.6],[238,284,'Og solnedgangen.',-1.2],[352,408,'Vælg selv villa.',-1.8]];
F.innerHTML=`<div class="adr">wasla.dk</div>${LAP.map(l=>`<div class="lap">${l[2]}</div>`).join('')}
<div class="side" id="s1"><div class="op"><div class="hv" style="top:112px"><b style="font-weight:400;letter-spacing:.24em">SOLVIG</b><span>Horisontvilla</span></div><div class="pen n1" style="top:150px;font-size:71px;line-height:62px"><span>Flot foto.</span><span>Men hvad er der</span><span>bag fotografen?</span></div></div><div class="ned"><div class="hv" style="top:766px;font-size:16px;letter-spacing:.02em"><span>96 m², 4 gæster</span><span>side 12</span></div></div></div>
<div class="side" id="s2"><div class="op"><svg style="position:absolute;left:34px;top:108px" width="118" height="30" viewBox="0 0 118 30"><path d="M4.5 21 C 10 8, 21 8, 26.5 21" fill="none" stroke="#123f46" stroke-width="2.9" stroke-linecap="round"/><circle cx="4.5" cy="21" r="4.2" fill="#123f46"/><circle cx="26.5" cy="21" r="4.2" fill="#e8502a"/><text x="38" y="25" font-family="Schibsted Grotesk,Bricolage Grotesque,sans-serif" font-weight="800" font-size="25" letter-spacing="-.7" fill="#123f46">Wasla</text></svg><div class="pen n2" style="top:152px;font-size:66px;line-height:58px"><span>Vis gæsterne alt,</span><span>før de booker.</span></div></div>
<div class="ned"><div class="stor w1" style="top:636px;font-size:50px;line-height:1">wasla.dk</div><div class="stor w2" style="top:700px;font-size:35px;line-height:1">Ring 60 48 44 70</div><div class="stor w3" style="top:754px;font-size:17px;line-height:1.2;opacity:.8">Demo fra Wasla. Øen er opfundet.</div><svg class="ring" style="position:absolute;left:14px;top:614px;overflow:visible" width="250" height="90"><path d="M196 22 C 150 4, 40 2, 14 34 C -6 66, 70 82, 140 78 C 214 74, 246 52, 224 30 C 206 12, 150 8, 108 12" fill="none" stroke="#1d3fae" stroke-width="4" stroke-linecap="round"/></svg></div></div>
<div class="ramme"></div>
<svg class="kugle" width="300" height="60" viewBox="0 -30 300 60"><defs><linearGradient id="kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f86ff"/><stop offset=".35" stop-color="#2b50d8"/><stop offset="1" stop-color="#122a86"/></linearGradient><linearGradient id="kst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#c9ccd2"/><stop offset="1" stop-color="#7d828c"/></linearGradient></defs><path d="M0 0 L10 -2.6 L10 2.6Z" fill="#555b66"/><path d="M9 -3 L38 -9.5 L38 9.5 L9 3Z" fill="url(#kst)"/><rect x="38" y="-11" width="70" height="22" rx="3" fill="#152c80"/><path d="M50 -11v22M60 -11v22M70 -11v22M80 -11v22M90 -11v22" stroke="#0d1f60" stroke-width="2.4"/><rect x="106" y="-11.5" width="170" height="23" rx="4" fill="url(#kg)"/><rect x="112" y="-8" width="158" height="3.4" rx="1.7" fill="#fff" opacity=".45"/><rect x="180" y="-17" width="84" height="6" rx="3" fill="url(#kst)"/><rect x="274" y="-7" width="16" height="14" rx="4" fill="url(#kst)"/></svg>
<div class="tap"><i class="b"></i><i class="p"></i></div>`;
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',0);sv.setAttribute('height',0);sv.style.position='absolute';sv.innerHTML='<filter id="drej" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0 0" edgeMode="duplicate"/></filter>';document.body.append(sv);const fb=sv.querySelector('feGaussianBlur');
const dA=new T.Vector3(),dB=new T.Vector3();let harF=false,sl=0;const maal=()=>{S.cam.getWorldDirection(dB);if(harF){const a=Math.atan2(dA.x,dA.z),b=Math.atan2(dB.x,dB.z);let d=Math.abs(Math.atan2(Math.sin(b-a),Math.cos(b-a)))*Math.cos(Math.asin(dB.y));sl=d*(innerHeight/2)/Math.tan(S.cam.fov*GR/2)*.5/3.46;}dA.copy(dB);harF=true;};
const slor=()=>{if(sl<.9)return'none';fb.setAttribute('stdDeviation',Math.min(sl,9.3).toFixed(2)+' 0');return'url(#drej)';};
const q=s=>F.querySelector(s),laps=[...F.querySelectorAll('.lap')],s1=q('#s1'),s2=q('#s2'),ram=q('.ramme'),kug=q('.kugle'),gl=document.getElementById('gl'),pins=document.getElementById('pins'),tod=document.getElementById('tod'),adr=q('.adr'),W=innerWidth,H=innerHeight;
/* hul i siden: x,y,b,h */
const R1=[34,354,472,396],R2=[34,276,472,338],FULD=[-6,-6,W+12,H+12],mr=(a,b,t)=>a.map((v,i)=>mi(v,b[i],t));
const hul=(el,r)=>{el.style.clipPath=`path(evenodd,"M0 0H${W}V${H}H0Z M${r[0]} ${r[1]}h${r[2]}v${r[3]}h${-r[2]}Z")`;};
/* kamera i villaens eget rum: billede, x,y,z, drej (grader, venstre er plus), op/ned, brændvidde */
const VEJ=[[0,.55,1.62,.90,4.7,-4.5,76],[56,.55,1.62,.90,4.7,-4.5,76],[93,.16,1.60,-.52,51,-3.4,74],[115,.06,1.60,-.60,56,-3.4,74],[153,.42,1.64,.55,158,-5,76],[169,.72,1.68,1.0,170,-6,77],[198,.95,1.70,1.45,203,-10,77],[214,.95,1.70,1.5,206,-10,77],[246,.72,1.70,1.45,169,-3.2,78],[282,.60,1.71,1.6,167.5,-2.6,78]];
const kurve=(K,x,c)=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=kl((x-a[0])/h,0,1),d=(b[c]-a[c])/h,tan=j=>{if(j<=0||j>=K.length-1)return 0;const p=(K[j][c]-K[j-1][c])/(K[j][0]-K[j-1][0]),n=(K[j+1][c]-K[j][c])/(K[j+1][0]-K[j][0]);if(p*n<=0)return 0;const w1=2*(K[j+1][0]-K[j][0])+(K[j][0]-K[j-1][0]),w2=(K[j+1][0]-K[j][0])+2*(K[j][0]-K[j-1][0]);return(w1+w2)/(w1/p+w2/n);},m0=tan(i)*h,m1=tan(i+1)*h,u2=u*u,u3=u2*u;return a[c]*(2*u3-3*u2+1)+m0*(u3-2*u2+u)+b[c]*(-2*u3+3*u2)+m1*(u3-u2);};
const eu=new T.Euler(0,0,0,'YXZ'),qv=new T.Quaternion(),UP=V(0,1,0);
const lokal=(cam,v,x,y,z,yaw,pit,fov)=>{cam.position.copy(v.w(V(x,y,z)));eu.set(pit*GR,yaw*GR+v.ry,0);cam.quaternion.setFromEuler(eu);cam.fov=fov;};
let I=0,dy=0;const v10=S.VIL[9],v9=S.VIL[8];
/* op fra terrassen: ud over havet, mens man vender sig om mod villaen */
const P0=[.60,1.71,1.6],P1=[-1.5,3.4,13],P2=[2.5,8.6,24],P3=[8,8.2,30],bz=(t,c)=>{const n=1-t;return n*n*n*P0[c]+3*n*n*t*P1[c]+3*n*t*t*P2[c]+t*t*t*P3[c];};
window.KAM=(cam,v)=>{const i=I;
 if(i<283)lokal(cam,v10,kurve(VEJ,i,1),kurve(VEJ,i,2),kurve(VEJ,i,3),kurve(VEJ,i,4),kurve(VEJ,i,5),kurve(VEJ,i,6));
 else if(i<326){const u=(i-282)/44,e=bl(u),r=bl((u-.03)/.94);lokal(cam,v10,bz(e,0),bz(e,1),bz(e,2),mi(167.5,14.9,r),mi(-2.6,-12.7,bl(u)),mi(78,50,bl(u)));}
 else if(i>=470){const a=(i-470)*-.0011,c=V(v.x,v.y,v.z);qv.setFromAxisAngle(UP,a);cam.position.sub(c).applyQuaternion(qv).add(c);cam.quaternion.premultiply(qv);}
 cam.setViewOffset(W,H,-28,-dy,W+56,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();};
/* finger: strøg [fra, ned, slip, væk, x0, x1, y] */
const STR=[[50,57,92,98,96,292,592],[111,117,154,160,64,430,600],[173,178,200,207,150,290,606]];
let mb=[0,0];
window.film={V10:v10,
async start(){await Promise.all(['71px Pen','20px Tryk'].map(f=>document.fonts.load(f,'æøå')));S.jump(2,9,0);window.PL=2;S.setP(2);I=0;for(let k=0;k<400&&S.fin()!==10;k++){S.step(.1,1);await new Promise(r=>setTimeout(r,60));}for(let k=0;k<40;k++){S.step(.1,1);if(k%4===3)await new Promise(r=>setTimeout(r,10));}S.T0=24;S.step(0,1);
 this.L=[...F.querySelectorAll('.n1 span')].map(e=>e.offsetWidth);this.L2=[...F.querySelectorAll('.n2 span')].map(e=>e.offsetWidth);const r=q('.ring path');this.rl=r.getTotalLength();r.style.strokeDasharray=this.rl;},
billede(i,tegn){I=i;const v=S.VIL;let dt=i<56?0:1/30;
 /* hvor er vi på sidens egen vej (0 øen, 1 villaen) */
 if(i<130)window.PL=2;else if(i<324)window.PL=4;
 if(i===130)S.setP(4);
 if(i===224){S.setMode(1);}
 if(i===300){S.setP(1);}
 if(i>=324&&i<404){window.PL=1-ie((i-326)/50);S.azel(mi(1.02,.80,bl((i-324)/80)),.36);if(i===344){S.setP(window.PL,0);S.skygge();}}
 if(i===404)window.PL=0;if(i===406)S.pick(8);
 if(i===409){S.setP(0,1);}
 if(i>=409){window.PL=Math.min(1,ie((i-408)/56));if(i===442)S.skygge();}
 /* fotoet åbner sig, og til sidst bliver det til et foto igen */
 const aab=ie((i-57)/30),luk=ie((i-446)/34);dy=i<200?71*(1-aab):i>=440?-36*luk:0;
 S.step(dt,!tegn);maal();
 if(!tegn)return;
 /* side 1 */
 if(i<92){const r=mr(R1,FULD,aab);s1.style.display='block';hul(s1,r);s1.querySelector('.op').style.transform=`translateY(${r[1]-R1[1]}px)`;s1.querySelector('.ned').style.transform=`translateY(${r[1]+r[3]-R1[1]-R1[3]}px)`;ram.style.display='block';ram.style.cssText+=`;left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`;const m=bl((i-54)/8);gl.style.filter=m<1?`sepia(${.10*(1-m)}) saturate(${mi(.86,1,m)}) contrast(${mi(.95,1,m)}) brightness(${mi(1.1,1,m)})`:slor();}
 else{s1.style.display='none';if(i<446)ram.style.display='none';gl.style.filter=slor();}
 if(i>=446){const r=mr(FULD,R2,luk);s2.style.display='block';hul(s2,r);s2.querySelector('.op').style.transform=`translateY(${(r[1]-R2[1])*1.0}px)`;s2.querySelector('.ned').style.transform=`translateY(${r[1]+r[3]-R2[1]-R2[3]}px)`;ram.style.display='block';ram.style.cssText+=`;left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`;}else s2.style.display='none';
 /* kuglepennen skriver */
 const skriv=(sel,L,a,ord)=>{/* ord: [linje, start, slut] */let spids=null;[...F.querySelectorAll(sel+' span')].forEach((e,n)=>{const o=ord.find(x=>x[0]===n),u=o?kl((i-a-o[1])/(o[2]-o[1]),0,1):1;e.style.clipPath=u>=1?'none':`inset(-20px ${(1-u)*100}% -20px -20px)`;e.style.visibility=u<=0?'hidden':'visible';if(o&&i>=a+o[1]&&i<=a+o[2]){const r=e.getBoundingClientRect();spids=[r.left+r.width*u,r.top+r.height*(.52+.26*Math.sin(i*2.4))];}});return spids;};
 let sp=null;if(i<92)sp=skriv('.n1',this.L,2,[[1,0,17],[2,19,37]]);if(i>=446)sp=skriv('.n2',this.L2,482,[[0,0,17],[1,18,28]]);
 {const r=q('.ring path');if(i>=446){const u=ie((i-513)/16);r.style.strokeDashoffset=this.rl*(1-u);r.style.opacity=u>0?1:0;if(i>=512&&i<=529){const k=r.getPointAtLength(this.rl*u),b=q('.ring').getBoundingClientRect();sp=[b.left+k.x,b.top+k.y];}}}
 {let a=0,X,Y;if(sp){this.sp=sp;a=1;[X,Y]=sp;}else if(this.sp&&((i>39&&i<54)||(i>510&&i<512)||(i>529&&i<541))){const s=i<60?39:i<512?510:529,u=(i-s)/(s===529?9:14);a=1;X=this.sp[0]+260*u*u;Y=this.sp[1]+190*u*u;}else if(i<2){a=1;X=60;Y=250;}
  kug.style.display=a?'block':'none';if(a)kug.style.transform=`translate(${X}px,${Y}px) rotate(${48+2.2*Math.sin(i*1.9)}deg) translateY(-30px)`;}
 /* sedler */
 laps.forEach((l,n)=>{const[a,z,,rot]=LAP[n];const on=i>=a&&i<=z;l.style.display=on?'block':'none';if(on){const u=ud((i-a)/6),w=bl((i-(z-5))/5);l.style.opacity=Math.min(1,u*1.6)*(1-w);l.style.transform=`translate(${-10*w}px,${(1-u)*-14}px) rotate(${rot-(1-u)*5}deg) scale(${1+.12*(1-u)})`;}});
 adr.style.opacity=i>=84&&i<446?ud((i-84)/10)*(1-bl((i-438)/8)):0;
 /* tid på dagen */
 {const o=i>=208&&i<268?ud((i-208)/9)*(1-bl((i-260)/7)):0;tod.style.opacity=o;tod.style.transform=`translateX(-50%) scale(${1.5*(.94+.06*o)})`;}
 /* villaernes numre */
 {const o=bl((i-352)/6)*(1-bl((i-424)/8));pins.style.opacity=o;S.PIN.forEach((b,n)=>{const u=ud((i-352-((n*5)%12))/7);b.style.transformOrigin='50% 100%';if(u<1)b.style.transform+=` scale(${Math.max(.01,u)})`;b.style.opacity=u;});}
 /* fingeren */
 const tp=q('.tap'),P=q('.tap .p'),B=q('.tap .b');let vis=false;
 for(const s of STR)if(i>=s[0]&&i<=s[3]){vis=true;const u=bl((i-s[1])/(s[2]-s[1])),a=ud((i-s[0])/5)*(1-bl((i-s[2])/(s[3]-s[2])));tp.style.transform=`translate(${mi(s[4],s[5],u)}px,${s[6]-8*Math.sin(Math.PI*u)}px)`;P.style.cssText=`opacity:${a};transform:translate(-50%,-50%) scale(${i<s[1]?mi(1.15,.86,bl((i-s[0])/(s[1]-s[0]))):.86})`;B.style.opacity=0;}
 const tryk=(a,k,z,f)=>{if(i<a||i>z)return;if(i<=k)mb=f();vis=true;const fr=ud((i-a)/8),ned=i<k?1-.2*bl((i-(k-4))/4):.8+.2*ud((i-k)/5),w=1-bl((i-(z-8))/8),r=ud((i-k)/14);tp.style.transform=`translate(${mb[0]}px,${mb[1]+(1-fr)*70}px)`;P.style.cssText=`opacity:${fr*w};transform:translate(-50%,-50%) scale(${ned})`;B.style.cssText=`opacity:${i>=k?(1-r)*.95:0};transform:translate(-50%,-50%) scale(${1+r*2.1})`;};
 const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width*.5,r.top+r.height*.62];};
 tryk(212,224,240,()=>mid(tod.children[1]));
 tryk(391,406,422,()=>mid(S.PIN[8]));
 tp.style.display=vis?'block':'none';
}};
}).toString()+')()';
