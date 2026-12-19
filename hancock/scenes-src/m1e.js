// M1E (m1-8), Winfield Scott Hancock #26, MOVE 1 THE DAM: Early's brigade charges up the slope; Hancock turns his men, forward to the crest, two volleys
// at ~30 paces, the bayonet charge down the slope. Style W borrow look (LOCK v2 = r22), content only. Smoke preset "musket.day" (rain light).
// FACTS (FACTS_A 1.5): "the advance of the enemy was under the crest and within 30 paces ... I ordered a forward movement to the crest ... delivered two
//   volleys ... The order was then given to charge down the slope ... A few of the leading spirits of the enemy were bayoneted; the remainder then
//   broke and fled" [S]; Early's brigade (24th Va, 5th NC ...) [H]; Early wounded [H, not shown].
// Beats (pauses 3.89-4.62, 6.01-6.34, 8.87-9.47, 11.00-11.24, 11.59-11.79, 12.82-13.33, end 17.18): frame 0 = m1d's end. "Jubal Early's brigade": his
//   banner (red) on the red line; "burst out of the woods and charged up the slope": the four boxes up the open slope (dust) to ~30 paces under the
//   crest; "turned them around": the blue line pulses; "forward to the crest": it steps up onto the crest (ends 0.3 s before the volley); volley 1
//   at 8.90 (in the pause), volley 2 at 12.84 (after "thirty paces"), each spread along the whole blue front, auto-aimed, hits on the red boxes;
//   "a charge": the line charges down (dust) and stops ~40 px short; "with the bayonet": one red box wiped, three rout down the slope, Early's banner
//   dips; the line follows a little. Last frame = m1f frame 0 (1680,575 x2.9).
// Build (from hancock/): python3 kit/build_scene.py m1e wburg m1-8 m1-8 --borrow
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
// fix1: the red attack stops ~40 screen px (box edge to box edge) short of the crest line (40 map px x3.1 ~ 124 px centre to centre)
const ES = { e1: [CREST.h1[0] + NV[0] * 40, CREST.h1[1] + NV[1] * 40], e2: [CREST.h2[0] + NV[0] * 40, CREST.h2[1] + NV[1] * 40],
  e3: [CREST.h3[0] + NV[0] * 40, CREST.h3[1] + NV[1] * 40], e4: [CREST.h4[0] + NV[0] * 40, CREST.h4[1] + NV[1] * 40] };
// fix1: shaken by the volleys, the red line gives ground as the bayonets come (keeps the gap ~40 px: never interleaved)
const ES2 = Object.fromEntries(Object.keys(ES).map((k, i) => [k, [CREST["h" + (i + 1)][0] + NV[0] * 54, CREST["h" + (i + 1)][1] + NV[1] * 54]]));
// the pocket-watch plaque already showing a time at frame 0 (as the scene before ends)
const CLOCK0 = (hands) => { BW.time(0, { hands, header: "5 MAY 1862" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); let w = [...BW.O.root.querySelectorAll(".hh")].pop(); while (w && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach(NOW0); };   // r2 fix (critic A r2): the watch itself (as m2e), not the date plate before it
const ARMIES = [{ name: "Union", sub: "Hancock's men", color: "#2c57b7" }, { name: "Confederates", sub: "the rearguard", color: "#bc2528" }];
// ---- end WBURG COMMON ----
{
const P = "m1-8";
const T_EARLY = at(P, "Jubal Early's brigade"), T_BURST = at(P, "burst out of the woods"), T_UP = at(P, "charged up the slope"), T_STOP = at(P, "Hancock stopped his men"),
  T_TURN = at(P, "turned them around"), T_FWD = at(P, "sent them forward to the crest"), T_TWO = at(P, "They fired two volleys"), T_30 = at(P, "at about thirty paces"),
  T_CHG = at(P, "Then he ordered a charge"), T_BAY = at(P, "with the bayonet"), T_DOWN = at(P, "down the slope");
// voice pauses (voice.wav): 3.89-4.62, 6.01-6.34, 8.87-9.47, 11.00-11.24, 11.59-11.79, 12.82-13.33, end 16.37-17.18
const V1 = 8.90, V2 = 12.84;   // the two volleys, each in a pause (V1 as the line reaches the crest, V2 after "thirty paces")
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "morning", lightK: 0.85 });   // drenching rain (as m1d ends)
const C0 = [1675, 590, 2.7], CV = [1665, 575, 3.2], CEND = [1680, 575, 2.9];   // C0 = m1d's last framing; CEND = m1f frame 0
camera([[0, ...C0], [T_UP + 0.4, 1650, 590, 2.9, "sine.inOut"], [T_FWD - 0.2, 1665, 578, 3.1, "sine.inOut"], [V1 - 0.3, ...CV], [T_CHG + 0.3, ...CV],
  [T_DOWN + 0.8, 1672, 576, 3.05, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
CLOCK0("17:10");
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// frame 0 (as m1d ends): the works, Hancock's line just behind the crest, the battery back by R11, the garrison in R11, the four red boxes at the woods
const W = WORKS({ rhTaken: true });
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
UNIT("fg", "british", FGUN, "artillery", { ech: "" });
Object.entries(UC).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "" }));
["h1", "h2", "h3", "h4"].forEach((id) => UNIT(id, "allies", BACK[id], "infantry", { ech: "" }));
UNIT("h5", "allies", H5_IN, "infantry", { ech: "" }); UNIT("hg", "allies", HG_BACK, "artillery", { ech: "" });
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", "h4", 0, { side: "ne" });
const EW0 = Object.fromEntries(Object.entries(EW).map(([k, p]) => [k, [p[0] + 8, p[1] - 3]]));
Object.entries(EW0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
// "Jubal Early's brigade": his banner on the red line; "burst out of the woods and charged up the slope": the four boxes up the open slope (dust),
//   stopping ~30 paces under the crest (~75 screen px from Hancock's line), every move ending >= 0.3 s before V1
const EB = BANNER("early", "Jubal Early", "gb", "e3", T_EARLY + 0.05, { side: "sw" });
Object.keys(EW0).forEach((id, i) => march(id, [EW0[id], [(EW0[id][0] + ES[id][0]) / 2, (EW0[id][1] + ES[id][1]) / 2 + 4], ES[id]], T_BURST + 0.1 + i * 0.12, T_FWD - T_BURST - 0.2, { trail: false, dustSize: 26, dustOp: 0.55 }));
// "Hancock stopped his men, turned them around": the line halts + pulses (faces about); "sent them forward to the crest": up onto the crest line
["h1", "h2", "h3", "h4"].forEach((id, i) => PULSE(BLK(id), T_TURN + 0.1 + i * 0.08, 1.18));
PULSE(HB.firstElementChild, T_STOP + 0.2, 1.1);
["h1", "h2", "h3", "h4"].forEach((id, i) => march(id, [BACK[id], CREST[id]], T_FWD + 0.05 + i * 0.05, Math.min(1.0, V1 - 0.35 - T_FWD - 0.2), { trail: false, dustSize: 18, dustOp: 0.35 }));
// "They fired two volleys, at about thirty paces": each volley spread along the whole blue front (~22 shots over ~230 screen px), auto-aimed
const F0 = [CREST.h1[0] + NV[0] * 10, CREST.h1[1] + NV[1] * 10], F1 = [CREST.h4[0] + NV[0] * 10, CREST.h4[1] + NV[1] * 10];
BW.musketVolley([F0, F1], V1, 0.55, 22, { seed: 11, shake: ["e1", "e2", "e3", "e4"] });
BW.musketVolley([F0, F1], V2, 0.45, 22, { seed: 13, shake: ["e1", "e2", "e3", "e4"] });
const EFF = (t, loss, sh) => Object.keys(ES).forEach((id, i) => BW.hit(id, t + 0.3 + i * 0.05, { from: CREST.h2, at: ES[id], loss, marks: 2, shaken: sh, until: END + 1 }));
EFF(V1, 0.12, false); EFF(V2, 0.15, true);
PULSE(BLK("e3"), T_30 + 0.2, 1.15);
// "Then he ordered a charge with the bayonet, down the slope": the line charges down (dust), stops ~40 screen px short; the red boxes break and run
const CH = Object.fromEntries(Object.entries(CREST).map(([k, p]) => [k, [p[0] + NV[0] * 22, p[1] + NV[1] * 22]]));
Object.keys(ES).forEach((id, i) => march(id, [ES[id], ES2[id]], T_CHG + 0.1 + i * 0.05, 1.1, { trail: false, dustSize: 20, dustOp: 0.45 }));
["h1", "h2", "h3", "h4"].forEach((id, i) => march(id, [CREST[id], CH[id]], T_CHG + 0.15 + i * 0.05, 1.1, { trail: false, dustSize: 26, dustOp: 0.6 }));
BW.wipe("e2", T_BAY + 0.15, { from: CREST.h2, at: ES2.e2, marks: 3, until: END + 1 });   // "a few of the leading spirits ... were bayoneted"
["e1", "e3", "e4"].forEach((id, i) => BW.rout(id, T_BAY + 0.25 + i * 0.12, { dir: NV, n: 4 }));
BW.dip(EB, T_BAY + 0.3);
// the blue line follows to the foot of the slope (Hancock's report: halted at the foot of the slope, no pursuit)
const FT = Object.fromEntries(Object.entries(CH).map(([k, p]) => [k, [p[0] + NV[0] * 4, p[1] + NV[1] * 4]]));
["h1", "h2", "h3", "h4"].forEach((id, i) => march(id, [CH[id], FT[id]], T_DOWN + 0.6 + i * 0.05, 1.2, { trail: false, dustSize: 20, dustOp: 0.4 }));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 16.5], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 3.2, wind: [-30, 14] }) });
}
