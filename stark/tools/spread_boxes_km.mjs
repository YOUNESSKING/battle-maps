// Moves unit boxes apart where they lie on each other or under a banner: measures the built scene, solves small screen offsets (at most 58 px), smooth in time, and writes them to scenes-src/spread.json.
// usage: node tools/spread_boxes_km.mjs b1 b2 ...      then bash scenes-src/build.sh b1 b2 ...   and check with node tools/box_overlap_km.mjs scenes_v5/b1 ...
import puppeteer from "/opt/node22/lib/node_modules/hyperframes/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js"; import fs from "fs"; import path from "path";
const R = "/root/.cache/hyperframes/chrome/chrome-headless-shell", exe = `${R}/${fs.readdirSync(R)[0]}/chrome-headless-shell-linux64/chrome-headless-shell`, STEP = 0.25;
const b = await puppeteer.launch({ executablePath: exe, protocolTimeout: 900000, args: ["--no-sandbox", "--allow-file-access-from-files"] });
const OUT = "scenes-src/spread.json", J = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT)) : {}, GAP = 5, MAX = 58;
for (const s of process.argv.slice(2)) { const d = "scenes_v5/" + s, p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 }); await p.evaluateOnNewDocument(() => { window.__timelines = window.__timelines || {}; }); await p.setRequestInterception(true);
  p.on("request", (q) => /bwgl|three\.module|relief/.test(q.url()) ? q.abort() : q.continue()); p.on("pageerror", (e) => console.log("pageerror", e.message));
  await p.goto("file://" + path.resolve(d) + "/index.html", { waitUntil: "load", timeout: 180000 });
  const F = await p.evaluate((STEP) => { const st = document.createElement("style"); st.textContent = ".unit .blk{translate:none!important}"; document.head.appendChild(st); const T = window.__timelines, tl = T.main || Object.values(T)[0], D = +document.querySelector("[data-composition-id]").dataset.duration, F = [];
    const op = (e) => { let o = 1; for (; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.display === "none") return 0; o *= +c.opacity; } return o; };
    for (let t = 0; t <= D + 0.01; t += STEP) { tl.seek(Math.min(t, D - 0.01), false); const U = {}, N = []; document.querySelectorAll(".unit").forEach((u) => { const k = u.querySelector(".blk"), q = k && k.getBoundingClientRect(); if (k && op(k) > 0.15 && q.width > 45) U[u.dataset.k] = [(q.left + q.right) / 2, (q.top + q.bottom) / 2, q.width / 2, q.height / 2]; });
      document.querySelectorAll(".bn-name, .bn-cloth").forEach((e) => { if (op(e) > 0.15) { const q = e.getBoundingClientRect(); if (q.width > 20) N.push([(q.left + q.right) / 2, (q.top + q.bottom) / 2, q.width / 2, q.height / 2]); } }); F.push([U, N]); } return F; }, STEP);
  await p.close(); const ids = [...new Set(F.flatMap((f) => Object.keys(f[0])))], n = F.length, O = Object.fromEntries(ids.map((i) => [i, Array.from({ length: n }, () => [0, 0])])), W = [], S2 = 3; for (let k = -6; k <= 6; k++) W.push(Math.exp(-k * k / 2 / S2 / S2));
  const seen = (u) => u[0] > -60 && u[0] < 1980 && u[1] > -50 && u[1] < 1130;
  for (let it = 0; it < 260; it++) { const last = it > 235;
    for (let t = 0; t < n; t++) { const [U, N] = F[t], K = Object.keys(U).filter((k) => seen(U[k]));
      for (let i = 0; i < K.length; i++) { const a = U[K[i]], oa = O[K[i]][t]; if (!last) { oa[0] *= 0.995; oa[1] *= 0.995; }
        for (let j = i + 1; j < K.length; j++) { const c = U[K[j]], oc = O[K[j]][t], dx = c[0] + oc[0] - a[0] - oa[0], dy = c[1] + oc[1] - a[1] - oa[1], px = a[2] + c[2] + GAP - Math.abs(dx), py = a[3] + c[3] + GAP - Math.abs(dy);
          if (px > 0 && py > 0) { const x = px < py, v = (x ? px : py) * 0.28, g = ((x ? dx : dy) || (i % 2 ? 1 : -1)) < 0 ? -1 : 1; oa[x ? 0 : 1] -= v * g; oc[x ? 0 : 1] += v * g; } }
        for (const c of N) { const dx = a[0] + oa[0] - c[0], dy = a[1] + oa[1] - c[1], px = a[2] + c[2] + GAP - Math.abs(dx), py = a[3] + c[3] + GAP - Math.abs(dy); if (px > 0 && py > 0) { const x = px < py; oa[x ? 0 : 1] += (x ? px : py) * 0.5 * ((x ? dx : dy) < 0 ? -1 : 1); } }
        const l = Math.hypot(oa[0], oa[1]); if (l > MAX) { oa[0] *= MAX / l; oa[1] *= MAX / l; } } }
    if (it % 2 === 0 || it > 250) for (const id of ids) { const A = O[id]; O[id] = A.map((_, t) => { let x = 0, y = 0, w = 0; W.forEach((q, k) => { const u = Math.min(n - 1, Math.max(0, t + k - 6)); x += A[u][0] * q; y += A[u][1] * q; w += q; }); return [x / w, y / w]; }); } }
  const R = {}; for (const id of ids) { const A = O[id].map(([x, y]) => [Math.round(x * 2) / 2, Math.round(y * 2) / 2]); if (Math.max(...A.map(([x, y]) => Math.hypot(x, y))) < 1.5) continue;
    const L = [[0, ...A[0]]]; for (let t = 1; t < n; t++) { const z = L[L.length - 1], q = A[t], r = A[t + 1]; if (t < n - 1 && q[0] === z[1] && q[1] === z[2] && r[0] === q[0] && r[1] === q[1]) continue; L.push([+(t * STEP).toFixed(2), ...q]); } R[id] = L; }
  J[s] = R; console.log(s, Object.entries(R).map(([k, L]) => `${k} ${Math.round(Math.max(...L.map((q) => Math.hypot(q[1], q[2]))))}`).join(", ")); }
fs.writeFileSync(OUT, "{\n" + Object.entries(J).map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}\n"); await b.close();
