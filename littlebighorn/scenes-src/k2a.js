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
// K2A (ch2-1, ch2-2), Battle 27 "After the Little Bighorn", CHAPTER 2 FORTY HOURS ON THE HILL: the night of 25 June on Reno Hill (the research /
// subscribe line), Reno's survivors + Benteen's three companies + the pack train dug in together, about 380 men; no water, no shade, one doctor;
// dawn 26 June the shooting from the ridges all round; by ten 16 hours without a drink.
// Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from littlebighorn/): python3 kit/build_scene.py k2a lbh ch2-1 ch2-2 --borrow
// Map `lbh`: Reno Hill 1766,1050 (the perimeter ring ~64 map px), the ravines round it; Sharpshooter Ridge 1711,944 (N); the river W (~1690).
// FACTS (FACT_NOTES B): ~380 men (Reno's report, spoken "Reno later reported"); 7 companies (Reno A, G, M + Benteen D, H, K + B with the pack
//   train); one surviving doctor (Porter); firing resumed at dawn 26 June from the surrounding ridges; Reno: by 10 am 16 hours without water.
// Voice pauses (scene s): 1.66-2.37, 4.28-4.57, 9.43-10.07, 11.68-11.89, 13.93-14.60, 15.70-16.26, 22.78-23.32, 25.00-25.36, 26.59-27.38 |
//   ch2-2 27.38: 30.74-31.40, 33.00-33.35, 36.34-37.03, 38.13-38.32, 39.09-39.53, 42.10-42.40, 45.71-end 46.46.
// Beats: frame 0 title card CHAPTER 2 / FORTY HOURS ON THE HILL alone over the hill at night (to the first pause), plaque 25 JUNE 1876; the night
//   perimeter (7 blue boxes + pack train), red boxes shifting in the ravines; "the reports" / "the court transcripts" / "the letters": a parchment
//   list, each word on its word; "subscribing": the locked subscribe overlay; "back to the hill": the camera in; "Reno's survivors": RENO tag,
//   his three boxes pulse; "Benteen's three companies": BENTEEN tag + pulse; "the pack train": its box pulses; "dug in together": entrenchment
//   arcs round the ring; "three hundred and eighty": card ABOUT 380 MEN. ch2-2 "no water" / "no shade" / "one surviving doctor": caption parts;
//   "At dawn on the twenty-sixth": dawn light, plaque 26 JUNE 1876; red fire from the ridges in 36.34 (all round), blue answers 38.13, red 39.09,
//   blue 42.10, red 45.71; "By ten in the morning": the watch 10:00; "sixteen hours": card 16 HOURS WITHOUT WATER; "under the June sun": warm light.
{
const P = "ch2-1", Q = "ch2-2";
const T_REP = at(P, "the reports"), T_CT = at(P, "the court transcripts"), T_LET = at(P, "and the letters"), T_SUBS = at(P, "subscribing is what"),
  T_BACK = at(P, "Now, back to the hill"), T_RENO = at(P, "Reno's survivors"), T_BEN = at(P, "Frederick Benteen"), T_PACK = at(P, "the pack train"),
  T_DUG = at(P, "dug in together"), T_380 = at(P, "three hundred and eighty");
const T_WAT = at(Q, "no water"), T_SHADE = at(Q, "no shade"), T_DOC = at(Q, "one surviving doctor"), T_DAWN = at(Q, "At dawn"), T_26 = at(Q, "twenty-sixth"),
  T_SHOOT = at(Q, "the shooting started again"), T_TEN = at(Q, "By ten in the morning"), T_16 = at(Q, "sixteen hours"), T_SUN = at(Q, "under the June sun");
const V1 = 36.37, V2 = 38.15, V3 = 39.12, V4 = 42.13, V5 = 45.74;
const S = 1.6, HC = RENO_HILL;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.05, light: "night", lightK: 0.55 });
LIGHT("morning", T_DAWN + 0.1, 3.0, 0.4);
LIGHT("afternoon", T_SUN + 0.1, 2.0, 0.35);
const _CK = [[0, 1760, 1060, 1.25], [T_SUBS, 1765, 1060, 1.35, "sine.inOut"], [T_BACK + 1.6, 1766, 1062, S, "power2.inOut"], [T_DOC, 1768, 1064, S],
  [T_SHOOT - 0.2, 1766, 1066, 1.5, "sine.inOut"], [END, 1766, 1066, 1.55, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">FORTY HOURS ON THE HILL</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: 1.75 });
BW.dateNow("25 JUNE 1876");
BW.date("26 JUNE 1876", T_26 + 0.3); SFX("tick", T_26 + 0.4);
BW.time(T_TEN + 0.1, { hands: "10:00", header: "26 JUNE 1876" }); SFX("tick", T_TEN + 0.2);
VILLAGE();
// the perimeter: Reno's three companies (h1-h3), Benteen's three (h4-h6), B company with the pack train (h7 + pk)
const HIDS = ["h1", "h2", "h3", "h4", "h5", "h6", "h7"], HR = 64;
const HPOS = HIDS.map((id, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; return [HC[0] + HR * Math.cos(a), HC[1] + HR * 0.85 * Math.sin(a)]; });
const H = {}; HIDS.forEach((id, i) => { H[id] = HPOS[i]; UNIT(id, "allies", HPOS[i], "cavalry", id === "h1" ? { ech: "", name: "RENO", nameAt: T_RENO + 0.1 } : id === "h4" ? { ech: "", name: "BENTEEN", nameAt: T_BEN + 0.1 } : { ech: "" }); });
UNIT("pk", "allies", [HC[0], HC[1] + 4], "supply", { ech: "" });
TAGOUT("h1", T_RENO + 3.4); TAGOUT("h4", T_BEN + 3.4);
// the warriors in the ravines round the hill (between the blue boxes, ~48 map px out), shifting through the night
const RIDS = ["r1", "r2", "r3", "r4", "r5", "r6"], R = {};
RIDS.forEach((id, i) => { const a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / 6 + 0.25, r0 = 150, r1 = 118;
  const p0 = [HC[0] + r0 * Math.cos(a), HC[1] + r0 * 0.9 * Math.sin(a)]; R[id] = [HC[0] + r1 * Math.cos(a), HC[1] + r1 * 0.9 * Math.sin(a)];
  UNIT(id, "british", p0, "cavalry", { ech: "" });
  march(id, [p0, [p0[0] + 10 * Math.sin(a), p0[1] - 10 * Math.cos(a)], p0], 0.3 + i * 0.5, 8.0, { trail: false, dust: false });
  march(id, [p0, R[id]], T_DAWN - 0.2 + i * 0.1, V1 - T_DAWN - 0.6 - i * 0.1, { trail: false, dustSize: 16, dustOp: 0.4 }); });
// "the reports, the court transcripts and the letters": a parchment list, each on its word
const LIST = scr0(`<div style="padding:18px 46px 22px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);transform:rotate(-1deg);font-family:Georgia,serif;font-style:italic;font-size:40px;color:#2a2014;line-height:1.35">
  <div class="l1">the reports</div><div class="l2">the court transcripts</div><div class="l3">the letters</div></div>`, "left:110px;top:200px;");
tl.fromTo(LIST, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, T_REP - 0.05);
[[".l2", T_CT], [".l3", T_LET]].forEach(([c, t]) => { const e = LIST.querySelector(c); gsap.set(e, { autoAlpha: 0 }); tl.to(e, { autoAlpha: 1, duration: 0.3 }, t); });
tl.to(LIST, { autoAlpha: 0, duration: 0.4 }, T_SUBS - 0.6); SFX("tick", T_REP);
// "subscribing is what lets us keep digging": the locked subscribe overlay
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, T_BACK - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
focus(HC, 120, T_BACK + 0.1, T_RENO + 0.2);
// "Reno's survivors, Captain Frederick Benteen's three companies and the pack train": tags + pulses on their words
["h1", "h2", "h3"].forEach((id, i) => PULSE(BLK(id), T_RENO + 0.2 + i * 0.08, 1.2));
["h4", "h5", "h6"].forEach((id, i) => PULSE(BLK(id), T_BEN + 0.4 + i * 0.08, 1.2));
PULSE(BLK("pk"), T_PACK + 0.1, 1.25); PULSE(BLK("h7"), T_PACK + 0.2, 1.2);
// "dug in together": short entrenchment arcs in front of each company (side colour)
HIDS.forEach((id, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7, r = HR + 22, d = 0.32;
  const pts = [-d, 0, d].map((o) => [HC[0] + r * Math.cos(a + o), HC[1] + r * 0.85 * Math.sin(a + o)]); TRENCH(pts, T_DUG + 0.1 + i * 0.1, { side: "allies", dur: 0.8, enemy: [HC[0] + 2 * r * Math.cos(a), HC[1] + 2 * r * 0.85 * Math.sin(a)] }); });
// "about three hundred and eighty men": the card
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">ABOUT 380 MEN</div>`, "", 160, T_380 + 0.05, T_380 + 3.0);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
BW.legend(T_380 + 3.2, END + 1, [{ name: "7th Cavalry", sub: "on the hill", color: "#2c57b7" }, { name: "Lakota · Cheyenne", sub: "the warriors", color: "#bc2528" }]);
// ch2-2 "They had no water, no shade, and one surviving doctor": caption parts on their words
{ const C = scr0(`<div style="padding:12px 40px 14px;background:rgb(18,16,12);border-top:5px solid #c9b48a;font-family:Oswald;font-weight:700;font-size:46px;letter-spacing:.08em;color:#f7f3ea;white-space:nowrap">
  <span class="a">NO WATER</span><span class="b"> &middot; NO SHADE</span><span class="c"> &middot; ONE DOCTOR</span></div>`, "left:0;right:0;top:150px;display:flex;justify-content:center;");
  tl.fromTo(C, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_WAT); tl.to(C, { autoAlpha: 0, duration: 0.4 }, T_DAWN - 0.1);
  [[".b", T_SHADE], [".c", T_DOC]].forEach(([c, t]) => { const e = C.querySelector(c); gsap.set(e, { autoAlpha: 0 }); tl.to(e, { autoAlpha: 1, duration: 0.25 }, t); }); SFX("tick", T_WAT); }
// dawn: the shooting from the ridges all round (red, all round in the first pause), blue answers along the whole ring
const RP = (ids) => ids.map((id) => R[id]);
VFRONT(RP(["r6", "r1", "r2"]), HC, V1, 1.5, { seed: 211, shake: ["h1", "h2", "h7"] });
VFRONT(RP(["r3", "r4", "r5"]), HC, V1 + 0.1, 1.5, { seed: 212, shake: ["h4", "h5"] });
VFRONT([H.h2, H.h3], R.r2, V2, 1.5, { seed: 213, span: 0.15 });
VFRONT(RP(["r2", "r3", "r4"]), HC, V3, 1.5, { seed: 214, shake: ["h3", "h4"] });
VFRONT([H.h6, H.h7, H.h1], R.r6, V4, 1.5, { seed: 215, span: 0.25 });
VFRONT(RP(["r5", "r6", "r1"]), HC, V5, 1.5, { seed: 216, shake: ["h6", "h7"] });
[["h2", V1], ["h5", V1 + 0.1], ["h3", V3], ["h7", V5]].forEach(([id, t], k) => BW.hit(id, t + 0.35, { from: HC, at: H[id], loss: 0.06, marks: 1, shaken: true, until: END + 1 }));
// "sixteen hours without a drink": the card
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">16 HOURS WITHOUT WATER</div>`, "", 160, T_16 + 0.05, T_SUN - 0.1);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
PULSE(BLK("pk"), T_SUN + 0.3, 1.2);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.5, wind: [39, -15] }) });
}
