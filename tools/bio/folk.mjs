// Publikum: forenkles og pakkes.   node folk.mjs ud/folk_raa.json ud/folk.bin 520
import { MeshoptSimplifier as S } from 'meshoptimizer'; import fs from 'fs'; import zlib from 'zlib'; await S.ready;
const J = JSON.parse(fs.readFileSync(process.argv[2])), M = +(process.argv[4] || 520), hd = {}, ud = []; let o = 0; const put = b => { const r = o; ud.push(b); o += b.length; const p = (4 - o % 4) % 4; if (p) { ud.push(Buffer.alloc(p)); o += p; } return r; };
for (const m of J) {
  const P = new Float32Array(m.P.flat()), n = P.length / 3, N = m.N.flat(), F = new Float32Array(n * 4); for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) F[i * 4 + c] = N[i * 3 + c]; F[i * 4 + 3] = m.K[i] * 5; }
  const [q, f] = S.simplifyWithAttributes(new Uint32Array(m.T.flat()), P, 3, F, 4, [.006, .006, .006, .5], null, M * 3, .05, ['ErrorAbsolute', 'Prune']); const re = new Map(), k = [], ix = new Uint16Array(q.length); q.forEach((v, i) => { if (!re.has(v)) { re.set(v, k.length); k.push(v); } ix[i] = re.get(v); });
  const p = new Float32Array(k.length * 3), nn = new Int8Array(k.length * 4); k.forEach((v, i) => { for (let c = 0; c < 3; c++) { p[i * 3 + c] = P[v * 3 + c]; nn[i * 4 + c] = Math.round(N[v * 3 + c] * 127); } nn[i * 4 + 3] = m.K[v]; });
  hd[m.navn] = { n: k.length, t: ix.length, p: put(Buffer.from(p.buffer)), k: put(Buffer.from(nn.buffer)), i: put(Buffer.from(ix.buffer)) }; console.log(m.navn, q.length / 3, 'trekanter', k.length, 'punkter, fejl', f.toFixed(4));
}
let j = Buffer.from(JSON.stringify(hd)); j = Buffer.concat([j, Buffer.alloc((4 - (j.length + 4) % 4) % 4, 32)]); const h = Buffer.alloc(4); h.writeUInt32LE(j.length); const z = zlib.gzipSync(Buffer.concat([h, j, ...ud]), { level: 9 }); fs.writeFileSync(process.argv[3], z); console.log(process.argv[3], z.length >> 10, 'kB');
