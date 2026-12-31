// fælles for prøverne: finder Playwright, browseren og alle sider i arkivet
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
export const her = path.dirname(fileURLToPath(import.meta.url)); export const rod = path.resolve(her, '../..');
export const require = createRequire(process.env.NPM_MAPPE || '/opt/npm-tools/node_modules/'); export const { chromium } = require('playwright');
export const CHROME = process.env.CHROME || '/usr/bin/google-chrome'; export const UD = process.env.UD || '/tmp/wasla-test'; fs.mkdirSync(UD, { recursive: true });
export function sider() { const L = []; (function gaa(m) { for (const n of fs.readdirSync(path.join(rod, m), { withFileTypes: true })) { const f = m + n.name; if (n.isDirectory()) { if (!/^(tools|_includes|node_modules|lib|supabase|media|\.git)$/.test(f)) gaa(f + '/'); } else if (n.name.endsWith('.html')) L.push('/' + f.replace(/(^|\/)index\.html$/, '$1')); } })(''); return L.sort(); }
