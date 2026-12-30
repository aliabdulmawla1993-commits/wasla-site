// Alt, hvad der sker i reelen, billede for billede (30 pr. sekund, 96 slag i minuttet = 75 billeder pr. takt)
export const SIDE = '(' + (function(){
const B=window.BOLIG,kl=(v,a,b)=>Math.max(a,Math.min(b,v)),mi=(a,b,t)=>a+(b-a)*t,bl=t=>{t=kl(t,0,1);return t*t*(3-2*t);},ud=t=>1-Math.pow(1-kl(t,0,1),3),ind=t=>Math.pow(kl(t,0,1),2.2);
const css=`#top,#bund,#etv,#komp,#hjaelp,#besked,#vent,#kort{visibility:hidden!important}#load{display:none!important}#skygge{background:none!important}
.pin{transition:none!important}.pin>span{font-size:20px!important;gap:10px!important;padding:9px 17px!important;min-height:46px!important;background:rgba(24,18,30,.86)!important;color:#fff6e9!important}.pin i{width:12px!important;height:12px!important}.pin small{font-size:19px!important;opacity:.95!important}.pin .pr{display:none!important}.pin.peg>span{background:#fff6e9!important;color:#1f1b26!important}
#tid{display:grid!important;visibility:visible!important;position:fixed!important;left:50%!important;right:auto!important;top:auto!important;bottom:290px!important;width:236px;transform:translateX(-50%) scale(1.42)!important;transform-origin:50% 100%;opacity:0}
#film{position:fixed;inset:0;z-index:9999;pointer-events:none;font-family:'Schibsted Grotesk',sans-serif;color:#fff;overflow:hidden}
#film .gr{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,14,30,.46),rgba(20,14,30,.2) 30%,rgba(20,14,30,0) 46%)}
#film .adr{position:absolute;left:34px;top:120px;display:flex;align-items:center;gap:8px;background:rgba(255,250,242,.95);color:#1d1a2b;font-weight:650;font-size:17px;border-radius:99px;padding:8px 16px 8px 12px}
#film .fik{position:absolute;left:167px;top:120px;background:rgba(20,16,34,.82);color:#fff;font-weight:700;font-size:19px;line-height:1.3;border-radius:99px;padding:6px 17px 7px 16px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.5)}
#film .cap.sm div{font-size:40px;padding:8px 14px 10px}
#film .cap{position:absolute;left:34px;top:176px}#film .cap div{position:relative;width:max-content;margin-bottom:5px;font-weight:800;letter-spacing:-.022em;line-height:1;font-size:46px;padding:8px 15px 11px;background:#1b36c8;border-radius:9px}
#film .tap{position:absolute;left:0;top:0;width:0;height:0}#film .tap i{position:absolute;border-radius:50%;transform:translate(-50%,-50%)}#film .tap .p{width:52px;height:52px;background:rgba(255,255,255,.62);box-shadow:0 0 0 2.5px #fff,0 6px 22px rgba(0,0,0,.35)}#film .tap .b{width:52px;height:52px;border:3px solid #fff}
#film .sl{position:absolute;inset:0;opacity:0;background:linear-gradient(180deg,rgba(14,16,44,.74),rgba(14,16,44,.5) 44%,rgba(14,16,44,0) 60%)}#film .sl>*{position:absolute;left:34px}
#film .logo{top:150px;display:flex;align-items:center;gap:12px;font-weight:800;font-size:38px;letter-spacing:-.03em}#film .sl h2{top:212px;margin:0;font-weight:800;font-size:58px;line-height:1.02;letter-spacing:-.03em}
#film .cta{top:352px;display:flex;flex-direction:column;align-items:flex-start;gap:10px}#film .cta b{font-weight:750;font-size:27px;border-radius:99px;padding:11px 22px 13px}#film .cta b:first-child{background:#ffb07a;color:#1d1a2b}#film .cta b+b{background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 2px rgba(255,255,255,.55)}
#film .note{top:503px;font-weight:550;font-size:17px;opacity:.86}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const F=document.createElement('div');F.id='film';document.body.append(F);
const CAP=[[0,74,['Gå en tur i boligen,','før du booker','fremvisning.']],[78,147,['Vælg en etage']],[151,222,['Se, hvad der','er ledigt']],[228,297,['Gå ind']],[301,371,['Kig dig omkring']],[376,447,['Skift til aften']],[451,522,['Øverst: se','penthouselejligheden','med bålsted']]];
F.innerHTML='<div class="gr"></div><div class="adr"><svg width="15" height="17" viewBox="0 0 15 17"><rect x="1" y="7" width="13" height="9.4" rx="2.4" fill="#1d1a2b"/><path d="M4 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="#1d1a2b" stroke-width="2"/></svg>wasla.dk</div><div class="fik">Fiktiv 3D-demo fra Wasla</div>'+CAP.map(c=>'<div class="cap'+(c[0]===451?' sm':'')+'">'+c[2].map(l=>'<div>'+l+'</div>').join('')+'</div>').join('')+'<div class="tap"><i class="b"></i><i class="p"></i></div><div class="sl"><div class="logo"><svg width="66" height="43" viewBox="0 0 34 22"><path d="M5 16 C 11 2, 23 2, 29 16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="5" cy="16" r="4.5" fill="#fff"/><circle cx="29" cy="16" r="4.5" fill="#ffb07a"/></svg>Wasla</div><h2>Skal vi lave<br>din bolig?</h2><div class="cta"><b>wasla.dk</b><b>Ring 60 48 44 70</b></div><div class="note">Demo fra Wasla. Tårnet er opdigtet.</div></div>';
const q=s=>F.querySelector(s),caps=[...F.querySelectorAll('.cap')],tid=document.getElementById('tid'),pins=document.getElementById('pins'),v=new B.T.Vector3;
/* ti: hvor på skærmen er et punkt i verden? */
const paa=(X,Y,Z)=>{v.set(X,Y,Z).project(B.kam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight];};
/* finger: [fra, tryk, til, sted] */
let mb=[270,560];const vent=async n=>{for(let i=0;i<n;i++)await new Promise(r=>setTimeout(r,0));};
const hurtigt=async(f,klar)=>{const g=window.FSKIP;window.FSKIP=true;f();await vent(3);for(let i=0;i<400&&!klar();i++){B.trin(.1,1);await vent(1);}B.trin(.6,12);window.FSKIP=g;};
const OM={yaw:.8};let st5=null;
window.film={start(){window.FP=[[24,408,516,862],[4,322,536,804]];window.FSKIP=true;B.U.uT.value=40;B.stil('taarn',0,null,.35,.05);B.trin(.5,10);window.FSKIP=false;},
async billede(i,tegn){window.FSKIP=!tegn;const o=B.o,t=B.oT,g=B.g;
 /* 1: tårnet i solnedgang */
 if(i<75){const u=i/75,y=mi(.30,.86,u),d0=this.d??=o.d;t.yaw=o.yaw=y;t.pit=o.pit=mi(.075,.04,bl(u));t.d=o.d=d0*mi(1.0,.93,u);B.ringK=i>44?9:0;}
 if(i===75){B.ringK=0;B.tilEtage(9,null);await vent(3);}
 if(i>140&&i<225&&!B.F){t.yaw+=.0052;}
 if(i===225){B.tilRum(9,'tv','stue');await vent(3);}
 /* 5: kig rundt */
 if(i>=300&&i<450){st5??={x:g.x,z:g.z,yaw:g.yaw,pit:g.pit};const a=bl((i-306)/24)*.5+bl((i-340)/26)*.5;g.yaw=st5.yaw+a*KIG[0]+kl((i-372)/78,0,1)*KIG[1];g.pit=st5.pit;const f=bl((i-300)/150);g.x=st5.x+f*KIG[2];g.z=st5.z+f*KIG[3];}
 if(i>=375&&i<450)B.saetTid(1+bl((i-386)/42));
 if(i===450){B.saetTid(2);await hurtigt(()=>B.tilRum(15,'ph',PH[0]),()=>B.S.k===15&&B.S.m==='rum'&&!B.F&&!B.gang);st5=null;}
 if(i>=450&&i<525){const u=(i-450)/75;Object.assign(g,{x:mi(PH[1],PH[4],u),z:mi(PH[2],PH[5],u),yaw:mi(PH[3],PH[6],u),pit:PH[7]});}
 if(i===525){window.FP[0]=[24,548,516,1030];await hurtigt(()=>B.tilTaarn(),()=>B.S.m==='taarn'&&!B.F);this.d2=null;}
 if(i>=525){if(i===525)this.L=B.U.uLamp.value.clone();B.U.uLamp.value.copy(this.L).multiplyScalar(mi(.45,2.1,bl((i-529)/26)));const u=(i-525)/90,d0=this.d2??=o.d;t.yaw=o.yaw=mi(.98,.72,u);t.pit=o.pit=mi(.05,.09,u);t.d=o.d=d0*mi(.96,1.05,u);}
 B.trin(1/30,1);
 if(!tegn)return;
 /* tekster */
 caps.forEach((c,n)=>{const[a,z]=CAP[n];c.style.display=i>=a&&i<=z?'block':'none';[...c.children].forEach((l,j)=>{const u=n?ud((i-a-j*3)/8):1,w=bl((i-(z-5))/5);l.style.clipPath=`inset(0 ${(1-u)*100}% 0 0 round 9px)`;l.style.opacity=1-w;l.style.transform=`translateY(${-12*w}px)`;});});
 q('.gr').style.opacity=i<525?1:0;q('.adr').style.opacity=q('.fik').style.opacity=i<525?1:0;
 /* mærker på etagen */
 pins.style.opacity=i>=150&&i<225?ud((i-150)/9)*(1-bl((i-219)/6)):0;[...document.querySelectorAll('.pin')].forEach(p=>p.classList.toggle('peg',i>=221&&/9\. tv/.test(p.textContent)));
 /* fingeren */
 let T=null;const e9=6.8+8.5*3.15;
 if(i>=56&&i<92){if(i<76)mb=paa(3.5,e9,8.2);T=[mb[0],mb[1],56,75,92];}
 else if(i>=204&&i<240){const P=[...document.querySelectorAll('.pin')].find(p=>/9\. tv/.test(p.textContent));if(P&&i<225){const r=P.firstElementChild.getBoundingClientRect();mb=[r.left+r.width*.5,r.top+r.height*.62];}T=[mb[0],mb[1],204,225,240];}
 const tp=q('.tap');if(T){const[X,Y,a,k,z]=T,fr=ud((i-a)/9),ned=i<k?1-.2*bl((i-(k-5))/5):.8+.2*ud((i-k)/5),w=1-bl((i-(z-9))/9),r=ud((i-k)/14);tp.style.display='block';tp.style.transform=`translate(${X}px,${Y+(1-fr)*70}px)`;q('.tap .p').style.cssText=`opacity:${fr*w};transform:translate(-50%,-50%) scale(${ned})`;q('.tap .b').style.cssText=`opacity:${i>=k?(1-r)*.9:0};transform:translate(-50%,-50%) scale(${1+r*2.1})`;}
 else if(i>=303&&i<372){/* to strøg: rummet følger fingeren */const f=2*Math.tan(B.kam.fov*Math.PI/360)/960*1.12,S=i<336?[303,306,330,336]:[337,340,366,372],h=KIG[0]*.5/f,u=bl((i-S[1])/(S[2]-S[1])),X=270-Math.sign(h)*Math.min(Math.abs(h)/2,190)+Math.sign(h)*Math.min(Math.abs(h),380)*u,a=ud((i-S[0])/4)*(1-bl((i-S[2])/(S[3]-S[2])));tp.style.display='block';tp.style.transform=`translate(${X}px,${640}px)`;q('.tap .p').style.cssText=`opacity:${a};transform:translate(-50%,-50%) scale(.86)`;q('.tap .b').style.opacity=0;}
 else if(i>=378&&i<440){const r=document.getElementById('ur').getBoundingClientRect(),u=(B.S.t)/2,X=r.left+18+(r.width-36)*u,a=ud((i-378)/7)*(1-bl((i-432)/8));tp.style.display='block';tp.style.transform=`translate(${X}px,${r.top+r.height*.36}px)`;q('.tap .p').style.cssText=`opacity:${a*.9};transform:translate(-50%,-50%) scale(.86)`;q('.tap .b').style.opacity=0;}
 else tp.style.display='none';
 tid.style.setProperty('opacity',i>=372&&i<450?ud((i-372)/8)*(1-bl((i-443)/6)):0,'important');
 /* slutkort */
 const s=q('.sl');s.style.opacity=i>=525?ud((i-525)/12):0;[...s.children].forEach((c,j)=>{const u=ud((i-529-j*4)/12);c.style.opacity=(j===3?.86:1)*u;c.style.transform=`translateY(${(1-u)*22}px)`;});
}};
const KIG=[-.84,-.07,.26,.16],PH=['baal',-3.8,4.52,2.05,-4.4,4.76,1.89,-.14];window.film.KIG=KIG;window.film.PH=PH;
}).toString() + ')()';
