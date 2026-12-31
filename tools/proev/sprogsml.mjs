import {execSync} from 'node:child_process';import vm from 'node:vm';
const vis=(r,f)=>execSync(`git -C /home/claude/wasla-site show ${r}:nour/sprog/${f}.js`,{maxBuffer:5e7}).toString();
const les=(r,f)=>{const c={window:{},self:{},document:{}};c.window=c;c.self=c;vm.createContext(c);const s=vis(r,f);vm.runInContext(s,c);return c};
const R={base:'4e7a25d14fdea4877b014f71b37095f9962a0dfb',app:'origin/claude/nour-app',leg:'origin/claude/nour-leg',liv:'origin/claude/nour-liv'};
console.log(vis(R.base,'da').slice(0,200));
for(const f of ['da','en','ar','ur','fa','ku','tr']){
  const o={};for(const k in R){const c=les(R[k],f);o[k]=c}
  if(f==='da')console.log(Object.keys(o.base).filter(k=>!['window','self','document'].includes(k)));
  const find=c=>{for(const k of Object.keys(c)){if(['window','self','document'].includes(k))continue;let v=c[k];if(Array.isArray(v))return v;if(v&&typeof v==='object'){for(const q of Object.keys(v)){if(Array.isArray(v[q]))return v[q];if(v[q]&&typeof v[q]==='object')return v[q]}}}};
  const b=find(o.base),L=x=>Array.isArray(x)?x.length:Object.keys(x||{}).length;
  const r=[f,'base',L(b)];for(const k of ['app','leg','liv']){const v=find(o[k]);r.push(k,L(v));if(Array.isArray(b)){let i=0;while(i<b.length&&b[i]===v[i])i++;r.push('første forskel',i===b.length?'kun tilføjet bagest':i)}}
  console.log(r.join(' '));
}
