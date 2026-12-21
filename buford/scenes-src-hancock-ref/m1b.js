// M1B (m1-2, m1-3), Winfield Scott Hancock #26, MOVE 1 THE DAM: the head-on attack on Fort Magruder stalls; ~11 am Hancock is sent right with ~2,500
// men and a battery; the Cub Dam Creek mill dam (75 yd); the column crosses; Custer rides with it; the redoubt (R11) is empty. Style W borrow look
// (LOCK v2 = r22), content only. Smoke preset "cannon" (the Fort Magruder gun, one shot in a pause).
// FACTS (FACTS_A 1.2-1.3): order ~11 am at Whittaker's house, "four or five regiments ... and a battery", Cub Dam Creek 1 1/2 mi; dam ~75 yd, its breast
//   the road; column of assault (5th Wis, 6th Me); the work unoccupied; Custer (acting topographical engineer) with the advance [S]. Strength <= 2,547 [S].
// Beats (pauses m1-2: 2.92-3.59, 5.00-5.32, 6.93-7.41, 10.04-10.37, 11.98-12.80, 15.25-15.62, 18.46-18.79; m1-3 from 21.14: +2.45-3.09, +6.00-6.34,
//   +7.26-7.93, +10.91-11.42, +12.89-13.50; end 38.81): frame 0 = m1a's end. "attacked the fort head-on": the three blue boxes lunge at the fort;
//   "got nowhere": they fall back; the fort gun fires in the pause (2.95, impact in the pause, hit on u1). "eleven o'clock": the watch 11:00;
//   "Hancock was sent off": his column (5 infantry boxes + the gun box) + banner on the Yorktown road; "to the right": a thin blue arrow up his road;
//   "twenty-five hundred men": caption ABOUT 2,500 MEN · A BATTERY; "a battery": the gun box pulses; the column marches N along the road (dust);
//   "the far end of the line": red ink up the north end, light on it; "Cub Dam Creek": carved name; "a mill dam": the dam drawn; "seventy-five
//   yards": caption 75 YARDS. m1-3 "a Confederate redoubt": R11 pulses; "ran across the dam in a column": single file, fast, dust; "George Custer":
//   a small rider box, tag CUSTER; "the redoubt was empty": R11 turns blue, hatching, caption EMPTY; "unguarded": the column fans out round R11,
//   R12 / R13 pulse. Last frame = m1c frame 0 (1760,560 x2.6).
// Build (from hancock/): python3 kit/build_scene.py m1b wburg m1-2 m1-3 --borrow
// ---- WBURG COMMON (same block in m1b..m1f): the story positions on `wburg` (map px; kit/PLACES.md + research/GEO_NOTES.md, LOW where marked) ----
// Fort Magruder = R6 at the Yorktown / Hampton road fork; the line R1 (College Creek) .. R13 (Queens Creek side); R10 (LOW) is NOT drawn. The redoubt
// Hancock took = R11 (FACTS_A 1.9 marker "found Redoubt 11 unmanned"; LOW +-300 m) on his road 80 px W of the Cub Creek dam (Jones's Mill pond outlet).
// His forward line (skirmishers ~1,000 yd out) faces SW; the next two redoubts he shelled = R9 + R8, 300-400 yd beyond it. The crest = the rise just
// SW of R11 (the line he fell back to). Early's brigade came out of the woods W of R8 / R9 (the baked clump ~1503,670) across the open field.
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
// BLINK: flash a pinned work (its pin carries the constant-size counter-scale, so never scale it)
const BLINK = (el, t, n = 2) => tl.fromTo(el, { autoAlpha: 1 }, { autoAlpha: 0.2, duration: 0.18, yoyo: true, repeat: n * 2 - 1, ease: "sine.inOut", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const FM = [1542, 782], DAM = [1824, 500], RH = [1743, 547], NR9 = [1663, 641], NR8 = [1622, 688];
const RLINE = { r1: [1301, 971], r2: [1353, 930], r3: [1400, 893], r4: [1447, 856], r5: [1495, 819], r7: [1582, 735], r12: [1724, 503], r13: [1732, 422] };
const WORKS = (o = {}) => { const W = {}; Object.entries(RLINE).forEach(([id, p]) => { W[id] = REDOUBT(id, p, 0, { side: "british", px: 30 }); });
  W.fm = REDOUBT("fm", FM, 0, { side: "british", px: 44 }); W.n9 = REDOUBT("n9", NR9, 0, { side: "british", px: 30 });
  W.n8 = REDOUBT("n8", NR8, 0, { side: "british", px: 30 }); W.rh = REDOUBT("rh", RH, 0, { side: o.rhTaken ? "allies" : "british", px: 32 }); return W; };
// the line as one ink trace S -> N (for "the whole Confederate position" / "the whole Williamsburg line")
const LINEPTS = [[1301, 971], [1400, 893], [1495, 819], [1542, 782], [1622, 688], [1663, 641], [1703, 594], [1743, 547], [1732, 422]];
// the ground of the line (a band ~34 px each side of it) for the FORM 1 hatching when it changes hands
const BAND = (pts, w) => { const L = [], R = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  L.push([p[0] - dy / l * w, p[1] + dx / l * w]); R.push([p[0] + dy / l * w, p[1] - dx / l * w]); }); return [...L, ...R.reverse()]; };
// Hancock's road (wburg_bake: yorktown_e from x 1700 -> the dam_road start, then dam_road over the dam, past R11, back toward the fork)
const RDB = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
const ROUTE = [...RDB("yorktown_e").filter((q) => q[0] >= 1700 && q[0] < 1778), ...RDB("dam_road")];
const CUM = [0]; for (let i = 1; i < ROUTE.length; i++) CUM.push(CUM[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]));
const RLEN = CUM[CUM.length - 1];
const RAT = (d) => { d = Math.max(0, Math.min(RLEN, d)); let i = 1; while (i < CUM.length - 1 && CUM[i] < d) i++; const f = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * f, ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * f]; };
const RSUB = (d0, d1, step = 8) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => RAT(d0 + (d1 - d0) * k / n)); };
const RNEAR = (p) => { let bi = 0, bd = 1e9; ROUTE.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; bi = i; } }); return CUM[bi]; };
const D_DAM = RNEAR(DAM), D_RH = RNEAR(RH);
// the dam: a narrow timber line across the pond outlet (75 yd ~ 9 map px; drawn a little wider so it reads), the road on its breast
const DAM_A = [1840, 505], DAM_B = [1808, 494];
const DAMLINE = (t, until) => { const NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"); OVL.appendChild(g);
  [["#2a1d10", 5.2, 0.85], ["#9a7a4c", 2.8, 1]].forEach(([c, w, op]) => { const l = document.createElementNS(NS, "line");
    Object.entries({ x1: DAM_A[0], y1: DAM_A[1], x2: DAM_A[0], y2: DAM_A[1], stroke: c, "stroke-width": w, "stroke-linecap": "round", opacity: op }).forEach(([k, v]) => l.setAttribute(k, v)); g.appendChild(l);
    if (t > 0.05) tl.to(l, { attr: { x2: DAM_B[0], y2: DAM_B[1] }, duration: 0.9, ease: "power2.out" }, t); else gsap.set(l, { attr: { x2: DAM_B[0], y2: DAM_B[1] } }); });
  if (until != null) tl.to(g, { opacity: 0, duration: 0.6 }, until); return g; };
// the Union centre in front of the fort (Hooker's attack, Sumner's command): as m1a ends
const UC = { u1: [1612, 905], u2: [1665, 850], u3: [1650, 940] };
// the Confederate garrison at Fort Magruder (as m1a)
const FG = { g1: [1512, 760], g2: [1580, 752], g3: [1458, 832] }, FGUN = [1538, 806];
// Hancock's command: 5 infantry boxes + the battery (kit gun box); his banner on h4
const HSET = ["h1", "h2", "h4", "h3", "h5", "hg"], HTYPE = (id) => (id === "hg" ? "artillery" : "infantry");
const DEP0 = { h1: [1716, 552], h2: [1730, 578], h4: [1768, 572], h3: [1778, 512], h5: [1760, 528], hg: [1792, 540] };   // round R11 after the crossing (= m1c frame 0)
const FWD = { h1: [1650, 580], h2: [1686, 600], h3: [1716, 630], h4: [1758, 606], h5: [1760, 528], hg: [1724, 570] };   // the forward line (m1-4), facing SW
const NV = [-0.84, 0.55];   // toward the enemy (SW-W)
const CREST = { h1: [1684, 525], h2: [1699, 548], h3: [1715, 572], h4: [1730, 595] };   // the crest SW of R11 (m1-8 volleys)
const BACK = Object.fromEntries(Object.entries(CREST).map(([k, p]) => [k, [p[0] - NV[0] * 16, p[1] - NV[1] * 16]]));   // just behind it (m1-7 end)
const HG_BACK = [1786, 566], H5_IN = [1760, 528];
// Early's brigade: out of the woods W of R8 / R9, up the open slope to ~30 paces under the crest
const EW = { e1: [1548, 600], e2: [1556, 632], e3: [1564, 664], e4: [1572, 696] };
const ES = { e1: [CREST.h1[0] + NV[0] * 32, CREST.h1[1] + NV[1] * 32], e2: [CREST.h2[0] + NV[0] * 32, CREST.h2[1] + NV[1] * 32],
  e3: [CREST.h3[0] + NV[0] * 32, CREST.h3[1] + NV[1] * 32], e4: [CREST.h4[0] + NV[0] * 32, CREST.h4[1] + NV[1] * 32] };
// the pocket-watch plaque already showing a time at frame 0 (as the scene before ends)
const CLOCK0 = (hands) => { BW.time(0, { hands, header: "5 MAY 1862" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); [pc, pc.previousElementSibling].forEach(NOW0); };
const ARMIES = [{ name: "Union", sub: "Hancock's men", color: "#2c57b7" }, { name: "Confederates", sub: "the rearguard", color: "#bc2528" }];
// ---- end WBURG COMMON ----
{
const P = "m1-2", Q = "m1-3";
const T_HEAD = at(P, "Union troops attacked the fort head-on"), T_NOWHERE = at(P, "got nowhere"), T_11 = at(P, "at about eleven o'clock"), T_HANC = at(P, "Hancock was sent off"),
  T_RIGHT = at(P, "to the right"), T_2500 = at(P, "twenty-five hundred men"), T_BATT = at(P, "and a battery"), T_FAR = at(P, "to find the far end of the line"),
  T_CUB = at(P, "Cub Dam Creek"), T_ONLY = at(P, "the only way across"), T_MILL = at(P, "a mill dam"), T_75 = at(P, "seventy-five yards long");
const T_OTHER = at(Q, "On the other side stood a Confederate redoubt"), T_RAN = at(Q, "Hancock's men ran across the dam"), T_COL = at(Q, "in a column"),
  T_READY = at(Q, "ready for a fight"), T_LT = at(Q, "A young lieutenant"), T_CUS = at(Q, "George Custer"), T_EMPTY = at(Q, "But the redoubt was empty"),
  T_EMP = at(Q, "empty"), T_LEFT = at(Q, "had left the end of their own line"), T_UNG = at(Q, "unguarded");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.62 });   // rain all day: the cool grey light as m1a ends
const C0 = [1350, 690, 1.45], CEND = [1760, 560, 2.6];       // C0 = m1a's last framing; CEND = m1c frame 0
camera([[0, ...C0], [T_HEAD + 1.6, 1600, 790, 1.75, "power2.inOut"], [T_11 + 0.2, 1610, 790, 1.75], [T_2500 + 0.6, 1720, 760, 1.85, "sine.inOut"],
  [T_FAR + 0.2, 1730, 700, 1.75, "sine.inOut"], [T_CUB + 0.2, 1800, 650, 2.1, "power2.inOut"], [T_MILL + 0.2, 1815, 590, 2.6, "power2.inOut"],   // fix1: the column's tail stays in frame
  [T_75 + 1.2, 1820, 560, 2.9, "sine.inOut"], [T_RAN, 1815, 540, 3.05, "sine.inOut"], [T_RAN + 1.6, 1815, 525, 3.2, "sine.inOut"], [T_CUS + 0.4, 1795, 525, 3.2, "sine.inOut"], [T_EMPTY, 1780, 530, 3.2],
  [T_LEFT + 0.6, 1755, 540, 2.7, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("5 MAY 1862");
BW.time(T_11 + 0.05, { hands: "11:00", header: "5 MAY 1862" }); SFX("tick", T_11 + 0.15);
BW.legend(0, END + 1, [{ name: "Union", sub: "McClellan's army", color: "#2c57b7" }, { name: "Confederates", sub: "the rearguard", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// frame 0 (as m1a ends): the works, the fort garrison + gun, the Union centre in front of the fort, the wagons gone off N
const W = WORKS();
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
UNIT("fg", "british", FGUN, "artillery", { ech: "" });
Object.entries(UC).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "" }));
// "Union troops attacked the fort head-on, and got nowhere": the three blue boxes lunge at the fort and fall back (hit)
const LUN = { u1: [1580, 850], u2: [1615, 815], u3: [1606, 880] };
Object.entries(LUN).forEach(([id, p], i) => { march(id, [UC[id], p], 0.25 + i * 0.15, 1.6, { trail: false, dustSize: 24, dustOp: 0.5 });
  march(id, [p, UC[id]], T_NOWHERE + 0.2 + i * 0.12, 1.4, { trail: false, dustSize: 18, dustOp: 0.35 }); });
// the fort gun fires in the pause after "got nowhere" (impact boom inside the pause)
const SHOT = (from, tw, tgt, off, imp, hitId, unit) => { const t = Math.ceil(tw * 30 - 1e-6) / 30, l = Math.hypot(tgt[0] - from[0], tgt[1] - from[1]), m = [from[0] + (tgt[0] - from[0]) / l * 8, from[1] + (tgt[1] - from[1]) / l * 8];
  SFX("fire", t); if (imp) SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit, impact: 0.5, target: tgt, impactOff: off });
  if (hitId) BW.hit(hitId, t + 0.5, { from, at: tgt, loss: 0.08, marks: 2, until: END + 1 }); return t; };
const TS1 = SHOT(FGUN, 2.95, LUN.u1, [10, 22], true, "u1", "fg");
// "at about eleven o'clock, Hancock was sent off to the right": his column appears on the Yorktown road E of the fort, his banner, a thin blue arrow
const GAP = 34, L0 = 5 * GAP + 6;   // lead arc length at the start (the rear box at the road's W end, clear of the centre boxes)
HSET.forEach((id, k) => UNIT(id, "allies", RAT(L0 - k * GAP), HTYPE(id), { ech: "", t: T_HANC + 0.1 + k * 0.08 }));
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", "h4", T_HANC + 0.25, { side: "ne" });
arw({ pts: RSUB(L0 + 20, L0 + 420, 40), side: "carth", t: T_RIGHT + 0.05, dur: 1.5, width: AW(1.8, 10) });
B.caption("ABOUT 2,500 MEN &middot; A BATTERY", T_2500 + 0.1, T_FAR + 0.6);
PULSE(BLK("hg"), T_BATT + 0.15, 1.25);
// the march: along the road to the E bank of the dam (lead stops ~10 px short of it) by "ran across the dam"
const LB = D_DAM - 14;
HSET.forEach((id, k) => march(id, RSUB(L0 - k * GAP, LB - k * GAP), T_RIGHT + 0.6 + k * 0.05, T_RAN - T_RIGHT - 1.0, { trail: false, dustSize: 22, dustOp: 0.4 }));
// "to find the far end of the line": a thin red ink line up the north end of the line, the light on its end (R11 .. R13)
inkTrace(LINEPTS.slice(4), T_FAR + 0.1, T_FAR + 1.6, 2.6).setAttribute("stroke", "#bc2528");
focus([1738, 500], 70, T_FAR + 0.6, T_CUB + 0.2);
// "Cub Dam Creek": the carved creek name; "a mill dam, seventy-five yards long": the dam drawn on the pond outlet, caption 75 YARDS
RIVER("cub_creek", "Cub Dam Creek", T_CUB + 0.05, { s: 2.2, near: [1832, 455], side: "right" });
DAMLINE(T_MILL + 0.05);
focus([1824, 500], 34, T_MILL + 0.3, T_75 + 2.0);
B.caption("75 YARDS", T_75 + 0.1, T_OTHER - 0.1);
// m1-3 "On the other side stood a Confederate redoubt": R11 pulses (red)
BLINK(W.rh, T_OTHER + 0.2, 3);
// "Hancock's men ran across the dam in a column, ready for a fight": the column crosses fast in single file (dust), on toward R11
const LX = D_RH + 26;   // the lead a little past R11 (then they fan out)
HSET.forEach((id, k) => march(id, RSUB(LB - k * GAP, LX - k * GAP), T_RAN + 0.1 + k * 0.04, T_EMPTY - T_RAN - 0.6, { trail: false, dustSize: 26, dustOp: 0.55 }));
// "A young lieutenant named George Custer rode with them": a small blue rider box beside the column, tag CUSTER
// fix1: he rides beside the head of the column (20 map px off its north side), never on a box or on the pond
const CPOS = (d) => { const a = RAT(d - 4), b = RAT(d + 4), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; let nx = -dy / l, ny = dx / l;
  if (ny > 0) { nx = -nx; ny = -ny; } const q = RAT(d); return [q[0] + nx * 20, q[1] + ny * 20]; };
const CU_F = Math.max(0, Math.min(1, (T_LT + 0.4 - T_RAN - 0.1) / (T_EMPTY - T_RAN - 0.6))), CU_D0 = LB + (LX - LB) * CU_F - 0.5 * GAP, CU_D1 = LX - 0.5 * GAP;
const CU_PTS = Array.from({ length: 9 }, (_, k) => CPOS(CU_D0 + (CU_D1 - CU_D0) * k / 8));
UNIT("cu", "allies", CU_PTS[0], "cavalry", { ech: "", t: T_LT + 0.05, name: "CUSTER", nameAt: T_CUS + 0.05 });
march("cu", CU_PTS, T_LT + 0.4, Math.max(0.8, T_EMPTY - T_LT - 0.9), { trail: false, dustSize: 20, dustOp: 0.45 });
tl.to(B.units.cu.el, { autoAlpha: 0, duration: 0.5 }, T_LEFT + 0.2);
// "But the redoubt was empty": R11 flashes and turns blue, blue hatching on its ground (FORM 1), caption EMPTY
REDOUBT_TAKEN(W.rh, T_EMP + 0.1); BLINK(W.rh, T_EMP + 0.15, 2); SFX("hit", T_EMP + 0.12);
HATCH([[1722, 528], [1762, 522], [1772, 556], [1748, 578], [1718, 566]], "allies", T_EMP + 0.15, { hold: 2.4 });
B.caption("EMPTY", T_EMP + 0.1, T_LEFT - 0.1);
// "The Confederates had left the end of their own line unguarded": the column fans out round R11 (DEP0 = m1c frame 0); R12 / R13 pulse (empty too)
HSET.forEach((id, k) => march(id, [RAT(LX - k * GAP), DEP0[id]], T_LEFT + 0.1 + k * 0.06, 2.2, { trail: false, dustSize: 18, dustOp: 0.35 }));
[W.r12, W.r13].forEach((el, i) => BLINK(el, T_UNG + 0.1 + i * 0.15, 2));
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 27, 31, 35, 38], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.75, cwind: [-14, -6], capBoxes: [BW.capBox("target", [1560, 800, 1650, 900], TS1 + 0.4, END + 1)] }) });
}
