// åbner ferievillaen med frit kamera
export async function aabnFerie(p,{en,fs,SK}){
 await p.addInitScript(()=>{window.SOLVIG_STOP=1;});
 await p.route('**/ferie-3d.js*', async r=>{ let t=fs.readFileSync('/home/claude/demoer/cases/ferie-3d.js','utf8');
  t=en(t,"const PRMAX=Math.min(devicePixelRatio||1,coarse?1.5:1.6)","const PRMAX="+SK);
  t=en(t,"if(w>760)cam.setViewOffset(w,h,-Math.min(170,w*.065)*(1-k*.8),0,w,h);else cam.setViewOffset(w,h,0,h*mix(.1,-.012,k),w,h);cam.updateProjectionMatrix();","cam.clearViewOffset();cam.updateProjectionMatrix();");
  t=en(t,"if(cam.fov!==fov||Math.abs(u-udsK)>.0005){cam.fov=fov;udsnit(u);}}","if(cam.fov!==fov||Math.abs(u-udsK)>.0005){cam.fov=fov;udsnit(u);}if(window.KAM)window.KAM(cam,VIL[sel],dt);}");
  t=en(t,"if(Math.abs(pT-p)<.0006)p=pT;","if(Math.abs(pT-p)<.0006)p=pT;if(window.PL!=null)p=window.PL;");
  t=en(t,"window.SOLVIG={","window.SOLVIG={T:THREE,V,VIL,scene,dive,kig5,get HAV(){return HAV},get ST(){return ST},uwC,lights,cur,MODE,pose,R,U,setP(v,k){p=v;pT=k===undefined?v:k;},saetMT(v){mT=v;lerpMode(v);},oje(o,l){oje=o;lukke=l;},skygge:()=>{shKey='';shadowFor(true);},azel(a,e){az=a;if(e!=null)el=e;},okv,PIN,enkel,FINE,get fin3(){return fin},get T0(){return T0},set T0(v){T0=v;},");
  await r.fulfill({contentType:'text/javascript; charset=utf-8',body:t}); });
 await p.goto('http://127.0.0.1:8126/cases/ferie-3d.html#v=6',{waitUntil:'load',timeout:120000}); await p.waitForFunction(()=>window.SOLVIG_OK,null,{timeout:240000});
}
export const FERIEJS=`const S=window.SOLVIG,TH=S.T,eu=new TH.Euler(0,0,0,'YXZ'),W=innerWidth,H=innerHeight;let KP=[0,1.6,0,0,0,60];
const lokal=(cam,v,x,y,z,yaw,pit,fov)=>{cam.position.copy(v.w(S.V(x,y,z)));eu.set(pit*GR,yaw*GR+v.ry,0);cam.quaternion.setFromEuler(eu);cam.fov=fov;};
let KB=false;window.KAM=(cam,v)=>{if(!KP)return;if(KB){const[x,y,z,yw,pt,f]=KP;cam.position.copy(S.BAR.w(S.V(x,y,z)));eu.set(pt*GR,yw*GR+S.BAR.ry,0);cam.quaternion.setFromEuler(eu);cam.fov=f;}else lokal(cam,S.VIL[5],...KP);cam.clearViewOffset();cam.aspect=W/H;cam.updateProjectionMatrix();cam.updateMatrixWorld();};
const klar=async(pl,md)=>{S.jump(pl,5,md);window.PL=pl;S.setP(pl);for(let k=0;k<400&&!(S.fin()===6&&S.HAV&&S.ST);k++){S.step(.1,1);await new Promise(r=>setTimeout(r,60));}for(let k=0;k<40;k++){S.step(.1,1);if(k%4===3)await new Promise(r=>setTimeout(r,10));}};
`;
