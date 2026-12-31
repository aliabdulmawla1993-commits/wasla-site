// node tekst.mjs <mappe> <søgetekst>: viser teksten på alle 7 sprog
import fs from 'node:fs';import vm from 'node:vm';
const [,,D,...q]=process.argv;
const find=c=>{for(const k of Object.keys(c)){if(['window'].includes(k))continue;let v=c[k];if(Array.isArray(v))return v;if(v&&typeof v==='object')for(const q of Object.keys(v))if(Array.isArray(v[q]))return v[q]}};
const les=f=>{const c={};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(`${D}/nour/sprog/${f}.js`,'utf8'),c);return find(c)};
const L=Object.fromEntries(['da','en','ar','ur','fa','tr','ku'].map(f=>[f,les(f)]));const S=q.join(' ');
L.da.forEach((t,i)=>{if(t.includes(S)){console.log('\n#'+i);for(const f in L)console.log(' '+f,JSON.stringify(L[f][i]))}});
