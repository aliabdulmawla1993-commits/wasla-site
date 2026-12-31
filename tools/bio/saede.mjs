// Sædet i tre detaljegrader med fælles punkter: node saede.mjs ud/saede_raa.json ud/saede_lod.json
import { MeshoptSimplifier as S, MeshoptEncoder as E } from 'meshoptimizer'; import fs from 'fs'; await S.ready; await E.ready;
const J = JSON.parse(fs.readFileSync(process.argv[2])), P = new Float32Array(J.P.flat()), n = P.length / 3, N = J.N.flat(), D = J.D.flat(), idx = new Uint32Array(J.T.flat());
const F = new Float32Array(n * 5); for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) F[i * 5 + c] = N[i * 3 + c]; F[i * 5 + 3] = D[i * 2] * 4; F[i * 5 + 4] = D[i * 2 + 1] * 4; }
let fra = idx; const lod = [[.02, .012, 1250 * 3], [.03, .010, 600 * 3], [.06, .008, 300 * 3]].map(([e, w, t]) => { const [q, f] = S.simplifyWithAttributes(fra, P, 3, F, 5, [w, w, w, .5, .5], null, t, e, ['ErrorAbsolute', 'Prune']); console.log('trekanter', q.length / 3, 'fejl', f.toFixed(4)); fra = new Uint32Array(q); return q; });
const brug = new Map(), keep = []; for (const l of lod) for (const i of l) if (!brug.has(i)) { brug.set(i, keep.length); keep.push(i); }
fs.writeFileSync(process.argv[3], JSON.stringify({ keep, lod: lod.map(l => [...l].map(i => brug.get(i))) })); console.log('punkter', keep.length);
