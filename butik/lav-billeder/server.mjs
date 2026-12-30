import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const rod = process.argv[2], port = +process.argv[3] || 8200, T = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", json: "application/json", mp3: "audio/mpeg", webp: "image/webp", png: "image/png", svg: "image/svg+xml", woff2: "font/woff2" };
http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, "http://x").pathname); if (p === "/") p = "/index.html"; const f = path.join(rod, p);
  if (!f.startsWith(rod) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  const b = fs.readFileSync(f), t = T[f.split(".").pop()] || "application/octet-stream", m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || "");
  if (m) { const a = +m[1], z = m[2] ? +m[2] : b.length - 1; r.writeHead(206, { "Content-Type": t, "Content-Range": `bytes ${a}-${z}/${b.length}`, "Accept-Ranges": "bytes", "Content-Length": z - a + 1 }); return r.end(b.subarray(a, z + 1)); }
  r.writeHead(200, { "Content-Type": t, "Content-Length": b.length }); r.end(b); }).listen(port, () => console.log("klar", port));
