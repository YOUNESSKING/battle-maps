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
// K2C (ch2-5), Battle 27 "After the Little Bighorn", CHAPTER 2: the morning of 27 June 1876, Terry and Gibbon's column comes up the valley from
// the north; Lt. James Bradley, Gibbon's chief of scouts, rides ahead; on a ridge across the river he finds Custer and his men.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called). Respectful: no units on the hill, only the light.
// Build (from littlebighorn/): python3 kit/build_scene.py k2c lbh ch2-5 ch2-5 --borrow
// Map `lbh`: the river comes in from the top (~720,0) and runs SE (~1000,300 / ~1250,500); Last Stand Hill 1182,224 (E of the river); the
//   village site (lodges gone) along the W bank 1344,870 .. 1652,1286.
// FACTS (FACT_NOTES B): Terry + Gibbon's Montana column up the Little Bighorn valley from the north on the morning of 27 June; Lt. James H.
//   Bradley (7th Infantry), Gibbon's chief of scouts, found the dead on the ridge across the river (spoken). Terry + Gibbon banners (heads made
//   from arch_terry.jpg; gibbon exists); Bradley: name tag only (no portrait).
// Voice pauses (scene s): 1.77-2.14, 7.34-7.98, 11.90-12.27, 13.81-14.38, 15.90-16.26, 18.19-end 18.97.
// Beats: frame 0 the empty valley in the morning light (the village gone), plaque 26 -> 27 JUNE 1876 on "the twenty-seventh"; "General Alfred
//   Terry": the blue column comes in from the north edge down the W bank + Terry's banner; "Colonel John Gibbon": Gibbon's banner (Terry's steps
//   out); "came up the valley from the north": a thin blue arrow; "James Bradley": a small blue rider with the BRADLEY tag rides out ahead;
//   "Gibbon's chief of scouts": he pulls ahead (dust); "On a ridge across the river": he crosses the river to the ridge, the camera follows;
//   "found Custer and his men": the light on the ridge (no units on it), the rider halts.
{
const P = "ch2-5";
const T_27 = at(P, "the twenty-seventh"), T_TER = at(P, "General Alfred Terry"), T_GIB = at(P, "Colonel John Gibbon"), T_UP = at(P, "came up the valley"),
  T_BRAD = at(P, "James Bradley"), T_CHIEF = at(P, "chief of scouts"), T_RIDGE = at(P, "On a ridge across the river"), T_FOUND = at(P, "found Custer");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.35 });
camera([[0, 1060, 560, 1.1], [T_TER, 1050, 540, 1.12], [T_BRAD + 0.6, 1020, 500, 1.25, "sine.inOut"], [T_RIDGE + 1.2, 1120, 400, 1.45, "power2.inOut"],
  [END, 1150, 390, 1.5, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("26 JUNE 1876");
BW.date("27 JUNE 1876", T_27 + 0.3); SFX("tick", T_27 + 0.4);
BW.legend(T_UP + 0.4, END + 1, [{ name: "US Army", sub: "Terry and Gibbon", color: "#2c57b7" }]);
// the column down the W bank from the north edge (infantry, cavalry, the wagons last)
const PATH = [[640, 120], [700, 190], [760, 260], [820, 330], [900, 420], [980, 500], [1060, 580], [1140, 660]];
const COL = [["tg1", "infantry"], ["tg2", "infantry"], ["tg3", "cavalry"], ["tg4", "supply"]];
COL.forEach(([id, ty], k) => { const i0 = 3 - k; UNIT(id, "allies", PATH[i0], ty, { ech: "", t: T_TER - 0.2 + k * 0.1 });
  march(id, PATH.slice(i0, i0 + 5), T_TER + 0.2, END - T_TER - 0.6, { trail: false, dustSize: 22, dustOp: 0.45, n: 40 }); });
const TB = BANNER("terry", "Alfred Terry", "us", "tg1", T_TER + 0.15, { side: "east", until: T_GIB + 0.1 });
const GB = BANNER("gibbon", "John Gibbon", "us", "tg2", T_GIB + 0.15, { side: "west", until: T_RIDGE + 0.3 });
arw({ pts: [[720, 170], [820, 300], [920, 420]], side: "carth", t: T_UP + 0.2, dur: 1.2, width: AW(1.12, 9) });
// "a young infantry lieutenant named James Bradley, Gibbon's chief of scouts": the rider ahead; across the river to the ridge
UNIT("br", "allies", [1010, 420], "cavalry", { ech: "", t: T_BRAD - 0.05, name: "BRADLEY", nameAt: T_BRAD + 0.1 });
march("br", [[1010, 420], [1035, 370], [1050, 330]], T_CHIEF - 0.3, T_RIDGE - T_CHIEF + 0.2, { trail: false, dustSize: 22, dustOp: 0.5 });
march("br", [[1050, 330], [1075, 300], [1110, 270], [1140, 262]], T_RIDGE + 0.2, 2.2, { trail: false, dustSize: 22, dustOp: 0.5 });
// "Bradley found Custer and his men": the light on the ridge (no units on it)
focus([1185, 228], 80, T_FOUND - 0.1, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
}
