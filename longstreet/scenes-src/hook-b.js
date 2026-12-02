// HOOK-B (hook-4, hook-5), James Longstreet #22. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-b nva hook-4 hook-5 --borrow --inset manassas --inset chicka --inset wilderness
//   (the insets only feed the full-frame layers: Manassas for the banner + cut 1, Chickamauga cut 2, the Wilderness cut 3)
// Model: marion/scenes-src/test-bw-hook-b.js (hard cuts behind a black frame, name slam, three snap cuts, gold title). No cloud calls (lock v2).
// hook-4 (the twist as action): hard cut to dark; "Seven months earlier": the plaque rolls BACK to January / 1862 (ticks); `nva` at night, the
//   south edge (Richmond lies just off it): "in Richmond" a single warm house glow at the bottom edge + the place name; "three of his children":
//   stamp THREE (cream on dark, hit); "in about a week": the glow sinks to an ember. "Now he stood": hard cut, day, the Manassas field (layer):
//   Jackson's line behind the grade, the dimmed wing on its right, the "?" banner; the plaque rolls forward to 29 August / 1862 (ticks).
// hook-5: "James Longstreet": the "?" banner reveals Longstreet (BN.reveal, hit) + BW.goldSlam (map dimmed); the wing comes out of the woods
//   (full colour). Three snap cuts (black frame, whoosh + hit):
//   1 "He would wait" (Manassas layer): the blue mass sweeps east onto Chinn Ridge / Henry Hill, the red boxes rout; stamp THE WAIT
//   2 "He would hit" (Chickamauga layer): a red box pulls out of the line at Brotherton (the gap), a blue column drives through it; stamp THE GAP
//   3 "And in the Wilderness" (Wilderness layer): blue boxes along the unfinished railroad (ink trace), then wheel north into the red flank,
//     which rolls up; stamp THE HIDDEN ROAD
//   gold title JAMES LONGSTREET / THREE GREATEST TACTICAL MOVES on "These are James Longstreet's three greatest tactical moves".
{
const H4 = "hook-4", H5 = "hook-5";
const T_SEVEN = at(H4, "Seven months earlier"), T_RICH = at(H4, "in Richmond"), T_FEVER = at(H4, "scarlet fever"), T_THREE = at(H4, "three of his children"),
  T_WEEK = at(H4, "in about a week"), T_NOW = at(H4, "Now he stood"), T_GAMBLE = at(H4, "the biggest gamble"), T_RUSH = at(H4, "would not be rushed");
const T_NAME = at(H5, "His name was"), T_JL = at(H5, "James Longstreet"), T_WAIT = at(H5, "He would wait"), T_MAN = at(H5, "at Manassas"),
  T_HIT = at(H5, "He would hit"), T_MIST = at(H5, "by mistake"), T_WILD = at(H5, "And in the Wilderness"), T_ROLL = at(H5, "roll up a whole Union corps"),
  T_SHOT = at(H5, "minutes before"), T_THESE = at(H5, "These are"), T_JLS = at(H5, "James Longstreet's"), T_MOVES = at(H5, "three greatest tactical moves");
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (one timeline-driven path; every jump hidden by a black cut frame). nva px until T_NOW, then layer (manassas / chicka / wilderness) px
// ---------------------------------------------------------------------------------------------------------------------------------
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
const RICHP = [1397, 1570];                                 // Richmond's direction on the south edge of nva (Richmond itself is ~30 miles further south)
const CN0 = [1394, 1140, 1.12], CN1 = [1394, 1160, 1.2];    // night: the south edge of the map (frame bottom = map bottom)
const BANP = [1352, 880];                                   // manassas px: the "?" banner on the wing beside Jackson (as hook-c)
const CB0 = [1440, 860, 1.85], CB1 = [1436, 852, 1.95];
const T1 = T_WAIT - 0.04, T2 = T_HIT - 0.04, T3 = T_WILD - 0.04, T4 = T_THESE;   // snap-cut times
const C1 = [1650, 830, 1.62], C2 = [1300, 718, 2.5], C3 = [1520, 980, 1.3];      // layer px (manassas / chicka / wilderness)
seg(0, T_NOW - 0.05, CN0, CN1);
seg(T_NOW, T1 - 0.05, CB0, CB1);
const cseg = (t, c, until, d) => seg(t, until, c, [c[0] + d[0], c[1] + d[1], c[2] * d[2]], "sine.out");
cseg(T1, C1, T2 - 0.05, [40, -12, 1.04]); cseg(T2, C2, T3 - 0.05, [-30, 0, 1.05]); cseg(T3, C3, END + 1, [30, -20, 1.06]);
camera(camKeys());
// ---------------------------------------------------------------------------------------------------------------------------------
// the hard cuts (a black frame hides each camera jump) + the full-frame layers of the nested maps
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const CUTB = scr0("", "inset:0;background:#030406;");
const cut = (t, o = {}) => { tl.fromTo(CUTB, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, immediateRender: false }, t - 0.06); tl.to(CUTB, { autoAlpha: 0, duration: o.slow || 0.16 }, t + 0.04);
  if (o.whoosh !== false) SFX("whoosh", t - 0.25); SFX("hit", t + 0.02); K.shake(t + 0.02, 3, 0.25); };
const layer = (map) => { const im = document.createElement("img"); im.src = `assets/inset_${map}.jpg`; im.alt = "";
  im.style.cssText = "position:absolute;left:0;top:0;width:2880px;height:1620px;max-width:none;pointer-events:none"; WORLD.insertBefore(im, document.querySelector(".lv-water") || OVL); gsap.set(im, { autoAlpha: 0 }); return im; };
// nva's living layers (water shimmer, cloud shadows, dust) use nva's masks: hidden while a layer is up
onCam(() => { const k = tl.time() >= T_NOW - 0.01; document.querySelectorAll(".lv-water,.lv-clouds,.lv-dust").forEach((l) => { l.style.visibility = k ? "hidden" : "visible"; }); });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.set(el, { autoAlpha: 1 }, o.t); if (o.until != null) tl.set(el, { autoAlpha: 0 }, o.until); return id; };
const TRACE = (pts, t, until, w = 4, draw = 1.0) => { const g = document.createElementNS(NS, "g"), d = "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(20,16,8,.6)" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f3e6b8" stroke-linecap="round" stroke-linejoin="round"/>`;
  OVL.appendChild(g); const [a, b] = g.querySelectorAll("path"), L = b.getTotalLength();
  onCam((s) => { a.setAttribute("stroke-width", ((w + 3) / s).toFixed(3)); b.setAttribute("stroke-width", (w / s).toFixed(3)); });
  [a, b].forEach((p) => gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } })); gsap.set(g, { autoAlpha: 0 });
  tl.to(g, { autoAlpha: 0.9, duration: 0.2 }, t); tl.to([a, b], { attr: { "stroke-dashoffset": 0 }, duration: draw, ease: "sine.inOut" }, t);
  tl.to(g, { autoAlpha: 0, duration: 0.6 }, until); return g; };
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: 29 August / 1862 (hook-c) -> "Seven months earlier": back to January / 1862 (ticks) -> "Now he stood": forward again
// ---------------------------------------------------------------------------------------------------------------------------------
const PQ = BW.dateNow("29 AUGUST 1862");
BW.date("JANUARY 1862", T_SEVEN + 0.12, null, true, { month: "1862", day: "January", note: "x" }); for (let k = 0; k < 5; k++) SFX("tick", T_SEVEN + 0.16 + k * 0.12);
BW.date("29 AUGUST 1862", T_NOW + 0.1); for (let k = 0; k < 5; k++) SFX("tick", T_NOW + 0.14 + k * 0.12);
tl.to(PQ, { autoAlpha: 0, duration: 0.15 }, T2 - 0.06);   // the snap cuts to 1863 / 1864 run without a date (no unspoken date on screen)
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-4: the cut to dark, night on the south edge of Northern Virginia; Richmond's single glow; THREE
// ---------------------------------------------------------------------------------------------------------------------------------
gsap.set(CUTB, { autoAlpha: 1 }); tl.to(CUTB, { autoAlpha: 0, duration: 0.35 }, T_SEVEN + 0.04); SFX("hit", T_SEVEN + 0.04);
LIGHT("night", 0, 0.01, 0.85);
const VIG = scr0(`<div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 62% at 50% 72%, rgba(6,8,16,0) 0%, rgba(6,8,16,.22) 50%, rgba(4,5,10,.66) 100%)"></div>`, "inset:0;");
gsap.set(VIG, { autoAlpha: 1 }); tl.to(VIG, { autoAlpha: 0, duration: 0.2 }, T_NOW - 0.03);
// the single house glow (constant on screen), pinned on the south edge where the Richmond road leaves the map
const GLOW = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div class="gl" style="position:absolute;left:-90px;top:-90px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(255,206,120,.85) 0%,rgba(255,170,70,.42) 22%,rgba(255,150,60,.12) 52%,rgba(255,140,50,0) 72%)"></div>
  <svg width="26" height="22" viewBox="0 0 26 22" style="position:absolute;left:-13px;top:-14px;overflow:visible;filter:drop-shadow(0 0 6px rgba(255,190,90,.9))"><path d="M1 10 L13 1 L25 10 L22 10 L22 21 L4 21 L4 10 Z" fill="#1a120a" stroke="#3a2812" stroke-width="1"/><rect x="10" y="12" width="6" height="6" fill="#ffd27a"/></svg></div>`, RICHP[0], RICHP[1], { t: T_RICH }));
tl.to(GLOW.querySelector(".gl"), { opacity: 0.75, duration: 0.5, yoyo: true, repeat: 7, ease: "sine.inOut" }, T_RICH + 0.4);
tl.to(GLOW.querySelector(".gl"), { opacity: 0.25, scale: 0.6, duration: 1.2, ease: "power2.inOut" }, T_WEEK);   // "in about a week": the glow sinks to an ember
tl.to(GLOW, { autoAlpha: 0, duration: 0.05 }, T_NOW - 0.03);
PLACE_LABEL("Richmond", RICHP, T_RICH + 0.05, { dy: -70, size: 30, hold: 3.2 });
// "three of his children": the stamp THREE (cream on dark, hit), above the glow
{ const st = scr0(stampHTML("THREE", "#f0e6c8", 64, -6), "left:0;right:0;top:470px;display:flex;justify-content:center;");
  slam(st, T_THREE - 0.05, { from: 2.2, shake: 3, until: T_NOW - 0.35 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// "Now he stood beside the biggest gamble of the war": hard cut, day, the Manassas field (layer); the "?" banner by the wing
// ---------------------------------------------------------------------------------------------------------------------------------
const LM = layer("manassas"); tl.set(LM, { autoAlpha: 1 }, T_NOW - 0.01);
cut(T_NOW, { whoosh: false, slow: 0.3 });
LIGHT("day", T_NOW - 0.01, 0.01);
const RRM = [[1700, 575], [1680, 608], [1650, 646], [1627, 679], [1598, 702], [1563, 728], [1528, 746], [1464, 780], [1382, 825]];   // manassas_bake rails "unfinished"
[0.14, 0.38, 0.62, 0.86].forEach((f, i) => { const q = posOn(RRM, f); UNITF("j" + i, "allies", [q[0] - 14, q[1] - 17], "infantry", { ech: i === 1 ? "XX" : "X", t: T_NOW - 0.02, until: T1 - 0.01 }); });
const HW = [[1452, 846], [1418, 912], [1492, 935], [1386, 978]];
HW.forEach((p, i) => { UNITF("h" + i, "allies", p, "infantry", { ech: i === 0 ? "XX" : "X", t: T_NOW - 0.02, until: T1 - 0.01 }); gsap.set(B.units["h" + i].el.querySelector(".blk"), { opacity: 0.55 });
  tl.to(B.units["h" + i].el.querySelector(".blk"), { opacity: 1, duration: 0.5 }, T_JL + 0.5 + 0.1 * i); });   // the name: the wing comes out of the woods
[[1745, 840], [1800, 700], [1905, 742]].forEach((p, i) => UNITF("r" + i, "british", p, "infantry", { ech: i === 2 ? "XX" : "X", t: T_NOW - 0.02, until: T1 - 0.01 }));
SIDEFLAG("gb", [1960, 690], T_NOW - 0.02, T1 - 0.02);
const BAN = BANNER("longstreet", "James Longstreet", "sc", BANP, T_NOW + 0.02, { myst: T_JL, mystName: "?", side: "nw", pop: 1.3, bright: 1.12, until: T1 - 0.02 });
TRACE(RRM, T_GAMBLE, T_GAMBLE + 2.2, 4, 0.9);   // "the biggest gamble": the line Jackson held (the trap) traced once
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-5: the name slam at the banner
// ---------------------------------------------------------------------------------------------------------------------------------
SFX("hit", T_JL + 0.05);
const TG1 = T_JL + 1.45;
BW.goldSlam("JAMES LONGSTREET", T_JL, TG1, { y: 850, w: 1240, tGrow: T_JL + 0.45 });
{ const st = document.createElement("style"); st.textContent = '[data-bwslam="1"] .bn-name,[data-bwslam="1"] .bn-name ~ div{opacity:0 !important}'; document.head.appendChild(st);
  tl.set(SCN, { attr: { "data-bwslam": "1" } }, T_JL - 0.05); tl.set(SCN, { attr: { "data-bwslam": "0" } }, T_JL + 1.65); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the three snap cuts
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 1 (Manassas layer): THE WAIT: the whole wing sweeps east onto Chinn Ridge and Henry Hill, the red boxes rout ----------
cut(T1);
const W0 = [[1540, 800], [1452, 846], [1418, 912], [1492, 935], [1386, 978]], W1 = [[1700, 760], [1640, 815], [1620, 880], [1700, 900], [1580, 950]],
  W2 = [[1800, 735], [1745, 800], [1725, 862], [1800, 880], [1690, 940]];
W0.forEach((p, i) => { UNITF("w" + i, "allies", p, "infantry", { ech: i === 1 ? "XX" : "X", t: T1 - 0.02, until: T2 - 0.01 });
  march("w" + i, [p, W1[i], W2[i]], T1 + 0.15 + 0.06 * i, T2 - T1 - 0.6, { dustSize: 40, dustOp: 0.45 }); });
[[1812, 790], [1855, 860], [1880, 720]].forEach((p, i) => { UNITF("v" + i, "british", p, "infantry", { ech: "X", t: T1 - 0.02, until: T2 - 0.01 });
  BW.hit("v" + i, T_MAN - 0.2 + 0.15 * i, { from: W2[Math.min(i, 4)], at: p, loss: 0.1 }); BW.rout("v" + i, T_MAN + 0.5 + 0.15 * i, { dir: [0.85, -0.5], n: 4 }); });
SIDEFLAG("sc", [1330, 900], T1 - 0.02, T2 - 0.01); SIDEFLAG("gb", [1960, 690], T1 - 0.02, T2 - 0.01);
wstampL("THE WAIT", 1650, 1060, T1 + 0.2, T2 - 0.1, null, 40);
// ---------- CUT 2 (Chickamauga layer): THE GAP: a red box pulls out of the line at Brotherton, a blue column drives through the hole ----------
const LCH = layer("chicka"); tl.set(LM, { autoAlpha: 0 }, T2 - 0.01); tl.set(LCH, { autoAlpha: 1 }, T2 - 0.01); tl.set(LCH, { autoAlpha: 0 }, T3 - 0.01);
cut(T2);
[[1300, 600, "n0"], [1299, 650, "n1"], [1293, 780, "n2"], [1290, 830, "n3"]].forEach(([x, y, id]) => UNITF(id, "british", [x, y], "infantry", { ech: "X", t: T2 - 0.02, until: T3 - 0.01 }));
UNITF("ng", "british", [1296, 718], "infantry", { ech: "XX", t: T2 - 0.02, until: T3 - 0.01 });   // the division that is ordered out of the line
B.move("ng", T2 + 0.15, Math.max(0.8, T_MIST - T2 - 0.3), 1236, 655);   // "a gap that opened by mistake": it marches off north-west, the hole stays
tl.to(B.units.ng.el, { autoAlpha: 0, duration: 0.4 }, T_MIST + 0.1);
const GAPC = [[1460, 712], [1520, 716], [1580, 720]];
GAPC.forEach((p, i) => { UNITF("g" + i, "allies", p, "infantry", { ech: i === 0 ? "XX" : "X", t: T2 - 0.02, until: T3 - 0.01 });
  march("g" + i, [p, [1360 + 60 * i, 716], [1205 + 55 * i, 718]], T_MIST - 0.25 + 0.08 * i, T3 - T_MIST - 0.2, { dustSize: 34, dustOp: 0.4 }); });
BW.hit("n1", T_MIST + 0.7, { from: [1300, 718], at: [1299, 650], loss: 0.1 }); BW.hit("n2", T_MIST + 0.8, { from: [1300, 718], at: [1293, 780], loss: 0.1 });
SIDEFLAG("sc", [1600, 660], T2 - 0.02, T3 - 0.01); SIDEFLAG("gb", [1210, 560], T2 - 0.02, T3 - 0.01);
wstampL("THE GAP", 1300, 890, T2 + 0.2, T3 - 0.1, null, 40);
// ---------- CUT 3 (Wilderness layer): THE HIDDEN ROAD: along the unfinished railroad, then north into the red flank, which rolls up ----------
const LW = layer("wilderness"); tl.set(LW, { autoAlpha: 1 }, T3 - 0.01);
cut(T3);
const RRW = [[965, 1199], [1391, 1079], [1636, 1009], [1707, 990]];   // the Wilderness unfinished railroad (places.py W_RR_UNF, wilderness px)
TRACE(RRW, T3 + 0.15, T_ROLL + 0.8, 4, 1.0);
const RF = [[1505, 945], [1590, 858], [1680, 762]];   // the Union flank along the Orange Plank Road, facing west
RF.forEach((p, i) => UNITF("f" + i, "british", p, "infantry", { ech: i === 0 ? "XX" : "X", t: T3 - 0.02, until: T4 - 0.3 }));
const HB = [[1150, 1148], [1060, 1173], [970, 1198]], HE = [[1600, 1020], [1500, 1050], [1400, 1077]], HN = [[1612, 925], [1525, 990], [1440, 1010]];
HB.forEach((p, i) => { UNITF("e" + i, "allies", p, "infantry", { ech: i === 0 ? "XX" : "X", t: T3 - 0.02, until: T4 - 0.3 });
  march("e" + i, [p, HE[i]], T3 + 0.2 + 0.06 * i, T_ROLL - T3 - 0.2, { dustSize: 34, dustOp: 0.35 });
  march("e" + i, [HE[i], HN[i]], T_ROLL + 0.05 + 0.06 * i, 1.0, { trail: false, dustSize: 34, dustOp: 0.35 }); });
RF.forEach((p, i) => { BW.hit("f" + i, T_ROLL + 0.9 + 0.45 * i, { from: [p[0] + 40, p[1] + 80], at: p, loss: 0.1 }); BW.rout("f" + i, T_ROLL + 1.35 + 0.45 * i, { dir: [0.55, -0.85], n: 4 }); });
SIDEFLAG("sc", [900, 1120], T3 - 0.02, T4 - 0.3); SIDEFLAG("gb", [1790, 690], T3 - 0.02, T4 - 0.3);
wstampL("THE WILDERNESS", 1240, 1290, T3 + 0.2, T4 - 0.1, null, 34);   // coordinator: 1c, a spoken word ("in the Wilderness")
// ---------------------------------------------------------------------------------------------------------------------------------
// the title: the Wilderness shot dims, JAMES LONGSTREET / THREE GREATEST TACTICAL MOVES
// ---------------------------------------------------------------------------------------------------------------------------------
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, T4);
SFX("hit", T_JLS + 0.1);
tl.to([...document.getElementById("pins").children, ...[...OVL.children].filter((e) => !["defs", "style"].includes(e.tagName.toLowerCase()))], { autoAlpha: 0, duration: 0.4 }, T_JLS - 0.3);   // no units / flags under the letters
BW.goldTitle("JAMES LONGSTREET", T_JLS - 0.15, END + 5, { y: 470, w: 1420, tGrow: T_JLS + 0.4, sub: ["THREE GREATEST TACTICAL MOVES", T_MOVES] });
// THE ARMIES: steps out for the name slam and the title (one big thing at a time)
BW.legend(0, T_JL - 0.15, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "the bigger army", color: "#bc2528" }]);
BW.legend(TG1 + 0.4, T4 - 0.3, [{ name: "Confederates", sub: "Longstreet's men", color: "#2c57b7" }, { name: "Union", sub: "the bigger army", color: "#bc2528" }]);
BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);
}
