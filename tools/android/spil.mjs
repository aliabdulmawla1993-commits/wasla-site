// Rigtige fingertræk (adb) i Chrome på en Android-simulator: de fem nye spil på mitnour.com
import { execFileSync } from "node:child_process"; import fs from "node:fs"; import puppeteer from "puppeteer-core";
const adb=(...a)=>execFileSync("adb",a,{maxBuffer:1<<28}),sh=c=>adb("shell",c).toString().trim(),wait=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;
const P=(ok,s)=>{console.log(`${ok?"PRØVE OK  ":"PRØVE FEJL"} ${s}`);if(!ok)bad++},shot=n=>{try{fs.writeFileSync(`/tmp/skud/${n}.png`,adb("exec-out","screencap","-p"))}catch{}};
fs.mkdirSync("/tmp/skud",{recursive:true});await wait(20000);
sh("settings put global hide_error_dialogs 1; input keyevent 82");sh("echo 'chrome --disable-fre --no-first-run --no-default-browser-check --disable-notifications' > /data/local/tmp/chrome-command-line; chmod 644 /data/local/tmp/chrome-command-line; am set-debug-app --persistent com.android.chrome; pm grant com.android.chrome android.permission.POST_NOTIFICATIONS || true");
console.log(sh("dumpsys package com.android.chrome | grep versionName | head -1"),sh("getprop ro.build.version.release"));
sh("am start -W -a android.intent.action.VIEW -d 'https://mitnour.com/?sprog=da#leg' com.android.chrome");
let b,p;for(let i=0;i<90&&!p;i++){await wait(2500);try{adb("forward","tcp:9222","localabstract:chrome_devtools_remote");b=await puppeteer.connect({browserURL:"http://127.0.0.1:9222",defaultViewport:null,protocolTimeout:90000});p=(await b.pages()).find(x=>x.url().includes("mitnour"));if(!p){if(i%10==0)console.log("faner",(await b.pages()).map(x=>x.url()));if(i%30==29)sh("am start -a android.intent.action.VIEW -d 'https://mitnour.com/?sprog=da#leg' com.android.chrome")}}catch(e){if(i%10==0)console.log("venter",String(e).slice(0,160))}}
if(!p){shot("99");console.log("PRØVE FEJL ingen side i Chrome");process.exit(1)}
const E=[];p.on("pageerror",e=>E.push(String(e).slice(0,200)));await p.waitForSelector("#legA .spk",{timeout:240000});await wait(3000);
console.log("telefon",await p.evaluate(()=>navigator.userAgent+" | "+innerWidth+"x"+innerHeight+" @"+devicePixelRatio));
// hvor sidder siden på skærmen?
await p.evaluate(()=>addEventListener("pointerdown",e=>window.PD=[e.clientX,e.clientY,e.pointerType],true));
const S=sh("wm size").match(/(\d+)x(\d+)/).slice(1).map(Number),D=await p.evaluate(()=>devicePixelRatio);let dy=null;
async function kal(){await p.evaluate(()=>{window.PD=null});sh(`input tap 8 ${S[1]>>1}`);await wait(600);const q=await p.evaluate(()=>window.PD);if(q)dy=(S[1]>>1)-q[1]*D;return q}
const pt=(x,y)=>[Math.round(x*D),Math.round(y*D+dy)];
const R=(s,k=0)=>p.evaluate((s,k)=>{const e=document.querySelectorAll(s)[k];if(!e)return null;let r=e.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-10){e.scrollIntoView({block:"center"});r=e.getBoundingClientRect()}return[r.x+r.width/2,r.y+r.height/2]},s,k);
const tryk=async(x,y)=>{const a=pt(x,y);sh(`input tap ${a[0]} ${a[1]}`);await wait(450)};
const traek=async(a,c)=>{const q=pt(...a),r=pt(...c);sh(`input swipe ${q[0]} ${q[1]} ${r[0]} ${r[1]} 450`);await wait(500)};
const to=async(s1,s2)=>{await R(s1);await R(s2);return[await R(s1),await R(s2)]};
const op=async id=>{await p.evaluate(()=>closeMod());await wait(500);await p.evaluate(i=>document.querySelector(`.spk[data-s="${i}"]`).click(),id);await wait(1200);for(let i=0;i<2;i++){await p.evaluate(()=>document.querySelector("#sgo,#go")?.click());await wait(700)}await kal()};
const N=s=>p.evaluate(s=>document.querySelectorAll(s).length,s);
await op("hoer");let n=await N(".nat button"),z=await R(".nat button",n-1);shot("hoer-1");await tryk(...z);const m1=await p.evaluate(k=>document.querySelectorAll(".nat button")[k].className,n-1);shot("hoer-2");
for(let k=0;k<n&&!(await N(".nat .r"));k++)for(let j=0;j<2;j++)await tryk(...await R(".nat button",k));P(m1===""&&await N(".nat .r")===1,`Hør og find: tryk i mørket tæller ikke (${JSON.stringify(m1)}), rigtigt svar fundet`);await wait(500);shot("hoer-3");
await op("hvilken");await p.waitForSelector(".pus button");await wait(1000);let y0=await p.evaluate(()=>document.querySelector("#mbody").scrollTop);let t,k=0;while(k<8&&(t=await p.evaluate(()=>{const b=[...document.querySelectorAll(".pus:not(.hel) button")].find(b=>b.dataset.p!==b.dataset.i);return b?[b.dataset.i,b.dataset.p]:null}))){const[a,c]=await to(`.pus button[data-i="${t[0]}"]`,`.pus button[data-i="${t[1]}"]`);await traek(a,c);if(!k)shot("hvilken-1");k++}
await wait(1200);shot("hvilken-2");P(await N("#sb .opt")===3,`Hvilken historie: samlet på ${k} træk`);
await op("duaer");shot("duaer-1");for(const x of await p.evaluate(()=>[...document.querySelectorAll(".sit")].map(b=>b.dataset.k))){const[a,c]=await to(`.sit[data-k="${x}"]`,`.dm[data-k="${x}"]`);await traek(a,c);await wait(400)}
const st=await N("path.ok");shot("duaer-2");P(st===3,`Find duaen: ${st} af 3 streger trukket`);
await op("familie");await wait(500);shot("familie-1");k=0;while(k<5&&!(await N(".opt.r"))){const[a]=await to("#sb .opt:not([disabled])",".famh");const c=await R(".famh");await traek(await R("#sb .opt:not([disabled])")||a,c);k++}
shot("familie-2");P(await N(".opt.r")===1,`Familiequiz: svaret trukket til lanternen (${k} træk)`);
await op("vend");const a=await R(".vk button",0),c=await R(".vk button",1);const a2=await R(".vk button",0);await traek(a2,c);await wait(900);const o=await N(".vk .op");shot("vend-1");P(o===2,`Vendespil: ${o} kort vendt med ét træk`);
P(!E.length,"ingen fejl på siden "+E.slice(0,3).join(" | "));P((await p.evaluate(()=>window.PD?.[2]))==="touch","det var rigtig berøring");
await b.disconnect();process.exit(bad?1:0);
