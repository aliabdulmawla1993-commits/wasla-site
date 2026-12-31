// Tidslinje og lag til reelen "Kan sofaen være der?" 120 slag i minuttet: et slag = 15 billeder, en takt = 60.
export const N=555;
export const SIDE = `(()=>{
const css=document.createElement('style');css.textContent=\`
.top,#ven,#fan,.hp,#ins,#say,.over,#hint,#mixb,#maerk,#toast,.ibar,[class*=cookie],[id*=cookie],#wck{display:none!important}
.app{display:block!important;height:100vh}#load{display:none!important}
#scene{position:fixed!important;inset:0;background:#17503f}
#maatte2{position:absolute;inset:0;background-image:linear-gradient(rgba(228,244,196,.34) 2px,transparent 2px),linear-gradient(90deg,rgba(228,244,196,.34) 2px,transparent 2px),linear-gradient(rgba(222,240,190,.11) 1px,transparent 1px),linear-gradient(90deg,rgba(222,240,190,.11) 1px,transparent 1px);background-size:135px 135px,135px 135px,13.5px 13.5px,13.5px 13.5px;background-position:0 -7px,0 -7px,0 -7px,0 -7px}
#rm2{position:absolute;inset:0;transform-origin:0 0}
#rm2 #fo,#rm2 #gl{transition:none!important}
#kant{position:absolute;left:0;top:300px;width:540px;height:360px;box-shadow:0 14px 50px rgba(0,20,12,.45);pointer-events:none}
#snit2{position:absolute;inset:0;overflow:visible}#snit2 path{fill:none;stroke:#ffd400;stroke-width:6}
#lag{position:fixed;inset:0;z-index:50;pointer-events:none;font-family:'Barlow Condensed';font-weight:800;color:#10302a}
#lag>*{position:absolute}
.ord{left:34px;right:34px;top:98px;font-size:92px;line-height:.88;letter-spacing:-.018em;color:#fff;transform-origin:0 100%}
.ord span{display:inline-block;transform-origin:0 100%}
.gul{background:#ffd400;color:#10302a;border-radius:10px;padding:12px 20px 14px;font-size:62px;line-height:.95;letter-spacing:-.012em;left:34px;top:128px;transform-origin:0 50%;white-space:pre;box-shadow:0 8px 0 rgba(0,30,20,.28)}
#baand{left:0;top:0;width:540px;height:960px;overflow:visible}
#felt{left:26px;right:26px;top:726px;height:74px;background:#fff;border:4px solid #10302a;border-radius:18px;display:flex;align-items:center;padding:0 14px 0 20px;font:700 31px 'Barlow Condensed';box-shadow:0 14px 40px rgba(0,25,15,.4)}
#felt b{flex:1;font-weight:700;white-space:nowrap;overflow:hidden}#felt i{font-style:normal;background:#10302a;color:#fff;border-radius:11px;padding:9px 15px 11px;font-size:26px}
#stempel{left:34px;top:120px;padding:10px 22px 16px;border-radius:14px;font-size:118px;line-height:.86;letter-spacing:-.02em;color:#fff;transform-origin:0 0;box-shadow:0 10px 0 rgba(0,25,15,.3)}
#stempel small{display:block;font-size:34px;line-height:1.05;letter-spacing:0;margin-top:9px;font-weight:700}
#foto2{inset:0;width:540px;height:960px;overflow:hidden}#foto2 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#slut{inset:0;background:#1b36c8;color:#eef2fa;font-family:'Schibsted Grotesk'}
#slut svg{position:absolute;left:50%;top:228px;width:250px;margin-left:-125px;overflow:visible}
#slut h2{position:absolute;left:36px;right:36px;top:430px;margin:0;text-align:center;font:800 66px/.98 'Schibsted Grotesk';letter-spacing:-.045em;color:#eef2fa}
#slut h2 em{font-style:normal;color:#ffb07c}
#slut p{position:absolute;left:50%;top:636px;transform-origin:50% 50%;white-space:nowrap;margin:0;background:#ffb07c;color:#1b36c8;border-radius:99px;padding:15px 34px 19px;font:800 45px/1 'Schibsted Grotesk';letter-spacing:-.035em}
#slut small{position:absolute;left:30px;right:30px;top:738px;text-align:center;font:500 24px/1.35 'Schibsted Grotesk';color:#dbe1ff}
.pil{display:none}
\`;document.head.append(css);
const F=new FontFace('Schibsted Grotesk','url(/fonts/schibsted-grotesk-latin-wght-normal.woff2)',{weight:'400 900'});
const $=i=>document.getElementById(i),sc=$('scene'),kl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mi=(a,b,k)=>a+(b-a)*k;
const ud=x=>1-Math.pow(1-kl(x),3),ind=x=>kl(x)*kl(x)*(3-2*kl(x)),hop=x=>{x=kl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},sg=(i,a,b)=>kl((i-a)/(b-a));
const mt=document.createElement('div');mt.id='maatte2';const rm=document.createElement('div');rm.id='rm2';sc.prepend(mt);mt.after(rm);rm.append($('fo'),$('gl'));
const sn=document.createElementNS('http://www.w3.org/2000/svg','svg');sn.id='snit2';sn.setAttribute('viewBox','0 0 540 960');rm.append(sn);
const lag=document.createElement('div');lag.id='lag';document.body.append(lag);
const el=(t,k,h='')=>{const e=document.createElement(t);if(k[0]==='.')e.className=k.slice(1);else e.id=k.slice(1);e.innerHTML=h;e.hidden=true;lag.append(e);return e};
const foto2=el('div','#foto2','<img id="b0"><img id="b1">');
const o1=el('div','.ord','<span>Kan</span> <span>sofaen</span><br><span>være</span> <span>der?</span>');
const baand=document.createElementNS('http://www.w3.org/2000/svg','svg');baand.id='baand';baand.setAttribute('viewBox','0 0 540 960');lag.append(baand);
const g=['Tag et foto','Byg stuen i 3D','Indtast rummets mål,\\nog se, hvordan møblet\\nkan se ud i rummet.','Prøv farver og gulv','Se en 3D-udgave,\\nfør du køber'].map((t,k)=>{const e=el('div','.gul',t);if(k===2)e.style.cssText='font-size:51px;line-height:.98';return e});
const felt=el('div','#felt','<b></b><i>Gør det</i>'),st=el('div','#stempel');
const slut=el('div','#slut','<svg viewBox="0 0 250 110"><path id="bue" d="M28 82C58 8 176 8 214 76" fill="none" stroke="#eef2fa" stroke-width="17" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/><circle id="p1" cx="28" cy="84" r="20" fill="#eef2fa"/><circle id="p2" cx="218" cy="84" r="20" fill="#ffb07c"/></svg><h2>Prøv med<br><em>din egen stue.</em></h2><p>wasla.dk/stue</p><small>Fotoet bliver på din telefon.</small>');
// måling i fotoets egne punkter (540 bred, foto 0..540 x 300..660)
const fx=x=>x/1400*540,fy=y=>300+y/933*360;
let S,sofa,stol,byg0={};const orbit={a:.62,p:.95};
const film=window.film={async start(b0,b1){document.fonts.add(await F.load());await document.fonts.load("800 40px 'Barlow Condensed'");await document.fonts.load("700 40px 'Barlow Condensed'");if(b0){$('b0').src=b0;$('b1').src=b1;await Promise.all([$('b0').decode(),$('b1').decode()])}
  await $('fo').decode();S=MF.S;sofa=S.ting.find(i=>i.t==='hjsofa');stol=S.ting.find(i=>i.t==='laenestol');MF.skjulMark();return 1},
 billede(i,tegn){const vis=(e,v)=>{e.hidden=!v};
  /* 1: krogen. fotoet tæt på sofaen, målebåndet skyder ud */
  const z=mi(1.94,1,ind(sg(i,52,78))),cx=mi(fx(560),270,ind(sg(i,52,78))),cy=mi(fy(520),480,ind(sg(i,52,78))),ty=mi(668,480,ind(sg(i,52,78))),zz=z*(1+.0009*Math.min(i,52));
  rm.style.transform=i<250?'translate('+(270-cx*zz)+'px,'+(ty-cy*zz)+'px) scale('+zz+')':'';
  vis(o1,i<56);if(i<56){[...o1.querySelectorAll('span')].forEach((s,k)=>{const u=sg(i,k*3-9,k*3+2);s.style.transform='translateY('+(1-ud(u))*70+'px) rotate('+(1-ud(u))*7+'deg)';s.style.opacity=u>0?1:0});o1.style.opacity=1-sg(i,50,56)}
  const X0=fx(262),X1=fx(912),Yb=fy(566),P=(x,y)=>[270+(x-cx)*zz,ty+(y-cy)*zz],u=ud(sg(i,14,38)),tb=1-sg(i,52,60);
  let h='';if(i>=12&&i<61){const[a,y]=P(X0,Yb),[b]=P(mi(X0,X1,u),Yb),H=30,cm=Math.round(250*u);h='<g opacity="'+tb+'"><rect x="'+a+'" y="'+(y-H/2)+'" width="'+Math.max(2,b-a)+'" height="'+H+'" fill="#ffd400"/>';const pr=(b-a)/Math.max(1,250*u);for(let q=0;q<=250*u;q+=5){const X=a+q*pr;h+='<path d="M'+X+' '+(y-H/2)+'v'+(q%50===0?H*.72:q%10===0?H*.46:H*.26)+'" stroke="#10302a" stroke-width="'+(q%50===0?2.6:1.5)+'"/>'}
   h+='<rect x="'+(b-3)+'" y="'+(y-H/2-7)+'" width="9" height="'+(H+20)+'" rx="2" fill="#10302a"/><rect x="'+(a-46)+'" y="'+(y-33)+'" width="62" height="62" rx="15" fill="#10302a"/><circle cx="'+(a-15)+'" cy="'+(y-2)+'" r="17" fill="#ffd400"/>';
   const bx=mi(a,b,.5);if(cm>20)h+='<g transform="translate('+Math.max(150,bx)+' '+(y+78)+') scale('+(i>38?1+.12*Math.exp(-(i-38)*.35)*Math.cos((i-38)*.9):1)+')"><rect x="-108" y="-44" width="216" height="82" rx="14" fill="#10302a"/><text text-anchor="middle" y="21" font-size="66" font-weight="800" fill="#ffd400" style="letter-spacing:-.01em">'+cm+' cm</text></g>';h+='</g>'}
  /* 2: linjerne tegnes, og målene kommer frem */
  if(i>=70&&i<160){const f=S.foto,q=ud(sg(i,74,100)),op=1-sg(i,150,160);const p=(x,y)=>fx(x)+' '+fy(y),L=[];for(const[x,y]of[[f.x0,f.y0],[f.x1,f.y0],[f.x0,f.y1],[f.x1,f.y1]]){const k=Math.min(...[[x<f.vx?x:f.W-x,Math.abs(x-f.vx)],[y<f.vy?y:f.H-y,Math.abs(y-f.vy)]].map(([a,b])=>a/b));L.push('M'+p(x,y)+'L'+p(x+(x-f.vx)*k*q,y+(y-f.vy)*k*q))}
   h+='<g opacity="'+op+'"><path pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-q)+'" d="M'+p(f.x0,f.y0)+'L'+p(f.x1,f.y0)+'L'+p(f.x1,f.y1)+'L'+p(f.x0,f.y1)+'Z" fill="none" stroke="#ffd400" stroke-width="4.5"/><path d="'+L.join('')+'" fill="none" stroke="#ffd400" stroke-width="4.5"/>';
   const t2=(x,y,s,a)=>{const w=hop(sg(i,a,a+9));if(w>.01)h+='<g transform="translate('+x+' '+y+') scale('+w+')"><rect x="-62" y="-25" width="124" height="48" rx="9" fill="#ffd400"/><text text-anchor="middle" y="14" font-size="41" font-weight="800" fill="#10302a">'+s+'</text></g>'};t2(fx((f.x0+f.x1)/2),fy(f.y0)-4,'3,89 m',92);t2(fx(f.x0)+2,fy((f.y0+f.y1)/2)-32,'2,50 m',99);h+='</g>'}
  baand.innerHTML=h;
  const T0=180;
  /* 3: stregen fejer hen over fotoet og efterlader modellen */
  const gl=$('gl'),fo=$('fo'),s=ind(sg(i,120,168));
  if(i<250){MF.saet('foto');fo.style.opacity=1;gl.style.opacity=i<120?0:1;const x=mi(590,-50,s),d=46;gl.style.clipPath=i<T0?'polygon('+Math.max(0,x+d)+'px 300px,540px 300px,540px 660px,'+Math.max(0,x-d)+'px 660px)':'inset(300px 0)';sn.innerHTML=i>=120&&i<170?'<path d="M'+(x+d)+' 300L'+(x-d)+' 660"/>':'';mt.style.visibility='visible'}
  /* 4: rummet løfter sig op af fotoet og bliver til en model på skæremåtten */
  if(i>=T0){if(i===T0)film.fra=MF.nu();fo.style.opacity=0;gl.style.opacity=1;const ab=300*(1-ind(sg(i,T0,T0+13)));gl.style.clipPath=ab>.5?'inset('+ab+'px 0)':'';sn.innerHTML='';mt.style.visibility=ab>.5?'visible':'hidden';const k=ind(sg(i,T0,T0+54));orbit.a=.62+.0019*(i-T0)-.35*Math.sin(Math.max(0,i-252)*.0085);orbit.p=.86;rm.style.transform='';if(i<200)MF.loft(1-ind(sg(i,T0,T0+8)));MF.kreds(film.fra,k,orbit.a,orbit.p,1.10,.055)}
  /* 5: skriv, og se om den kan være der */
  const A1='gør sofaen 320 cm bred',A2='gør sofaen 240 cm bred',skriv=(a,t0)=>t0>i?'':a.slice(0,Math.floor((i-t0)*.95));
  vis(felt,i>=228&&i<372);if(i>=228&&i<372){const inn=hop(sg(i,228,240)),ned=ind(sg(i,362,371));felt.style.transform='translateY('+((1-inn)*90+ned*260)+'px)';felt.style.opacity=kl(inn);const t=i<300?skriv(A1,238):skriv(A2,303);felt.firstChild.innerHTML=(t||'<span style="opacity:.45">'+(i<300?'Skriv, hvad du vil ændre':'')+'</span>')+(i%16<9&&(i<264||i>300&&i<328)?'<span style="font-weight:400">|</span>':'');const tr=i>=264&&i<270||i>=329&&i<335;felt.lastChild.style.transform='scale('+(tr?.88:1)+')';felt.lastChild.style.background=tr?'#0b7a5c':'#10302a'}
  const w=i<269?250:i<333?mi(250,320,ud(sg(i,269,282))):mi(320,240,ud(sg(i,333,343)));if(i>=228)MF.sofa(sofa,Math.round(w));
  const nej=i>=285&&i<330,ja=i>=345&&i<374;MF.roed(nej);
  vis(st,nej||ja);if(nej||ja){const a=nej?285:345,uu=hop(sg(i,a,a+8));st.style.background=nej?'#c8321f':'#1d8a63';st.innerHTML=nej?'Nej.<small>Den rammer reolen.</small>':'Ja.<small>Alt står frit.</small>';st.style.transform='scale('+mi(1.7,1,uu)+') rotate('+(nej?-3:-3)+'deg)'+(nej&&i<297?' translateX('+Math.sin(i*2.6)*7*Math.exp(-(i-285)*.28)+'px)':'');st.style.opacity=kl(sg(i,a,a+4))}
  /* 6: farver og gulv på slagene */
  if(i>=380){MF.vaeg(i<390?'#e9e6e0':i<420?'#a9b8a2':'#d9aea6',i<405?'moerk':'sild',i<405?'#b98452':'#5f8064');if(i>=420)MF.lampe()}
  g.forEach((e,k)=>{const[a,b]=[[61,115],[120,175],[182,227],[375,433],[438,491]][k],on=i>=a&&i<b;vis(e,on);if(on){const q=hop(sg(i,a,a+9)),v=ind(sg(i,b-5,b));e.style.transform='translateX('+((q-1)*60-v*700)+'px) rotate('+(-2+(1-q)*-6)+'deg) scale('+mi(.7,1,kl(q))+')';e.style.opacity=kl(sg(i,a,a+3))}});
  /* 7: det færdige billede, dag og aften */
  vis(foto2,i>=435&&i<505);if(i>=435&&i<505){const k=1.02+.0011*(i-435);$('b0').style.transform=$('b1').style.transform='scale('+k+')';$('b1').style.opacity=ind(sg(i,462,474));foto2.style.clipPath='inset(0 0 '+(1-ind(sg(i,435,445)))*100+'% 0)'}
  /* 8: slutkort */
  vis(slut,i>=492);if(i>=492){const j=i-492;slut.style.transform='translateY('+(1-ud(j/12))*960+'px)';$('bue').style.strokeDashoffset=1-ind(sg(j,10,30));$('p1').setAttribute('r',20*hop(sg(j,6,16)));$('p2').setAttribute('r',Math.max(0,20*hop(sg(j,26,37))));const a=slut.children;a[1].style.opacity=sg(j,14,22);a[1].style.transform='translateY('+(1-ud(sg(j,14,26)))*36+'px)';const pp=hop(sg(j,30,41));a[2].style.opacity=sg(j,30,34);a[2].style.transform='translateX(-50%) scale('+mi(.6,1,pp)*(1+.018*Math.sin(Math.max(0,j-45)*.21))+')';a[3].style.opacity=sg(j,42,50)}
  if(tegn&&i<446)MF.tegn()}};
})()`;
