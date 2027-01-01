/** Prøver Mit Nour-appen på en rigtig Android-simulator: fortælling med låst telefon, uden net, bønnetider, påmindelser og forældrelås. */
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import puppeteer from "puppeteer-core";
import { forbind } from "./gammel.mjs";

const ud = process.argv[2], ID = "com.mitnour.app";
/** Simulatoren kan være væk et øjeblik, når maskinen har travlt. Så ventes der, og der prøves igen */
const adb = (...a) => { for (let i = 0; ; i++) try { return execFileSync("adb", a, { maxBuffer: 1 << 28 }); } catch (e) { if (i > 4 || !/device offline|: closed|no devices|device .*not found/.test(String(e.stderr))) throw e; execFileSync("sleep", ["4"]); try { execFileSync("adb", ["reconnect", "offline"], { stdio: "ignore" }); execFileSync("timeout", ["60", "adb", "wait-for-device"]); } catch { /* prøv igen */ } } };
const sh = (c) => adb("shell", c).toString().trim();
const API = +sh("getprop ro.build.version.sdk");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
const check = (ok, what, more = "") => { console.log(`${ok ? "OK  " : "FEJL"} ${what} ${more}`); if (!ok) bad++; };
const shot = (n) => { try { fs.writeFileSync(`${ud}/a-${n}.png`, adb("exec-out", "screencap", "-p")); } catch { /* telefonen har travlt */ } };
const front = () => new RegExp(ID).test(sh("dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' || true"));
/** Et rigtigt tryk på skærmen. Siden begynder under telefonens øverste bjælke på Android 14 og ældre */
const finger = ({ x, y, hoejde, k }) => {
  const H = +sh("wm size").match(/x(\d+)/)[1], b = sh("dumpsys window | grep -i 'STATUS_BAR' | grep -m1 -o 'frame=\\[[0-9,]*\\]\\[[0-9,]*\\]' || true").match(/\]\[\d+,(\d+)\]/), top = hoejde * k > H - 20 ? 0 : b ? +b[1] : Math.round(24 * k);
  sh(`input tap ${Math.round(x * k)} ${Math.round(top + y * k)}`);
};
/** Forbinder til siden inde i appen. Kun muligt i testudgaven. */
async function page() {
  for (let i = 0; i < 40; i++) {
    const pid = sh(`pidof ${ID} || true`);
    if (pid) try {
      adb("forward", "tcp:9222", `localabstract:webview_devtools_remote_${pid}`);
      if (API < 34) { const g = await forbind("http://127.0.0.1:9222", finger); if (g) return g; throw new Error("ikke klar"); }
      const b = await Promise.race([puppeteer.connect({ browserURL: "http://127.0.0.1:9222", defaultViewport: null, protocolTimeout: 90_000 }), wait(15_000).then(() => { throw new Error("svarer ikke"); })]), p = (await b.pages())[0];
      if (p) { p.done = () => b.disconnect(); return p; }
    } catch { /* ikke klar endnu */ }
    await wait(1000);
  }
  throw new Error("Appen svarer ikke");
}
const start = async () => { sh(`am force-stop ${ID}; am start -W -n ${ID}/.MainActivity`); const p = await page(); await p.waitForFunction(() => typeof openFilm === "function" && document.querySelector("#budk"), { timeout: 90_000 }); await wait(1500); return p; };
const log = (navn = "logcat") => { try { fs.writeFileSync(`${ud}/${navn}.txt`, sh("logcat -d -t 9000").split("\n").filter((l) => /mitnour|Capacitor|AndroidRuntime|chromium|lowmemory|DEBUG  |LocalNotif|MediaSession/i.test(l)).join("\n")); } catch { /* telefonen er væk */ } };
for (const e of ["uncaughtException", "unhandledRejection"]) process.on(e, (x) => { console.log("FEJL prøven stoppede:", x); shot("99-stop"); log(); process.exit(1); });
const lyd = (p) => p.evaluate(() => ({ tid: +AUD.currentTime.toFixed(1), pause: AUD.paused, spor: AUD.src.startsWith("blob"), del: [...document.querySelectorAll('#film .fbars b')].filter((x) => x.style.width === '100%').length, skjult: document.hidden, src: AUD.src.slice(-40), fejl: AUD.error && AUD.error.code }));
/** Venter, til stemmen kan høres, og skriver, hvor lang tid der gik. En simulator kan være meget langsom. */
const hoerbar = async (p, sek = 30) => { const t0 = Date.now(); let a; do { await wait(400); a = await lyd(p); } while ((a.pause || a.tid < 1) && Date.now() - t0 < sek * 1000); a.ventet = +((Date.now() - t0) / 1000).toFixed(1); return a; };
const tryk = async (p, s) => { const h = await p.waitForSelector(s, { visible: true, timeout: 20_000 }); await h.evaluate((e) => e.scrollIntoView({ block: "center" })); await wait(400); await h.tap(); };
const gang = async (p) => { await p.waitForSelector("#voksi", { visible: true }); const v = await p.evaluate(() => { const [a, b] = document.querySelector(".vokss").textContent.replace("=", "").split("×").map(Number); return a * b; }); await p.type("#voksi", String(v)); shot("7-foraeldrelaas"); await p.evaluate(() => document.querySelector("#voksen form").requestSubmit()); };

await wait(20_000); // en helt ny telefon har travlt lige efter start
if (API < 33) { adb("root"); await wait(5000); adb("wait-for-device"); }
adb("install", "-r", `${ud}/MitNour-test.apk`);
sh("settings put secure location_mode 3; svc power stayon false; settings put global hide_error_dialogs 1; settings put system screen_off_timeout 1800000; input keyevent 82");
sh("logcat -c");
if (API < 31) { // dér er den indbyggede browser fra 2020. Appen skal sige, hvordan den bliver opdateret, og ikke vise en side, der kun virker halvt
  sh(`am force-stop ${ID}; am start -W -n ${ID}/.MainActivity`); const g = await page(); await wait(3000); shot("1-gammel");
  check(await g.evaluate(() => location.pathname === "/app/gammel.html" && document.querySelectorAll("li").length === 4), "en meget gammel telefon får at vide, hvordan den bliver opdateret", await g.evaluate(() => navigator.userAgent.match(/Chrome\/\d+/)[0])); g.done(); log();
  console.log(bad ? `${bad} FEJL` : "ALT OK"); process.exit(bad ? 1 : 0);
}
if (process.env.ABE) { // En abe trykker tilfældigt overalt, som Googles egen kontrol gør det, før en app bliver udgivet. Appen har intet net imens, så intet bliver sendt til nogen
  const net = "https://mitnour.com/robots.txt", uid = sh(`cmd package list packages -U ${ID}`).match(/uid:(\d+)/)[1]; if (!/uid=0/.test(sh("id"))) { adb("root"); await wait(5000); adb("wait-for-device"); }
  for (const t of ["iptables", "ip6tables"]) sh(`${t} -I OUTPUT -m owner --uid-owner ${uid} -j REJECT`);
  let p = await start(); await wait(3000); const svar = await p.evaluate((u) => fetch(u, { mode: "no-cors", cache: "no-store" }).then(() => "net", () => "intet net"), net); p.done();
  check(svar === "intet net", "appen har intet net, mens aben trykker", svar); if (svar !== "intet net") process.exit(1);
  for (const nr of [11, 22, 33]) {
    sh(`am force-stop ${ID}; am start -W -n ${ID}/.MainActivity`); await wait(8000);
    const u = sh(`monkey -p ${ID} -s ${nr} --throttle 150 --pct-syskeys 0 --pct-anyevent 0 --pct-appswitch 3 --monitor-native-crashes -v 3000 2>&1 | grep -a -E 'CRASH|ANR|NOT RESPONDING|Exception|Events injected|aborted|Short Msg|Long Msg' | head -20`);
    shot(`abe-${nr}`); const kB = (sh(`dumpsys meminfo ${ID} | grep -m1 -E 'TOTAL( PSS)?:? ' || true`).match(/\d+/) || ["?"])[0];
    check(/Events injected: 3000/.test(u) && !/CRASH|ANR|NOT RESPONDING|aborted/.test(u), `3.000 tilfældige tryk uden nedbrud (${nr})`, `${u.replace(/\s+/g, " ").slice(0, 400)} | hukommelse ${kB} kB`);
  }
  log(); console.log(bad ? `${bad} FEJL` : "ALT OK"); process.exit(bad ? 1 : 0);
}
let p = await start(); shot("1-forside");
check(await p.evaluate(() => NOUR_LANG) === "en", "engelsk telefon giver engelsk app");
check(await p.evaluate(() => !("serviceWorker" in navigator) && !INDBYGGET), "alt ligger i appen");
console.log("    telefon:", await p.evaluate(() => navigator.userAgent), "| skærm", await p.evaluate(() => innerWidth + "x" + innerHeight));
const tilladt = sh(`dumpsys package ${ID} | grep -E "^ +android.permission|requested" | sort -u`); console.log(tilladt.split("\n").map((x) => "    " + x.trim()).join("\n"));
check(!/FINE_LOCATION|RECORD_AUDIO|CAMERA|USE_EXACT_ALARM|READ_|AD_ID/.test(tilladt), "appen beder kun om det nødvendige");
check(/targetSdk=36\b/.test(sh(`dumpsys package ${ID} | grep targetSdk`)), "appen peger på Android 36", sh(`dumpsys package ${ID} | grep -o "targetSdk=[0-9]*" | head -1`));

// Dansk, som de fleste vil bruge den
await p.evaluate(() => localStorage.setItem("nour_lang", "da")); await wait(8000); /* telefonen gemmer med lidt forsinkelse */ p.done(); p = await start(); shot("2-forside-dansk");
check(await p.evaluate(() => NOUR_LANG) === "da", "valgt sprog bliver husket, når appen lukkes");
{ const punkt = (x, y) => { const b = adb("exec-out", "screencap"), k = 16 + (y * b.readUInt32LE(0) + x) * 4; return [b[k], b[k + 1], b[k + 2]]; }, top = punkt(400, 12), side = [13, 20, 51], bund = punkt(300, 2390);
  check([top, bund].every((f) => f.every((v, k) => Math.abs(v - side[k]) < 14)), "telefonens bjælker har appens farve", `${top} og ${bund}`); }

// ── Fortælling: skærmen låses undervejs ──
// På en langsom telefon kan Capacitor tømme sin liste over lyttere, efter at siden har meldt sig. Her sker det hver gang, og knapperne på låseskærmen skal virke alligevel
await p.evaluate(() => Capacitor.nativePromise("Nour", "removeAllListeners", {}));
await p.evaluate(() => { location.hash = "historier"; }); await wait(1500); shot("3-historier");
await tryk(p, '#stories .sfilm[data-i="2"]'); let a = await hoerbar(p); await wait(1500); shot("4-film");
check(!a.pause && a.tid >= 1, "stemmen fortæller", JSON.stringify(a));
check(/mHoldingDisplaySuspendBlocker|SCREEN_BRIGHT|WindowManager/.test(sh("dumpsys power | grep -i -E 'KEEP_SCREEN_ON|SCREEN_BRIGHT_WAKE_LOCK' || true")) || /KEEP_SCREEN_ON/.test(sh(`dumpsys window windows | grep -A12 ${ID} | grep -m3 fl= || true`)), "skærmen holdes tændt under filmen");
let tj = "", sek = 0; for (const t0 = Date.now(); ; await wait(500)) { tj = sh(`dumpsys activity services ${ID}`); sek = ((Date.now() - t0) / 1000).toFixed(1); if (/isForeground=true/.test(tj) || sek > 12) break; } // en simulator med travlt kan være nogle sekunder om at starte tjenesten
check(/LydService/.test(tj) && /isForeground=true/.test(tj), "fortællingen er meldt til telefonen", `${(tj.match(/types=\S+/) || [""])[0]} efter ${sek} s`);
const ms = sh("dumpsys media_session | grep -A25 'Mit Nour' | head -40"); check(/state=PLAYING|state=3/.test(ms), "låseskærmen ved, at der bliver fortalt"); console.log("    " + (ms.match(/metadata:.*|description=.*/) || [""])[0]);
p.done(); sh("input keyevent 26"); await wait(2500); check(/mWakefulness=(Asleep|Dozing)/.test(sh("dumpsys power | grep mWakefulness=")), "telefonen er låst");
await wait(55_000);
p = await page(); const b = await lyd(p); check(b.spor, "hele historien er samlet til ét spor"); check(!b.pause && (b.del > a.del || b.tid > a.tid + 30) && b.skjult, "stemmen fortsætter med låst telefon i 55 sekunder", JSON.stringify(b));
/** På Android 12 og ældre sender knapperne på låseskærmen den samme besked som her, og fra Android 13 går de gennem telefonens medieafspiller. Et tryk på låseskærmen skal virke, men en simulator med travlt kan være nogle sekunder om det. Tiden bliver skrevet, så man kan se forskel på langsomt og tabt. */
const knap = async (hvad, sket) => { const t0 = Date.now(); sh(API < 33 ? `am startservice -n ${ID}/.LydService -a ${hvad === "next" ? "nexttrack" : hvad}` : `cmd media_session dispatch ${hvad}`); for (;;) { await wait(500); const t = ((Date.now() - t0) / 1000).toFixed(1); if (await sket()) return [true, `efter ${t} s`]; if (+t > 15) return [false, `ikke sket efter ${t} s`]; } };
// Simulatoren med Android 12 falder helt i søvn, så snart stemmen holder pause, og så kan prøven ikke tale med den. En rigtig telefon bliver vækket af trykket
if (API < 33) sh("echo proeve > /sys/power/wake_lock");
{ const [ok, tid] = await knap("pause", async () => (await lyd(p)).pause); check(ok, "pause fra låseskærmen", tid); }
{ await wait(1500); const t = (await lyd(p)).tid; await wait(1500); const stille = (await lyd(p)).tid === t && /state=PAUSED|state=2/.test(sh("dumpsys media_session | grep -A25 'Mit Nour' | head -40")), [ok, tid] = await knap("play", async () => { const x = await lyd(p); return !x.pause && x.tid > t; }); check(stille, "der er stille efter pause, og telefonen ved det"); check(ok && stille, "afspil igen fra låseskærmen", tid); }
{ // der trykkes midt i en del, og sporet skal springe frem. Ellers kunne historiens egen gang til næste del ligne et tryk, der virker
  const rest = () => p.evaluate(async () => { const S = await SPOR.p, n = S.fra.find((x) => x > AUD.currentTime); return n ? n - AUD.currentTime : 0; });
  for (let i = 0; i < 40 && (await rest()) < 3; i++) await wait(500);
  const t0 = Date.now(), foer = await lyd(p), [ok, tid] = await knap("next", async () => (await lyd(p)).tid - foer.tid > (Date.now() - t0) / 1000 + 1.5), nu = await lyd(p); check(ok, "næste del fra låseskærmen", `del ${foer.del} → ${nu.del}, sekund ${foer.tid} → ${nu.tid} ${tid}`); }
log("logcat-laas");
await wait(1500);
sh("input keyevent 224"); await wait(2500); shot("5-laaseskaerm"); sh("wm dismiss-keyguard; input keyevent 82"); await wait(2500); shot("6-tilbage");
sh("input keyevent 4"); await wait(2500); check(await p.evaluate(() => !document.getElementById("film")) && front(), "tilbageknappen lukker filmen, men ikke appen");
await wait(1500); check(!/LydService/.test(sh(`dumpsys activity services ${ID}`)), "telefonen slippes, når historien er lukket");

// ── Uden internet: alt ──
sh("cmd connectivity airplane-mode enable || (svc wifi disable; svc data disable)"); await wait(3000); p.done(); p = await start();
for (const l of ["da", "en", "ar"]) {
  const r = await p.evaluate(async (l) => { await NOUR_TALE.vaelg(l); play(["historie-nuh-0", "historie-nuh-1", "historie-nuh-2"], ["a", "b", "c"], l); await new Promise((r) => setTimeout(r, 4000)); const x = { tid: AUD.currentTime, src: AUD.src.split("/").slice(-2).join("/") }; stopAll(); return x; }, l);
  check(r.tid > 1 || /nuh-[12]\.mp3/.test(r.src), `oplæsning uden net: ${l}`, JSON.stringify(r)); // første del er kort, så den næste kan lige være begyndt
}
check(await p.evaluate(async () => { for (const u of ["/cases/nour-quran/2.json", "/cases/nour-quran/t/tr/2.json", "/cases/nour-quran/tafsir/ar/2.json", "/nour/ill/yusuf-0.webp", "/nour/spil.js"]) if (!(await fetch(u)).ok) return false; return true; }), "Koranens tekst, billeder og spil uden net");
await p.evaluate(() => { NOUR_TALE.vaelg("da"); location.hash = "leg"; }); await wait(3500); shot("8-leg-uden-net");
await p.evaluate(() => { location.hash = "koran"; }); await wait(2000); await p.evaluate(() => openSurah(112)); await wait(3000); shot("9-koran-uden-net");
const k = await p.evaluate(async () => { const n = document.querySelector("#ayat .qn"); if (n) n.open = true; await new Promise((r) => setTimeout(r, 1500)); return { vers: document.querySelectorAll("#ayat .ayah").length, afspil: document.querySelectorAll("#ayat .ap,#rcv").length, udtale: [...document.querySelectorAll("#ayat .qt")].filter((x) => x.textContent).length, tekst: document.querySelector("#ayat .qd").textContent.slice(0, 40), note: n ? n.querySelector(".qft")?.textContent.slice(0, 40) : "ingen" }; });
check(k.vers === 4 && !k.afspil && !k.udtale && k.tekst && k.note, "suraen med oversættelse og noter uden net, uden recitation", JSON.stringify(k)); shot("9b-koran");
sh("cmd connectivity airplane-mode disable || (svc wifi enable; svc data enable)"); await wait(9000);
await p.evaluate(() => { stopAll(); closeMod(); });

// ── Telefonens egen stemme: kun arabiske bogstaver, ord og tal, og kun stemmer, der ligger på telefonen ──
const tale = await p.evaluate(async () => {
  const r = await Capacitor.nativePromise("Nour", "stemmer", {}), proev = (id, t) => new Promise((ok) => { play([id], [t], "ar-SA", { end: () => ok("sagt"), none: () => ok("tavs") }); setTimeout(() => ok("intet svar"), 12000); });
  const bogstav = await proev("bogstav-1", ANAME[1]), dua = await proev("dua-4-ar", DUAS[4].ar), sagt = [];
  /* simulatoren har ikke altid en arabisk stemme, men en engelsk: den viser, at telefonen taler og melder tilbage */
  addEventListener("nour-sagt", (e) => sagt.push(e.hvad)); await Capacitor.nativePromise("Nour", "sig", { nr: 9001, tekst: "one two", stemme: "", fart: 1 }).catch((e) => sagt.push(String(e.message || e)));
  for (let i = 0; i < 40 && !/end|error/.test(sagt.join()); i++) await new Promise((r) => setTimeout(r, 500));
  return { stemmer: r.stemmer, bogstav, dua, sagt: sagt.join(), skjult: document.documentElement.classList.contains("uden-arabisk"), knapper: document.querySelectorAll('.ly[data-l="ar"]').length };
});
check(tale.bogstav === (tale.stemmer.length ? "sagt" : "tavs") && tale.dua === "tavs" && tale.skjult === !tale.stemmer.length && !tale.knapper, "telefonens stemme siger kun bogstaver og ord, aldrig duaer", JSON.stringify(tale));
check(/start,end/.test(tale.sagt), "telefonen taler og melder tilbage", tale.sagt);
await p.evaluate(() => { location.hash = "arabisk"; }); await wait(1500); await p.evaluate(() => { document.querySelectorAll(".lt")[1].click(); }); await wait(700); shot("9c-arabisk");
if (!tale.stemmer.length) { // knappen åbner det sted, hvor stemmen kan hentes. Lykkes det at hente den her, bliver den også prøvet
  await tryk(p, ".budt .btn"); await wait(6000); shot("9d-hent-stemme"); check(!front(), "knappen åbner telefonens stemmer", sh("dumpsys activity activities | grep -m1 topResumedActivity || true"));
  sh("input keyevent 4"); await wait(1500); if (!front()) sh(`am start -n ${ID}/.MainActivity`); await wait(2500);
}

// ── Bønnetider: kun omtrentlig placering ──
adb("emu", "geo", "fix", "10.2039", "56.1629"); await p.evaluate(() => { location.hash = "bon"; }); await wait(1500);
await tryk(p, "#bon [data-gps]"); await wait(5000); shot("10-placering-spoerger");
p.done(); sh(`pm grant ${ID} android.permission.ACCESS_COARSE_LOCATION`); await wait(1500); if (!front()) sh("input keyevent 4"); await wait(1500);
p = await start(); for (let i = 0; i < 5; i++) { adb("emu", "geo", "fix", String(10.2039 + i / 1000), "56.1629"); await wait(1000); }
await p.evaluate(() => { location.hash = "bon"; }); await wait(1200); await tryk(p, "#bon [data-gps]"); for (let i = 0; i < 14; i++) { adb("emu", "geo", "fix", String(10.2039 + i / 1000), "56.1629"); await wait(1000); } shot("11-bon");
const g = await p.evaluate(() => ({ ci, gps, note: document.querySelector("#ptNote").textContent, tekst: document.querySelector("#gpsM").textContent })); check(g.ci === "gps" && g.gps, "bønnetider efter placeringen", JSON.stringify(g));

// ── Påmindelser ──
if (API >= 33) sh(`pm grant ${ID} android.permission.POST_NOTIFICATIONS`); await wait(800); // ældre telefoner spørger ikke
await p.evaluate(() => { for (const i of document.querySelectorAll(".budb input")) i.click(); }); await wait(4000); await p.evaluate(() => document.querySelector("#budk").scrollIntoView({ block: "center" })); await wait(800); shot("12-paamindelser");
const vent = await p.evaluate(async () => (await Capacitor.nativePromise("LocalNotifications", "getPending", {})).notifications.length); check(vent === 60, "påmindelser er lagt på telefonen", String(vent));
const al = sh(`dumpsys alarm | grep -c ${ID} || true`); check(+al > 10, "telefonen har dem i sin liste", al);
// Til tiden: fra Android 14 skal man selv sige ja til præcise påmindelser. Før det er de altid præcise
{ const maa = () => p.evaluate(() => Capacitor.nativePromise("LocalNotifications", "checkExactNotificationSetting", {}).then((r) => r.exact_alarm)), vist = () => p.evaluate(() => document.querySelector("#tiltiden").offsetParent !== null);
  const foer = await maa(), v = await vist(); check(foer === (API >= 34 ? "denied" : "granted") && v === (foer === "denied"), "kortet siger, hvis beskeden ikke kommer til tiden", `${foer}, knappen ${v ? "ses" : "ses ikke"}`);
  if (foer === "denied") {
    await tryk(p, "#tiltiden"); await wait(5000); shot("12b-til-tiden");
    check(/settings/i.test(sh("dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' || true")), "knappen åbner telefonens side om præcise påmindelser");
    const k = (sh("uiautomator dump /sdcard/u.xml >/dev/null; cat /sdcard/u.xml").match(/<node[^>]*checkable="true"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/) || []).slice(1).map(Number);
    if (k.length) sh(`input tap ${(k[0] + k[2]) >> 1} ${(k[1] + k[3]) >> 1}`); await wait(2000); shot("12c-sagt-ja"); sh("input keyevent 4"); await wait(4000); shot("12d-tilbage");
    check((await maa()) === "granted" && !(await vist()) && front(), "efter et ja er knappen væk, og beskederne er lagt om");
  }
  const t = sh(`dumpsys alarm | grep -A4 -E 'RTC_WAKEUP.*${ID}|${ID}.*RTC_WAKEUP' | grep -c 'window=0' || true`); check(+t > 10, "beskederne er lagt til et bestemt tidspunkt", t); }
// Telefonen genstartes, og appen bliver ikke åbnet: påmindelserne skal stadig ligge der. Og tager man tilladelsen til præcise påmindelser tilbage, skal appen sige det og lægge dem igen uden
if (API >= 34) {
  const lagt = (kun) => +sh(`dumpsys alarm | grep -A4 -E 'RTC_WAKEUP.*${ID}|${ID}.*RTC_WAKEUP' | grep -c '${kun}' || true`);
  await wait(6000); p.done(); adb("reboot"); await wait(15_000); adb("wait-for-device"); for (let i = 0; i < 90 && sh("getprop sys.boot_completed || true") !== "1"; i++) await wait(2000);
  let n = 0; for (let i = 0; i < 40 && n <= 10; i++) { await wait(3000); n = lagt("window=0"); }
  check(n > 10, "efter en genstart ligger påmindelserne der stadig, uden at appen er åbnet", String(n));
  sh("settings put system screen_off_timeout 1800000; wm dismiss-keyguard; input keyevent 82");
  sh(`cmd appops set --uid ${ID} SCHEDULE_EXACT_ALARM deny; cmd appops set ${ID} SCHEDULE_EXACT_ALARM deny`); /* telefonens egen side sætter den for hele appen (uid) */ await wait(4000); const uden = lagt("window="); p = await start(); await p.evaluate(() => { location.hash = "bon"; }); await wait(5000);
  const r = await p.evaluate(async () => [(await Capacitor.nativePromise("LocalNotifications", "getPending", {})).notifications.length, document.querySelector("#tiltiden").offsetParent !== null, (await Capacitor.nativePromise("LocalNotifications", "checkExactNotificationSetting", {})).exact_alarm]); await p.evaluate(() => document.querySelector("#budk").scrollIntoView({ block: "center" })); await wait(600); shot("12e-tilladelse-taget-tilbage");
  check(r[0] === 60 && r[1] && r[2] === "denied" && lagt("window=") > 10, "tages tilladelsen tilbage, siger appen det og lægger påmindelserne igen", `${r.join(", ")}, ${uden} før appen blev åbnet, ${lagt("window=")} efter`);
  sh(`cmd appops set --uid ${ID} SCHEDULE_EXACT_ALARM allow; cmd appops set ${ID} SCHEDULE_EXACT_ALARM allow`); await wait(2000); p.done(); p = await start(); await wait(5000); check(lagt("window=0") > 10, "gives den igen, er de præcise igen", String(lagt("window=0")));
}
// spol uret frem til lige før den næste bøn
const naeste = await p.evaluate(() => Math.min(...["fajr", "dhuhr", "asr", "maghrib", "isha"].flatMap((k) => [0, 1].map((d) => +prayTimes(new Date(Date.now() + d * 864e5), ...sted().slice(1))[k])).filter((t) => t > Date.now() + 6e4)));
p.done(); sh("input keyevent 3");
try { adb("root"); await wait(6000); adb("wait-for-device"); sh("settings put global auto_time 0"); const d = new Date(naeste - 30_000), n = (x) => String(x).padStart(2, "0"); sh(`date -u ${n(d.getUTCMonth() + 1)}${n(d.getUTCDate())}${n(d.getUTCHours())}${n(d.getUTCMinutes())}${d.getUTCFullYear()}.${n(d.getUTCSeconds())}`); } catch (x) { console.log("    uret kunne ikke flyttes", String(x).slice(0, 200)); }
sh("dumpsys battery unplug; input keyevent 223"); await wait(3000); const sover = sh("dumpsys deviceidle force-idle || true"); // telefonen ligger og sover dybt, som om natten
let kom = ""; for (let i = 0; i < 75 && !kom; i++) { await wait(2000); kom = (sh("dumpsys notification --noredact | grep -a -A40 'pkg=com.mitnour.app' | grep -a -E 'android.(title|text)=' || true").match(/android\.t.*/g) || []).join(" | "); }
const sent = Math.round((+sh("date +%s") * 1000 - naeste) / 1000); sh("dumpsys deviceidle unforce; dumpsys battery reset; input keyevent 224; wm dismiss-keyguard; input keyevent 82"); await wait(2500);
sh("cmd statusbar expand-notifications"); await wait(2500); shot("13-besked"); check(/Det er tid til/.test(kom) && sent <= 15, "beskeden kommer til tiden, også når telefonen sover", `${kom ? sent + " sekunder efter bønnetiden" : "kom ikke"} (${sover}) ${kom}`); sh("cmd statusbar collapse");

// ── Forældrelås ──
p = await start(); await p.evaluate(() => { location.hash = "privatliv"; }); await wait(1500);
await tryk(p, 'footer a[href*="wasla.dk"]'); await gang(p); await wait(7000); check(!front(), "linket åbner i browseren efter forældrelåsen"); shot("14-browser");
sh("input keyevent 4"); await wait(2500); if (!front()) sh(`am start -n ${ID}/.MainActivity`); await wait(1500);
await p.evaluate(() => { document.querySelector('a[href^="/app/privatliv"]').click(); }); await wait(2500); shot("15-privatliv"); check((await p.url()).includes("/app/privatliv.html"), "privatlivspolitikken åbner i appen");
sh("input keyevent 4"); await wait(3000); check(!(await p.url()).includes("privatliv.html"), "tilbage til appen", await p.url());
if (process.env.PROEV_SVAR) { const r = await p.evaluate(async () => { const r = await fetch("/nour/svar.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ s: 0, k: "andet", h: "alt", t: "TEST fra appens prøve", l: "da", website: "" }) }); return [r.status, await r.text()]; }); check(r[0] === 200, "ris og ros når frem til mitnour.com", JSON.stringify(r)); }

// ── Alle sider på alle sprog ──
const fejl = []; p.on("pageerror", (x) => fejl.push(String(x)));
for (const l of ["en", "ar", "ur", "fa", "ku", "tr", "da"]) {
  await p.evaluate((l) => localStorage.setItem("nour_lang", l), l); await p.goto("https://localhost/"); await p.waitForFunction(() => document.querySelector("#budk"), { timeout: 60_000 }); await wait(1200); shot(`s-${l}`);
  for (const s of ["historier", "koran", "duaer", "hadith", "arabisk", "leg", "quiz", "bon", "islam", "foraeldre", "mening"]) { await p.evaluate((s) => { location.hash = s; }, s); await wait(350); const br = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (br > 1) check(false, `siden ${s} på ${l} er for bred`, String(br)); }
}
check(!fejl.length, "ingen kodefejl på nogen sider", fejl.slice(0, 5).join(" | "));
// ── Kort film til Google: stemmen fortsætter med slukket skærm og styres fra låseskærmen ──
try {
  await p.evaluate(() => localStorage.setItem("nour_lang", "en")); await wait(6000); p.done(); p = await start();
  await p.evaluate(() => { location.hash = "historier"; }); await wait(2500);
  const T0 = Date.now(), maerk = [], nu = (h) => maerk.push([+((Date.now() - T0) / 1000).toFixed(1), h]);
  const optag = (n) => spawn("adb", ["shell", "screenrecord", "--size", "720x1600", "--bit-rate", "6000000", "--time-limit", "60", `/sdcard/${n}.mp4`]);
  const slut = async (o) => { try { sh("pkill -INT screenrecord"); } catch { /* færdig */ } await wait(2500); o.kill(); };
  let o = optag("del1"); nu("del1"); await wait(2500); await tryk(p, '#stories .sfilm[data-i="2"]'); nu("historien startes"); await hoerbar(p); nu("stemmen høres"); await wait(7000); nu("skærmen slukkes"); await slut(o);
  sh("locksettings set-disabled false"); p.done(); sh("input keyevent 26"); await wait(8000); const s1 = sh("dumpsys media_session | grep -A25 'Mit Nour' | head -40"); check(/state=PLAYING|state=3/.test(s1), "film: der fortælles med slukket skærm");
  sh("input keyevent 224"); await wait(700); o = optag("del2"); nu("del2"); await wait(4000);
  shot("google-laas"); sh("cmd media_session dispatch pause"); nu("pause"); await wait(2000); sh("input keyevent 224"); await wait(2000); shot("google-laas-pause"); check(/state=PAUSED|state=2/.test(sh("dumpsys media_session | grep -A25 'Mit Nour' | head -40")), "film: pause virker");
  sh("input keyevent 224; cmd media_session dispatch play"); nu("afspil"); await wait(2000); sh("input keyevent 224"); await wait(2000); /* låseskærmen slukker ellers af sig selv */
  sh("wm dismiss-keyguard; input keyevent 82"); nu("låst op"); await wait(5000); sh("input keyevent 4"); nu("historien lukkes"); await wait(3000); await slut(o);
  for (const n of ["del1", "del2"]) adb("pull", `/sdcard/${n}.mp4`, `${ud}/google-${n}.mp4`);
  fs.writeFileSync(`${ud}/google-tider.json`, JSON.stringify(maerk)); console.log("    film:", JSON.stringify(maerk)); p = await page();
} catch (x) { console.log("    filmen til Google lykkedes ikke:", String(x).slice(0, 300)); p = await page(); }

// ── Hovedtelefonerne tages fra: stemmen holder pause og fortsætter ikke højt i rummet (kræver "adb root" ovenfor, for kun telefonen selv må sende den besked) ──
await p.evaluate(() => { location.hash = "historier"; }); await wait(1500); await tryk(p, '#stories .sfilm[data-i="2"]'); await hoerbar(p);
for (let i = 0; i < 40 && !((await lyd(p)).spor && /isForeground=true/.test(sh(`dumpsys activity services ${ID}`))); i++) await wait(500); await wait(1500); // titlen er læst op, og selve historien er i gang
{ const svar = sh("am broadcast -a android.media.AUDIO_BECOMING_NOISY 2>&1 || true"), t0 = Date.now(); let stille = false; while (!(stille = (await lyd(p)).pause) && Date.now() - t0 < 15_000) await wait(400);
  const t = (await lyd(p)).tid; await wait(1500); const nu = await lyd(p); check(stille && nu.pause && nu.tid === t, "hovedtelefonerne tages fra: stemmen holder pause", stille ? `efter ${((Date.now() - t0 - 1500) / 1000).toFixed(1)} s` : svar); }

p.done(); log();
check(!/FATAL EXCEPTION.*\n.*Process: com\.mitnour\.app/.test(fs.readFileSync(`${ud}/logcat.txt`, "utf8")), "ingen nedbrud i appen");
console.log(bad ? `${bad} FEJL` : "ALT OK"); process.exit(bad ? 1 : 0);
