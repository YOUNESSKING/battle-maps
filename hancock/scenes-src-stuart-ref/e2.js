// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-custer-ref/m3c.js.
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
// E2 (e-2), Jeb Stuart #25, ENDING: Yellow Tavern, 11 May 1864; Stuart shot, died in Richmond 12 May. Style W borrow look (LOCK v2 = r22),
// smoke preset "musket.day" (one short volley before the archive insert). 1864: the coordinator runs python3 tools/flag_dates.py e2 (US 35-star).
// Build (from stuart/): python3 kit/build_scene.py e2 ride e-2 e-2 --borrow ; python3 tools/flag_dates.py e2 end
// Map `ride` (z12). Map px: Yellow Tavern 731,456 (the Brook / Telegraph road passes 711,449); Richmond 789,907 (baked name 698-880 x 827-861).
// FACTS (FACT_NOTES ending): Yellow Tavern 11 May 1864: Sheridan ~10,000 vs Stuart ~4,500 -> "smaller force" [H]; ~6 miles north of Richmond [V];
//   shooter named in Union reports as Pvt. John A. Huff, 5th Michigan [H] (no tag: under the archive insert); died in Richmond 12 May, aged 31 [V].
// ARCHIVE INSERT (archive_inserts.json): "In the fighting," (13.44) .. "the next evening." (22.49): the Frank Leslie's Yellow Tavern print; the map
//   keeps moving under it (the hit on Stuart's banner on "shot him", he is carried south, plaque 12 MAY 1864 on "the next evening").
// Beats (pauses 6.74-7.33, 12.89-13.44, 14.16-14.40, 19.55-20.11, 22.49-22.94, end 24.06):
//   frame 0: the ride map north of Richmond, plaque 1864; the red column rides in from the north from 0.5 s. "eleventh of May": 11 MAY 1864; "Philip Sheridan": the red cavalry column at the top
//   + his banner; "rode for Richmond": it rides down the road + a red arrow; "Stuart put his smaller force": three blue boxes + Stuart's box and banner;
//   "Yellow Tavern": label; "six miles north": an ink line to the city + caption 6 MILES NORTH OF RICHMOND; the red line forms; a short volley in
//   the pause 12.9 (hits). Under the archive: the hit on Stuart's banner (it tilts), he is carried south; after it: "He was thirty-one": the banner
//   fades near Richmond. Last frame = end frame 0 (camera 790,660 x1.2).
// ---- RIDE COMMON (same block in m1b..m1f, e2, end): the ride loop as ONE route along the baked roads; the column = boxes at arc lengths on it ----
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const RD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
const ROUTE = [].concat(...["brook", "ashland_hanover", "hanover_studley", "studley", "old_church_tunstall", "new_kent", "courthouse", "river"].map(RD));
const CUM = [0]; for (let i = 1; i < ROUTE.length; i++) CUM.push(CUM[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]));
const RLEN = CUM[CUM.length - 1];
const RAT = (d) => { d = Math.max(0, Math.min(RLEN, d)); let i = 1; while (i < CUM.length - 1 && CUM[i] < d) i++; const f = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * f, Math.min(1580, ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * f)]; };   // y <= 1580: the River Road dips off the map's bottom edge
const RSUB = (d0, d1, step = 16) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => RAT(d0 + (d1 - d0) * k / n)); };
const COL = ["c1", "st", "c2", "c3", "gn", "c4"], GAP = 56;   // lead box c1, Stuart's HQ box st (his banner), the two guns gn, the rear guard c4
const CTYPE = (id) => (id === "gn" ? "artillery" : "cavalry");
const CPOS = (lead, id) => RAT(lead - COL.indexOf(id) * GAP);
const CMARCH = (ids, a, b, t, dur, o = {}) => ids.forEach((id) => { const k = COL.indexOf(id);
  march(id, RSUB(a - k * GAP, b - k * GAP), t + (o.stag || 0) * k, dur, { trail: false, dustSize: o.dustSize ?? 22, dustOp: o.dustOp ?? 0.45, n: o.n || 40 }); });
// the route trace: a thin solid blue line along the ridden road, drawn as the column rides it, kept (constant on-screen width)
const TRACE = (d0, d1, t0, t1, o = {}) => { const pts = RSUB(d0, d1, 10), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.0;
  Object.entries({ fill: "none", stroke: o.col || "#2c57b7", "stroke-width": (o.w || 3.0) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.7 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  if (t1 <= 0.01) gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": 0 } });
  else { gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: t1 - t0, ease: "none" }, t0); }
  if (o.until != null) tl.to(p, { opacity: 0, duration: 0.8 }, o.until); return p; };
// the Union army in front of Richmond (as m1a): four corps south of the Chickahominy, Porter's corps north of it near Mechanicsville, the base at White House
const RED0 = { por: [1040, 668], s1: [1075, 905], s2: [1168, 952], s3: [1268, 985], s4: [1372, 1012] };
const REDARMY = (o = {}) => { Object.entries(RED0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX", name: id === "por" && o.porter ? "PORTER" : undefined, nameAt: o.porterAt ?? 0 }));
  UNIT("wh", "british", [1935, 712], "supply", { ech: "" }); };
const BLUE0 = { bl1: [935, 780], bl2: [955, 990] };   // Lee's thin line in front of Richmond (the baked name is N of the town: 698-880 x 827-861)
// ---- end RIDE COMMON ----
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
{
const P = "e-2";
const T_LESS = at(P, "Less than a year later"), T_11 = at(P, "eleventh of May"), T_SHER = at(P, "Philip Sheridan"), T_RODE = at(P, "rode for Richmond"),
  T_PUT = at(P, "Stuart put his smaller force"), T_ROAD = at(P, "across their road"), T_YT = at(P, "Yellow Tavern"), T_SIX = at(P, "six miles north"),
  T_FIGHT = at(P, "In the fighting"), T_SHOT = at(P, "shot him in the side"), T_DIED = at(P, "Stuart died in Richmond"), T_NEXT = at(P, "the next evening"),
  T_31 = at(P, "He was thirty-one");
const V1 = 12.9;   // voice pause 12.89-13.44 (the archive insert starts on "In the fighting," at 13.44)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
LIGHT("dusk", T_NEXT, 2.5, 0.35);
const CEND = [790, 660, 1.2];   // = end frame 0
const _CK = [[0, 960, 540, 1.0], [T_RODE, 960, 540, 1.0], [T_PUT + 0.8, 735, 430, 1.7, "power2.inOut"], [T_FIGHT + 1.0, 738, 432, 1.72],
  [T_DIED - 0.2, 740, 440, 1.7], [T_31 - 0.2, ...CEND, "power2.inOut"], [END, ...CEND]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1864");   // full r1 A7 / B8: the year of this scene from frame 0 (no stale 1863); the day rolls in on "eleventh of May"
BW.date("11 MAY 1864", T_11 + 0.05); SFX("tick", T_11 + 0.15);
BW.date("12 MAY 1864", T_NEXT + 0.05); SFX("tick", T_NEXT + 0.15);
BW.legend(T_PUT + 1.0, END + 1, [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "Sheridan's cavalry", color: "#bc2528" }]);
// "Philip Sheridan's Union cavalry rode for Richmond": a red cavalry column down the Telegraph (Brook) road from the north; his banner; a red arrow
const RD0 = { r1: 580, r2: 630, r3: 680, r4: 730, r5: 780 };   // r1 = the lead (south); full r1: 50 px further south (the banner clear of the top edge)
// full r1 A7 / B8: no empty opening: the column rides in from the top edge from +0.5 s (east of Ashland's baked name) and is on the road as
//   Sheridan is named (his banner clear of the top edge); "rode for Richmond": on south as before
const T_IN = 0.5;
Object.entries(RD0).forEach(([id, d], i) => { const p = RAT(d); UNIT(id, "british", [p[0] + 30, p[1] - 300], "cavalry", { ech: "", t: T_IN + i * 0.1 });
  march(id, [[p[0] + 30, p[1] - 300], [p[0] + 14, p[1] - 70], p], T_IN + 0.05 + i * 0.1, T_SHER - 0.1 - (T_IN + 0.05 + i * 0.1), { trail: false, dustSize: 30, dustOp: 0.45 }); });
const SHB = BANNER("sheridan", "Philip Sheridan", "gb", "r3", T_SHER + 0.3, { side: "ne" });
const RL = { r1: [668, 420], r2: [726, 414], r3: [786, 420] }, RC = { r4: RAT(660), r5: RAT(710) };
Object.entries(RD0).forEach(([id, d], i) => { const end = RL[id] ? RAT(560 - 0) : RC[id];
  const dOff = { r1: 560, r2: 590, r3: 625 }[id];   // full r1: each leaves the road at its own point (no two boxes bunching at one turn)
  const PLEN = (pp) => pp.slice(1).reduce((s0, q, j) => s0 + Math.hypot(q[0] - pp[j][0], q[1] - pp[j][1]), 0), PR = [...RSUB(d, dOff), RL[id]];
  const v = PLEN([...RSUB(RD0.r3, 625), RL.r3]) / (V1 - 0.4 - (T_RODE + 0.3));   // one riding speed (r3's path is the longest): the gaps hold
  if (RL[id]) march(id, PR, T_RODE + 0.1 + i * 0.1, PLEN(PR) / v, { trail: false, dustSize: 30, dustOp: 0.45 });
  else march(id, RSUB(d, id === "r4" ? 660 : 710), T_RODE + 0.1 + i * 0.1, V1 - 0.8 - (T_RODE + 0.1 + i * 0.1), { trail: false, dustSize: 30, dustOp: 0.45 }); });
arw({ pts: [[705, 560], [730, 680], [760, 790]], side: "rome", t: T_RODE + 0.1, dur: 1.2, width: AW(1.0, 10) });
// "Stuart put his smaller force across their road at Yellow Tavern, six miles north of the city": the blue boxes across the road, his banner
const BL = { b1: [668, 482], b2: [728, 478], b3: [788, 484] };
Object.entries(BL).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "", t: T_PUT + 0.1 + i * 0.12 }));
UNIT("st", "allies", [726, 540], "cavalry", { ech: "", t: T_PUT + 0.4 });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", T_PUT + 0.6, { side: "se" });
focus([789, 900], 110, 0.3, T_SHER - 0.1);   // frame 0: the light on Richmond (the target of the raid)
PLACE_LABEL("Yellow Tavern", [731, 456], T_YT + 0.05, { dx: 170, dy: 22, size: 26 });
inkTrace([[760, 560], [775, 660], [785, 760], [789, 840]], T_SIX + 0.1, T_SIX + 2.6, 2.6);
B.caption("6 MILES NORTH OF RICHMOND", T_SIX + 0.1, T_FIGHT - 0.05);
// a short volley from Sheridan's line in the pause (the archive insert covers the fight from "In the fighting")
VFRONT([RL.r1, RL.r2, RL.r3], [728, 480], V1, { seed: 251, shake: ["b1", "b2", "b3"] });
BW.hit("b2", V1 + 0.35, { from: RL.r2, at: BL.b2, loss: 0.06, marks: 1, until: END });
BW.hit("b1", V1 + 0.45, { from: RL.r1, at: BL.b1, loss: 0.05, marks: 1, until: END });
// (under the archive) "shot him in the side": the hit on Stuart's banner, it tilts; he is carried south to Richmond; the blue line gives ground
BW.hit("st", T_SHOT + 0.2, { from: RL.r2, at: [726, 540], loss: 0.04, marks: 1, until: END });
tl.to(STU.firstElementChild, { rotation: -24, transformOrigin: "50% 100%", duration: 0.5, ease: "power2.in" }, T_SHOT + 0.3);
march("st", [[726, 540], [745, 600], [768, 680], [784, 720], [800, 760]], T_SHOT + 0.8, T_DIED + 2.0 - (T_SHOT + 0.8), { trail: false, dustSize: 18, dustOp: 0.3 });
Object.entries(BL).forEach(([id, p], i) => march(id, [p, [p[0] + 6, p[1] + 34]], T_SHOT + 1.0 + i * 0.15, 1.6, { trail: false, dustSize: 20, dustOp: 0.35 }));
Object.entries(RL).forEach(([id, p], i) => march(id, [p, [p[0] + 4, p[1] + 30]], T_SHOT + 1.4 + i * 0.15, 1.6, { trail: false, dustSize: 20, dustOp: 0.35 }));
// "He was thirty-one": the banner at Richmond fades
tl.to(STU, { autoAlpha: 0, duration: 1.4 }, T_31 + 0.3);
tl.to(SHB, { autoAlpha: 0, duration: 1.4 }, T_31 + 0.3);   // full r1: end frame 0 has no banners (no pop at the seam)
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 13, 23], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.7, wind: [38, -18] }) });
}
