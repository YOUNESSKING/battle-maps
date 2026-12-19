// M1D (m1-6, m1-7), Winfield Scott Hancock #26, MOVE 1 THE DAM: "put yourself in Hancock's place" (E.decide: OBEY AT ONCE / HOLD ON); he held on for
// hours in drenching rain, men unfed two days, the 5:10 deadline, the pull-back to the crest, the Confederates come out of the woods. Style W borrow
// look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// FACTS (FACTS_A 1.4-1.5, 1.7): waited until 5:10 pm; "rain was drenching the troops"; no regular rations since the 4th, they "murmured when ordered
//   to fall back"; at ~5:10 "just giving my orders to fall back and occupy the crest on which the redoubt was situated" when the attack came [S].
// Beats (pauses m1-6: 2.22-2.72, 6.75-7.32, 8.59-8.85, 9.02-9.27, 11.87-12.37; m1-7 from 15.19: +3.02-3.66, +6.50-6.73, +8.70-9.36, +10.72-11.21,
//   +12.55-13.30, +14.50-14.78, +17.38-18.00; end 36.72): frame 0 = m1c's end. "put yourself in Hancock's place": his banner pulses; "the key to the
//   whole enemy line": the line in red ink, light on R11; "ordered you back": a thin blue arrow back over the dam; the decision card A on "Do you
//   obey at once", B on "or do you hold on", ticks on "Tell us" (under it the line shuffles). m1-7 "Hancock held on": the card returns, B lights;
//   "drenching rain": the grey light deepens; "a regular meal": caption NO REGULAR MEAL IN TWO DAYS; "grumbled": the boxes pulse; "ten minutes past
//   five": the watch 5:10; "pull his men back to the crest": the line steps back behind the crest, the gun back by R11, the crest inked; "came for
//   him": four red boxes at the woods' edge W of R8 / R9. Last frame = m1e frame 0 (1675,590 x2.7).
// Build (from hancock/): python3 kit/build_scene.py m1d wburg m1-6 m1-7 --borrow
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
const HG_BACK = [1800, 576], H5_IN = [1760, 528];
// Early's brigade: out of the woods W of R8 / R9, up the open slope to ~30 paces under the crest
const EW = { e1: [1548, 600], e2: [1556, 632], e3: [1564, 664], e4: [1572, 696] };
const ES = { e1: [CREST.h1[0] + NV[0] * 32, CREST.h1[1] + NV[1] * 32], e2: [CREST.h2[0] + NV[0] * 32, CREST.h2[1] + NV[1] * 32],
  e3: [CREST.h3[0] + NV[0] * 32, CREST.h3[1] + NV[1] * 32], e4: [CREST.h4[0] + NV[0] * 32, CREST.h4[1] + NV[1] * 32] };
// the pocket-watch plaque already showing a time at frame 0 (as the scene before ends)
const CLOCK0 = (hands) => { BW.time(0, { hands, header: "5 MAY 1862" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); let w = [...BW.O.root.querySelectorAll(".hh")].pop(); while (w && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach(NOW0); };   // r2 fix (critic A r2): the watch itself (as m2e), not the date plate before it
const ARMIES = [{ name: "Union", sub: "Hancock's men", color: "#2c57b7" }, { name: "Confederates", sub: "the rearguard", color: "#bc2528" }];
// ---- end WBURG COMMON ----
{
const P = "m1-6", Q = "m1-7";
const T_PUT = at(P, "Now put yourself in Hancock's place"), T_KEY = at(P, "You hold the key to the whole enemy line"), T_BACKO = at(P, "your commander has ordered you back"),
  T_DO = at(P, "Do you obey at once"), T_HOLD = at(P, "or do you hold on"), T_HOPE = at(P, "hope the order changes"), T_TELL = at(P, "Tell us in the comments");
const T_HELD = at(Q, "Hancock held on"), T_HOURS = at(Q, "for hours"), T_RAIN = at(Q, "in drenching rain"), T_MEAL = at(Q, "had not had a regular meal"),
  T_GRUM = at(Q, "they grumbled at the order to fall back"), T_DEAD = at(Q, "He set himself a deadline"), T_510 = at(Q, "ten minutes past five"),
  T_NOANS = at(Q, "When no answer came"), T_PULL = at(Q, "he began to pull his men back"), T_CREST = at(Q, "to the crest behind them"),
  T_EXACT = at(Q, "And that was exactly when"), T_CAME = at(Q, "the Confederates came for him");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.62 });
LIGHT("morning", T_RAIN + 0.05, 2.5, 0.85);   // "drenching rain" (Hancock's report, ~5:10 pm): the cool grey light deepens
// fix r1 (critic B 14): "drenching rain" read as a dry sunny map: the kit's sanctioned weather (2f.6, RAIN; FACT_NOTES / FACTS_A 1.x: "the rain was
//   drenching the troops" [OR11 pp.538-541]) from the word on: screen rain + the cool grey rain grade, easing to a drizzle under the caption and
//   faded out before the cut so m1e (its own cool light) does not jump
RAIN(T_RAIN + 0.05, END - 0.15, 0.55).to(T_MEAL + 2.0, 0.32, 2.5);
const C0 = [1715, 570, 2.6], CEND = [1675, 590, 2.7];   // C0 = m1c's last framing; CEND = m1e frame 0
camera([[0, ...C0], [T_KEY + 0.2, 1700, 600, 2.2, "sine.inOut"], [T_DO - 0.3, 1700, 600, 2.2], [T_TELL + 1.5, 1705, 590, 2.35, "sine.inOut"],
  [T_HELD + 0.2, 1705, 590, 2.35], [T_MEAL + 0.6, 1715, 575, 2.6, "sine.inOut"], [T_NOANS, 1712, 578, 2.6], [T_CREST + 0.8, 1690, 585, 2.7, "sine.inOut"],
  [T_CAME + 0.4, 1675, 590, 2.7, "sine.inOut"], [END, ...CEND]]);
// ---------------------------------------------------------------------------------------------------------------------------------
CLOCK0("11:00");
BW.legend(0, T_DO - 0.5, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_HELD + 2.2, END + 1, ARMIES);
// frame 0 (as m1c ends): the works (R11 blue), the fort garrison (g1, g2 hit), the Union centre, Hancock's forward line + battery + banner
const W = WORKS({ rhTaken: true });
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
UNIT("fg", "british", FGUN, "artillery", { ech: "" });
Object.entries(UC).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "" }));
HSET.forEach((id) => UNIT(id, "allies", FWD[id], HTYPE(id), { ech: "" }));
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", "h4", 0, { side: "ne" });
// "Now put yourself in Hancock's place": his banner pulses; "You hold the key to the whole enemy line": the line lit in red ink, the light on R11
PULSE(HB.firstElementChild, T_PUT + 0.5, 1.12);
inkTrace(LINEPTS, T_KEY + 0.1, T_KEY + 1.8, 2.6).setAttribute("stroke", "#bc2528");
focus(RH, 60, T_KEY + 0.4, T_BACKO + 0.2);
// "and your commander has ordered you back": a thin blue arrow back E over the dam (the order: it fades)
arw({ pts: [[1712, 580], [1750, 545], [1790, 505], [1830, 500], [1870, 512]], side: "carth", t: T_BACKO + 0.1, dur: 1.2, width: AW(2.2, 10) });
// the decision card (silent overlay; the kit SFX here): A on "Do you obey at once", B on "or do you hold on", the comments line + 3 ticks
BW.O.engage.decide({ sub: "WILLIAMSBURG · 5 MAY 1862", a: "OBEY AT ONCE", b: "HOLD ON", real: 1, t: T_DO - 0.25,
  tA: T_DO + 0.1, tB: T_HOLD + 0.1, tNote: T_TELL + 0.02, tCount: T_TELL + 0.2, until: null, dim: 0.7 });
const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DIM = [...BW.O.root.querySelectorAll(".dim")].pop();
SFX("hit", T_DO - 0.2); SFX("tick", T_DO + 0.15); SFX("tick", T_HOLD + 0.15); [0, 1, 2].forEach((k) => SFX("tick", T_TELL + 0.2 + k * 0.8));
tl.set([DC, DIM], { autoAlpha: 0 }, T_HELD - 0.06);
// under the card: the skirmish line shuffles, the battery pulses (no idle boxes)
["h1", "h2", "h3"].forEach((id, i) => march(id, [FWD[id], [FWD[id][0] - 3, FWD[id][1] + 4], FWD[id]], T_DO + 0.2 + i * 0.35, 3.2, { trail: false, dust: false }));
PULSE(BLK("hg"), T_HOPE + 0.2, 1.2);
// m1-7 "Hancock held on": the choice comes back for ~1.9 s and B lights (the kit's decide reveal; no comments line, no ticks)
BW.O.engage.decide({ sub: "WILLIAMSBURG · 5 MAY 1862", a: "OBEY AT ONCE", b: "HOLD ON", real: 1, t: T_HELD - 0.05, instant: true,
  tReveal: T_HELD + 0.25, until: T_HELD + 1.9, dim: 0.45 });
{ const D2 = [...BW.O.root.querySelectorAll(".eng-dec")].pop(); tl.set(D2.querySelector(".cm"), { autoAlpha: 0 }, T_HELD - 0.05); }
SFX("tick", T_HELD + 0.3);
// "His men had not had a regular meal in two days, and they grumbled at the order to fall back": caption, the boxes pulse one by one
B.caption("NO REGULAR MEAL IN TWO DAYS", T_MEAL + 0.15, T_DEAD - 0.2);
["h1", "h2", "h3", "h4"].forEach((id, i) => PULSE(BLK(id), T_GRUM + 0.2 + i * 0.12, 1.15));
// "He set himself a deadline: ten minutes past five": the watch 5:10
BW.time(T_510 + 0.05, { hands: "17:10", header: "5 MAY 1862" }); SFX("tick", T_510 + 0.15);
PULSE(HB.firstElementChild, T_NOANS + 0.2, 1.12);   // fix1: "When no answer came" (something new between 5:10 and the pull-back)
// "he began to pull his men back to the crest behind them": the line steps back behind the crest SW of R11, the battery back past it
["h1", "h2", "h3", "h4"].forEach((id, i) => march(id, [FWD[id], BACK[id]], T_PULL + 0.1 + i * 0.12, T_CAME - T_PULL - 0.4, { trail: false, dustSize: 20, dustOp: 0.4 }));
march("hg", [FWD.hg, HG_BACK], T_PULL + 0.3, 2.6, { trail: false, dustSize: 20, dustOp: 0.4 });
// fix1: no crest ink line (it read as a stray white scratch across h1); the crest is shown by the boxes stepping back onto it
// "And that was exactly when the Confederates came for him": four red boxes at the woods' edge W of R8 / R9 (Early's brigade, named in m1-8)
Object.entries(EW).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "", t: T_CAME + 0.05 + i * 0.12 }));
Object.entries(EW).forEach(([id, p], i) => march(id, [p, [p[0] + 8, p[1] - 3]], T_CAME + 0.8 + i * 0.1, END - T_CAME - 0.9, { trail: false, dustSize: 20, dustOp: 0.4 }));
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 27, 31, 35], { show: true });
}
