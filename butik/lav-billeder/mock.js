(() => { const K = window.__K = [], P = [], L = {}; let id = 0;
const svar = { "Nour.sted": () => window.__nej ? Promise.reject(Object.assign(new Error("nej"), { code: "NEJ" })) : { la: 56.16, lo: 10.2, n: 2000 }, "Nour.stedLov": () => ({ lov: "prompt" }), "LocalNotifications.getPending": () => ({ notifications: P.map((x) => ({ id: x.id })) }),
 "LocalNotifications.cancel": (o) => { for (const n of o.notifications) { const i = P.findIndex((x) => x.id === n.id); if (i >= 0) P.splice(i, 1); } }, "LocalNotifications.schedule": (o) => { P.push(...o.notifications); return { notifications: [] } },
 "LocalNotifications.requestPermissions": () => ({ display: window.__bnej ? "denied" : "granted" }), "LocalNotifications.checkPermissions": () => ({ display: window.__bnej ? "denied" : "granted" }), "CapacitorHttp.request": () => ({ status: 200, data: { ok: true } }) };
window.__P = P;
window.Capacitor = { getPlatform: () => window.__pf || "android", nativePromise: async (p, m, o) => { K.push([p + "." + m, JSON.parse(JSON.stringify(o || {}))]); const f = svar[p + "." + m]; return f ? await f(o) : {}; }, addListener: (p, e, f) => { L[p + "." + e] = f; return { remove() {} } } };
window.__lyt = (e, d) => L[e](d); })();
