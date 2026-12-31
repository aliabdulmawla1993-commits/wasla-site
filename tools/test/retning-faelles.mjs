// måler, hvad kameraet gør: hver gestus -> drejning (højre +), nik (op +), frem (+), sidelæns højre (+), afstand/fov
import {createRequire} from 'module';import {execSync} from 'child_process';import fs from 'fs';
const {chromium}=createRequire(import.meta.url)(execSync('npm root -g').toString().trim()+'/playwright');
const rod=process.argv[2]||'.',P=+(process.argv[3]||8102),kun=process.argv[4];
const three=fs.readFileSync(rod+'/lib/three160.js','utf8').replace(/((?:this|s)\.render=function\(w,F\)\{)/g,'$1if(F&&F.isPerspectiveCamera&&w&&w.isScene&&w.children.length>2)globalThis.__K=F;');
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const w=(g,ms)=>g.waitForTimeout(ms);
const SIDER={
 butik:{u:'/cases/butik-3d.html',k:'gaa',klar:'window.BUTIK_OK'},
 legetoej:{u:'/cases/legetoej-3d.html',k:'gaa',klar:'window.TOY_OK'},
 bio:{u:'/cases/bio.html',k:'gaa',saede:1,ind:async g=>{}},
 stadion:{u:'/cases/stadion.html',k:'gaa',ind:async g=>{}},
 taarn:{u:'/cases/bolig-3d.html',k:'gaa',ind:async g=>{await g.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/^Gå indenfor/.test(x.textContent.trim()));b&&b.click()});await w(g,22000)}},
 villa:{u:'/cases/ferie-3d.html',k:'gaa',ind:async g=>{await g.focus('#gl');await g.keyboard.press('Enter');await w(g,6000);await g.keyboard.press('Enter');await w(g,9000)}},
 maalfast:{u:'/cases/indret-3d.html',k:'gaa'},
 bolig:{u:'/boliger/boegevej/',k:'gaa'},
};
async function kam(g){return g.evaluate(()=>{const c=globalThis.__K;if(!c)return null;c.updateMatrixWorld();const e=c.matrixWorld.elements;return{f:[-e[8],-e[9],-e[10]],r:[e[0],e[2]],p:[e[12],e[13],e[14]],fov:c.fov,z:c.zoom}})}
const vink=f=>Math.atan2(f[0],-f[2])*57.3;
function dif(a,b){let d=vink(b.f)-vink(a.f);d=((d+540)%360)-180;const n=(Math.asin(b.f[1])-Math.asin(a.f[1]))*57.3,m=[b.p[0]-a.p[0],b.p[2]-a.p[2]],l=Math.hypot(a.f[0],a.f[2])||1;return{drej:+d.toFixed(1),nik:+n.toFixed(1),frem:+((m[0]*a.f[0]+m[1]*a.f[2])/l).toFixed(2),side:+(m[0]*a.r[0]+m[1]*a.r[1]).toFixed(2),fov:+(b.fov-a.fov).toFixed(1)}}
export {b,w,kam,dif,three,SIDER,P,kun};
