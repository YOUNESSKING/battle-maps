// ---- LBH COMMON (same block in k1b..k2c): flash-sync volley wrapper + camera holds (Hancock m2a pattern), the village lodges, VFRONT ----
const _VT = [];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "sine.inOut"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0);
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// VFRONT: one volley along the whole front of `boxes` (map px) toward `foe`, every carbine square to the front (no converging jets)
const VFRONT = (boxes, foe, t0, s, o = {}) => { const m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// the village (Custer #23 end.js): lodge marks along the WEST bank, village south 1686,1234 .. north 1335,638
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_SVG = `<svg width="15" height="17" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`;
const VILLAGE = () => LODGES.map(([x, y]) => { const el = GG.pin(LODGE_SVG, x, y, {}); gsap.set(el, { autoAlpha: 1 }); return el; });
const ARMIES = [{ name: "7th Cavalry", sub: "Custer's regiment", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }];
const RENO_HILL = [1766, 1050];
// ---- end LBH COMMON ----
// K1D (ch1-7), Battle 27 "After the Little Bighorn", CHAPTER 1 end: the warriors' losses (nobody counted; modern estimates about 30 to about 100);
// the fighting not over: four miles south the rest of the regiment trapped on the hilltop (Reno Hill), not knowing Custer was dead.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k1d lbh ch1-7 ch1-7 --borrow
// Map `lbh`: Last Stand Hill 1182,224; Reno Hill 1766,1050 (= "four miles south": ~6.4 km x 149 px/km ~ 950 px: the two are ~1000 px apart);
//   Weir Point 1581,825 (not spoken: no label).
// FACTS (FACT_NOTES A/B): Native dead estimates ~30-100 (spoken "about thirty to about a hundred"), bodies carried away; Reno + Benteen + the
//   pack train on the hill (7 companies + the train); Weir's advance toward Weir Point and back (shown as action only, no label).
// Voice pauses (scene s): 1.53-1.94, 2.90-3.52, 10.30-10.87, 12.38-12.95, 14.22-14.43, 16.71-17.05, 19.26-end 20.75.
// Beats: frame 0 the ridge after the fight, red boxes on the slopes, late-afternoon light easing to dusk; "Nobody counted": wax-seal card NOBODY
//   COUNTED; "carried their dead away": the red boxes move slowly down to the river and the village (fading); "about thirty to about a hundred":
//   caption; "But the fighting was not over": the camera runs south; "Four miles south": a thin ink line LSH -> Reno Hill + 4 MILES; "trapped on a
//   hilltop": the seven blue boxes (+ pack train) on the hill, red boxes ring the bluffs, the light on the hill; "no idea Custer was dead": a blue
//   box rides north toward Weir Point, halts and comes back.
{
const P = "ch1-7";
const T_NOB = at(P, "Nobody counted"), T_CARRY = at(P, "carried their dead away"), T_30 = at(P, "about thirty"), T_BUT = at(P, "But the fighting"),
  T_4M = at(P, "Four miles south"), T_TRAP = at(P, "trapped on a hilltop"), T_IDEA = at(P, "no idea Custer was dead");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.3 });
LIGHT("dusk", 0.5, 12, 0.45);
camera([[0, 1290, 560, 1.15], [T_30, 1310, 600, 1.12, "sine.inOut"], [T_BUT + 0.2, 1310, 600, 1.12], [T_TRAP - 0.2, 1680, 975, 1.4, "power2.inOut"],
  [END, 1700, 1000, 1.5, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("25 JUNE 1876");
const LOD = VILLAGE();
BW.legend(0, END + 1, ARMIES); { const lg = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0, x: 0 }); }
// frame 0: red boxes on the slopes round the ridge (the fight is over)
const RS = { r1: [1330, 330], r2: [1260, 380], r3: [1150, 360], r4: [1080, 290], r5: [1120, 160], r6: [1270, 170] };
Object.entries(RS).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "" }));
PULSE(BLK("r2"), 0.6, 1.12);
// "Nobody counted": the wax-seal card
const SEAL = `<svg width="64" height="64" viewBox="-30 -30 60 60" style="display:block;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))"><path d="${Array.from({ length: 41 }, (_, i) => { const a = i / 40 * Math.PI * 2, r = 27 * (0.93 + 0.08 * Math.abs(Math.sin(i * 2.7))); return (i ? "L" : "M") + (Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1); }).join(" ")}Z" fill="#9e3a2e"/>
  <circle r="17" fill="none" stroke="#6e2018" stroke-width="2.5"/><circle r="12" fill="#b0463a"/></svg>`;
const NC = scr0(`<div style="display:flex;align-items:center;gap:22px;padding:16px 44px 18px 26px;background:rgb(18,16,12);border-top:6px solid #c9b48a;box-shadow:0 20px 44px rgba(0,0,0,.6)">${SEAL}
  <div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:.08em;color:#f7f3ea">NOBODY COUNTED</div></div>`, "left:0;right:0;top:330px;display:flex;justify-content:center;");
tl.fromTo(NC, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, T_NOB + 0.05);
tl.to(NC, { autoAlpha: 0, duration: 0.4 }, T_CARRY + 0.4); SFX("tick", T_NOB + 0.1);
// "carried their dead away": the red boxes move slowly down to the river and the north lodges, and fade
const DOWN = { r1: [1340, 600], r2: [1290, 640], r3: [1230, 600], r4: [1180, 540], r5: [1200, 440], r6: [1300, 480] };
Object.keys(RS).forEach((id, i) => { march(id, [RS[id], DOWN[id]], T_CARRY + 0.3 + i * 0.12, 5.0, { trail: false, dustSize: 16, dustOp: 0.3 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 1.2 }, T_CARRY + 4.6 + i * 0.12); });
B.caption("ESTIMATES: ABOUT 30 TO ABOUT 100", T_30 + 0.1, T_BUT - 0.1);
// "Four miles south": a thin ink line from Last Stand Hill to Reno Hill + the distance
inkTrace([[1182, 250], [1300, 420], [1450, 620], [1600, 820], [1740, 1010]], T_4M + 0.05, T_4M + 1.6, 2.4).setAttribute("stroke", "#efe3c8");
PLACE_LABEL("4 miles", [1460, 640], T_4M + 0.5, { dx: 90, dy: 0, size: 46 });
// "the rest of the regiment was trapped on a hilltop": seven companies + the pack train on the hill, red boxes ring the bluffs
const HC = RENO_HILL, HR = 64, HIDS = ["h1", "h2", "h3", "h4", "h5", "h6", "h7"];
const HPOS = HIDS.map((id, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; return [HC[0] + HR * Math.cos(a), HC[1] + HR * 0.85 * Math.sin(a)]; });
HIDS.forEach((id, i) => UNIT(id, "allies", HPOS[i], "cavalry", { ech: "", t: T_TRAP - 0.1 + i * 0.06 }));
UNIT("pk", "allies", [HC[0], HC[1] + 4], "supply", { ech: "", t: T_TRAP + 0.4 });
const WR = { w1: [1640, 940], w2: [1660, 1140], w3: [1780, 1210], w4: [1900, 1120], w5: [1920, 980], w6: [1800, 900] };
Object.entries(WR).forEach(([id, p], i) => { const a = [p[0] + (p[0] - HC[0]) * 0.6, p[1] + (p[1] - HC[1]) * 0.6];
  UNIT(id, "british", a, "cavalry", { ech: "", t: T_TRAP + 0.2 + i * 0.08 }); march(id, [a, p], T_TRAP + 0.4 + i * 0.08, 2.4, { trail: false, dustSize: 18, dustOp: 0.4 }); });
focus(HC, 120, T_TRAP + 0.3, END + 1);
// "and it had no idea Custer was dead": one blue box rides north toward Weir Point, halts and turns back
march("h1", [HPOS[0], [1700, 900], [1640, 860]], T_IDEA - 0.4, 1.4, { trail: false, dustSize: 18, dustOp: 0.45 });
march("h1", [[1640, 860], [1700, 920], HPOS[0]], T_IDEA + 1.4, 1.4, { trail: false, dustSize: 18, dustOp: 0.45 });
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
}
