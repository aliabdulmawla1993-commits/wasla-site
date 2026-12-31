import {FCSS,FJS} from './faelles.mjs';
export const N=270;
export async function aabn(p,{en,fs,SK}){
 await p.route('**/butik-3d.html*', async r=>{ let t=fs.readFileSync('/home/claude/demoer/cases/butik-3d.html','utf8');
  t=en(t,"const PRMAX=Math.min(devicePixelRatio||1,coarse?1.5:1.6)","const PRMAX="+SK);
  t=en(t,"function frame(){","function frame(){if(window.FILM)return;");
  t=en(t,"window.BUTIK={TG,LK,","window.BUTIK={THREE,R,scene,cam,BAGT,beamM,dust,SIGN,RUM,INV,sonde,skyggeTrin,dustTick,get staff(){return staffW},FIG:()=>FIG,setIntro(v){intro=v;},tegnLook,tegnKas,STEDER,TG,LK,");
  await r.fulfill({contentType:'text/html; charset=utf-8',body:t}); });
 await p.goto('http://127.0.0.1:8126/cases/butik-3d.html',{waitUntil:'load',timeout:120000}); await p.waitForFunction(()=>window.BUTIK_ALL,null,{timeout:240000}); await p.waitForTimeout(3000);
 await p.evaluate(()=>{window.FILM=true;const B=BUTIK;B.setIntro(null);B.BAGT.U.uVarer.value=1;B.sonde();});
}
export const CSS=FCSS+`#gl{transition:none!important}#film .bl{position:absolute;inset:0;mix-blend-mode:multiply;background:#5b7fc4;opacity:0}#film::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,8,0) 38%,rgba(0,0,8,.72));z-index:0}#film .t{z-index:2}`;
export const SIDE='()=>{'+FJS+`
 const B=window.BUTIK,U=B.BAGT.U,V=(x,y,z)=>new B.THREE.Vector3(x,y,z),c=B.cam,gl=document.getElementById('gl');const sv=document.createElement('div');sv.innerHTML='<svg width="0" height="0" style="position:absolute"><filter id="nat" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter></svg>';F.append(sv);const fm=sv.querySelector('feColorMatrix');
 const L0=[12.2,10.3,8.2],S0=[2.05,1.86,1.59],H0=[.36,.55,1.0];const bm=B.beamM&&(Array.isArray(B.beamM)?B.beamM:[B.beamM]);const bo=bm?bm.map(m=>m.opacity):[];
 /* k: 1 = butikkens lys er tændt, 0 = slukket */
 const lys=k=>{const d=1-k;U.uLamp.value.setRGB(...L0.map((v,i)=>v*mi(.16,1,k)*[1-.25*d,1,1+.45*d][i]));U.uSun.value.setRGB(...S0.map(v=>v*mi(.25,1,k)));U.uSky.value.setRGB(...H0.map(v=>v*mi(2.2,1,k)));U.uTaend.value=mi(.02,1,k);if(bm)bm.forEach((m,i)=>m.opacity=bo[i]*k);if(d<.01){gl.style.filter='contrast(1.04)';return;}/* nat: dæmpet farve, blåt skær og dybe skygger */const m=[.40,.52,.80],g=.62*d,o=-.045*d,r=[];for(let i=0;i<3;i++){const f=mi(1,m[i]*.92,d);for(let j=0;j<3;j++)r.push((((i===j?1-g:0)+g*[.30,.59,.11][j])*f).toFixed(4));r.push(0,o.toFixed(4));}fm.setAttribute('values',r.join(' ')+' 0 0 0 1 0');gl.style.filter='url(#nat)';};
 const se=(p,l,f,rol=0)=>{c.position.set(...p);c.up.set(Math.sin(rol),Math.cos(rol),0);c.lookAt(...l);c.fov=f;c.aspect=innerWidth/innerHeight;c.clearViewOffset&&c.clearViewOffset();c.updateProjectionMatrix();c.updateMatrixWorld();};
 /* Jonas: står som en udstillingsdukke, til lyset går. hoved = [drej, nik], klip og tid for armene */
 const mand=(x,z,r,vis=true,hoved=[0,0],klip='idle',t=0)=>{const s=B.staff;if(!s)return;s.visible=vis;s.position.x=x;s.position.z=z;s.rotation.y=r;B.FIG().saet(klip,t,...hoved);s.updateMatrixWorld(true);};
 const M1="font:700 34px/1 SMono,monospace;letter-spacing:-.02em;color:#f4efe6;text-shadow:0 2px 16px #000";
 tekst('Butikken lukker kl. 23.','top:352px;'+M1,.7,2.5,.12,.2);tekst('Han gør ikke.','top:352px;'+M1,5.35,6.7,.12,.2);
 tekst('DEN SIDSTE KUNDE','top:150px;font:700 92px/1 SMono,monospace;letter-spacing:-.05em;color:#ff6a3d;z-index:3',9.0,11.0,.05,.35,(e,u,s)=>{const n=Math.floor(Math.max(0,s)*26);e.textContent='DEN SIDSTE KUNDE'.slice(0,Math.max(0,n))||' ';});
 tekst('Kun i Wasla Biograf','top:268px;font:600 19px/1 Inter,system-ui,sans-serif;color:rgba(255,255,255,.9);z-index:3',9.9,11.0,.4,.35);
 window.film={B,se,mand,lys,async start(){lys(1);},
 billede(i,tegn){const s=i/24;
  /* lyset blinker */
  const blink=(a,b,m)=>s>=a&&s<b&&Math.sin(i*m)+Math.sin(i*m*1.9)>.35;let k=1;if(s>=2.62){k=0;if(blink(3.55,3.80,5.1)||blink(4.35,4.62,4.3))k=.75;}if(s>=6.75&&s<8.55)k=blink(6.75,7.5,3.7)?.8:(s>7.5&&s<8.55?1:0);lys(k);
  B.dustTick&&B.dustTick(1/24);B.skyggeTrin&&B.skyggeTrin();
  /* 1: lyset er tændt, og han ligner en af butikkens dukker. 2: lyset går. For hvert blink står han tættere på */
  if(s<2.62){const u=s/2.62;se([-1.5+.3*u,1.55,3.9-.55*u],[.45,1.42,-4],50);mand(1.72,-2.62,-.42);}
  else if(s<5.0){const u=(s-2.62)/2.38;se([-1.2+.1*u,1.55,3.35-.35*u],[.45,1.42,-4],50);const t=s<3.62?0:s<4.45?1:2;mand([1.72,1.02,.30][t],[-2.62,-.95,.55][t],[-.42,-.40,-.42][t],true,[[0,0],[-.12,.02],[-.18,.06]][t]);}
  else if(s<6.75){const u=(s-5.0)/1.75;se([-3.6+1.0*u,1.42,2.35],[-1.5+.9*u,1.35,-.4],46);const x=-1.80,z=-.95,a=Math.atan2(c.position.x-x,c.position.z-z);mand(x,z,.20,true,[Math.max(-1.1,Math.min(1.1,a-.20)),.03]);}
  else if(s<8.55){const u=(s-6.75)/1.8;const w=s>7.5?.02*Math.sin(i*2.3)*Math.exp(-(s-7.5)*3):0;se([-1.05+w,1.62,3.05-.15*u],[-.35,1.60,-1],s>7.5?mi(46,41,ud((s-7.5)/.5)):50);if(s<=7.5)mand(.75,-1.1,-.40,true,[-.05,.03]);else mand(-.60,1.72,-.24,true,[-.06,.02],'vink',Math.min(2.0,.42+(s-7.5)*1.15));}
  if(!tegn)return;B.R.render(B.scene,c);sort(Math.max(1-bl(s/.5),s>2.62&&s<2.80?.75:0,1-bl(Math.abs(s-5.0)/.07),1-bl(Math.abs(s-6.75)/.07),s>=8.55?1:0));tekster(s);}};
}`;
