// Boxes, commander banners and place names that lie on top of each other, measured on the built scene every STEP s (an owner complaint of 31 Dec 2026: "a lot of glitches").
// usage: node tools/box_overlap_km.mjs scenes_v5/s3 [scenes_v5/h4 ...]     prints pairs that overlap by more than 3 px both ways for 0.75 s or longer (the timeline only, no smoke layer)
import puppeteer from "/opt/node22/lib/node_modules/hyperframes/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js"; import fs from "fs"; import path from "path";
const R = "/root/.cache/hyperframes/chrome/chrome-headless-shell", exe = `${R}/${fs.readdirSync(R)[0]}/chrome-headless-shell-linux64/chrome-headless-shell`, STEP = 0.25;
const b = await puppeteer.launch({ executablePath: exe, protocolTimeout: 900000, args: ["--no-sandbox", "--allow-file-access-from-files"] }); let bad = 0;
for (const d of process.argv.slice(2)) { const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 }); await p.evaluateOnNewDocument(() => { window.__timelines = window.__timelines || {}; }); await p.setRequestInterception(true);
  p.on("request", (q) => /bwgl|three\.module|relief/.test(q.url()) ? q.abort() : q.continue()); p.on("pageerror", (e) => console.log("pageerror", e.message));
  await p.goto("file://" + path.resolve(d) + "/index.html", { waitUntil: "load", timeout: 180000 });
  const r = await p.evaluate((STEP) => { const T = window.__timelines, tl = T.main || Object.values(T)[0], D = +document.querySelector("[data-composition-id]").dataset.duration, S = {};
    const op = (e) => { let o = 1; for (; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.display === "none") return 0; o *= +c.opacity; } return o; };
    for (let t = 0; t < D; t += STEP) { tl.seek(t, false); const L = [];
      document.querySelectorAll(".unit").forEach((u) => { const k = u.querySelector(".blk"); if (k && op(k) > 0.3) { const q = k.getBoundingClientRect(); if (q.width > 45) L.push([u.dataset.k || "?", q.left, q.top, q.right, q.bottom, 0]); } });
      document.querySelectorAll(".bn-name, .bn-tag, .bn-plate, .bn-cloth, .bn-img, .bnr img, .bn img").forEach((e) => { if (op(e) > 0.3) { const q = e.getBoundingClientRect(); if (q.width > 20) L.push(["banner:" + (e.closest("[data-key]")?.dataset.key || e.textContent.trim().slice(0, 9) || "cloth"), q.left, q.top, q.right, q.bottom, 1]); } });
      document.querySelectorAll(".ytpl").forEach((e) => { if (op(e) > 0.3) { const q = e.getBoundingClientRect(), m = q.height * 0.18; L.push(["name:" + e.textContent.trim().slice(0, 22), q.left, q.top + m, q.right, q.bottom - m, 2]); } });      // place names: a unit box over a letter
      document.querySelectorAll(".tagx").forEach((e) => { if (op(e) > 0.3) { const q = e.getBoundingClientRect(); L.push(["sign:" + e.textContent.trim().slice(0, 22), q.left, q.top, q.right, q.bottom, 3]); } });
      document.querySelectorAll(".bn-name").forEach((e) => { if (op(e) > 0.3) { let q = [1e9, 1e9, -1e9, -1e9]; const add = (r) => { if (r.width > 10 && r.width < 400) q = [Math.min(q[0], r.left), Math.min(q[1], r.top), Math.max(q[2], r.right), Math.max(q[3], r.bottom)]; };
        add(e.getBoundingClientRect()); e.parentElement.querySelectorAll("div, img, svg").forEach((x) => add(x.getBoundingClientRect())); L.push(["whole banner:" + e.textContent.trim().slice(0, 12), ...q, 4]); } });      // two banners on each other
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], c = L[j]; if (a[5] === 4 ? c[5] !== 4 : c[5] === 4 || (a[5] && c[5] && a[5] + c[5] !== 4)) continue; const x = Math.min(a[3], c[3]) - Math.max(a[1], c[1]), y = Math.min(a[4], c[4]) - Math.max(a[2], c[2]);
        if (x > 3 && y > 3 && Math.max(a[1], c[1]) < 1920 && Math.min(a[3], c[3]) > 0 && Math.min(a[4], c[4]) > 0 && Math.max(a[2], c[2]) < 1080) { const k = a[0] + "/" + c[0], s = S[k] = S[k] || [t, t, 0, 0, 0]; s[1] = t; s[4] += STEP; if (x * y > s[2] * s[3]) { s[2] = x; s[3] = y; } } } }
    return S; }, STEP);
  const v = Object.entries(r).filter(([, s]) => s[4] >= 0.75).sort((a, c) => a[1][0] - c[1][0]); bad += v.length;
  console.log(path.basename(d) + ":", v.length ? v.map(([k, s]) => `${k} ${s[0].toFixed(1)}-${s[1].toFixed(1)}s ${s[4].toFixed(1)}s ${Math.round(s[2])}x${Math.round(s[3])}`).join(" | ") : "none"); await p.close(); }
await b.close(); console.log(bad ? `OVERLAPS: ${bad} pairs` : "OVERLAPS NONE");
