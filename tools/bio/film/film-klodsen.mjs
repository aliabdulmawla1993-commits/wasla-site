import {FCSS,FJS} from './faelles.mjs';
export const N=304;
export async function aabn(p,{en,fs,SK}){
 await p.route('**/legetoej-3d.html*', async r=>{ let t=fs.readFileSync('/arbejde/wasla-site/cases/legetoej-3d.html','utf8');
  t=en(t,"function frame(){if(document.hidden)","function frame(){if(window.FILM)return;if(document.hidden)");
  t=en(t,"const PRMAX=Math.min(devicePixelRatio||1,coarse?1.5:1.6)","const PRMAX="+SK);
  t=en(t,"window.TOY={THREE,","window.TOY={hemi,ret,get natg(){return natg},get skyer(){return skyer},get gade(){return gade},togNu,get staff(){return staffW},FIG:()=>FIG,boldTrin,raceTrin,mixers,AEND,hop,sigLuk:()=>{bub.classList.remove('on');},THREE,");
  await r.fulfill({contentType:'text/html; charset=utf-8',body:t}); });
 await p.goto('http://127.0.0.1:8126/cases/legetoej-3d.html',{waitUntil:'load',timeout:120000}); await p.waitForFunction(()=>window.TOY_OK,null,{timeout:240000}); await p.waitForTimeout(3000); await p.evaluate(()=>{window.FILM=true;TOY.skip();});
}
export const CSS=FCSS+`#gl{filter:contrast(1.05) saturate(1.06)}#film::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(6,6,20,0) 45%,rgba(6,6,20,.6))}`;
export const SIDE='()=>{'+FJS+`
 const B=window.TOY,V=(x,y,z)=>new B.THREE.Vector3(x,y,z),c=B.cam;let til=0;const farve=(k)=>{B.lysNu(k);if(k>.02){const U=B.U,d=k;U.uSky.value.setRGB(mi(U.uSky.value.r,.13,d),mi(U.uSky.value.g,.22,d),mi(U.uSky.value.b,.58,d));U.uSun.value.setRGB(.62*d,.88*d,1.75*d);U.uLamp.value.setRGB(mi(2.35,.13,d),mi(2.14,.10,d),mi(1.76,.10,d));B.hemi.color.setRGB(mi(1,.45,d),mi(.98,.62,d),mi(.94,1.2,d));B.hemi.intensity=mi(.95,.50,d);B.ret.color.setRGB(mi(1,.5,d),mi(.94,.7,d),mi(.86,1.25,d));B.ret.intensity=mi(1.5,.62,d);if(B.skyer)B.skyer.color.setRGB(mi(1,.10,d),mi(1,.14,d),mi(1,.30,d));}};
 tekst('Kl. 20 slukker lyset.','top:330px;font:400 40px/1 Bagel,sans-serif;text-shadow:0 2px 20px rgba(0,0,30,.8)',1.25,2.75,.25,.3);tekst('Så går de i gang.','top:330px;font:400 40px/1 Bagel,sans-serif;text-shadow:0 2px 20px rgba(0,0,30,.8)',5.0,6.4,.25,.3);
 tekst('Når Klodsen lukker','top:262px;font:400 98px/1 Bagel,sans-serif;color:#ffc93c;text-shadow:0 6px 0 rgba(120,50,0,.55),0 10px 50px rgba(0,0,20,.7)',10.60,12.55,.45,.45,(e,u,s)=>{e.style.transform='scale('+(1-.12*Math.exp(-Math.max(0,s)*7))+')';});
 tekst('Kun i Wasla Biograf','top:378px;font:600 19px/1 Inter,system-ui,sans-serif;color:rgba(255,255,255,.92)',11.10,12.55,.5,.45);
 const se=(p,l,f,rol=0)=>{c.position.set(...p);c.up.set(Math.sin(rol),Math.cos(rol),0);c.lookAt(...l);c.fov=f;c.aspect=innerWidth/innerHeight;c.clearViewOffset&&c.clearViewOffset();c.updateProjectionMatrix();c.updateMatrixWorld();};
 window.film={async start(){B.scene.traverse(o=>{const g=o.geometry&&o.geometry.parameters;if(g&&Math.abs(g.width-.46)<.001&&Math.abs(g.height-.1725)<.001)o.visible=false;});farve(0);B.sonde();this.m=false;},
 billede(i,tegn){const s=i/24,dt=1/24;let k=s<1.2?0:s<1.75?.55*bl((s-1.2)/.07):.55+.45*bl((s-1.75)/.07);farve(k);if(!this.m&&k>=1){this.m=true;B.sonde();farve(1);}
  if(i===63){B.train.t=22.0;B.train.fart=2.2;}if(i>=108&&i<158&&i%7===0)B.hop(-2.6+Math.sin(i)*.7,6.2+Math.cos(i*1.7)*.7);if(i===154){B.RACE.fart=2.6;B.RACE.b[0].s=3.0;B.RACE.b[1].s=3.35;}
  B.trin2(dt,40+s);B.sigLuk();farve(k);if(s>=6.45&&s<8.15){B.U.uSky.value.multiplyScalar(2.2);B.U.uLamp.value.setRGB(.42,.30,.18);}if(s>=8.15&&s<9.90){B.U.uSky.value.multiplyScalar(2.0);B.U.uLamp.value.setRGB(.34,.25,.16);B.hemi.intensity=.80;}if(s>=9.90){B.U.uSky.value.multiplyScalar(1.9);B.U.uLamp.value.setRGB(.30,.21,.15);B.hemi.intensity=.7;}
  if(s<2.62){const u=s/2.62;se([.5-.3*u,1.72,9.0-1.1*u],[.1,1.95,-2],54);}
  else if(s<4.55){/* med toget */const t=B.train,[x,z,r]=t.at(t.t-2.15),[a,b]=t.at(t.t+.9);se([x,t.y+.50,z],[a,t.y+.10,b],60,.05*Math.sin(s*3));}
  else if(s<6.45){const u=(s-4.55)/1.9;se([-5.55+.5*u,1.02+.12*u,8.35-.1*u],[-6.35+.75*u,.92,5.9],52);}
  else if(s<8.15){const q=B.RACE.b[0],[x,z,r]=B.RACE.at(q.s-.62,q.o*.2),[a,b]=B.RACE.at(q.s+.75,q.o*.2);se([x,.99,z],[a,.70,b],62,.06*Math.sin(s*4));}
  else if(s<9.90){/* Frida: nøglen i ryggen drejer, og så drejer hun hovedet hele vejen rundt og smiler */
   const u=(s-8.15)/1.75;se([9.62+.05*u,1.74,4.62+.03*u],[10.62,1.44,5.78],40-2*u);}
  else{const u=(s-9.90)/2.7;se([.62-.45*u,.86,6.05-.45*u],[-.06,.74,2.95],40);}
  if(B.staff){const on=s>=8.15&&s<9.90;B.staff.visible=on;if(on){const u=s-8.15,F=B.FIG(),d=bl((u-.86)/.26);F.saet('idle',0,-2.30*d,.10*d);const n=F.rod.getObjectByName('noegle');n.rotation.set(0,0,-Math.min(u,.80)*7.2);F.rod.updateMatrixWorld(true);B.staff.rotation.y=0;B.staff.updateMatrixWorld(true);}}if(!tegn)return;B.R.render(B.scene,c);sort(Math.max(1-bl(s/.5),1-bl(Math.abs(s-2.62)/.09),1-bl(Math.abs(s-4.55)/.07),1-bl(Math.abs(s-6.45)/.07),1-bl(Math.abs(s-8.15)/.07),1-bl(Math.abs(s-9.90)/.14),bl((s-12.20)/.45)));tekster(s);}};
}`;
