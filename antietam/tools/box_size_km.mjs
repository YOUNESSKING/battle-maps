// Every unit box of a built scene, measured on every frame: its width on screen against the 2h size (units.json: 54 x 1.5 = 81 px). A box that falls back to the old size (54 px) is listed.
// usage: node tools/box_size_km.mjs scenes_v5/s3 [scenes_v5/h4 ...]      (the timeline only; the smoke layer is not loaded)
import puppeteer from "/opt/node22/lib/node_modules/hyperframes/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js"; import fs from "fs"; import path from "path";
const R = "/root/.cache/hyperframes/chrome/chrome-headless-shell", exe = `${R}/${fs.readdirSync(R)[0]}/chrome-headless-shell-linux64/chrome-headless-shell`;
const b = await puppeteer.launch({ executablePath: exe, protocolTimeout: 900000, args: ["--no-sandbox", "--allow-file-access-from-files"] });
for (const d of process.argv.slice(2)) { const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 }); await p.evaluateOnNewDocument(() => { window.__timelines = window.__timelines || {}; }); await p.setRequestInterception(true);
  p.on("request", (q) => /bwgl|three\.module|relief/.test(q.url()) ? q.abort() : q.continue());
  p.on("pageerror", (e) => console.log("pageerror", e.message));
  await p.goto("file://" + path.resolve(d) + "/index.html", { waitUntil: "load", timeout: 180000 });
  const r = await p.evaluate(() => { const T = window.__timelines, tl = T.main || Object.values(T)[0], D = +document.querySelector("[data-composition-id]").dataset.duration, m = {}; let n = 0;
    for (let f = 0; f < Math.floor(D * 30); f++) { tl.seek(f / 30, false);
      document.querySelectorAll(".unit").forEach((u, i) => { const k = u.querySelector(".blk"); if (!k || +getComputedStyle(u).opacity < 0.05 || +getComputedStyle(k).opacity < 0.05) return;
        let e = k, s = 1, rot = 0; const w = k.getBoundingClientRect(); const W = w.width; n++; const q = m[i] = m[i] || [1e9, 0, 0, 0]; if (W < q[0]) { q[0] = W; q[2] = f / 30; } if (W > q[1]) { q[1] = W; q[3] = f / 30; } }); }
    return { n, D, m }; });
  const v = Object.values(r.m), lo = Math.min(...v.map((q) => q[0])), hi = Math.max(...v.map((q) => q[1])), bad = v.filter((q) => q[0] < 79);
  console.log(path.basename(d), `${v.length} boxes, ${r.n} measurements: width ${lo.toFixed(1)}..${hi.toFixed(1)} px`, bad.length ? "SMALL: " + bad.map((q) => `${q[0].toFixed(1)} at ${q[2].toFixed(2)} s`).join(", ") : "OK (never under 79)"); await p.close(); }
await b.close();
