// Ser siderne igennem som en gæst. Sender ingen formularer og trykker ikke på noget, der gemmer.
import { chromium, webkit, devices } from "playwright"; import fs from "node:fs"; import { createRequire } from "node:module";
const axe = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const D = process.argv[2], B = "https://" + D, MAX = 130; fs.mkdirSync("ud", { recursive: true }); const fund = []; const F = (t, u, x = "") => { const l = `${t} | ${u} | ${String(x).slice(0, 260).replace(/\s+/g, " ")}`; if (!fund.includes(l)) { fund.push(l); console.log("FUND", l); } };
const egen = (u) => { try { const x = new URL(u, B); return x.hostname.replace(/^www\./, "") === D && /^https?:$/.test(x.protocol); } catch { return false; } };
const ren = (u) => { const x = new URL(u, B); x.hash = ""; return x.href; };
const set = new Set([B + "/"]), koe = [B + "/"], ude = new Map();
try { const s = await (await fetch(B + "/sitemap.xml")).text(); for (const m of s.matchAll(/<loc>([^<]+)</g)) if (egen(m[1]) && !set.has(ren(m[1]))) { set.add(ren(m[1])); koe.push(ren(m[1])); } } catch (e) { F("SITEMAP", B, e.message); }
const alle = koe.length; if (koe.length > MAX) { const h = [koe[0]]; for (let i = 1; i < MAX; i++) h.push(koe[Math.floor(i * koe.length / MAX)]); koe.length = 0; koe.push(...new Set(h)); }
const b = await chromium.launch(), w = await webkit.launch();
const mob = await b.newContext({ ...devices["Pixel 7"], viewport: { width: 360, height: 780 }, locale: "da-DK" }), pc = await b.newContext({ viewport: { width: 1366, height: 768 }, locale: "da-DK" }), ip = await w.newContext({ ...devices["iPhone 13"], locale: "da-DK" });
const t0 = Date.now(); let n = 0;
async function se(c, u, navn, dyb) {
  const p = await c.newPage(); const fejl = [];
  p.on("pageerror", (e) => fejl.push("JS " + e.message)); p.on("response", (r) => { if (r.status() >= 400 && egen(r.url()) && r.url() !== u) fejl.push(r.status() + " " + r.url()); });
  try {
    const r = await p.goto(u, { waitUntil: "load", timeout: 45000 }); if (!r || r.status() >= 400) { F("STATUS " + (r && r.status()), u); return; }
    await p.waitForTimeout(1500);
    const d = await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight && y < 15000; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0);
      const W = document.documentElement.clientWidth;
      return { t: document.body.innerText, titel: document.title, bredde: document.documentElement.scrollWidth - W, h1: document.querySelectorAll("h1").length, lang: document.documentElement.lang, desc: !!document.querySelector('meta[name=description][content]:not([content=""])'),
        billeder: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src && i.getClientRects().length).map((i) => i.src).slice(0, 4),
        bred: [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > W + 3 && e.getClientRects().length).slice(0, 3).map((e) => e.tagName + "." + String(e.className).slice(0, 40)),
        links: [...document.querySelectorAll("a[href]")].map((a) => a.href) };
    });
    for (const e of fejl.slice(0, 4)) F("KODEFEJL " + navn, u, e);
    if (d.bredde > 3) F("FOR BRED " + navn, u, d.bredde + " px " + d.bred.join(", ")); if (d.billeder.length) F("BILLEDE MANGLER " + navn, u, d.billeder.join(" ")); if (d.t.trim().length < 60) F("TOM SIDE " + navn, u, d.t);
    if (dyb) {
      if (!d.titel) F("UDEN TITEL", u); if (!d.desc) F("UDEN BESKRIVELSE", u); if (!d.h1) F("UDEN OVERSKRIFT", u); if (!d.lang) F("UDEN SPROG", u);
      for (const [navn2, re] of [["VÆRKTØJSNAVN", /\b(Claude|Anthropic|Freebuff|Manus|ChatGPT)\b/], ["PLADSHOLDER", /lorem ipsum|\bundefined\b|\bNaN\b|\[object |\{\{|TODO/], ["GAMMEL DATO", /(3|4)\. januar 2026|1\.600 kr|3\. januar/]]) { const m = d.t.match(re); if (m) F(navn2, u, d.t.slice(Math.max(0, m.index - 70), m.index + 90)); }
      for (const l of d.links) { if (!/^https?:/.test(l)) continue; if (egen(l)) { const q = ren(l); if (!set.has(q)) { set.add(q); if (koe.length < MAX + 20 && !/\.(pdf|zip|jpg|png|mp4|ics)$/i.test(q) && !/logout|\/api\//.test(q)) koe.push(q); } } else if (!ude.has(l)) ude.set(l, u); }
      await p.evaluate(axe); const a = await p.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa"], resultTypes: ["violations"] }).then((r) => r.violations.filter((v) => ["critical", "serious"].includes(v.impact)).map((v) => v.id + " x" + v.nodes.length + " " + v.nodes[0].target.join(" ") + " " + v.nodes[0].html.slice(0, 90))));
      for (const x of a) F("SVÆR AT BRUGE", u, x);
    }
  } catch (e) { F("FEJL " + navn, u, e.message.split("\n")[0]); } finally { await p.close(); }
}
for (let i = 0; i < koe.length && Date.now() - t0 < 36 * 60e3; i++) { const u = koe[i]; n++; await se(mob, u, "mobil", true); if (i < 45) await se(pc, u, "pc"); if (i < 25) await se(ip, u, "iPhone"); if (i < 12) { const p = await mob.newPage(); await p.goto(u).catch(() => {}); await p.waitForTimeout(1200); await p.screenshot({ path: `ud/${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 55 }).catch(() => {}); await p.close(); } }
for (const [l, fra] of [...ude].slice(0, 90)) { if (/facebook|instagram|tiktok|linkedin|wa\.me|whatsapp|google\.|youtube|x\.com|twitter/.test(l)) continue; try { const r = await fetch(l, { redirect: "follow", signal: AbortSignal.timeout(15000), headers: { "user-agent": "Mozilla/5.0" } }); if ([404, 410, 500, 502, 503].includes(r.status)) F("DØDT LINK " + r.status, fra, l); } catch (e) { F("LINK SVARER IKKE", fra, l + " " + e.message); } }
await b.close(); await w.close(); fs.writeFileSync("ud/fund.txt", fund.join("\n")); console.log(`FÆRDIG ${D}: ${n} sider set, ${alle} i sidekortet, ${set.size} adresser, ${fund.length} fund`);
