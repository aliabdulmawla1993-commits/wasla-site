// Kun i testudgaven på simulatoren: åbner den side, prøven beder om, og skriver ned, hvad appen gør. Ligger aldrig i den app, der udgives.
(() => {
  const kald = (p, m, o = {}) => Capacitor.nativePromise(p, m, o), sov = (ms) => new Promise((r) => setTimeout(r, ms));
  const del = () => [...document.querySelectorAll("#film .fbars b")].filter((x) => x.style.width === "100%").length;
  const send = (h, x = {}) => kald("Nour", "log", { t: JSON.stringify({ ur: Date.now(), h, skjult: document.hidden, tid: +AUD.currentTime.toFixed(1), pause: AUD.paused, spor: AUD.src.startsWith("blob"), del: del(), ...x }) }).catch(() => {});
  addEventListener("error", (e) => send("KODEFEJL", { t: String(e.message).slice(0, 200) })); addEventListener("unhandledrejection", (e) => send("AFVIST", { t: String(e.reason).slice(0, 200) }));
  document.addEventListener("visibilitychange", () => send(document.hidden ? "SKJULT" : "SYNLIG"));
  let sidst = 0; AUD.addEventListener("timeupdate", () => { if (Date.now() - sidst > 2900) { sidst = Date.now(); send("tid"); } });
  ["play", "pause", "ended", "error"].forEach((h) => AUD.addEventListener(h, () => send(h, h === "error" ? { k: AUD.error && AUD.error.code } : {})));
  const start = async () => {
    const top = getComputedStyle(document.documentElement).getPropertyValue("--x") || "";
    send("åben", { ua: navigator.userAgent, sprog: window.NOUR_LANG, maal: innerWidth + "x" + innerHeight, sw: "serviceWorker" in navigator, ms: !!navigator.mediaSession, top });
    const [s, n] = (window.NOUR_SIDE || "").split(":");
    if (s === "selvtest") return selvtest();
    if (s) { location.hash = s === "film" ? "historier" : s; await sov(1200); }
    if (s === "film") openFilm(+n);
    if (s === "historier") { document.querySelector('#stories .sfilm[data-i="2"]').scrollIntoView({ block: "center" }); await sov(500); }
    if (s === "bon") { document.querySelector("#bon [data-gps]").scrollIntoView({ block: "center" }); await sov(300); }
    if (s === "bud") { location.hash = "bon"; await sov(600); document.querySelector("#budk").scrollIntoView({ block: "center" }); await sov(300); }
    if (s === "privatliv") { document.querySelector('footer a[href*="wasla.dk"]').scrollIntoView({ block: "center" }); await sov(300); }
    send("klar");
    setInterval(async () => { const p = await kald("LocalNotifications", "getPending").catch(() => null); send("STAND", { ci: String(ci), gps: !!gps, bud: p ? p.notifications.length : -1 }); }, 3000);
  };
  // det, iPhone gør anderledes end Android: svarkoder på lokale filer, samlet lydspor og skift af sprog
  async function selvtest() {
    const ud = {};
    const proev = async (navn, f) => { try { ud[navn] = await f(); } catch (e) { ud[navn] = "FEJL " + (e.message || e); } };
    await proev("mp3", async () => { const r = await fetch("/cases/nour-lyd/historie-nuh-0.mp3"), b = await r.arrayBuffer(); return r.status + " " + b.byteLength; });
    await proev("json", async () => (await fetch("/cases/nour-quran/2.json")).status);
    await proev("pakke", async () => (await fetch("/nour/pakke.php?h=nuh&l=da&d=film&v=16")).status);
    for (const l of ["da", "en", "ar"]) await proev("lyd-" + l, async () => {
      await NOUR_TALE.vaelg(l); play(["historie-nuh-0", "historie-nuh-1", "historie-nuh-2", "historie-nuh-3"], ["a", "b", "c", "d"], l); let s0 = 0; for (const t0 = Date.now(); AUD.currentTime < .9 && Date.now() - t0 < 15000;) { await sov(200); s0 = Date.now() - t0; } await sov(2600); const a = AUD.currentTime;
      // spring til slutningen, når sporet er i gang og længden er kendt. Er den ikke det, bliver tiden til NaN på iPhone, og så går resten af prøven galt
      for (let i = 0; i < 80 && !(AUD.src.startsWith("blob") && isFinite(AUD.duration)); i++) await sov(100);
      if (isFinite(AUD.duration)) AUD.currentTime = Math.max(0, AUD.duration - .6); await sov(4500);
      const x = `${a > .8 ? "ok" : "STILLE"} ${a.toFixed(1)} s (hørt efter ${(s0 / 1000).toFixed(1)} s), spor ${AUD.src.startsWith("blob") ? "ja" : "NEJ"} ved ${AUD.currentTime.toFixed(1)} s`; stopAll(); return x; });
    await proev("vaagen", async () => { const l = await navigator.wakeLock.request("screen"); await l.release(); return "ok"; });
    await proev("sted", async () => { const p = await kald("Nour", "sted"); return p.la.toFixed(2) + "," + p.lo.toFixed(2) + " ±" + Math.round(p.n); });
    await proev("lov", async () => (await navigator.permissions.query({ name: "geolocation" })).state);
    await proev("sider", async () => { let br = []; for (const s of ["historier", "koran", "duaer", "hadith", "arabisk", "leg", "quiz", "bon", "islam", "foraeldre", "mening", "top"]) { location.hash = s; await sov(400); if (document.documentElement.scrollWidth - innerWidth > 1) br.push(s); } return br.length ? "FOR BREDE " + br : "ok"; });
    await proev("koranen", async () => { location.hash = "koran"; await sov(1500); await openSurah(112); await sov(1500); const a = document.querySelectorAll("#ayat .ayah").length, k = document.querySelectorAll("#ayat .ap").length, u = [...document.querySelectorAll("#ayat .qt")].filter((x) => x.textContent).length, q = document.querySelector("#ayat .qd").textContent; closeMod(); return (a === 4 && !k && !u && q ? "ok " : "FEJL ") + [a, k, u, q.slice(0, 30)].join("|"); });
    send("SELVTEST", ud);
  }
  document.readyState === "complete" ? setTimeout(start, 900) : addEventListener("load", () => setTimeout(start, 900));
})();
