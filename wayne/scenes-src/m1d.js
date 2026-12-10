// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds.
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
// M1D (m1-5, m1-6), Wayne #24, MOVE 1 THE NIGHT ASSAULT: white paper + watchword, the march, the marsh, the British fire, Wayne hit.
// Style W borrow look (lock v2 = r22). Build (from wayne/): python3 kit/build_scene.py m1d stony m1-5 m1-6 --borrow
// DUSK -> NIGHT (LIGHT night with a start value on #pins / #overlay: Longstreet lesson 5). ONE smoke preset (musket.night).
// The two columns NEVER fire (unloaded muskets, bayonets): only the British in the works (into the marsh) and the centre party (Murfree, blue,
//   on the causeway) fire. Volley onsets in voice pauses; every march ends >= 0.3 s before a volley.
// FACTS (FACT_NOTES move 1): white paper in the hats, watchword "The fort's our own" [V]; $500 to the first man in [V snippet]; 15 July 1779,
//   ~14 miles from Sandy Beach over mountain roads, Springsteel's farm 1.5 mi west ~8 pm, the assault about midnight [V]; the southern column
//   waded the marsh "waist-deep and worse" [H]; Wayne grazed on the head by a ball [V]; "carry me forward" = traditional wording [H] ("By the
//   usual account" in the script); Murfree's centre party fired as a feint [V].
// stony map px: springsteel 998,718 (+-600 m); the spring road (W) -> the point road over the causeway (1449,732) to the works; the S cove
//   1447-1602 x 738-783, the N cove 1437-1572 x 603-698; outer abatis ~x 1556-1570, inner ~1616-1628; fort summit 1662,706.
// m1-5 (wide s 1.6, dusk): frame 0 = the light infantry on the road west of the fort (six boxes, Wayne's banner at the head), the garrison in
//   the works far east; "white paper": a white square pops on each blue box; "The fort's our own": the parchment quote card (lower third);
//   "five hundred dollars": the card $500; "Paoli in reverse": the night comes down (start value) and the columns step off east.
// m1-6 (s 2.2 -> 2.6, night): "fifteenth of July": plaque 15 JULY 1779; "marched about fourteen miles": the column marches east along the road
//   (dust); "reached a farm": live label Springsteel's farm; "about midnight": the watch MIDNIGHT; "the columns went in": three groups split
//   (southern round the south cove, northern round the north cove, the centre party up the causeway road); "the marsh deeper": the southern
//   column wades slowly; VOLLEY 1 (red, the works' south face into the marsh) in the pause after "opened fire"; "hit on the head": BW.hit on
//   Wayne's box; "and fell": his banner dips; the centre party's short volley (blue) in the pause after "grazed him"; "carry him forward": the
//   banner rights itself and the southern column moves on to the south end of the works; the northern column closes on the north end.
// Voice pauses (scene s): 2.85-3.04, 5.81-6.34, 8.52-9.23, 12.92-13.29, 15.12-15.59, 16.27-16.56, 18.53-19.32, 20.68-20.92, 24.96-25.38,
//   27.24-27.50, 29.21-29.82, 30.78-31.09, 32.14-32.84, 36.35-36.73, 38.28-38.80, 41.91-42.51, 43.65-44.31, 45.45-45.69, 48.15-48.37, 49.75-50.05.
{
const P1 = "m1-5", P2 = "m1-6";
const T_WHITE = at(P1, "white paper"), T_WATCH = at(P1, "The watchword"), T_FORT = at(P1, "The fort's our own"), T_FIRST = at(P1, "The first man inside"),
  T_500 = at(P1, "five hundred dollars"), T_REV = at(P1, "Paoli in reverse"), T_BAY = at(P1, "the bayonets in the dark");
const T_15 = at(P2, "fifteenth of July"), T_MARCH = at(P2, "marched about fourteen miles"), T_DARK = at(P2, "after dark"), T_FARM = at(P2, "a farm"),
  T_MID = at(P2, "At about midnight"), T_IN = at(P2, "the columns went in"), T_DEEP = at(P2, "found the marsh deeper"), T_OPEN = at(P2, "the British opened fire"),
  T_HIT = at(P2, "hit on the head"), T_FELL = at(P2, "and fell"), T_GRAZ = at(P2, "It only grazed him"), T_CARRY = at(P2, "carry him forward"),
  T_DIE = at(P2, "die at the head");
const VR = 38.32, VC = 43.69;                                         // red volley (pause 38.28-38.80), centre volley (pause 43.65-44.31)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "dusk", lightK: 0.4 });
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });   // start value (lesson 5)
LIGHT("night", T_REV + 0.1, 2.4, 0.72);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const ROAD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// plaque (m1c ends on JULY 1779), THE ARMIES
BW.dateNow("JULY 1779");
B.date("15 JULY 1779", T_15 + 0.05); SFX("tick", T_15 + 0.15);
BW.time(T_MID + 0.3, { hands: "00:00", header: "15 JULY 1779", label: "Midnight" }); SFX("tick", T_MID + 0.4);
BW.legend(0.6, END + 1, [{ name: "Americans", sub: "Wayne's light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// the garrison (= m1c's layout) and the ship
const RD = { i1: [1651, 674], i2: [1705, 698], i3: [1648, 736], i4: [1594, 705], i5: [1722, 728] };
Object.entries(RD).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "II" }));
Object.entries({ g1: [1676, 706], g2: [1690, 668], g3: [1682, 742] }).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
UNIT("ship", "british", [1806, 812], "ship", { ech: "", px: 64 });
SIDEFLAG("gb", "i1");
const NS_ = "http://www.w3.org/2000/svg";
const ABATIS = (pts) => { const g = document.createElementNS(NS_, "g"); let sp = "";
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 5.6));
    for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
      sp += `M${(x + 3).toFixed(1)} ${y.toFixed(1)} L${(x - 9).toFixed(1)} ${(y + (k % 2 ? 1.2 : -1.2)).toFixed(1)} M${(x + 2).toFixed(1)} ${y.toFixed(1)} l3 3 M${(x + 2).toFixed(1)} ${y.toFixed(1)} l3 -3 `; } }
  g.innerHTML = `<path d="${sp}" fill="none" stroke="#2a1f12" stroke-width="1.5" stroke-linecap="round"/>`; g.style.filter = "drop-shadow(0 0 1px rgba(240,230,200,.55))"; OVL.appendChild(g); return g; };
ABATIS([[1556, 644], [1563, 705], [1570, 766]]); ABATIS([[1616, 650], [1622, 701], [1628, 752]]);   // = m1c's two rows (drawn there on "abatis")
// THE WORKS (pilot critic A F5; the same outline in hook-a/-b/-c/-d, m1c/d/e): the British upper works on the Stony Point summit as an earthwork
//   outline in the r22 Fort Motte ink style (ditch + parapet, a thin side-coloured rim inside; REDOUBT_TAKEN flips the rim blue), round the
//   batteries, east of the inner abatis (stony px; PLACE stony_fort 1662,706). o.tf / o.k: map transform + width scale (hook-a's inset), o.draw: ink draw-on
const FORT_PTS = [[1634, 656], [1648, 664], [1660, 667], [1672, 665], [1684, 669], [1696, 675], [1708, 684], [1718, 693], [1728, 703], [1733, 712], [1728, 721], [1708, 725], [1696, 732], [1684, 737], [1672, 739], [1660, 743], [1648, 747], [1636, 750], [1632, 704]];   // the stony land mask eroded ~5 px (the knob east of the inner abatis)
const FORT = (t = 0, o = {}) => { const tf = o.tf || ((x, y) => [x, y]), k = o.k || 1, n = FORT_PTS.length;
  const c = FORT_PTS.reduce((a, q) => [a[0] + q[0] / n, a[1] + q[1] / n], [0, 0]);
  const ring = (d) => "M" + FORT_PTS.map(([x, y]) => { const dx = x - c[0], dy = y - c[1], L = Math.hypot(dx, dy); return tf(x + dx / L * d, y + dy / L * d).map((v) => v.toFixed(2)).join(" "); }).join(" L") + " Z";
  const col = SIDECOL("british", t), g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "rd-svg");
  g.innerHTML = `<path d="${ring(0)}" fill="rgba(186,164,110,.18)" stroke="none"/>
    <path class="fw" pathLength="100" d="${ring(3.6)}" fill="none" stroke="#2c2412" stroke-width="${(1.3 * k).toFixed(3)}" stroke-linejoin="round" opacity=".85"/>
    <path class="fw" pathLength="100" d="${ring(0)}" fill="none" stroke="#5e4a26" stroke-width="${(2.2 * k).toFixed(3)}" stroke-linejoin="round"/>
    <path class="fw" pathLength="100" d="${ring(0)}" fill="none" stroke="#b39a62" stroke-width="${(1.1 * k).toFixed(3)}" stroke-linejoin="round" transform="translate(0,${(-0.6 * k).toFixed(3)})"/>
    <path class="rd-edge fw" pathLength="100" d="${ring(-2.0)}" fill="${col}" fill-opacity="0" stroke="${col}" stroke-width="${(0.75 * k).toFixed(3)}" stroke-linejoin="round" opacity=".9"/>`;
  OVL.appendChild(g);
  if (t > 0) { gsap.set(g, { opacity: 0 }); tl.to(g, { opacity: 1, duration: 0.25 }, t);
    if (o.draw) { const ps = g.querySelectorAll(".fw"); gsap.set(ps, { strokeDasharray: "100 101", strokeDashoffset: 100 }); tl.to(ps, { strokeDashoffset: 0, duration: o.draw, ease: "power1.inOut", immediateRender: false }, t); } }
  if (o.until != null) tl.set(g, { opacity: 0 }, o.until);
  return g; };
const WORKS = FORT(0);   // = m1c
// the light infantry on the road west of the fort: s = southern column (Wayne), n = northern, c = the centre party
const SPR = ROAD("spring"), PT = ROAD("point");
const ARCP = (P) => { const A = [0]; for (let i = 1; i < P.length; i++) A.push(A[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return A; };
const ROADP = [...SPR.filter((q) => q[0] > 560), ...PT.filter((q) => q[0] > 1140 && q[0] < 1300)], RA = ARCP(ROADP);
const RAT = (s) => { s = Math.max(0, Math.min(RA[RA.length - 1], s)); let i = 1; while (i < RA.length - 1 && RA[i] < s) i++; const k = (s - RA[i - 1]) / Math.max(RA[i] - RA[i - 1], 1e-6);
  return [ROADP[i - 1][0] + (ROADP[i][0] - ROADP[i - 1][0]) * k, ROADP[i - 1][1] + (ROADP[i][1] - ROADP[i - 1][1]) * k]; };
const RSUB = (s0, s1) => { const n = Math.max(2, Math.round(Math.abs(s1 - s0) / 14)); return Array.from({ length: n + 1 }, (_, i) => RAT(s0 + (s1 - s0) * i / n)); };
const COL = ["s0", "s1", "s2", "n0", "n1", "c0"], HEAD0 = 360, GAPC = 44, STEP = 150, HEAD1 = HEAD0 + STEP + 190;   // arcs: dusk spot, after "stepped off", at the farm
COL.forEach((id, k) => UNIT(id, "allies", RAT(HEAD0 - k * GAPC), "infantry", { ech: "" }));
// polish r3 (critic A 6): "se" on the road; while the column wades the stake walks to SW of Wayne's box (screen [-230, 200]) = on the south
//   shore of the south cove (map ~1552,847 at the end), clear of the column boxes, never on the open river (tween below, after T_IN), never on the open river
const WAY = BANNER("wayne", "Anthony Wayne", "us", "s0", 0, { side: "se", pop: 1.4, bright: 1.18 });
// "white paper": a white square on each blue box (the hat papers); they stay
COL.forEach((id, k) => { const b = BLK(id), d = document.createElement("div");
  d.style.cssText = "position:absolute;right:3px;top:3px;width:11px;height:9px;background:#fbf8ef;border:1px solid #1e1a14;box-shadow:0 0 4px rgba(255,255,255,.8);pointer-events:none;opacity:0";
  b.appendChild(d); tl.fromTo(d, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, T_WHITE + 0.1 + k * 0.1); });
// "The fort's our own": the parchment quote card (lower third); "five hundred dollars": the card $500 (one card at a time)
const QC = scr0(`<div style="padding:16px 52px 18px;background:linear-gradient(180deg,#efe4c6,#e2d3ad);border:2px solid #8a7348;box-shadow:0 18px 36px rgba(0,0,0,.55);font-family:'GM Cinzel',Cinzel,Georgia,serif;color:#2a2014;text-align:center">
  <div style="font-size:17px;letter-spacing:.32em;color:#6b5530;font-weight:700">THE WATCHWORD</div><div style="font-size:54px;font-weight:700;letter-spacing:.06em;margin-top:4px">&ldquo;THE FORT&rsquo;S OUR OWN&rdquo;</div></div>`,
  "left:0;right:0;top:800px;display:flex;justify-content:center;");
tl.fromTo(QC, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_FORT + 0.05); tl.to(QC, { autoAlpha: 0, duration: 0.4 }, T_FIRST + 0.9);
GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:72px;letter-spacing:0.04em;color:#f7f3ea;white-space:nowrap">$500<span style="font-size:34px;color:#c9b48a;letter-spacing:.12em"> &#183; THE FIRST MAN INSIDE</span></div>`, "", 830, T_500 + 0.05, T_REV + 0.4);
// "Paoli in reverse": the night comes down; the column steps off east (dust)
COL.forEach((id, k) => march(id, RSUB(HEAD0 - k * GAPC, HEAD0 + STEP - k * GAPC), T_REV + 0.3 + k * 0.08, T_15 - T_REV - 0.6, { dustSize: 16, dustOp: 0.3, trail: false }));
// "marched about fourteen miles over mountain roads": on east to the farm (dust); "reached a farm": live label
COL.forEach((id, k) => march(id, RSUB(HEAD0 + STEP - k * GAPC, HEAD1 - k * GAPC), T_MARCH + 0.1 + k * 0.06, T_FARM - T_MARCH + 0.4, { dustSize: 18, dustOp: 0.35, trail: false }));
PLACE_LABEL("Springsteel&rsquo;s farm", PLACE("springsteel"), T_FARM + 0.05, { dx: -20, dy: 46, size: 26 });
// "the columns went in": three groups split at the marsh; the southern column wades the south cove slowly; the northern goes round the north cove
const AT_FARM = Object.fromEntries(COL.map((id, k) => [id, RAT(HEAD1 - k * GAPC)]));
const SW_ = { s0: [1606, 786], s1: [1578, 788], s2: [1550, 788] }, SE0 = { s0: [1452, 792], s1: [1424, 796], s2: [1396, 800] };
const NN_ = { n0: [1546, 630], n1: [1518, 620] }, CF = [1546, 722];
const DUSTC = { dustSize: 20, dustOp: 0.4, trail: false };
// polish r3 (critic A 5): puffs still showed on the cove shores; every leg from the split on (shore / marsh / wading / the carry) runs dust-free
// fix agent r1 (critic A 10): NO dust on water. marchD = march with the same dust, minus every puff that lands on a cove (S cove 1447-1602 x
//   738-783, N cove 1437-1572 x 603-698, +8 px); the pure wading legs run with dust: false (critic A F4 pattern)
const IN_COVE = (x, y) => (x > 1439 && x < 1610 && y > 730 && y < 795) || (x > 1429 && x < 1580 && y > 595 && y < 706);
const marchD = (id, pts, t, dur, o = {}) => { march(id, pts, t, dur, { ...o, dust: false });
  if (LV) LV.dust(B.units[id].el, t, t + dur, { opacity: o.dustOp ?? 0.5, size: o.dustSize ?? 60 / CAM_S, every: 0.15 })
    .forEach((d) => { const r = parseFloat(d.style.width) / 2, x = parseFloat(d.style.left) + r, y = parseFloat(d.style.top) + r;
      if (IN_COVE(x, y) || LABEL_BOXES(12, r).some(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1)) d.remove(); }); };
const WADE = { dust: false, trail: false };
tl.to(WAY, { x: -350, y: 100, duration: 2.6, ease: "sine.inOut" }, T_IN + 0.2);   // the banner stake: se -> the south-cove shore (see BANNER)
["s0", "s1", "s2"].forEach((id, i) => { march(id, [AT_FARM[id], [1260, 712], [1350, 760], SE0[id]], T_IN + 0.05 + i * 0.12, 3.0, WADE);
  march(id, [SE0[id], SW_[id]], T_IN + 3.3 + i * 0.1, VR - 0.45 - (T_IN + 3.3 + i * 0.1), WADE); });   // wading: slow, ends >= 0.3 s before VR
["n0", "n1"].forEach((id, i) => march(id, [AT_FARM[id], [1250, 700], [1360, 668], [1430, 640], [1480, 618], NN_[id]], T_IN + 0.15 + i * 0.12, 5.6, WADE));
march("c0", [AT_FARM.c0, [1300, 702], [1420, 726], [1490, 734], CF], T_IN + 0.3, 6.0, WADE);
// the works hear them: the picket box i4 steps down to the south face (ends >= 0.3 s before VR)
B.move("i4", T_IN + 2.0, 1.4, 1604, 742); B.move("i3", T_IN + 2.2, 1.4, 1646, 740);
// VOLLEY (red): the works' south face into the marsh, spread along the front (auto-aim at the wading column; ~30 map px = ~78 screen px)
BW.musketVolley([[1586, 754], [1598, 757], [1610, 758], [1622, 758], [1634, 757], [1646, 755], [1658, 752]], VR, 0.42, 16, { seed: 41, shake: ["s0", "s1", "s2"], aim: (x, y) => [x - 6, y + 32] });   // aim: straight down into the marsh (never at the centre party)
// "hit on the head": Wayne's box; "and fell": his banner dips; "carry him forward": it rights itself
BW.hit("s0", Math.max(T_HIT, VR + 0.6), { from: [1610, 758], at: SW_.s0, loss: 0.06, marks: 1, until: END });
BW.dip(WAY, T_FELL + 0.05);
tl.to(WAY, { rotation: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, T_CARRY + 0.1);
// the centre party's short volley (blue, on the causeway) in the pause after "grazed him": the feint, aimed at the picket
BW.musketVolley([[CF[0] + 14, CF[1] - 8], [CF[0] + 16, CF[1]], [CF[0] + 14, CF[1] + 8]], VC, 0.25, 9, { seed: 53, shake: ["i4"] });
// "carry him forward": the southern column moves on to the south end of the works; the northern column closes on the north end
["s0", "s1", "s2"].forEach((id, i) => march(id, [SW_[id], [[1640, 770], [1614, 778], [1588, 780]][i]], T_CARRY + 0.2 + i * 0.1, 2.6, WADE));
["n0", "n1"].forEach((id, i) => march(id, [NN_[id], [[1590, 640], [1562, 630]][i]], T_DIE - 1.6 + i * 0.1, 2.0, WADE));
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH([[0, 1220, 730, 1.6], [T_REV - 0.4, 1200, 732, 1.62], [T_15, 1140, 732, 1.9, "sine.inOut"], [T_FARM + 1.0, 1080, 724, 2.2, "sine.inOut"],
  [T_IN, 1086, 724, 2.2], [T_IN + 3.2, 1480, 730, 2.4, "power2.inOut"], [T_OPEN - 0.4, 1560, 742, 2.6, "sine.inOut"], [T_CARRY, 1566, 740, 2.62],
  [END, 1580, 724, 2.6, "sine.inOut"]]));
// gun smoke: ONE preset (musket night); K = 1 / the camera scale at the volleys (2.6); wind direction only (north-east, off the columns)
BW.gl({ mpu: 8, volley: BW.smoke("musket.night", { K: 1 / 2.6, wind: [36, -22] }) });
if (GD.var.audit) LABEL_AUDIT([2, 10, 20, 30, 40, 50], { show: true });
}
