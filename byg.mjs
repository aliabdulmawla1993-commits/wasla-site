/**
 * Gør appen klar til Android Studio, Xcode og GitHub Actions:  node byg.mjs <mappe med grenen mitnour>
 * Alt indhold tages fra den side, der er live på mitnour.com. Her er ingen kopi: ret altid historier, spil og tekster på grenen mitnour.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const her = import.meta.dirname, side = path.resolve(process.argv[2] ?? path.join(her, "side")), www = path.join(her, "www");
const stop = (t) => { console.error("FEJL " + t); process.exit(1); };
if (!fs.existsSync(path.join(side, "nour/index.html"))) stop(`Mit Nour ligger ikke i ${side}`);
fs.rmSync(www, { recursive: true, force: true });

// Kun det, siden bruger, når den er åben. Serverfiler, delebilleder og ikoner til hjemmeskærmen bliver hjemme.
const ikke = /(^|\/)(sw\.js|manifest\.json|index\.html|[^/]+\.php|skud-\d\.webp|og\d*\.jpg|icon-(180|512|maske-512)\.png)$/;
fs.cpSync(path.join(side, "nour"), path.join(www, "nour"), { recursive: true, filter: (f) => !ikke.test(f) });
for (const m of ["nour-lyd", "nour-quran"]) fs.cpSync(path.join(side, "cases", m), path.join(www, "cases", m), { recursive: true });

// Forsiden: den samme side, med appens lag allerførst
let h = fs.readFileSync(path.join(side, "nour/index.html"), "utf8");
const byt = (fra, til, navn) => { const n = h.split(fra).length - 1; if (n !== 1) stop(`${navn}: fandt ${n} steder i nour/index.html. Siden er ændret, så ret byg.mjs`); h = h.replace(fra, () => til); };
byt("<script>document.documentElement.classList.add('js')</script>", `<link rel="stylesheet" href="/app/nour-app.css"><script>document.documentElement.classList.add('js')</script><script src="/app/nour-app.js"></script>`, "appens lag");
byt('<link rel="manifest" href="/nour/manifest.json">', "", "manifest");
h = h.replace(/<meta property="og:[^>]*>\s*/g, "").replace(/<link rel="(canonical|apple-touch-icon)"[^>]*>\s*/g, "");
fs.writeFileSync(path.join(www, "index.html"), h);

// Appens egne filer
fs.cpSync(path.join(her, "app"), path.join(www, "app"), { recursive: true });
if (process.env.PROEVE) fs.copyFileSync(path.join(her, "proev/spion.js"), path.join(www, "app/spion.js")); // kun til simulatoren
const o = JSON.parse(fs.readFileSync(path.join(her, "butik/oplysninger.json"), "utf8")), p = path.join(www, "app/privatliv.html");
const af = { da: "Mit Nour udgives af", en: "Mit Nour is published by", ar: "ينشر نور:" }, skriv = { da: "Skriv til", en: "Write to", ar: "راسلونا على" };
fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/\{\{(kontakt|udgiver)\.(da|en|ar)\}\}/g, (_, hvad, l) => hvad === "kontakt" ? (o.mail ? `${skriv[l]} <a href="mailto:${o.mail}">${o.mail}</a>.` : o.kontakt_nu[l]) : o.udgiver ? `${af[l]} ${o.udgiver}.` : ""));
if (process.env.UDGIV && !(o.udgiver && o.mail)) stop("udgiver og mail mangler i butik/oplysninger.json");
// Samme tekst som side på mitnour.com/privatliv/ (begge butikker kræver en adresse):  PRIVATLIV=<mappe med siden> node byg.mjs <mappe med siden>
if (process.env.PRIVATLIV) { fs.mkdirSync(path.join(process.env.PRIVATLIV, "privatliv"), { recursive: true }); fs.copyFileSync(p, path.join(process.env.PRIVATLIV, "privatliv/index.html")); }
const git = (...a) => { try { return execFileSync("git", ["-C", side, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } }; // tom, hvis det ikke er et git-udtjek
const sha = git("rev-parse", "--short", "HEAD");
if (process.env.UDGIV && git("rev-parse", "HEAD") !== git("rev-parse", "origin/mitnour")) stop("kun den udgave, der er live på mitnour.com, må sendes til butikkerne: hent grenen mitnour igen");
fs.writeFileSync(path.join(www, "app/version.json"), JSON.stringify({ app: o.version, build: o.build, side: sha }));

// Alt, siden henter, skal ligge i appen
const mangler = new Set(), findes = (u) => { if (!fs.existsSync(path.join(www, u.split(/[?#]/)[0]))) mangler.add(u); };
for (const f of [path.join(www, "index.html"), ...fs.readdirSync(path.join(www, "nour")).filter((x) => x.endsWith(".js")).map((x) => path.join(www, "nour", x))])
  for (const m of fs.readFileSync(f, "utf8").matchAll(/["'(`](\/(?:nour|cases|app)\/[\w./-]+\.(?:json|js|css|webp|png|svg|woff2|mp3))/g)) findes(m[1]);
for (const l of ["", "en/", "ar/", "ur/", "fa/", "tr/"]) for (const id of JSON.parse(fs.readFileSync(path.join(www, "cases/nour-lyd", l, "index.json"), "utf8"))) findes(`/cases/nour-lyd/${l}${id}.mp3`);
for (let s = 1; s <= 114; s++) for (const m of ["", "t/ar/", "t/fa/", "t/ku/", "t/tr/", "t/ur/", "tafsir/ar/", "tafsir/en/"]) if (fs.existsSync(path.join(side, "cases/nour-quran", m))) findes(`/cases/nour-quran/${m}${s}.json`);
for (const u of ["/nour/manifest.json", "/nour/icon-512.png"]) mangler.delete(u);
if (mangler.size) stop(`${mangler.size} filer mangler i appen: ${[...mangler].slice(0, 12).join(", ")}`);

let antal = 0, bytes = 0; const taeb = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const q = path.join(d, e.name); if (e.isDirectory()) taeb(q); else { antal++; bytes += fs.statSync(q).size; } } }; taeb(www);
console.log(`Mit Nour ${o.version} (${o.build}) fra ${sha}: ${antal} filer, ${(bytes / 1048576).toFixed(0)} MB`);
if (!process.env.KUN_WWW) console.log(execFileSync(path.join(her, "node_modules/node/bin/node"), [path.join(her, "node_modules/@capacitor/cli/bin/capacitor"), "sync"], { cwd: her, encoding: "utf8" }).trim().split("\n").at(-1));
