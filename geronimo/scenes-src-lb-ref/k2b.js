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
// K2B (ch2-3, ch2-4), Battle 27 "After the Little Bighorn", CHAPTER 2: the water party (26 June): volunteers down the ravine to the river with
// canteens and kettles under four sharpshooters on the rim; Reno's words; 19 Medals of Honor for the water run, 24 for the hill. Then the grass
// fire in the valley, the village packs up and leaves between six and seven in the evening "in almost perfect military order"; scouts had seen
// more soldiers coming up the valley. Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from littlebighorn/): python3 kit/build_scene.py k2b lbh ch2-3 ch2-4 --borrow
// Map `lbh`: Reno Hill 1766,1050 (ring as k2a); the river just W of the hill (x 1671 at y 1050, 1686 at 1075, loop 1638-1692 at y 1100); the
//   water carriers' ravine = hill W side -> the river ~1688,1084 (drawn short: the map's ring is wider than the real perimeter); the village
//   lodges on the W bank 1652,1286 .. 1344,870 (end.js); upstream = south (the bottom of the map).
// FACTS (FACT_NOTES B): volunteers with canteens and kettles, four sharpshooters on the rim (spoken); Reno's report quote (spoken, quoted on the
//   ledger only as numbers); 19 Medals of Honor for the water carriers, 24 in all for the hill fight (spoken); grass fire on the afternoon of
//   the 26th; the village left between 6 and 7 pm; Reno: "in almost perfect military order" (note card = the spoken words); scouts had seen
//   Terry/Gibbon's column coming up from the north.
// Voice pauses (scene s): 1.59-2.21, 5.50-5.87, 8.91-9.54, 10.66-11.06, 13.28-13.68, 16.09-16.84, 20.53-20.92, 23.20-23.96 | ch2-4 23.92:
//   26.00-26.35, 28.92-29.57, 32.59-33.16, 35.04-35.34, 36.66-37.08, 39.52-39.91, 40.85-41.20, 43.22-43.86, 46.70-end 47.41.
// Beats: frame 0 = k2a's last framing, then in close on the ravine; "volunteers ran for it": six small blue marks gather at the W rim; "down a
//   ravine to the river": they run down it (ink trace of the ravine) and back up, twice; "four sharpshooters": four marks on the rim, their
//   shots over the carriers in 5.50 and 8.91; red shots from the far bank in 10.66 and 13.28 (two carriers fall: fade); "Nineteen men": the
//   ledger THE WATER PARTY (19 Medals of Honor / 24 for the fight on the hill). ch2-4: the camera pulls out over the valley; "set fire to the
//   grass": smoke columns along the valley; "the whole village packed up and left": the lodges fade N -> S, the red boxes form a long column
//   south up the valley and leave the map; "Between six and seven in the evening": watch 6:30, dusk; "Reno watched it go": RENO tag, light on
//   the hill; "perfect military order": the parchment note; "Scouts had seen more soldiers": a red scout mark at the north, a thin blue arrow
//   coming up the valley from the north edge.
{
const P = "ch2-3", Q = "ch2-4";
const T_VOL = at(P, "So volunteers"), T_RAV = at(P, "down a ravine"), T_KET = at(P, "canteens and kettles"), T_FOUR = at(P, "four sharpshooters"),
  T_WORDS = at(P, "In Reno's words"), T_HIT = at(P, "many of the men were hit"), T_19 = at(P, "Nineteen men"), T_MOH = at(P, "the Medal of Honor"),
  T_24 = at(P, "twenty-four in all");
const T_AFT = at(Q, "on the afternoon"), T_FIRE = at(Q, "set fire to the grass"), T_SMOKE = at(Q, "Behind that smoke"), T_LEFT = at(Q, "packed up and left"),
  T_SIX = at(Q, "Between six and seven"), T_WATCH = at(Q, "Reno watched it go"), T_COL = at(Q, "a column of thousands"), T_ORDER = at(Q, "almost perfect military order"),
  T_SCOUT = at(Q, "Scouts had seen");
const V1 = 5.53, V2 = 8.94, V3 = 10.69, V4 = 13.31;
const SC = 2.5, HC = RENO_HILL;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "afternoon", lightK: 0.3 });
LIGHT("dusk", T_SIX + 0.1, 3.0, 0.45);
const _CK = [[0, 1766, 1066, 1.55], [T_VOL + 0.2, 1766, 1066, 1.55], [T_RAV + 0.4, 1716, 1070, SC, "power2.inOut"], [T_19, 1718, 1072, SC],
  [T_AFT + 1.4, 1600, 1080, 1.3, "power2.inOut"], [T_SIX, 1595, 1070, 1.3], [T_WATCH + 0.4, 1620, 1060, 1.32, "sine.inOut"], [END, 1600, 1010, 1.32, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("26 JUNE 1876");
BW.time(T_SIX + 0.1, { hands: "18:30", header: "26 JUNE 1876" }); SFX("tick", T_SIX + 0.2);
const LOD = VILLAGE();
BW.legend(0, T_19 - 0.2, [{ name: "7th Cavalry", sub: "on the hill", color: "#2c57b7" }, { name: "Lakota · Cheyenne", sub: "the warriors", color: "#bc2528" }]);
{ const lg = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0, x: 0 }); }
// the hill as k2a ends: the ring, the pack train, the warriors round it
const HIDS = ["h1", "h2", "h3", "h4", "h5", "h6", "h7"], HR = 64, H = {};
HIDS.forEach((id, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; H[id] = [HC[0] + HR * Math.cos(a), HC[1] + HR * 0.85 * Math.sin(a)];
  UNIT(id, "allies", H[id], "cavalry", id === "h1" ? { ech: "", name: "RENO", nameAt: T_WATCH + 0.1 } : { ech: "" }); });
UNIT("pk", "allies", [HC[0], HC[1] + 4], "supply", { ech: "" });
TAGOUT("h1", T_WATCH + 3.4);
const RIDS = ["r1", "r2", "r3", "r4", "r5", "r6"], R = {};
RIDS.forEach((id, i) => { const a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / 6 + 0.25; R[id] = [HC[0] + 118 * Math.cos(a), HC[1] + 118 * 0.9 * Math.sin(a)];
  UNIT(id, "british", R[id], "cavalry", { ech: "" }); });
// the far bank: the west-side warriors close to the river bank (sharpshooters over the water)
const FAR = { r4: [1650, 1122], r5: [1646, 1034] };
Object.entries(FAR).forEach(([id, p], i) => march(id, [R[id], p], 0.4 + i * 0.2, V1 - 1.2, { trail: false, dustSize: 14, dustOp: 0.35 }));
// the water carriers: six small blue marks down the ravine to the river and back (world-size dots)
const RAV = [[1742, 1070], [1726, 1086], [1706, 1092], [1690, 1086]];
inkTrace(RAV, T_RAV + 0.1, T_RAV + 1.4, 2.6).setAttribute("stroke", "#efe3c8");
const DOT = `<div style="width:7px;height:7px;border-radius:50%;background:#2c57b7;border:1.4px solid #f3eee2;box-shadow:0 1px 2px rgba(0,0,0,.6)"></div>`;
const LEGT = [0, 1, 2].map((i) => Math.hypot(RAV[i + 1][0] - RAV[i][0], RAV[i + 1][1] - RAV[i][1])), TOT = LEGT.reduce((a, b) => a + b, 0);
const AT = (u) => { let d = u * TOT, i = 0; while (i < 2 && d > LEGT[i]) { d -= LEGT[i]; i++; } const f = d / LEGT[i]; return [RAV[i][0] + (RAV[i + 1][0] - RAV[i][0]) * f, RAV[i][1] + (RAV[i + 1][1] - RAV[i][1]) * f]; };
const CARRY = [];
for (let k = 0; k < 6; k++) { const el = GG.pin(DOT, RAV[0][0] + 4 + k * 2, RAV[0][1] - 6 + k * 2, {}); gsap.set(el, { autoAlpha: 0 }); CARRY.push(el);
  tl.to(el, { autoAlpha: 1, duration: 0.3 }, T_VOL + 0.2 + k * 0.08);
  const t0 = T_RAV + 0.2 + k * 0.35, keys = [];
  for (let r = 0; r < 2; r++) { const base = t0 + r * 6.0;
    for (let j = 0; j <= 10; j++) { const u = j / 10, p = AT(u); tl.to(el, { left: p[0] + "px", top: p[1] + "px", duration: 0.22, ease: "none" }, base + j * 0.22); }
    for (let j = 9; j >= 0; j--) { const u = j / 10, p = AT(u); tl.to(el, { left: p[0] + "px", top: p[1] + "px", duration: 0.26, ease: "none" }, base + 2.6 + (9 - j) * 0.26); } } }
// "many of the men were hit": two carriers fall at the river (fade), after the far bank's shots
[1, 4].forEach((k, i) => tl.to(CARRY[k], { autoAlpha: 0, duration: 0.8 }, V3 + 0.4 + i * 2.6));
tl.to(CARRY, { autoAlpha: 0, duration: 0.6 }, T_AFT);
// "four sharpshooters stood on the rim and fired over them": four marks on the W rim; their shots over the carriers at the far bank
const RIM = [[1716, 1046], [1722, 1066], [1730, 1098], [1744, 1112]];
const SS = RIM.map(([x, y]) => { const el = GG.pin(`<div style="width:9px;height:9px;background:#2c57b7;border:1.6px solid #f3eee2;transform:rotate(45deg)"></div>`, x, y, {}); gsap.set(el, { autoAlpha: 0 }); return el; });
SS.forEach((el, i) => tl.to(el, { autoAlpha: 1, duration: 0.3 }, T_FOUR + 0.1 + i * 0.1));
tl.to(SS, { autoAlpha: 0, duration: 0.5 }, T_AFT);
BW.musketVolley(RIM, V1, 0.16, 7, { seed: 221, aim: (x, y) => [x - 60, y] });
BW.musketVolley(RIM, V2, 0.16, 7, { seed: 222, aim: (x, y) => [x - 60, y] });
// the far bank answers
VFRONT([FAR.r5, FAR.r4], [1700, 1080], V3, SC, { seed: 223 });
VFRONT([FAR.r5, FAR.r4], [1700, 1080], V4, SC, { seed: 224 });
// "Nineteen men were later given the Medal of Honor ... twenty-four in all": the ledger
BW.O.ledger.show(T_19 - 0.05, { title: "THE WATER PARTY", sub: "26 June 1876" });
BW.rowParts("blue", [["19 ", T_19 + 0.1], ["Medals of Honor", T_MOH + 0.05]]);
BW.rowParts("blue", [["24 ", T_24 + 0.1], ["in all for the hill", T_24 + 0.6]]);
BW.O.ledger.hide(T_FIRE - 0.2);
// ch2-4 the far-bank warriors go back over the river; "set fire to the grass in the valley": smoke columns along the valley
march("r4", [FAR.r4, [1590, 1150]], T_AFT + 0.2, 2.4, { trail: false, dustSize: 14, dustOp: 0.3 });
march("r5", [FAR.r5, [1580, 1040]], T_AFT + 0.3, 2.4, { trail: false, dustSize: 14, dustOp: 0.3 });
[[1500, 1120], [1420, 1040], [1560, 1210], [1360, 960], [1480, 1300]].forEach((p, i) => BW.soot(p, T_FIRE + 0.2 + i * 0.3, END + 1, { wind: [14, -8] }));
{ const HZ = [[1420, 1000], [1500, 1090], [1560, 1180], [1470, 1240], [1380, 1110], [1560, 1300]];
  HZ.forEach((p, i) => { const el = GG.pin(`<div style="width:190px;height:80px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(214,208,196,.62) 0%,rgba(200,194,182,.35) 45%,rgba(190,184,172,0) 72%);filter:blur(6px)"></div>`, p[0], p[1], {});
    gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 2.0 }, T_FIRE + 0.2 + i * 0.35);
    tl.to(el, { left: p[0] + 70 + "px", top: p[1] - 40 + "px", duration: END - T_FIRE, ease: "none" }, T_FIRE + 0.2);
    tl.to(el, { autoAlpha: 0.45, duration: 2.0 }, T_SIX + 1.0 + i * 0.2); }); }
BW.legend(T_FIRE + 0.4, END + 1, ARMIES);
// "Behind that smoke, the whole village packed up and left": the lodges fade N -> S; the red boxes form a long column south up the valley
const ORD = LODGES.map((p, i) => [p[1], i]).sort((a, b) => a[0] - b[0]);
ORD.forEach(([y, i], k) => tl.to(LOD[i], { autoAlpha: 0, duration: 0.6 }, T_LEFT + 0.2 + k * (T_ORDER - T_LEFT) / ORD.length));
// one track up the valley (W bank, then south); every box the same speed, ~70 map px apart along it (no box overtakes another)
const COLP = [[1380, 900], [1460, 1040], [1580, 1110], [1630, 1200], [1640, 1300], [1610, 1420], [1560, 1520], [1520, 1640], [1490, 1760]];
const CC = [0]; for (let i = 1; i < COLP.length; i++) CC.push(CC[i - 1] + Math.hypot(COLP[i][0] - COLP[i - 1][0], COLP[i][1] - COLP[i - 1][1]));
const CAT = (d) => { d = Math.max(0, Math.min(CC[CC.length - 1], d)); let i = 1; while (i < CC.length - 1 && CC[i] < d) i++; const f = (d - CC[i - 1]) / Math.max(1e-6, CC[i] - CC[i - 1]);
  return [COLP[i - 1][0] + (COLP[i][0] - COLP[i - 1][0]) * f, COLP[i - 1][1] + (COLP[i][1] - COLP[i - 1][1]) * f]; };
const CSUB = (d0, d1) => Array.from({ length: 25 }, (_, k) => CAT(d0 + (d1 - d0) * k / 24));
const VIDS = ["v1", "v2", "v3", "v4", "v5", "v6"], DGO = 520, TGO = 9.0;
VIDS.forEach((id, k) => { const d0 = 420 - k * 72; UNIT(id, "british", CAT(d0), "cavalry", { ech: "", t: T_LEFT - 0.2 + k * 0.1 });
  march(id, CSUB(d0, d0 + DGO), T_LEFT + 0.5, TGO, { trail: false, dustSize: 22, dustOp: 0.5, n: 40 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_LEFT + 0.5 + TGO - 0.5 - (VIDS.length - 1 - k) * 0); });
["r1", "r2", "r3", "r6"].forEach((id, i) => { march(id, [R[id], [R[id][0] + (R[id][0] - HC[0]) * 0.35, R[id][1] + (R[id][1] - HC[1]) * 0.35]], T_SMOKE + 0.3 + i * 0.3, 3.2, { trail: false, dustSize: 16, dustOp: 0.35 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_SMOKE + 3.3 + i * 0.3); });
["r4", "r5"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_SMOKE + 2.8 + i * 0.3));
// "Reno watched it go": the light on the hill; "in almost perfect military order": the parchment note (the spoken words)
focus(HC, 90, T_WATCH + 0.1, T_ORDER - 0.3);
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">MAJOR RENO &middot; HIS REPORT</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:48px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;in almost perfect military order&rdquo;</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_ORDER - 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, Math.min(END - 0.4, Math.max(T_ORDER + 3.0, T_SCOUT + 1.0))); SFX("tick", T_ORDER);
// "Scouts had seen more soldiers coming up the valley": a red scout mark at the north pulses; a thin blue arrow up the valley from the north edge
UNIT("sc", "british", [1430, 640], "cavalry", { ech: "", t: T_SCOUT - 0.1 });
PULSE(BLK("sc"), T_SCOUT + 0.4, 1.25);
arw({ pts: [[1300, 480], [1350, 560], [1395, 620]], side: "carth", t: T_SCOUT + 0.5, dur: 1.2, width: AW(1.05, 9) });
march("sc", [[1430, 640], [1500, 800], [1560, 950]], T_SCOUT + 1.4, 2.6, { trail: false, dustSize: 18, dustOp: 0.4 });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / SC, wind: [39, -15] }) });
}
