// Tøjbutikken: alt, hvad der sker i reelen, billede for billede. 30 pr. sekund, 13 billeder pr. slag (138,5 slag/min), 52 pr. takt, 46 slag = 598
export const N=598;
export const SIDE='('+(function(){
const B=window.BUTIK,T=B.THREE,U=B.BAGT.U,kl=(v,a,b)=>Math.max(a,Math.min(b,v)),mi=(a,b,t)=>a+(b-a)*t,bl=t=>{t=kl(t,0,1);return t*t*(3-2*t);},ud=t=>1-Math.pow(1-kl(t,0,1),3),ie=t=>{t=kl(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},GR=Math.PI/180;
const css=`
@font-face{font-family:Bon;src:url(/film/vt.woff2)}
*,*::before,*::after{animation:none!important;transition:none!important}
.top,.help,.map,.maplbl,.badge,.bub,.strm,.toast,.view .vh,.view .bar span,#vclose,#load,.card .x,#ckind{display:none!important}
#gl{left:-28px!important;right:auto!important;width:calc(100% + 56px)!important}
.near{transform:translate(-50%,-100%) scale(1.42)!important;transform-origin:50% 100%;background:rgba(18,15,12,.9)!important;backdrop-filter:none!important}
.joy{display:block!important;left:44px!important;bottom:214px!important;transform:scale(1.3);transform-origin:0 100%;opacity:0;background:rgba(18,15,12,.62)!important;backdrop-filter:none!important}
.card{right:40px!important;bottom:186px!important;top:auto!important;transform-origin:100% 100%;width:340px!important}
.view{background:none!important}.view .bar{left:0!important;right:0!important;bottom:188px!important}.view .bar .btn{font-size:25px!important;min-height:74px!important;padding:0 50px!important;box-shadow:0 12px 30px rgba(60,40,20,.28)}
#film{position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden;perspective:1500px;perspective-origin:50% 46%}
#film .doer{position:absolute;left:-2px;right:-2px;top:-2px;bottom:-2px;transform-origin:0 50%;backface-visibility:hidden}
#film .glas{position:absolute;inset:0;overflow:hidden}
#film .glas::before{content:'';position:absolute;inset:-20px;background:url(/media/butik/t/gade.webp) 50% 22%/1500px auto;filter:blur(5px) brightness(1.15);opacity:.17;mix-blend-mode:screen}
#film .glas::after{content:'';position:absolute;inset:0;background:linear-gradient(112deg,rgba(170,200,255,0) 20%,rgba(170,200,255,.10) 30%,rgba(170,200,255,.03) 42%,rgba(170,200,255,0) 43%,rgba(170,200,255,0) 58%,rgba(170,200,255,.07) 66%,rgba(170,200,255,0) 74%)}
#film .kar{position:absolute;inset:0;box-shadow:inset 0 0 0 30px #0f0d0c,inset 0 0 0 31.5px rgba(150,180,230,.38),inset 0 0 60px 30px rgba(0,0,0,.55)}
#film .bund{position:absolute;left:0;right:0;bottom:0;height:118px;background:linear-gradient(#1a1715,#0c0a09);border-top:1.5px solid rgba(150,180,230,.34)}
#film .greb{position:absolute;right:46px;top:452px;width:15px;height:236px;border-radius:9px;background:linear-gradient(90deg,#39414d,#cdd7e6 34%,#8c97a8 60%,#2a313b);box-shadow:-9px 7px 12px rgba(0,0,0,.5)}
#film .skilt{position:absolute;left:270px;top:478px;transform-origin:0 0}
#film .skilt svg{position:absolute;left:-152px;top:0;overflow:visible}
#film .bon{position:absolute;left:62px;top:0;width:416px;font-family:Bon;color:#17130f;display:none;filter:drop-shadow(0 13px 16px rgba(0,0,0,.42))}
#film .bon>div,#film .kvit>div{background:linear-gradient(#e9e6dd,#fdfcf8 60px);--z:9px;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--z)),${Array.from({length:32},(_,i)=>`${100-(i+.5)*3.125}% 100%,${100-(i+1)*3.125}% calc(100% - var(--z))`).join(',')})}
#film .bon>div{padding:110px 27px 24px}
#film .bh{display:flex;justify-content:space-between;font-size:27px;line-height:1;opacity:.66;margin-bottom:8px}
#film .bt{font-size:61px;line-height:.90;white-space:nowrap}
#film .kvit{position:absolute;left:46px;top:0;width:448px;font-family:Bon;color:#17130f;display:none;filter:drop-shadow(0 20px 34px rgba(0,0,0,.55))}
#film .kvit>div{padding:108px 32px 24px;text-align:center}
#film .str{border-top:3px dashed rgba(23,19,15,.55);margin:9px 0 7px}
#film .ln{display:flex;justify-content:space-between;font-size:32px;line-height:.98;text-align:left}
#film .sto{font-size:61px;line-height:.92;white-space:nowrap}
#film .streg{display:flex;height:44px;margin:12px auto 9px;width:300px;justify-content:space-between}
#film .streg i{background:#17130f;display:block;height:100%}
#film .lil{font-size:23px;line-height:1.02;opacity:.74}
#film .tap{position:absolute;left:0;top:0;width:0;height:0;display:none}#film .tap i{position:absolute;border-radius:50%;transform:translate(-50%,-50%);width:56px;height:56px}
#film .tap .p{background:rgba(255,181,71,.62);box-shadow:0 0 0 3px #fff,0 8px 24px rgba(0,0,0,.45)}#film .tap .b{border:3.5px solid #ffb547}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const F=document.createElement('div');F.id='film';document.body.append(F);
/* [kommer, rives af, klokken, linjer, størrelser] */
const BON=[[-9,55,'KL.','23.07','DU HAR LUKKET.'],[58,146,'23.08','KUNDEN GÅR IND','ALLIGEVEL.'],[218,327,'23.09','SER JAKKEN','FRA ALLE SIDER.'],[329,404,'23.10','1 COWBOYJAKKE','LAGT I KURVEN.'],[414,466,'23.11','OG DIT NAVN','PÅ SKILTET.']];
const rnd=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(77);
F.innerHTML=`<div class="doer"><div class="glas"></div><div class="kar"></div><div class="bund"></div><div class="greb"></div><div class="skilt"><svg width="304" height="190" viewBox="0 0 304 190"><path d="M152 6 L34 78 M152 6 L270 78" stroke="#d9d2c4" stroke-width="2.6" fill="none" opacity=".85"/><circle cx="152" cy="6" r="7" fill="#d9dfe8"/><circle cx="152" cy="6" r="3" fill="#59616d"/><rect x="4" y="74" width="296" height="106" rx="13" fill="#0c0908" opacity=".5" transform="translate(5 9)"/><rect x="4" y="74" width="296" height="106" rx="13" fill="#c8281c"/><rect x="11.5" y="81.5" width="281" height="91" rx="8" fill="none" stroke="#fff4ea" stroke-width="3"/><circle cx="34" cy="80" r="4" fill="#5b110b"/><circle cx="270" cy="80" r="4" fill="#5b110b"/><text x="152" y="147.5" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="57" letter-spacing="-.4" fill="#fff4ea">LUKKET</text></svg></div></div>
${BON.map((b,i)=>`<div class="bon"><div>${i?`<div class="bh"><span>KL. ${b[2]}</span><span>WASLA.DK</span></div><div class="bt">${b[3]}</div><div class="bt">${b[4]}</div>`:`<div class="bt" style="font-size:104px;line-height:.72;margin-bottom:6px">KL. ${b[3]}</div><div class="bt">${b[4]}</div>`}</div></div>`).join('')}
<div class="kvit"><div><svg width="150" height="38" viewBox="0 0 150 38"><path d="M5.5 26 C 12.5 9, 27 9, 34 26" fill="none" stroke="#17130f" stroke-width="3.8" stroke-linecap="round"/><circle cx="5.5" cy="26" r="5.4" fill="#17130f"/><circle cx="34" cy="26" r="5.4" fill="#e07b00"/><text x="49" y="32" font-family="Archivo" font-weight="900" font-size="32" letter-spacing="-1" fill="#17130f">Wasla</text></svg>
<div class="ln" style="margin-top:5px"><span>KVITTERING</span><span>KL. 23.12</span></div><div class="str"></div><div class="ln"><span>1 BUTIK I 3D</span></div><div class="ln"><span>1 GÅTUR MELLEM VARERNE</span></div><div class="ln"><span>1 SKILT MED DIT NAVN</span></div><div class="str"></div>
<div class="sto">SKAL DIN BUTIK</div><div class="sto">OGSÅ HAVE ÅBENT</div><div class="sto" style="margin-bottom:4px">KL. 23?</div><div class="str"></div><div class="sto" style="font-size:94px;line-height:.74;margin-top:4px">WASLA.DK</div><div class="sto" style="font-size:70px">60 48 44 70</div>
<div class="streg">${Array.from({length:47},()=>`<i style="width:${1.5+Math.floor(rnd()*3)*1.6}px"></i>`).join('')}</div><div class="lil">DEMO FRA WASLA. BUTIKKEN ER OPFUNDET.</div><div class="lil">3D-TØJ: CC BY 4.0, SE NAVNE PÅ SIDEN</div></div></div>
<div class="tap"><i class="b"></i><i class="p"></i></div>`;
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',0);sv.setAttribute('height',0);sv.style.position='absolute';sv.innerHTML='<filter id="drej" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0 0"/></filter>';document.body.append(sv);const fb=sv.querySelector('feGaussianBlur');
const q=s=>F.querySelector(s),$=i=>document.getElementById(i),gl=$('gl'),bons=[...F.querySelectorAll('.bon')],kv=q('.kvit'),doer=q('.doer'),W=innerWidth,H=innerHeight,near=$('near'),joy=$('joy'),knob=$('knob'),card=$('card'),view=$('view');
/* rutens nøglepunkter: billede, x, z, drej (grader, venstre er plus), op/ned, brændvidde, løft af billedet */
const VEJ=[[0,0,3.80,0,.4,70,0],[54,0,3.70,0,.4,70,0],[92,.14,2.42,-11,-3,70,0],[124,-.50,2.22,27,-5.5,69,0],[152,-1.60,2.44,5,-7,64,0],[166,-1.70,2.36,3,-7,63,0],[180,-1.70,2.34,3,-7,63,150],[338,-1.70,2.34,3,-7,63,0],[372,-.22,1.95,-13,1,64,0],[408,0,.55,0,5,60,0],[470,0,.30,0,5.2,59,0],[598,0,.05,0,5.2,58,0]];
const kurve=(K,x,c)=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=kl((x-a[0])/h,0,1),d=(b[c]-a[c])/h,tan=j=>{if(j<=0||j>=K.length-1)return 0;const p=(K[j][c]-K[j-1][c])/(K[j][0]-K[j-1][0]),n=(K[j+1][c]-K[j][c])/(K[j+1][0]-K[j][0]);if(p*n<=0)return 0;const w1=2*(K[j+1][0]-K[j][0])+(K[j][0]-K[j-1][0]),w2=(K[j+1][0]-K[j][0])+2*(K[j][0]-K[j-1][0]);return(w1+w2)/(w1/p+w2/n);},m0=tan(i)*h,m1=tan(i+1)*h,u2=u*u,u3=u2*u;return a[c]*(2*u3-3*u2+1)+m0*(u3-2*u2+u)+b[c]*(-2*u3+3*u2)+m1*(u3-u2);};
/* lyset: et lag ad gangen */
const G={sky:U.uSky.value.clone(),sun:U.uSun.value.clone(),lamp:U.uLamp.value.clone(),li:[],ba:[],st:[]};
B.scene.traverse(o=>{if(o.isHemisphereLight)G.li.push([o,o.intensity,'h']);else if(o.isSpotLight)G.li.push([o,o.intensity,'s']);else if(o.isPointLight)G.li.push([o,o.intensity,'l']);});
{const set=new Set();B.scene.traverse(o=>{if(!o.isMesh||set.has(o))return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(!m||set.has(m))continue;set.add(m);let p=o,skilt=false;while(p){if(p===B.SIGN)skilt=true;p=p.parent;}
 if(o.name==='lys'){G.ly=[...(G.ly||[]),o];continue;}if(m.isMeshBasicMaterial&&!skilt&&!(o.geometry.parameters&&o.geometry.parameters.width===48))G.ba.push([m,m.color.clone()]);if(m.isMeshStandardMaterial)G.st.push([m,m.envMapIntensity,m.emissiveIntensity,!!(m.emissive&&(m.emissive.r+m.emissive.g+m.emissive.b)>.01)]);}});}
let lysNu='';const lys=(s,l)=>{const k=s.toFixed(3)+l.toFixed(3);if(k===lysNu)return;lysNu=k;U.uSky.value.copy(G.sky).multiplyScalar(mi(1.9,1,l));U.uSun.value.copy(G.sun).multiplyScalar(s);U.uLamp.value.copy(G.lamp).multiplyScalar(l);U.uTaend.value=l;
 for(const[o,v,a]of G.li)o.intensity=v*(a==='s'?s:a==='l'?l:mi(.10,1,l));for(const o of G.ly||[])o.visible=l>.02;for(const[m,c]of G.ba)m.color.copy(c).multiplyScalar(mi(.10,1,Math.max(s*.9,l)));for(const[m,e,x,g]of G.st){m.envMapIntensity=e*mi(.05,1,.45*s+.55*l);if(g)m.emissiveIntensity=x*l;}
 B.beamM.uniforms.a.value=.13*s;};
let I=0;const eu=new T.Euler(0,0,0,'YXZ');let yF=null,sl=0;
const slor=()=>{if(sl<.9)return'none';fb.setAttribute('stdDeviation',Math.min(sl,9.3).toFixed(2)+' 0');return'url(#drej)';};
const JK='Cowboyjakke';let jak=null,mb=[0,0],vG=0;
const skriv=['KÆLDEREN'];const GL='KÆLDEREN',NY='DIN BUTIK';
window.film={
async start(){await Promise.all(['63px Bon','900 60px Archivo'].map(f=>document.fonts.load(f,'ÆØÅ')));jak=B.items.find(i=>i.userData.p.n===JK);B.R.shadowMap.needsUpdate=true;B.closeView();B.SIGN.tegn(GL);this.t=GL;},
billede(i,tegn){I=i;const dt=1/30;
 /* skiltet: det gamle navn slettes, og det nye skrives */
 {const n=i<407?GL.length:Math.max(0,GL.length-(i-406)),m=i<416?0:Math.min(NY.length,1+Math.floor((i-416)/3.25)),s=i<416?GL.slice(0,n):NY.slice(0,m);if(s!==this.t){this.t=s;B.SIGN.tegn(s||' ');}}
 /* lys */
 const s=i<52?0:[.85,.18,.95,.6][i-52]??1,l=i<65?0:[.7,.3,.95][i-65]??1;lys(s,l);
 /* kort og 3D-visning */
 if(i===169)B.openCard(jak);
 if(i===195)[...$('csz').children].find(b=>b.textContent==='M').click();
 if(i===208)B.openView();
 if(i===325)B.addCur();
 if(i===338){B.closeView();card.classList.remove('on');document.body.classList.remove('carding');}
 const iv=i>=208&&i<338;
 B.dustTick(20+i/30);B.staffTick(dt);
 let yaw=0;
 if(!iv){const c=B.cam,gang=kl((i-56)/10,0,1)*(1-bl((i-150)/12))+(i>=338?bl((i-340)/8)*(1-bl((i-400)/12)):0);yaw=kurve(VEJ,i,3)*GR;
  B.setPos(kurve(VEJ,i,1),kurve(VEJ,i,2),yaw,kurve(VEJ,i,4)*GR);c.fov=kurve(VEJ,i,5);c.aspect=W/H;c.setViewOffset(W,H,-28,i<208?kurve(VEJ,i,6):0,W+56,H);c.position.set(kurve(VEJ,i,1),1.62+.013*gang*Math.sin(i*.62),kurve(VEJ,i,2));c.rotation.set(kurve(VEJ,i,4)*GR,yaw,0,'YXZ');c.updateMatrixWorld();
  if(tegn){B.R.shadowMap.needsUpdate=i%2===0||i<70;B.R.toneMappingExposure=1;B.R.render(B.scene,c);}
  sl=yF==null?0:Math.abs(yaw-yF)*(H/2)/Math.tan(c.fov*GR/2)*.5/3.46;yF=yaw;}
 else{const c=B.vCam;if(i===208)vG=B.v.vDist;const u=(-bl((i-216)/36)*180-bl((i-264)/38)*180)*GR*-1,ind=1+.22*(1-ud((i-208)/9)),pu=i>=327?Math.pow(kl((i-327)/10,0,1),1.7):0,D=vG*.95*ind,o=B.v.vObj;
  o.rotation.y=-u+pu*1.4;o.scale.setScalar(Math.max(.001,1-pu));o.position.y=pu*.5*B.v.vH;c.fov=45;c.aspect=W/H;c.setViewOffset(W,H,-28,-26,W+56,H);c.position.set(0,B.v.vH+Math.sin(.10)*D,Math.cos(.10)*D);c.lookAt(0,B.v.vH,0);c.updateMatrixWorld();
  if(tegn){B.R.shadowMap.needsUpdate=true;B.R.toneMappingExposure=1;B.R.render(B.vScene,c);}sl=0;yF=null;}
 if(!tegn)return;
 const slut=bl((i-466)/16);gl.style.filter=slut>0?`brightness(${1-.52*slut}) blur(${5*slut}px)`:slor();
 /* varens skilt */
 if(i>=151&&i<172){B.nearTick();near.style.left=near.dataset.x+'px';near.style.opacity=ud((i-151)/6)*(1-bl((i-168)/4));near.style.visibility='visible';}else{near.style.opacity=0;near.style.visibility='hidden';}
 /* kortet */
 if(i>=169&&i<208){const u=ud((i-169)/8);card.style.opacity=u;card.style.transform=`translateY(${(1-u)*60}px) scale(1.32)`;}
 {const r=$('cview');r.style.background=i>=205&&i<208?'rgba(0,0,0,.12)':'';}
 const vb=$('vadd');if(iv){const u=ud((i-212)/9),n=i>=322&&i<329?1-.07*bl((i-321)/3):1;vb.style.opacity=u*(1-bl((i-332)/5));vb.style.transform=`translateY(${(1-u)*50}px) scale(${n})`;}
 /* døren */
 {const u=ie((i-52)/27);doer.style.display=i<78?'block':'none';doer.style.transform=`translateZ(${mi(0,230,bl((i-54)/24))}px) rotateY(${98*u}deg)`;q('.skilt').style.transform=`rotate(${(i<52?1.1*Math.sin(i*.105)*Math.exp(-i*.012):5*Math.sin((i-52)*.42)*Math.exp(-(i-52)*.04))}deg)`;}
 /* styrepinden */
 {const o=ud((i-66)/8)*(1-bl((i-144)/8));joy.style.opacity=i>=66&&i<153?o:0;const a=i<110?mi(-.1,.35,bl((i-80)/20)):mi(.35,-.75,bl((i-108)/16)),r=bl((i-70)/8)*(1-bl((i-140)/7));this.kn=[Math.sin(a)*34*r,-Math.cos(a)*34*r];knob.style.transform=`translate(${this.kn[0]}px,${this.kn[1]}px)`;}
 /* bonerne printes i ryk og rives af */
 bons.forEach((b,n)=>{const[a,z]=BON[n];const on=i>=a&&i<z+15;b.style.display=on?'block':'none';if(!on)return;const h=b.offsetHeight+14,k=5,t=(i-a)/3.25,tr=Math.min(k,Math.floor(t)+ud((t%1)/.62)),y=-h*(1-kl(tr/k,0,1));let dy=0,r=0,o=1;if(i>=z){const w=i-z;dy=4.4*w*w;r=.75*w*(n%2?-1:1);}b.style.transform=`translate(${i>=z?(n%2?-1.6:1.6)*(i-z):0}px,${y+dy}px) rotate(${r}deg)`;b.style.transformOrigin='50% 0';b.style.zIndex=i>=z?5:3;});
 {const on=i>=468;kv.style.display=on?'block':'none';if(on){const h=kv.offsetHeight+14,k=13,t=(i-468)/3.25,tr=Math.min(k,Math.floor(t)+ud((t%1)/.62));kv.style.transform=`translateY(${-h*(1-kl(tr/k,0,1))}px)`;}}
 /* fingeren */
 const tp=q('.tap'),P=q('.tap .p'),R=q('.tap .b');let vis=false;
 const tryk=(a,k,z,f,klip)=>{if(i<a||i>z||(klip&&i>=k))return;if(i<=k)mb=f();vis=true;const fr=ud((i-a)/7),ned=i<k?1-.2*bl((i-(k-4))/4):.8+.2*ud((i-k)/5),w=1-bl((i-(z-7))/7),r=ud((i-k)/13);tp.style.transform=`translate(${mb[0]}px,${mb[1]+(1-fr)*60}px)`;P.style.cssText=`opacity:${fr*w};transform:translate(-50%,-50%) scale(${ned})`;R.style.cssText=`opacity:${i>=k?(1-r)*.95:0};transform:translate(-50%,-50%) scale(${1+r*2.1})`;};
 const mid=(e,x=.5,y=.6)=>{const r=e.getBoundingClientRect();return[r.left+r.width*x,r.top+r.height*y];};
 tryk(39,52,66,()=>mid(q('.greb'),.5,.42));
 if(i>=68&&i<148){vis=true;const r=joy.getBoundingClientRect(),a=ud((i-68)/6)*(1-bl((i-141)/7));tp.style.transform=`translate(${r.left+r.width/2+this.kn[0]*1.3}px,${r.top+r.height/2+this.kn[1]*1.3}px)`;P.style.cssText=`opacity:${a*.92};transform:translate(-50%,-50%) scale(.9)`;R.style.opacity=0;}
 tryk(157,169,180,()=>[272,430]);
 tryk(184,195,202,()=>mid([...$('csz').children].find(b=>b.textContent==='M')||card));
 tryk(202,208,218,()=>mid($('cview')),true);
 for(const s of[[214,218,252,258],[262,265,302,308]])if(i>=s[0]&&i<=s[3]&&i>218){vis=true;const u=bl((i-s[1])/(s[2]-s[1])),a=ud((i-s[0])/5)*(1-bl((i-s[2])/(s[3]-s[2])));tp.style.transform=`translate(${mi(420,110,u)}px,${650-10*Math.sin(Math.PI*u)}px)`;P.style.cssText=`opacity:${a};transform:translate(-50%,-50%) scale(.88)`;R.style.opacity=0;}
 tryk(314,325,337,()=>mid(vb));
 tp.style.display=vis?'block':'none';
}};
}).toString()+')()';
