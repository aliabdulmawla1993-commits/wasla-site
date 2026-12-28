// Pakker en etage: fjerner dubletter, forenkler lidt, komprimerer og gemmer som én fil
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'; import fs from 'fs'; import zlib from 'zlib';
await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const [, , ind, ud, fejl='0.0012'] = process.argv; const J = JSON.parse(fs.readFileSync(ind + '.json')), RAW = fs.readFileSync(ind + '.raw');
const S = { p: 8, n: 4, u: 4, v: 4, c: 4, t: 4 }; const dl=[J.hi[0]-J.lo[0],J.hi[1]-J.lo[1],J.hi[2]-J.lo[2]];
const out = []; let bo = 0, tv = 0, ti = 0, t0 = 0; const put = b => { const r = [bo, b.length]; out.push(Buffer.from(b)); bo += b.length; const p = (4 - bo % 4) % 4; if (p) { out.push(Buffer.alloc(p)); bo += p; } return r; };
const G = [];
for (const g of J.grp) {
  let n = g.nv, idx = new Uint32Array(RAW.buffer.slice(RAW.byteOffset + g.i[0], RAW.byteOffset + g.i[0] + g.i[1])); const LOD = g.mat === 'lod'; const A = {}; t0 += idx.length / 3;
  for (const k in S) if (g[k]) A[k] = new Uint8Array(RAW.buffer.slice(RAW.byteOffset + g[k][0], RAW.byteOffset + g[k][0] + g[k][1]));
  // ens punkter
  const seen = new Map(), re = new Uint32Array(n); let m = 0; const keep = [];
  for (let i = 0; i < n; i++) { let h = ''; for (const k in A) h += Buffer.from(A[k].buffer, i * S[k], S[k]).toString('latin1'); let j = seen.get(h); if (j === undefined) { j = m++; seen.set(h, j); keep.push(i); } re[i] = j; }
  for (const k in A) { const b = new Uint8Array(m * S[k]); keep.forEach((i, j) => b.set(A[k].subarray(i * S[k], i * S[k] + S[k]), j * S[k])); A[k] = b; }
  idx = idx.map(i => re[i]); n = m; { const t = []; for (let i = 0; i < idx.length; i += 3) if (idx[i] !== idx[i + 1] && idx[i + 1] !== idx[i + 2] && idx[i] !== idx[i + 2]) t.push(idx[i], idx[i + 1], idx[i + 2]); idx = new Uint32Array(t); }
  if (LOD) { const u16 = new Uint16Array(A.p.buffer), P = new Float32Array(n * 3), F = new Float32Array(n * 6); for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) { P[i * 3 + c] = u16[i * 4 + c] / 65535 * dl[c]; F[i * 6 + c] = A.t[i * 4 + c] / 255; F[i * 6 + 3 + c] = A.c[i * 4 + c] / 255; }
    const mål = +(process.env.MAAL || 7000) * 3; let [q, e] = MeshoptSimplifier.simplifyWithAttributes(idx, P, 3, F, 6, [.25, .25, .25, .3, .3, .3], null, mål, .25, ['ErrorAbsolute', 'Prune']); console.log('lod', q.length / 3, 'fejl', e); idx = new Uint32Array(q); }
  // forenkling: bevarer form, retning og lys
  if (!LOD && g.slags === 'v' && !['lys', 'kunst', 'glas', 'spejl', 'ild', 'vand'].includes(g.mat) && idx.length > 600) {
    const u16 = new Uint16Array(A.p.buffer), P = new Float32Array(n * 3), at = [], w = [];
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) P[i * 3 + c] = u16[i * 4 + c] / 65535 * dl[c];
    const nn = new Int8Array(A.n.buffer), F = new Float32Array(n * 6); for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) F[i * 6 + c] = nn[i * 4 + c] / 127; for (let c = 0; c < 3; c++) F[i * 6 + 3 + c] = A.c ? A.c[i * 4 + c] / 255 : 0; }
    const [q] = MeshoptSimplifier.simplifyWithAttributes(idx, P, 3, F, 6, [.02, .02, .02, .05, .05, .05].map(x => x * +(process.env.W || 1)), null, 0, +fejl, ['ErrorAbsolute']); idx = new Uint32Array(q);
  }
  const [rm, un] = MeshoptEncoder.reorderMesh(idx, true, true); const e = { ...g, nv: un, ni: idx.length }; delete e.i;
  for (const k in A) { const b = new Uint8Array(un * S[k]); for (let i = 0; i < rm.length; i++) if (rm[i] !== 0xffffffff) b.set(A[k].subarray(i * S[k], i * S[k] + S[k]), rm[i] * S[k]); e[k] = put(MeshoptEncoder.encodeVertexBufferLevel(b, un, S[k], 2, 0)); }
  e.i = put(MeshoptEncoder.encodeIndexBuffer(new Uint8Array(idx.buffer, idx.byteOffset, idx.byteLength), idx.length, 4)); tv += un; ti += idx.length / 3; G.push(e);
}
J.grp = G; const hd = Buffer.from(JSON.stringify(J)); const pad = Buffer.alloc((4 - hd.length % 4) % 4, 32); const h = Buffer.alloc(4); h.writeUInt32LE(hd.length + pad.length); const alt = Buffer.concat([h, hd, pad, ...out]); const gz = zlib.gzipSync(alt, { level: 9 });
fs.writeFileSync(ud, gz); console.log(ud, 'trekanter', t0, '->', ti, 'punkter', tv, 'pakket', (alt.length / 1024 | 0), 'kB, gz', (gz.length / 1024 | 0), 'kB');
