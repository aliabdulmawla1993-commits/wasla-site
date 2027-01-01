/** Taler direkte med siden inde i appen. Til telefoner, hvor Androids indbyggede browser er ældre, end puppeteer kan tale med. Samme navne som i puppeteer, men kun det, prøven bruger. */
const vent = (ms) => new Promise((r) => setTimeout(r, ms));
/** finger(x, y) trykker på skærmen på samme måde som en rigtig finger. Den indbyggede browser fra 2021 svarer ikke på tryk, der sendes gennem browseren selv. */
export async function forbind(adresse, finger) {
  const liste = await (await fetch(adresse + "/json", { signal: AbortSignal.timeout(8000) })).json(), side = liste.find((x) => x.type === "page" && x.webSocketDebuggerUrl); if (!side) return null;
  const ws = new WebSocket(side.webSocketDebuggerUrl); await new Promise((ok, nej) => { ws.onopen = ok; ws.onerror = () => nej(new Error("ingen forbindelse")); setTimeout(() => nej(new Error("svarer ikke")), 8000); });
  let nr = 0, url = side.url; const venter = new Map(), fejl = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) { const v = venter.get(d.id); venter.delete(d.id); if (v) d.error ? v[1](new Error(d.error.message)) : v[0](d.result); }
    else if (d.method === "Runtime.exceptionThrown") { const x = d.params.exceptionDetails; fejl.forEach((f) => f(x.exception?.description ?? x.text)); }
    else if (d.method === "Page.frameNavigated" && !d.params.frame.parentId) url = d.params.frame.url + (d.params.frame.urlFragment ?? "");
    else if (d.method === "Page.navigatedWithinDocument") url = d.params.url;
  };
  ws.onclose = () => { for (const [, v] of venter) v[1](new Error("forbindelsen er væk")); venter.clear(); };
  const send = (method, params = {}) => new Promise((ok, nej) => { const id = ++nr, t = setTimeout(() => { venter.delete(id); nej(new Error(method + " svarer ikke")); }, 90_000); venter.set(id, [(x) => { clearTimeout(t); ok(x); }, (x) => { clearTimeout(t); nej(x); }]); ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async (f, ...a) => {
    const expression = typeof f === "string" ? f : `(${f})(${a.map((x) => JSON.stringify(x) ?? "undefined").join(",")})`;
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true, userGesture: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value;
  };
  const til = async (proev, hvad, timeout = 30_000) => { const t0 = Date.now(); for (;;) { try { if (await proev()) return; } catch (e) { if (/væk/.test(e.message)) throw e; } if (Date.now() - t0 > timeout) throw new Error("Ventede forgæves på " + hvad); await vent(250); } };
  const synlig = (s) => { const e = document.querySelector(s); if (!e) return false; const b = e.getBoundingClientRect(), c = getComputedStyle(e); return b.width > 0 && b.height > 0 && c.visibility !== "hidden"; };
  await send("Runtime.enable"); await send("Page.enable");
  url = await evaluate(() => location.href).catch(() => url); // siden kan være skiftet, mens vi koblede os på
  return {
    evaluate, url: () => url, done: () => ws.close(), on: (hvad, f) => { if (hvad === "pageerror") fejl.push(f); },
    waitForFunction: (f, { timeout } = {}) => til(() => evaluate(f), String(f).slice(0, 80), timeout),
    async waitForSelector(s, { visible, timeout } = {}) {
      await til(() => evaluate(visible ? synlig : (x) => !!document.querySelector(x), s), s, timeout);
      return {
        evaluate: (f) => evaluate(`(${f})(document.querySelector(${JSON.stringify(s)}))`),
        async tap() {
          await finger(await evaluate((q) => { const b = document.querySelector(q).getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, hoejde: innerHeight, k: devicePixelRatio }; }, s));
        },
      };
    },
    async type(s, tekst) { await evaluate((q) => document.querySelector(q).focus(), s); await send("Input.insertText", { text: tekst }); },
    async goto(u) { await evaluate(() => { window.__foer = 1; }); await send("Page.navigate", { url: u }); await til(() => evaluate(() => !window.__foer && document.readyState === "complete"), u, 60_000); },
  };
}
