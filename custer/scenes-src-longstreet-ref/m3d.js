// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M3D (m3-5, m3-6), Longstreet #22, MOVE 3 THE HIDDEN ROAD: Longstreet shot by his own men, the 4 PM attack on the Brock Road, the result.
// Style W borrow look (LOCK v2 = r22), content only. Build (from longstreet/): python3 kit/build_scene.py m3d wilderness m3-5 m3-6 --borrow
// Map `wilderness` (z14, ~7.5 m per map px). Map px: Longstreet wounded 1681,766 (on the Plank Road); Brock / Plank junction 1739,722; Jackson
//   wounded 2429,570 (ON this map, ~770 px = 3.6 miles east along the Plank Road: GEO.json NPS points, spoken "about four miles").
// Frame 0 = m3c's last frame: the red line re-formed on the Brock Road (Hancock's banner), the blue line west of it, Sorrel's four boxes south
//   of the road, Longstreet's HQ box + banner south-west, the watch at 11 AM.
// FACT_NOTES / FACTCHECK_C: around midday Longstreet riding forward on the Plank Road with Gen. Micah Jenkins was shot by his own men (Mahone's
//   brigade) in the smoke; bullet through the throat into the right shoulder; Jenkins killed; same road as Jackson's wounding (2 May 1863),
//   3.6 miles apart; ~4:15 PM Lee's attack on the Brock Road line failed; brush fires burned the log breastworks (confirmed, visual only);
//   losses Union ~17,600, Confederate ~11,000; back in October 1864 writing with his left hand; at Appomattox.
// Beats (spoken words):
//   m3-5 "Longstreet rode forward on the Plank Road": his HQ box rides east up the road (the boxes beside it make room); "General Micah
//   Jenkins": a small blue rider box with the tag JENKINS beside him (no portrait: a tag, not a banner). "men from his own side": two
//   boxes (Mahone's) in the woods south of the road turn to the road; "opened fire": ONE ragged volley aimed at the riders (the friendly-fire beat),
//   Longstreet's box is hit, his banner shakes. "through Longstreet's throat": stamp WOUNDED (sub THROAT AND SHOULDER on "into his shoulder"), his banner dips. "Jenkins was
//   killed": Jenkins's box is wiped out (tag fades). "on the same road, about four miles": the camera pulls back east, an ink trace runs east
//   along the Plank Road to Jackson's site; "Stonewall Jackson": label JACKSON · MAY 1863 + a small ink cross. "Without Longstreet": back
//   in, his banner and box leave; "lost its push": the blue boxes dim. "At four o'clock": the watch 4 PM; "Lee struck the Brock Road line":
//   Lee's banner, the blue boxes attack the red line, a red volley; "was thrown back": two blue boxes rout, the others fall back; "brush fires
//   burned": fire glows along the breastworks (ink trace on "along the breastworks").
//   m3-6 (wide): the ledger THE WILDERNESS (each part on its words); the method card, line 3 on "Find the hidden road"; (archive insert from
//   "Longstreet survived" to "left hand": simple map underneath); "in October": plaque OCTOBER 1864; "he was with Lee": Longstreet's banner back; "at Appomattox": plaque APRIL 1865.
{
const P5 = "m3-5", P6 = "m3-6";
const T_RODE = at(P5, "Longstreet rode forward"), T_JEN = at(P5, "General Micah Jenkins"), T_SMOKE = at(P5, "In the smoke"), T_OWN = at(P5, "men from his own side"),
  T_FIRE = at(P5, "opened fire"), T_BULLET = at(P5, "A bullet went through"), T_THROAT = at(P5, "through Longstreet's throat"), T_SHOULDER = at(P5, "into his shoulder"),
  T_JK = at(P5, "Jenkins was killed"), T_SAME = at(P5, "on the same road"), T_4MI = at(P5, "about four miles"), T_SJ = at(P5, "Stonewall Jackson"),
  T_YEAR = at(P5, "one year earlier"), T_WITHOUT = at(P5, "Without Longstreet"), T_PUSH = at(P5, "the attack lost its push"), T_FOUR = at(P5, "At four o'clock"),
  T_STRUCK = at(P5, "Lee struck the Brock Road line"), T_THROWN = at(P5, "was thrown back"), T_FIRES = at(P5, "brush fires burned"), T_BW = at(P5, "along the breastworks");
const T_COST = at(P6, "The Wilderness cost"), T_17 = at(P6, "seventeen thousand six hundred"), T_US = at(P6, "Union soldiers"), T_11 = at(P6, "eleven thousand"),
  T_CS = at(P6, "Confederates"), T_THIRD = at(P6, "That was the third part"), T_METH = at(P6, "Longstreet's method"), T_FIND = at(P6, "Find the hidden road"),
  T_SURV = at(P6, "Longstreet survived"), T_OCT = at(P6, "in October"), T_LEFT = at(P6, "writing with his left hand"), T_WITH = at(P6, "he was with Lee"),
  T_APPO = at(P6, "at Appomattox");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "morning", lightK: 0.12 });
camera([[0, 1714, 770, 2.58], [T_RODE + 0.2, 1682, 778, 3.05, "power2.inOut"], [T_FIRE, 1680, 774, 3.15], [T_JK + 0.4, 1684, 772, 3.15],
  [T_SAME + 0.2, 1700, 760, 2.9], [T_4MI + 1.4, 2050, 690, 1.55, "power2.inOut"], [T_YEAR + 0.6, 2046, 690, 1.56], [T_WITHOUT + 1.2, 1724, 742, 2.55, "power2.inOut"],
  [T_FIRES, 1730, 728, 2.62], [T_COST + 1.0, 1700, 790, 1.75, "power2.inOut"], [END, 1698, 792, 1.72]]);
// the watch continues from m3c (11 AM), on screen at frame 0
BW.time(0, { hands: "11:00", header: "6 MAY 1864" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (id, t, k = 1.22) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const PR = (() => { const P0 = GD.bake.roads.find((r) => r.id === "plank").paths[0], i0 = P0.findIndex((q) => q[0] > 1395 && q[1] < 1040), out = [];
  for (let i = i0; i < P0.length; i++) if (!out.length || P0[i][0] > out[out.length - 1][0] + 0.5) out.push(P0[i]); return out; })();
const ON = (L, x) => { for (let i = 1; i < L.length; i++) if (L[i][0] >= x) { const a = L[i - 1], b = L[i], k = (x - a[0]) / (b[0] - a[0]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } return L[L.length - 1]; };
const R = (x) => ON(PR, x), NV = [0.678, 0.735], LP = (x, k) => { const p = R(x); return [p[0] + NV[0] * k, p[1] + NV[1] * k]; };
const RSEG = (x0, x1, k = 0) => [R(x0), ...PR.filter((q) => q[0] > x0 && q[0] < x1), R(x1)].map((p) => [p[0] + NV[0] * k, p[1] + NV[1] * k]);
const BRK = (() => { const BR = GD.bake.roads.find((r) => r.id === "brock").paths[0], i0 = BR.findIndex((q) => q[0] < 1900 && q[1] < 910 && q[1] > 600), seg = [];
  for (let i = i0; i < BR.length && BR[i][1] > 560 && BR[i][0] < 1900; i++) seg.push(BR[i]); return seg; })();
// VOLLEY FRONT (critic A on the pilot: our smoke read 4-5x r22's size): every volley runs along the WHOLE front of the boxes that fire it,
//   from where they stand at the shot time: the line joins their muzzle edges (the side facing `foe`, ~22 screen px ahead of the box
//   centres) and runs out to the outer box edges (26 screen px); r22 density = 28 shots per ~320 screen px (8 min for one box); the span keeps
//   ~50 shots/s so the flashes stay <= 2 frames apart (flash-sync gate). Content only (positions, times, counts).
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(33, Math.round(28 * L * s / 320))), span = n >= 26 ? 0.55 : Math.max(0.2, n / 50);
  BW.musketVolley(pts, t0, span, n, o); };
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m3c ends)
const RB = { r1: [1746, 650], r2: [1741, 692], r5: [1752, 736], r6: [1772, 780] };
Object.entries(RB).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
["r1", "r2"].forEach((id) => gsap.set(B.units[id].el.querySelector(".blk"), { filter: "brightness(.92) saturate(.9)" }));
BANNER("hancock", "Winfield Hancock", "gb", "r2", 0, { side: "ne" });
const BL = { f1: LP(1680, -22), f2: LP(1680, -62), k1: LP(1680, 22), k2: LP(1680, 62) };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const SB = { s1: [1764, 830], s2: [1740, 842], s3: [1712, 852], s4: [1684, 860] };
Object.entries(SB).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "X" }));
UNIT("ls", "allies", [1612, 884], "cavalry", { ech: "" });
const LSB = BANNER("longstreet", "James Longstreet", "sc", "ls", 0, { side: "sw", until: T_WITHOUT + 0.8 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "Longstreet rode forward on the Plank Road to finish it": the boxes beside the road make room; his HQ box rides east up the road
march("f1", [BL.f1, LP(1684, -36)], T_RODE, 1.0, { trail: false, dust: false });
march("k1", [BL.k1, LP(1684, 36)], T_RODE, 1.0, { trail: false, dust: false });
march("s4", [SB.s4, [1752, 826]], T_RODE + 0.3, 1.4, { trail: false, dust: false });   // Mahone's men: k2 + s4 in the woods just south of the road
march("s1", [SB.s1, [1780, 846]], T_RODE + 0.3, 1.2, { trail: false, dust: false });
march("s2", [SB.s2, [1748, 856]], T_RODE + 0.3, 1.2, { trail: false, dust: false });
const LS1 = LP(1666, 0), JK1 = LP(1652, -14);
march("ls", [[1612, 884], LP(1618, 12), ...RSEG(1628, 1660, 4), LS1], T_RODE + 0.1, T_SMOKE - T_RODE + 0.4, { trail: false, dustOp: 0.4 });
UNIT("jk", "allies", LP(1612, -14), "cavalry", { ech: "", t: T_JEN - 0.05, name: "JENKINS", nameAt: T_JEN + 0.15 });
march("jk", [LP(1612, -14), ...RSEG(1620, 1646, -14), JK1], T_JEN + 0.3, T_SMOKE - T_JEN + 0.2, { trail: false, dustOp: 0.4 });
// "In the smoke, men from his own side opened fire": Mahone's boxes face the road; ONE ragged volley at the riders
["k2", "s4"].forEach((id, i) => PULSE(id, T_OWN + 0.1 + i * 0.1, 1.18));
const AIMR = (x, y) => [LS1[0] - 4 + (x - 1730) * 0.12, LS1[1] - 4];   // into the road at the riders (deliberate aim: the friendly-fire beat)
VFRONT([BL.k2, [1752, 826]], LS1, T_FIRE + 0.05, { seed: 97, aim: AIMR, shake: ["ls", "jk"] });   // Mahone's k2 + s4 (s4 halted since T_RODE + 1.7), the deliberate aim kept
BW.hit("ls", T_FIRE + 0.4, { from: [1730, 808], at: LS1, loss: 0.08, marks: 1, until: T_WITHOUT + 1 });
[0, 1, 2].forEach((i) => tl.fromTo(LSB, { x: 0 }, { x: i % 2 ? -5 : 5, duration: 0.06, yoyo: true, repeat: 1, ease: "none", immediateRender: false }, T_FIRE + 0.4 + i * 0.13));
// "A bullet went through Longstreet's throat and into his shoulder": the banner dips; critic B13: the script's WOUNDED stamp (cream on dark,
//   like the hook's THREE) on "through Longstreet's throat", the small THROAT AND SHOULDER tag as its subline (on screen from its words on)
BW.dip(LSB, T_THROAT + 0.05);
{ const st = scr0(stampHTML("WOUNDED", "#f0e6c8", 64, -6, "THROAT AND SHOULDER"), "left:0;right:0;top:250px;display:flex;justify-content:center;");
  const sb = st.firstElementChild.lastElementChild; gsap.set(sb, { autoAlpha: 0 }); tl.to(sb, { autoAlpha: 1, duration: 0.3 }, T_SHOULDER + 0.1);
  slam(st, T_THROAT + 0.05, { from: 2.2, shake: 3, until: T_JK + 1.4 }); }
// "Jenkins was killed": his box is wiped out (tag fades)
BW.wipe("jk", T_JK + 0.1, { from: [1730, 808], at: JK1, marks: 2, until: T_WITHOUT + 1 });
// "on the same road, about four miles from where Stonewall Jackson had been shot by his own men one year earlier": the camera pulls back east,
//   an ink trace east along the Plank Road from Longstreet's spot to Jackson's (both on this map)
const JW = PLACE("jackson_wounded");
crosses([[LS1[0] + 2, LS1[1] + 14]], T_SAME + 0.1, T_YEAR + 2.0, 3.0);
inkTrace([...RSEG(1681, 2420), JW], T_4MI + 0.1, T_YEAR + 1.6, 4.0).setAttribute("stroke", "#efe3c8");
PLACE_LABEL("about 4 miles", R(2060), T_4MI + 0.5, { dy: -44, size: 26, rot: -8 });
PLACE_LABEL("Jackson &middot; May 1863", JW, T_SJ + 0.1, { dy: -48, size: 28 });
crosses([[JW[0], JW[1] + 10]], T_SJ + 0.15, T_YEAR + 2.0, 3.0);
// "Without Longstreet, the attack lost its push": his box is carried off; the blue boxes dim
tl.to(B.units.ls.el, { autoAlpha: 0, duration: 0.7 }, T_WITHOUT + 0.4);
const BIDS = ["f1", "f2", "k1", "k2", "s1", "s2", "s3", "s4"];
BIDS.forEach((id) => tl.fromTo(B.units[id].el.querySelector(".blk"), { filter: "brightness(1) saturate(1)" }, { filter: "brightness(.78) saturate(.7)", duration: 0.6, immediateRender: false }, T_PUSH + 0.1));
tl.to(["s1", "s2", "s3", "s4"].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.8, stagger: 0.1 }, T_FOUR - 0.6);   // the flank force pulled back (clean frame for 4 PM)
// "At four o'clock, Lee struck the Brock Road line and was thrown back, as brush fires burned along the breastworks"
BW.time(T_FOUR + 0.05, { hands: "16:00", header: "6 MAY 1864" }); SFX("tick", T_FOUR + 0.15);
BIDS.slice(0, 4).forEach((id) => tl.fromTo(B.units[id].el.querySelector(".blk"), { filter: "brightness(.78) saturate(.7)" }, { filter: "brightness(1) saturate(1)", duration: 0.4, immediateRender: false }, T_FOUR + 0.2));
const LEEB = BANNER("lee", "Robert E. Lee", "sc", "f2", T_STRUCK + 0.05, { side: "nw", until: T_COST - 0.2 });
const AT = { f2: [1712, 664], f1: [1708, 704], k1: [1720, 748], k2: [1738, 794] }, AF = { f1: LP(1684, -36), f2: BL.f2, k1: LP(1684, 36), k2: BL.k2 };
["f2", "f1", "k1", "k2"].forEach((id, i) => march(id, [AF[id], AT[id]], T_STRUCK + 0.2 + i * 0.08, 1.4, { trail: false, dustOp: 0.45 }));
VFRONT(["r1", "r2", "r5", "r6"].map((id) => RB[id]), [1700, 720], T_STRUCK + 1.5, { seed: 113, shake: ["f1", "f2", "k1", "k2"] });   // the whole Brock Road line r1-r6 (static) fires into the attack
["f2", "f1", "k1", "k2"].forEach((id, i) => BW.hit(id, T_STRUCK + 1.8 + i * 0.1, { from: [1748, 716], at: AT[id], loss: 0.1, marks: 2, until: T_COST + 2 }));
BW.rout("f1", T_THROWN + 0.05, { dir: [-0.8, 0.6], n: 4 });
BW.rout("k1", T_THROWN + 0.2, { dir: [-0.8, 0.6], n: 4 });
march("f2", [AT.f2, BL.f2], T_THROWN + 0.1, 1.6, { trail: false, dust: false });
march("k2", [AT.k2, BL.k2], T_THROWN + 0.2, 1.6, { trail: false, dust: false });
// "brush fires burned along the breastworks": fire glows along the log works in front of the red line (visual only, no new sound)
const BWK = BRK.filter((q) => q[1] > 620 && q[1] < 800).map((q) => [q[0] - 10, q[1]]);
[[1736, 642], [1730, 684], [1734, 716], [1746, 758], [1762, 796]].forEach((p, i) => fireGlowS(p[0], p[1], 26 + (i % 2) * 6, T_FIRES + 0.05 + i * 0.25, T_THIRD));
[[1734, 664], [1738, 738], [1754, 778]].forEach((p, i) => bonfire(p[0], p[1], T_FIRES + 0.3 + i * 0.3, T_THIRD, 14));
inkTrace(BWK, T_BW + 0.05, T_BW + 3.0, 3.4);
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-6: the ledger (THE ARMIES steps out), each part on its words
BW.O.ledger.show(T_COST - 0.05, { title: "THE WILDERNESS", sub: "killed, wounded and missing" });
BW.rowParts("red", [["about 17,600", T_17 + 0.05], [" Union", T_US + 0.05]]);
BW.rowParts("blue", [["about 11,000", T_11 + 0.05], [" Confederates", T_CS + 0.05]]);
BW.O.ledger.hide(T_THIRD - 0.2);
// the method card, line 3 on "Find the hidden road" (ends where the archive insert begins)
GG.METHOD = ["WAIT FOR THE MISTAKE", "HIT ONE POINT", "FIND THE HIDDEN ROAD"]; GG.METHOD_TITLE = "THE LONGSTREET METHOD";
const MC = GG.method(3, T_THIRD + 0.3, T_SURV - 0.1, [T_THIRD + 0.6, T_THIRD + 0.8, T_FIND + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "210px";
// "He came back in October" (under the archive insert): the plaque; "he was with Lee at the very end": Longstreet's banner back on his line
BW.date("OCTOBER 1864", T_OCT + 0.05, undefined, true, { month: "1864", day: "October", note: "x" });
BANNER("longstreet", "James Longstreet", "sc", "f2", T_WITH + 0.05, { side: "nw" });
// critic B15: "at Appomattox": the plaque APRIL 1865 (year and month only)
BW.date("APRIL 1865", T_APPO + 0.1, undefined, true, { month: "1865", day: "April", note: "x" }); SFX("tick", T_APPO + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
const ARMIES = [{ name: "Confederates", sub: "Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "Hancock's II Corps", color: "#bc2528" }];
BW.legend(0, T_COST - 0.2, ARMIES);
BW.legend(T_WITH + 0.2, END + 1, ARMIES);
// BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.9, wind: [-34, -16] }) });
if (GD.var.audit) LABEL_AUDIT([2, 10, 20, 30, 40, 50], { show: true });
}
