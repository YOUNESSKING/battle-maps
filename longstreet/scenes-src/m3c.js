// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
// flash-sync camera holds: every volley start is recorded (_VT) and camera(_camH(keys)) holds the camera still from 0.13 s before it to 0.03 s after
// (the frames before a ripple-first shot must not light new warm px near it: a moving camera shifts the red boxes' pink X).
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
// M3C (m3-3, m3-4), Longstreet #22, MOVE 3 THE HIDDEN ROAD: the unfinished railroad and the flank attack, 6 May 1864 (10-11 AM).
// Style W borrow look (LOCK v2 = r22), content only. Build (from longstreet/): python3 kit/build_scene.py m3c wilderness m3-3 m3-4 --borrow
// Map `wilderness` (z14). Map px: Tapp farm 1595,855; Brock / Plank junction 1739,722; the unfinished railroad (baked GD.bake.rails "unfinished",
//   a pale graded bank) 1391,1079 -> 1636,1009 -> 1738,986 -> 1868,1034 -> 1960,1080, SOUTH of the Plank Road; the Brock Road runs N-S through the
//   junction (x ~1740-1750 north of it) and south-east (1779,803 -> 1831,861 -> 1885,908).
// Frame 0 = m3b2's last frame: the blue line (Field north / Kershaw south) facing the red line on the road east of Tapp's (pressed west to 1669), Longstreet at
//   his HQ box south of the road, Hancock's banner on the red line, the watch at 6 AM.
// FACT_NOTES / FACTCHECK_C: ~10 AM Lee's engineer (M.L. Smith) reported the unfinished railroad bed south of the road, past the Union left;
//   Sorrel led several brigades along it; ~11 AM they struck Hancock's left flank; the line folded left to right back to the Brock Road (~1 mile);
//   "rolled me up like a wet blanket": postwar, as Longstreet recalled Hancock's words (card kicker AS LONGSTREET TOLD IT, spoken).
// Beats (spoken words):
//   m3-3 "Around ten": the watch 10 AM. "something hidden by the trees": the blue line pulses (waiting), the ink trace starts growing east along
//   the grade; "unfinished railroad bed": its label. "past the end of the Union line": the trace reaches past the red line, focus light on the
//   open red left flank (r4 / r3 pulse). "Instead of attacking head-on again": m3b2's choice comes back ~2 s, B lights blue; the blue line
//   pulses. "Moxley Sorrel": a blue box with the tag SORREL; "with several brigades": three more boxes, down to the bed; "along that railroad
//   cut": east along it in three legs, the camera drifting with the head; "out of sight": they dim (hidden in the cut).
//   m3-4 "At about eleven": the watch 11 AM. "they burst out of the woods": full colour, they turn north into the red flank, a volley (auto-aim).
//   "folded up from left to right": the southern red box is hit and routed, then the next (south -> north); the blue line advances; FORM 1
//   blue hatching on the ground taken. "fell back about a mile": the last red boxes fall back east; "the Brock Road": ink trace + label, two
//   rallied red boxes on it. "Hancock said": the quote card (kicker HANCOCK, AS LONGSTREET TOLD IT; THE ARMIES steps out).
{
const P3 = "m3-3", P4 = "m3-4";
const T_NOT = at(P3, "stopping Hancock was not enough"), T_TEN = at(P3, "Around ten"), T_ENG = at(P3, "Lee's engineers reported"), T_HID = at(P3, "something hidden by the trees"),
  T_UNF = at(P3, "unfinished railroad bed"), T_SOUTH = at(P3, "running just south of the road"), T_PAST = at(P3, "past the end of the Union line"),
  T_INST = at(P3, "Instead of attacking head-on again"), T_SENT = at(P3, "Longstreet sent his chief of staff"), T_SOR = at(P3, "Moxley Sorrel"),
  T_SEV = at(P3, "with several brigades"), T_ALONG = at(P3, "along that railroad cut"), T_OOS = at(P3, "out of sight");
const T_ELEV = at(P4, "At about eleven"), T_BURST = at(P4, "they burst out of the woods"), T_LF = at(P4, "Hancock's left flank"), T_FOLD = at(P4, "The Union line folded up"),
  T_LR = at(P4, "from left to right"), T_FELL = at(P4, "fell back about a mile"), T_BROCK = at(P4, "the Brock Road"), T_YEARS = at(P4, "Years later"),
  T_TOLD = at(P4, "as Longstreet told it"), T_HS = at(P4, "Hancock said"), T_ROLL = at(P4, "rolled up like a wet blanket");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "morning", lightK: 0.22 });
// critic A3 / B5: no static stretch: the camera drifts along the grade to the open flank, then follows the head of Sorrel's column east
// R2 (round 3): 0 .. T_PAST + 1 is one slow continuous drift (no hold between keys: linear inner segments), down from the road front to the grade
const _CK = [[0, 1644, 810, 2.74], [T_TEN, 1646, 822, 2.68, "sine.in"], [T_HID, 1648, 838, 2.54, "none"], [T_UNF + 0.2, 1651, 860, 2.38, "none"],
  [T_SOUTH, 1662, 868, 2.33, "none"], [T_PAST + 1.0, 1680, 872, 2.36, "sine.out"],
  [T_INST + 2.3, 1666, 884, 2.32, "sine.inOut"], [T_SEV + 0.3, 1652, 892, 2.3, "sine.inOut"], [T_ALONG + 1.8, 1676, 888, 2.32, "sine.inOut"],
  [T_BURST - 0.1, 1700, 862, 2.4, "sine.inOut"], [T_BURST + 0.6, 1704, 846, 2.45, "sine.inOut"], [T_FELL, 1718, 776, 2.55, "power2.inOut"], [T_ROLL, 1716, 772, 2.56], [END, 1714, 770, 2.58]];
camera([_CK[0]]);   // the start view now; the keyed moves (with the volley holds) are added at the end, after every volley is known
// the watch continues from m3b (6 AM), on screen at frame 0
BW.time(0, { hands: "06:00", header: "6 MAY 1864" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (id, t, k = 1.22) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const PR = (() => { const P0 = GD.bake.roads.find((r) => r.id === "plank").paths[0], i0 = P0.findIndex((q) => q[0] > 1395 && q[1] < 1040), out = [];
  for (let i = i0; i < P0.length; i++) if (!out.length || P0[i][0] > out[out.length - 1][0] + 0.5) out.push(P0[i]); return out; })();
const ON = (L, x) => { for (let i = 1; i < L.length; i++) if (L[i][0] >= x) { const a = L[i - 1], b = L[i], k = (x - a[0]) / (b[0] - a[0]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } return L[L.length - 1]; };
const R = (x) => ON(PR, x), NV = [0.678, 0.735], LP = (x, k) => { const p = R(x); return [p[0] + NV[0] * k, p[1] + NV[1] * k]; };
const RAIL = GD.bake.rails.find((r) => r.id === "unfinished").path.slice().sort((a, b) => a[0] - b[0]), RL = (x) => ON(RAIL, x);
const HIDE = "brightness(.62) saturate(.55) opacity(.6)", FULL = "brightness(1) saturate(1) opacity(1)";
// VOLLEY FRONT (critic A on the pilot: our smoke read 4-5x r22's size): every volley runs along the WHOLE front of the boxes that fire it,
//   from where they stand at the shot time: the line joins their muzzle edges (the side facing `foe`, ~22 screen px ahead of the box
//   centres) and runs out to the outer box edges (26 screen px); density 19 shots per ~320 screen px (critic A6: a third under r22's 28; 6 min); the span keeps
//   ~50 shots/s so the flashes stay <= 2 frames apart (flash-sync gate). Content only (positions, times, counts).
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(6, Math.min(22, Math.round(19 * L * s / 320))), span = n >= 26 ? 0.55 : Math.max(0.2, n / 50);
  BW.musketVolley(pts, t0, span, n, o); };
const MID = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m3b ends)
const RA = [-45, -15, 15, 45], RIDS = ["r1", "r2", "r3", "r4"], RP = (i) => LP(1669, RA[i]);   // m3b2 pressed the red line west to 1669
RIDS.forEach((id, i) => { UNIT(id, "british", RP(i), "infantry", { ech: "XX" }); gsap.set(B.units[id].el.querySelector(".blk"), { filter: "brightness(.92) saturate(.9)" }); });
const HBN = BANNER("hancock", "Winfield Hancock", "gb", "r2", 0, { side: "ne" });
const BL = { f1: LP(1640, -22), f2: LP(1630, -62), k1: LP(1630, 22), k2: LP(1630, 62) };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
UNIT("ls", "allies", [1574, 930], "cavalry", { ech: "" });
BANNER("longstreet", "James Longstreet", "sc", "ls", 0, { side: "sw" });
// "Around ten, Lee's engineers reported something hidden by the trees"
BW.time(T_TEN + 0.05, { hands: "10:00", header: "6 MAY 1864" }); SFX("tick", T_TEN + 0.15);
["f2", "f1", "k1", "k2"].forEach((id, i) => PULSE(id, T_HID + 0.1 + i * 0.08, 1.15));
// R2 (round 3): the Union line shifts on "Around ten" (a short step west, pressing the blue line) and dresses back on "running just south"
RIDS.forEach((id, i) => { const p = RP(i), q = [p[0] - 8, p[1] - 3];
  march(id, [p, q], T_TEN + 0.4 + i * 0.12, 1.4, { trail: false, dustOp: 0.25 }); march(id, [q, p], T_SOUTH + 0.1 + (3 - i) * 0.12, 1.3, { trail: false, dustOp: 0.2 }); });
// "an unfinished railroad bed, running just south of the road": the bed glows + label; "past the end of the Union line": the open flank
//   critic A3 / B5: the trace starts growing east along the grade on "something hidden" (before its label), reaches past the end of the red line
//   on "past the end of the Union line" and stays until the reveal (the grade is the subject of the paragraph)
{ const TR = inkTrace(RAIL.filter((q) => q[0] > 1380 && q[0] < 1970), T_HID + 0.1, T_HID + 3.5, 3.4), L = TR.getTotalLength();
  TR.setAttribute("stroke", "#efe3c8"); tl.getTweensOf(TR).forEach((tw) => tw.kill());
  tl.to(TR, { opacity: 0.7, duration: 0.3 }, T_HID + 0.1);
  tl.fromTo(TR, { attr: { "stroke-dashoffset": L } }, { attr: { "stroke-dashoffset": L * 0.5 }, duration: T_UNF - T_HID, ease: "sine.inOut", immediateRender: false }, T_HID + 0.1);
  tl.to(TR, { attr: { "stroke-dashoffset": 0 }, duration: T_PAST - T_UNF + 0.4, ease: "sine.inOut" }, T_UNF + 0.1);
  tl.to(TR, { opacity: 1, duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, T_SOUTH);   // R2: a pulse on "running just south of the road"
  tl.to(TR, { opacity: 0, duration: 0.8 }, T_INST + 0.4); }
PLACE_LABEL("Unfinished railroad", RL(1540), T_UNF + 0.15, { dx: 0, dy: 22, size: 26, rot: -16 });
focus([1738, 872], 70, T_PAST - 0.05, T_INST + 0.6);   // the open red left flank, between the end of the line and the grade
["r4", "r3"].forEach((id, i) => PULSE(id, T_PAST + 0.2 + i * 0.12, 1.15));
// "Instead of attacking head-on again": m3b2's choice comes back for ~2 s and B (FIND ANOTHER WAY AROUND) lights blue (the kit's decide reveal)
BW.O.engage.decide({ sub: "THE WILDERNESS · 6 MAY 1864", a: "KEEP ATTACKING UP THE ROAD", b: "FIND ANOTHER WAY AROUND", real: 1, t: T_INST - 0.05, instant: true,
  tReveal: T_INST + 0.25, until: T_INST + 2.2, dim: 0.55 });
{ const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DM = [...BW.O.root.querySelectorAll(".dim")].pop();
  tl.set(DC.querySelector(".cm"), { autoAlpha: 0 }, T_INST - 0.05);   // no comments line / ticks on the reveal
  tl.fromTo(DC, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_INST - 0.05);
  tl.fromTo(DM, { autoAlpha: 0 }, { autoAlpha: 0.55, duration: 0.3, immediateRender: false }, T_INST - 0.05); }
SFX("tick", T_INST + 0.3);
// "Instead of attacking head-on again": the frontal line holds (pulse)
["f1", "k1"].forEach((id, i) => PULSE(id, T_INST + 0.1 + i * 0.1, 1.15));
// "Moxley Sorrel, with several brigades along that railroad cut, out of sight": four boxes south of the road, down to the bed, east along it
const S0 = { s1: [1650, 940], s2: [1624, 948], s3: [1598, 956], s4: [1572, 964] }, SE = { s1: RL(1772), s2: RL(1742), s3: RL(1712), s4: RL(1682) };   // S0: already a column, head east (no crossing on the way down)
const SIDS = ["s1", "s2", "s3", "s4"];
SIDS.forEach((id, i) => UNIT(id, "allies", S0[id], "infantry", { ech: "X", t: i === 0 ? T_SOR + 0.05 : T_SEV + 0.05 + (i - 1) * 0.12, name: i === 0 ? "SORREL" : "", nameAt: T_SOR + 0.15 }));
// critic A3 / B5: down to the bed on "with several brigades", then east along it in three legs (a column, each box to its own point on the bed)
const BED = (xa, xb) => [RL(xa), ...RAIL.filter((q) => q[0] > xa + 4 && q[0] < xb - 4), RL(xb)];
const LEG = [T_ALONG + 0.05, T_ALONG + 1.35, T_ALONG + 2.65], LEGD = Math.min(1.15, (T_BURST - 0.15 - LEG[2]) - 0.36);
SIDS.forEach((id, i) => { const x0 = 1640 - i * 28, xe = SE[id][0], X = [x0, x0 + (xe - x0) / 3, x0 + (xe - x0) * 2 / 3, xe];
  march(id, [S0[id], RL(x0)], Math.max(T_SEV + 0.35, (i === 0 ? T_SOR : T_SEV) + 0.4) + i * 0.1, Math.min(1.1, T_ALONG - T_SEV - 0.6), { trail: false, dustOp: 0.25 });
  [0, 1, 2].forEach((k) => march(id, BED(X[k], X[k + 1]), LEG[k] + i * 0.12, LEGD, { trail: false, dustOp: 0.25 }));
  tl.fromTo(B.units[id].el.querySelector(".blk"), { filter: FULL }, { filter: HIDE, duration: 0.6, immediateRender: false }, T_OOS + 0.05); });
tl.to(B.units.s1.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_OOS + 0.5);
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-4 "At about eleven, they burst out of the woods into Hancock's left flank"
BW.time(T_ELEV + 0.05, { hands: "11:00", header: "6 MAY 1864" }); SFX("tick", T_ELEV + 0.15);
const SA = { s1: [1774, 852], s2: [1748, 866], s3: [1720, 876], s4: [1692, 884] };
SIDS.forEach((id, i) => { tl.fromTo(B.units[id].el.querySelector(".blk"), { filter: HIDE }, { filter: FULL, duration: 0.3, immediateRender: false }, T_BURST);
  march(id, [SE[id], SA[id]], T_BURST + 0.05 + i * 0.06, 1.3, { trail: false, dustOp: 0.45 }); });
const T_V1 = Math.max(T_LF + 0.1, T_FOLD - 0.45);   // critic B12: in the pause after "...left flank." (not on "FLANK")
VFRONT(SIDS.map((id) => SA[id]), MID(RP(3), RP(2)), T_V1, { seed: 71, shake: ["r4", "r3"] });   // Sorrel's whole front s1-s4 (halted at SA since T_BURST + 1.5)
BW.hit("r4", T_V1 + 0.35, { from: [1740, 860], at: RP(3), loss: 0.12, marks: 2, until: END + 1 });
// "The Union line folded up from left to right": r4 (the left, south) routs, then r3; the blue line advances; r2 is hit
const ESC = [0.8, -0.6];
BW.rout("r4", T_FOLD + 0.1, { dir: ESC, n: 4 });
const SB = { s1: [1764, 830], s2: [1740, 842], s3: [1712, 852], s4: [1684, 860] };
SIDS.forEach((id, i) => march(id, [SA[id], SB[id]], T_FOLD + 0.2 + i * 0.05, 1.1, { trail: false, dustOp: 0.35 }));   // volley fix: halted before the next volley
VFRONT(SIDS.map((id) => SB[id]), MID(RP(2), RP(1)), T_LR - 0.1, { seed: 83, shake: ["r3", "r2"] });   // the whole front s1-s4 at SB
BW.hit("r3", T_LR + 0.2, { from: [1730, 840], at: RP(2), loss: 0.12, marks: 2, until: END + 1 });
BW.rout("r3", T_LR + 0.6, { dir: ESC, n: 4 });
BW.hit("r2", T_LR + 0.9, { from: [1720, 810], at: RP(1), loss: 0.08, marks: 1, until: END + 1 });
const BA = { f1: LP(1680, -22), f2: LP(1680, -62), k1: LP(1680, 22), k2: LP(1680, 62) };
// the south half (k1, k2) follows the routed r3 / r4 at once; the north half (f1, f2) once r1 / r2 have fallen back (the red line now stands at 1669)
["k1", "k2"].forEach((id, i) => march(id, [BL[id], BA[id]], T_LR + 0.4 + i * 0.08, 2.2, { trail: false, dustOp: 0.35 }));
["f1", "f2"].forEach((id, i) => march(id, [BL[id], BA[id]], T_FELL + 0.5 + i * 0.08, 2.0, { trail: false, dustOp: 0.35 }));
HATCH([[1650, 720], [1700, 694], [1734, 700], [1748, 756], [1784, 806], [1798, 870], [1730, 900], [1680, 880], [1650, 820]], "allies", T_FELL + 0.2, { hold: 2.6 });
march("ls", [[1574, 930], [1612, 884]], T_FELL + 0.3, 1.6, { trail: false, dustOp: 0.3 });   // Longstreet follows up (off the frame corner)
// "and fell back about a mile to the Brock Road": r1 + r2 back to the road; two rallied red boxes on it; the road glows + label
march("r1", [RP(0), [1746, 650]], T_FELL + 0.05, 1.6, { trail: false, dustOp: 0.35 });
march("r2", [RP(1), [1741, 692]], T_FELL + 0.15, 1.6, { trail: false, dustOp: 0.35 });
UNIT("r5", "british", [1752, 736], "infantry", { ech: "XX", t: T_BROCK + 0.1 });
UNIT("r6", "british", [1772, 780], "infantry", { ech: "XX", t: T_BROCK + 0.25 });
{ const BR = GD.bake.roads.find((r) => r.id === "brock").paths[0], i0 = BR.findIndex((q) => q[0] < 1900 && q[1] < 910 && q[1] > 600);
  const seg = []; for (let i = i0; i < BR.length && BR[i][1] > 560 && BR[i][0] < 1900; i++) seg.push(BR[i]);
  inkTrace(seg, T_BROCK + 0.05, T_BROCK + 3.0, 3.0); }
PLACE_LABEL("Brock Road", [1800, 724], T_BROCK + 0.1, { dx: 60, dy: 0, size: 30 });
// "rolled up like a wet blanket": the quote card (verbatim part of Hancock's words as Longstreet recalled them)
{ const QC = quote("&ldquo;ROLLED ME UP LIKE A WET BLANKET&rdquo;", "HANCOCK, AS LONGSTREET TOLD IT", T_HS - 0.05, END + 1, { col: "#c4121f", size: 52, top: 806, mw: 1300 });
  QC.style.justifyContent = "flex-end"; QC.style.paddingRight = "110px"; }   // right of Longstreet's banner (bottom-left)
// ---------------------------------------------------------------------------------------------------------------------------------
const ARMIES = [{ name: "Confederates", sub: "Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "Hancock's II Corps", color: "#bc2528" }];
BW.legend(0, T_HS - 0.35, ARMIES);
camera(_camH(_CK));
// BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.5, wind: [-34, -16] }) });
if (GD.var.audit) LABEL_AUDIT([2, 10, 20, 30, 38], { show: true });
}
