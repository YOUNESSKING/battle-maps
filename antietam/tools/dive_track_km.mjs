// Reads (never draws) the locked dive page: loads it as tools/frames18.mjs does, seeks every frame and writes where the film json's label pins
// project to and how far the cloud dims them. usage (from dive/): N0=0 N1=291 node ../tools/dive_track_km.mjs . OUT.json   (after make_assets.py films/km_track.json)
import puppeteer from "/opt/node22/lib/node_modules/hyperframes/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
import http from "http"; import fs from "fs"; import path from "path";
const [dir, out] = process.argv.slice(2);
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]); const f = path.join(dir, u === "/" ? "index.html" : u);
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".css": "text/css" }[path.extname(f)] || "application/octet-stream" }); r.end(d); }); }).listen(0);
const R = "/root/.cache/hyperframes/chrome/chrome-headless-shell", exe = `${R}/${fs.readdirSync(R)[0]}/chrome-headless-shell-linux64/chrome-headless-shell`;
const b = await puppeteer.launch({ executablePath: exe, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 }); p.on("pageerror", (e) => console.log("pageerror:", e.message));
await p.goto(`http://localhost:${srv.address().port}/`, { waitUntil: "load", timeout: 180000 });
await p.evaluate(async () => { await document.fonts.ready; const br = window.__hf && window.__hf.buildReady ? Object.values(window.__hf.buildReady) : []; await Promise.all(br); });
const T = {};
for (let n = +(process.env.N0 || 0); n < +(process.env.N1 || 291); n++) {
  T[n] = await p.evaluate(async (t) => { window.__timelines.main.seek(t, false); await new Promise((r) => requestAnimationFrame(r));
    return [...document.querySelectorAll("#pins .pl")].map((e) => { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(e.style.transform) || [0, "nan", "nan"]; return [+m[1], +m[2], +e.style.opacity]; }); }, n / 30);
  if (n % 40 === 0) console.log("frame", n); }
fs.writeFileSync(out, JSON.stringify(T)); await b.close(); srv.close();
