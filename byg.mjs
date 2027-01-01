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
// Første udgave læser kun op på dansk, engelsk og arabisk. Urdu, persisk, kurdisk og tyrkisk er tekst; dér er oplæsningen på engelsk, til man vælger en anden
byt("['ar','العربية'],['ur','اردو'],['fa','فارسی'],['tr','Türkçe']]", "['ar','العربية']]", "oplæsningens sprog");
byt("return f(v)||f(window.NOUR_LANG)||'da'})()", "return f(v)||f(window.NOUR_LANG)||'en'})()", "oplæsningens første sprog");
for (const l of ["ur", "fa", "tr"]) fs.rmSync(path.join(www, "cases/nour-lyd", l), { recursive: true, force: true });
// Klip, som siden ikke bruger mere, skal ikke med. Og til butikkerne må der kun være lyd, vi har ret til: Alis stemme på dansk, engelsk og arabisk (stemme.json lægges sammen med den nye lyd)
const lyd = path.join(www, "cases/nour-lyd"), json = (f) => JSON.parse(fs.readFileSync(path.join(lyd, f), "utf8")), hvem = fs.existsSync(path.join(lyd, "stemme.json")) ? json("stemme.json") : null;
if (process.env.UDGIV && !hvem) stop("oplæsningen er ikke Alis stemme endnu (cases/nour-lyd/stemme.json mangler)");
// Arabiske bogstaver, ord, duaer, hadith og dhikr skal være indtalt af ham selv. Mangler et klip, siger telefonens egen stemme bogstavet eller ordet (app/nour-app.js). Duaer, hadith og dhikr er så kun tekst og har ingen knap
const uindtalt = hvem ? json("tekster.json").filter((x) => x.lang === "ar" && !hvem.indtalt.includes(x.id)).map((x) => x.id) : [];
if (uindtalt.length) {
  const ar = new Set(uindtalt); fs.writeFileSync(path.join(lyd, "index.json"), JSON.stringify(json("index.json").filter((id) => !ar.has(id))));
  console.log(`${ar.size} arabiske klip er ikke indtalt endnu`);
}
// Siden samler en histories klip til ét spor, så stemmen fortsætter med låst telefon. Det kræver rene MP3-rammer: 24 kHz, mono, 48 kbit, uden ID3 og Info
const forkert = ["", "en", "ar"].flatMap((l) => json(path.join(l, "index.json")).map((id) => path.join(l, id + ".mp3"))).filter((f) => { const b = fs.readFileSync(path.join(lyd, f)); if (!b.length || b.length % 144) return true; for (let i = 0; i < b.length; i += 144) if (b.readUInt32BE(i) !== 0xfff364c4) return true; return false; });
if (forkert.length) stop(`${forkert.length} lydfiler har et format, der ikke kan samles til ét spor: ${forkert.slice(0, 5).join(", ")}`);
const erUindtalt = (slags) => uindtalt.some((id) => id.startsWith(slags + "-")), indtalte = (slags) => JSON.stringify(json("index.json").flatMap((id) => { const m = id.match(new RegExp(`^${slags}-(\\d+)-ar$`)); return m ? [+m[1]] : []; }));
for (const l of ["", "en", "ar"]) { const med = new Set(json(path.join(l, "index.json"))); for (const f of fs.readdirSync(path.join(lyd, l))) if (f.endsWith(".mp3") && !med.has(f.slice(0, -4))) fs.rmSync(path.join(lyd, l, f)); }

// Koranen og duaer på arabisk bliver aldrig sagt af computeren. Det lover vi i butikkerne. Fem ord i træk fra Koranen i en talt tekst er et citat: fortæl det med andre ord, og skriv "fri":1 i tekster.json
const ord = (t) => t.replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").match(/[\u0621-\u064a]+/g) ?? [];
const fem = (w) => w.slice(0, Math.max(0, w.length - 4)).map((_, i) => w.slice(i, i + 5).join(" ")), koran = new Set();
for (let n = 1; n <= 114; n++) for (const v of JSON.parse(fs.readFileSync(path.join(www, `cases/nour-quran/${n}.json`), "utf8"))) for (const x of fem(ord(v.a))) koran.add(x);
const talt = new Set(json("ar/index.json")), citat = json("ar/tekster.json").filter((x) => talt.has(x.id) && !uindtalt.includes(x.id) && fem(ord(x.text)).some((y) => koran.has(y))).map((x) => x.id);
if (citat.length) stop(`computerstemmen citerer Koranen på arabisk i ${citat.join(", ")}`);

// Første udgave har kun det fra Koranen, vi kan vise en tilladelse til: den arabiske tekst (Tanzil, CC BY 3.0) og oversættelser, noter og forklaringer fra QuranEnc.com, uændret.
// Ingen recitation, ingen udtale med latinske bogstaver (Tanzil, kun uden fortjeneste) og ingen engelsk forklaring (kilden kan ikke dokumenteres). Siden beholder dem.
const quran = path.join(www, "cases/nour-quran");
fs.rmSync(path.join(quran, "tafsir/en"), { recursive: true, force: true });
let vers = 0;
for (let n = 1; n <= 114; n++) { const f = path.join(quran, `${n}.json`), v = JSON.parse(fs.readFileSync(f, "utf8")); vers += v.length; fs.writeFileSync(f, JSON.stringify(v.map((x) => ({ ...x, t: "" })))); }
if (vers !== 6236) stop("Koranens vers er ikke 6236");
if (!h.includes("QuranEnc.com, uændret")) stop("siden har ikke oversættelserne fra QuranEnc.com (grenen claude/nour-oversaettelser)");
byt("const recUrl=(s,a)=>`https://everyayah.com/data/Alafasy_128kbps/${pad3(s)}${pad3(a)}.mp3`;", "const recUrl=()=>'';", "recitationens adresse");
byt('<button class="btn b2" id="rcv" style="padding:8px 14px;font-size:14px">🎧 Hør verset (recitation) · ${s.ref}</button>', '<span class="note">Koranen ${s.ref}</span>', "verset under historien");
byt("  $('#rcv').onclick=e=>{", "  if($('#rcv'))$('#rcv').onclick=e=>{", "knappen ved verset");
byt("const te=$('#svs .qf');", "const te=$('#svs .qf');te.hidden=!['ar','ur','fa','ku','tr'].includes(window.NOUR_LANG);", "forklaringen ved verset");
byt('<button class="ly" data-i="${i}" data-l="ar">🔊 Arabisk</button>', '${/Koranen/.test(d.s)||!' + indtalte("dua") + '.includes(i)?"":`<button class="ly" data-i="${i}" data-l="ar">🔊 Arabisk</button>`}', "duaer fra Koranen");
byt('<button class="ly hl" data-i="${i}" data-l="ar">🔊 Arabisk</button>', '${' + indtalte("hadith") + '.includes(i)?`<button class="ly hl" data-i="${i}" data-l="ar">🔊 Arabisk</button>`:""}', "hadith på arabisk");
byt('<div class="qctl"><button class="btn b1" id="qall">▶ Afspil hele suraen</button></div>', '<button id="qall" hidden></button>', "afspil suraen");
byt("<span>Oversættelse</span> · <span>Gentag hvert vers</span></summary>", "<span>Oversættelse</span></summary>", "suraens valg");
byt('<div class="qctl"><label>Gentag hvert vers <select id="qrep">', '<div hidden><label>Gentag hvert vers <select id="qrep">', "gentagelser");
byt("<label><input type=\"checkbox\" id=\"qtr\" ${QS.tr?'checked':''}> Udtale</label>", '<input type="checkbox" id="qtr" hidden>', "udtalen");
byt('<button class="ly ap" data-a="${k+1}">▶</button>', "", "afspil ved verset");
byt(`const TAFD='<details class="qf">`, `const TAFD='<details class="qf taf">`, "forklaringerne");
byt("$('#qdn').hidden=window.NOUR_LANG!=='da';const l=QS.ql;", "const l=QS.ql,uden=l==='en';$('#qdn').hidden=uden||window.NOUR_LANG!=='da';$('#qtf').parentElement.hidden=uden;$$('#ayat .taf').forEach(e=>e.hidden=uden);", "forklaringens sprog");
const ifil = (f, fra, til, navn) => { const p = path.join(www, f), t = fs.readFileSync(p, "utf8"); if (t.split(fra).length !== 2) stop(`${navn}: ${f} er ændret, så ret byg.mjs`); fs.writeFileSync(p, t.replace(fra, () => til)); };
ifil("nour/film.js", "const r=add('🎧 Hør verset','b2',", "const r=(()=>({}))('🎧 Hør verset','b2',", "verset efter filmen");
ifil("nour/spil.js", '<button class="lys" data-h="${k}" aria-label="Hør">🔊</button>', '${/^Koranen/.test(DUAS[k].s)||!' + indtalte("dua") + '.includes(k)?"":`<button class="lys" data-h="${k}" aria-label="Hør">🔊</button>`}', "duaspillets knap");
if (erUindtalt("dhikr")) ifil("nour/dhikr.js", '<button class="btn b2 med" aria-pressed="false">', '<button class="btn b2 med" aria-pressed="false" hidden>', "dhikr uden stemme");
ifil("nour/spil.js", " stopAll();CUR={stop(){AUD.pause();AUD.onended=null}};AUD.src=recUrl(+m[1],+m[2]);AUD.onended=null;AUD.play().catch(()=>{})}", " stopAll()}", "duaspillets lyd");
// Teksterne passer til: samme ændring på alle syv sprog. Første stykke er sidens tekst på dansk, som også er nøglen i sproglisterne
const SPROG = ["da", "en", "ar", "ur", "fa", "ku", "tr"], fil = (l) => path.join(www, `nour/sprog/${l}.js`);
const lister = Object.fromEntries(SPROG.map((l) => { const t = fs.readFileSync(fil(l), "utf8"), a = t.indexOf('["'), b = t.lastIndexOf("]") + 1; return [l, { foer: t.slice(0, a), v: JSON.parse(t.slice(a, b)), efter: t.slice(b) }]; }));
for (const { navn, mangler: slags, fil: hvor, ...par } of JSON.parse(fs.readFileSync(path.join(her, "butik/tekster-i-appen.json"), "utf8"))) {
  if (slags && !slags.some(erUindtalt)) continue; // kun så længe de arabiske klip mangler
  const kilde = hvor ? fs.readFileSync(path.join(www, hvor), "utf8") : h, nr = lister.da.v.flatMap((t, i) => (t.includes(par.da[0]) && kilde.includes(t) ? [i] : []));
  if (nr.length !== 1) stop(`teksten "${navn}": fandt ${nr.length} steder i sproglisten`);
  const foer = lister.da.v[nr[0]], nu = foer.replace(par.da[0], () => par.da[1]); hvor ? ifil(hvor, foer, nu, `teksten "${navn}"`) : byt(foer, nu, `teksten "${navn}"`);
  for (const l of SPROG) { const v = lister[l].v, i = nr[0]; if (v[i].split(par[l][0]).length !== 2) stop(`teksten "${navn}" er ændret på ${l}: ret butik/tekster-i-appen.json`); v[i] = v[i].replace(par[l][0], () => par[l][1]); }
}
for (const l of SPROG) fs.writeFileSync(fil(l), lister[l].foer + JSON.stringify(lister[l].v) + lister[l].efter);
if (/everyayah|Alafasy/i.test(h.replace(/<!--[\s\S]*?-->/g, "").replace(/toast2\(b,'Recitation[^)]*\)/, "").replace(/artist:'Mishary Alafasy'/, ""))) stop("siden nævner stadig recitationen");
// Siden, hvor en imam eller lærer læser teksterne igennem, ligger kun på mitnour.com. Andre links til hele sider på mitnour.com skal åbne inde i appen (historiernes kort gør det selv)
h = h.replace(/<p class="gla"><a href="\/gennemlaes\/">[^<]*<\/a><\/p>/g, "");
const ude = [...h.matchAll(/href="(\/(?!nour\/|app\/|cases\/)[^"]*)"/g)].map((m) => m[1]).filter((u) => !u.startsWith("/historie/${s.id}/"));
if (ude.length) stop(`siden linker til noget, der ikke er i appen: ${[...new Set(ude)].join(", ")}`);
h = h.replace(/<meta property="og:[^>]*>\s*/g, "").replace(/<link rel="(canonical|apple-touch-icon)"[^>]*>\s*/g, "");
fs.writeFileSync(path.join(www, "index.html"), h);

// Appens egne filer
fs.cpSync(path.join(her, "app"), path.join(www, "app"), { recursive: true });
if (process.env.PROEVE) fs.copyFileSync(path.join(her, "proev/spion.js"), path.join(www, "app/spion.js")); // kun til simulatoren
const o = JSON.parse(fs.readFileSync(path.join(her, "butik/oplysninger.json"), "utf8")), p = path.join(www, "app/privatliv.html");
const af = { da: "Mit Nour udgives af", en: "Mit Nour is published by", ar: "ينشر نور:" }, skriv = { da: "Skriv til", en: "Write to", ar: "راسلونا على" };
fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/\{\{(kontakt|udgiver)\.(da|en|ar)\}\}/g, (_, hvad, l) => hvad === "kontakt" ? (o.mail ? `${skriv[l]} <a href="mailto:${o.mail}">${o.mail}</a>.` : o.kontakt_nu[l]) : o.udgiver ? `${af[l]} ${o.udgiver}.` : ""));
if (process.env.UDGIV && !(o.udgiver && o.mail)) stop("udgiver og mail mangler i butik/oplysninger.json");
// Licenserne kræver, at teksterne følger med. De hentes fra de filer, der hører til skrifttyperne, ikonerne og programmerne
const laes = (...f) => fs.readFileSync(path.join(...f), "utf8").trim(), html = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const mit = laes(her, "node_modules/@capacitor/core/LICENSE"), tre = laes(www, "nour/three.min.js").match(/Copyright [^\n]*Three\.js Authors/)[0], ofl = laes(www, "nour/font/LICENSE.txt");
const licenser = [["Tanzil Quran Text", laes(her, "butik/licenser/tanzil.txt")], ["QuranEnc.com", laes(her, "butik/licenser/quranenc.txt")], ["Amiri, Fredoka, Nunito", ofl], ["Fluent Emoji", laes(www, "nour/ikon/LICENSE.txt")], ["three.js", mit.replace(/Copyright \(c\)[^\n]*/, tre)], ["Capacitor", mit], ["AndroidX (Android)", laes(her, "butik/licenser/apache-2.0.txt")]];
const indtalt = hvem?.indtalt?.length ? { da: " De arabiske bogstaver, ord, duaer og hadith er indtalt af Ali selv.", en: " The Arabic letters, words, duas and hadith are recorded by Ali himself.", ar: " أما الحروف والكلمات والأدعية والأحاديث بالعربية فسجّلها علي بصوته هو." } : { da: " De arabiske bogstaver, ord og tal bliver sagt af telefonens egen stemme, til Ali har indtalt dem.", en: " The Arabic letters, words and numbers are spoken by the phone's own voice until Ali has recorded them.", ar: " أما الحروف والكلمات والأرقام العربية فينطقها صوت الهاتف نفسه إلى أن يسجّلها علي بصوته." };
const l = path.join(www, "app/licenser.html"); fs.writeFileSync(l, laes(l).replace(/\{\{indtalt\.(da|en|ar)\}\}/g, (_, x) => indtalt[x] ?? "").replace("{{licenser}}", () => licenser.map(([n, x]) => `<details><summary>${n}</summary><pre>${html(x)}</pre></details>`).join("\n")));
// Samme tekst som side på mitnour.com/privatliv/ (begge butikker kræver en adresse):  PRIVATLIV=<mappe med siden> node byg.mjs <mappe med siden>
if (process.env.PRIVATLIV) { fs.mkdirSync(path.join(process.env.PRIVATLIV, "privatliv"), { recursive: true }); fs.writeFileSync(path.join(process.env.PRIVATLIV, "privatliv/index.html"), fs.readFileSync(p, "utf8").replace(/<!--app-->.*?<!--\/app-->/g, "")); }
const git = (...a) => { try { return execFileSync("git", ["-C", side, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } }; // tom, hvis det ikke er et git-udtjek
const sha = git("rev-parse", "--short", "HEAD");
if (process.env.UDGIV && git("rev-parse", "HEAD") !== git("rev-parse", "origin/mitnour")) stop("kun den udgave, der er live på mitnour.com, må sendes til butikkerne: hent grenen mitnour igen");
fs.writeFileSync(path.join(www, "app/version.json"), JSON.stringify({ app: o.version, build: o.build, side: sha }));

// Alt, siden henter, skal ligge i appen
const mangler = new Set(), findes = (u) => { if (!fs.existsSync(path.join(www, u.split(/[?#]/)[0]))) mangler.add(u); };
for (const f of [path.join(www, "index.html"), ...fs.readdirSync(path.join(www, "nour")).filter((x) => x.endsWith(".js")).map((x) => path.join(www, "nour", x))])
  for (const m of fs.readFileSync(f, "utf8").matchAll(/["'(`](\/(?:nour|cases|app)\/[\w./-]+\.(?:json|js|css|webp|png|svg|woff2|mp3))/g)) findes(m[1]);
for (const l of ["", "en/", "ar/"]) for (const id of JSON.parse(fs.readFileSync(path.join(www, "cases/nour-lyd", l, "index.json"), "utf8"))) findes(`/cases/nour-lyd/${l}${id}.mp3`);
for (let s = 1; s <= 114; s++) for (const m of ["", "t/ar/", "t/fa/", "t/ku/", "t/tr/", "t/ur/", "n/en/", "n/ur/", "n/tr/", "tafsir/ar/", "tafsir/fa/", "tafsir/ku/", "tafsir/tr/", "tafsir/ur/"]) if (fs.existsSync(path.join(side, "cases/nour-quran", m, m.startsWith("n/") ? `${s}.json` : "."))) findes(`/cases/nour-quran/${m}${s}.json`); // ikke alle suraer har noter
for (const u of ["/nour/manifest.json", "/nour/icon-512.png"]) mangler.delete(u);
if (mangler.size) stop(`${mangler.size} filer mangler i appen: ${[...mangler].slice(0, 12).join(", ")}`);

let antal = 0, bytes = 0; const taeb = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const q = path.join(d, e.name); if (e.isDirectory()) taeb(q); else { antal++; bytes += fs.statSync(q).size; } } }; taeb(www);
console.log(`Mit Nour ${o.version} (${o.build}) fra ${sha}: ${antal} filer, ${(bytes / 1048576).toFixed(0)} MB`);
if (!process.env.KUN_WWW) console.log(execFileSync(path.join(her, "node_modules/node/bin/node"), [path.join(her, "node_modules/@capacitor/cli/bin/capacitor"), "sync"], { cwd: her, encoding: "utf8" }).trim().split("\n").at(-1));
