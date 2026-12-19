// M1C (m1-4, m1-5), Winfield Scott Hancock #26, MOVE 1 THE DAM: Hancock pushes forward, shells the next two redoubts (R9, R8) until their infantry runs,
// fires into Fort Magruder from the flank, asks for reinforcements; the order: fall back to your first position; Sumner; the officer sent to argue.
// Style W borrow look (LOCK v2 = r22), content only. Smoke preset "cannon" (Hancock's battery, four shots in voice pauses).
// FACTS (FACTS_A 1.3-1.4): skirmishers ~1,000 yd forward, the battery shelled the next two redoubts (300-400 yd beyond the skirmishers) and drove their
//   infantry out but did not occupy them; percussion shell into Fort Magruder; Sumner's order "fall back to my first position"; Smith's help
//   countermanded, "General Sumner not being willing to weaken the center"; Lt. Farquhar sent to argue; the same answer [S].
// Beats (pauses m1-4: 2.46-2.77, 3.84-4.20, 7.07-7.86, 11.17-11.92, 14.82-15.28; m1-5 from 18.92: +1.63-1.97, +3.68-4.26, +6.46-6.70, +8.38-8.93,
//   +10.97-11.45; end 32.43): frame 0 = m1b's end; the R9 / R8 garrisons drop in. "pushed his men forward": the line moves out SW (dust); "set up
//   his guns": the gun box rolls up + pulses; shots 3.86 (R9 garrison hit), "defenders ran": it routs; 7.10 (R8, impact in the pause) + rout;
//   "from the flank": a thin blue arrow at the fort; 11.20 shell into the fort (g2 hit); "the whole Confederate position": the line in red ink,
//   the light on Hancock's guns; 14.85 another shell (g1); "asked for reinforcements": his banner pulses. m1-5 "fall back to your first position":
//   the parchment note (THE ARMIES out); "Edwin Sumner": tag SUMNER on the centre box; "weaken the centre": the centre boxes pulse; "sent an officer
//   to argue": a rider out to Sumner and back; "The answer was the same": the note again. Last frame = m1d frame 0 (1715,570 x2.6).
// Build (from hancock/): python3 kit/build_scene.py m1c wburg m1-4 m1-5 --borrow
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
const CLOCK0 = (hands) => { BW.time(0, { hands, header: "5 MAY 1862" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); let w = [...BW.O.root.querySelectorAll(".hh")].pop(); while (w && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach(NOW0); };   // r2 fix (critic A r2): the watch itself (as m2e), not the date plate before it
const ARMIES = [{ name: "Union", sub: "Hancock's men", color: "#2c57b7" }, { name: "Confederates", sub: "the rearguard", color: "#bc2528" }];
// ---- end WBURG COMMON ----
{
const P = "m1-4", Q = "m1-5";
const T_FROM = at(P, "From there"), T_PUSH = at(P, "Hancock pushed his men forward"), T_SET = at(P, "set up his guns"), T_SHELL = at(P, "shelled the next redoubts"),
  T_RAN = at(P, "until their defenders ran"), T_NOW = at(P, "Now his guns could fire into Fort Magruder"), T_FLANK = at(P, "from the flank"),
  T_WHOLE = at(P, "He was on the flank of the whole Confederate position"), T_ASK = at(P, "he asked for reinforcements"), T_JOB = at(P, "to finish the job");
const T_INST = at(Q, "Instead"), T_ORDER = at(Q, "the order came back"), T_FALL = at(Q, "fall back to your first position"), T_SUM = at(Q, "Edwin Sumner"),
  T_WEAK = at(Q, "did not want to weaken the centre"), T_ARGUE = at(Q, "Hancock sent an officer to argue"), T_SAME = at(Q, "The answer was the same");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.62 });
const C0 = [1760, 560, 2.6], CW = [1660, 700, 1.75], CEND = [1715, 570, 2.6];   // C0 = m1b's last framing; CEND = m1d frame 0
camera([[0, ...C0], [T_PUSH + 0.2, 1745, 570, 2.6], [T_SHELL + 0.4, 1705, 600, 2.5, "sine.inOut"], [T_NOW + 0.2, 1700, 605, 2.5],
  [T_FLANK + 0.6, 1640, 680, 1.9, "power2.inOut"], [T_WHOLE + 0.6, CW[0] - 40, CW[1] + 10, 1.6, "sine.inOut"], [T_ASK + 1.0, ...CW, "sine.inOut"],
  [T_SAME + 0.8, ...CW], [END, ...CEND, "power2.inOut"]]);   // fix1: hold wide until the officer is back
// ---------------------------------------------------------------------------------------------------------------------------------
CLOCK0("11:00");
BW.legend(0, T_FALL - 0.3, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_SUM + 0.8, END + 1, ARMIES);
// frame 0 (as m1b ends): the works (R11 blue), the fort garrison + gun, the Union centre, Hancock's command round R11 + his banner
const W = WORKS({ rhTaken: true });
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
UNIT("fg", "british", FGUN, "artillery", { ech: "" });
Object.entries(UC).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "", name: id === "u2" ? "SUMNER" : undefined, nameAt: T_SUM + 0.05 }));
HSET.forEach((id) => UNIT(id, "allies", DEP0[id], HTYPE(id), { ech: "" }));
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", "h4", 0, { side: "ne" });
// the garrisons of the next two redoubts (R9, R8): their infantry lines the parapets (drop in as the camera turns to them)
const RDG = { rd9: [NR9[0] - 14, NR9[1] + 14], rd8: [NR8[0] - 14, NR8[1] + 14] };
Object.entries(RDG).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "", t: 0.5 + i * 0.15 }));
// "Hancock pushed his men forward, set up his guns": the line moves out ~1,000 yd to the SW (dust), the battery rolls up behind it
["h1", "h2", "h3", "h4"].forEach((id, i) => march(id, [DEP0[id], FWD[id]], T_PUSH + 0.1 + i * 0.1, T_SHELL - T_PUSH - 0.4, { trail: false, dustSize: 22, dustOp: 0.45 }));
march("hg", [DEP0.hg, [1760, 560], FWD.hg], T_SET - 0.4, 1.3, { trail: false, dustSize: 22, dustOp: 0.45 });
PULSE(BLK("hg"), T_SET + 1.0, 1.25);
// fix r1 (critic B 10): shot 1 at film ~187.10 (scene 3.567, was 3.86) and shot 4 at ~198.20 (scene 14.667, was 14.85): the gun tails clear "and shelled" / "and he asked"
// "and shelled the next redoubts until their defenders ran": shots in the voice pauses (impact only inside a pause), the garrisons run
const SHOT = (tw, tgt, off, imp, hitId) => { const g = FWD.hg, t = Math.ceil(tw * 30 - 1e-6) / 30, l = Math.hypot(tgt[0] - g[0], tgt[1] - g[1]), m = [g[0] + (tgt[0] - g[0]) / l * 8, g[1] + (tgt[1] - g[1]) / l * 8];
  SFX("fire", t); if (imp) SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: "hg", impact: 0.5, target: tgt, impactOff: off });
  if (hitId) BW.hit(hitId, t + 0.5, { from: g, at: tgt, loss: 0.08, marks: 2, until: END + 1 }); return t; };
const TS1 = SHOT(3.555, RDG.rd9, [-16, 14], false, "rd9");
BW.rout("rd9", T_RAN + 0.4, { dir: [-0.6, 0.8], n: 4 });
const TS2 = SHOT(7.10, RDG.rd8, [-18, 12], true, "rd8");
BW.rout("rd8", TS2 + 0.7, { dir: [-0.6, 0.8], n: 4 });
// "Now his guns could fire into Fort Magruder from the flank": a thin blue arrow from the guns at the fort's flank; a shell into the fort (pause)
arw({ pts: [[1716, 584], [1660, 650], [1605, 715], [1562, 764]], side: "carth", t: T_FLANK + 0.05, dur: 1.2, width: AW(1.9, 10) });
const TS3 = SHOT(11.20, FG.g2, [16, -18], true, "g2");
// "He was on the flank of the whole Confederate position": the whole line lit as a thin red ink line, the light on Hancock's guns at its end
inkTrace(LINEPTS, T_WHOLE + 0.1, T_WHOLE + 2.0, 2.6).setAttribute("stroke", "#bc2528");
focus([1700, 590], 90, T_WHOLE + 0.8, T_ASK + 1.6);
// "and he asked for reinforcements to finish the job": his banner pulses; one more shell into the fort in the pause before "and he asked" (14.85)
PULSE(HB.firstElementChild, T_ASK + 0.2, 1.12);
const TS4 = SHOT(14.64, FG.g1, [-14, -16], true, "g1");
// m1-5 "the order came back: fall back to your first position": the parchment note (the spoken words), alone
const NOTE = (t, until) => { const el = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">THE ORDER &middot; 5 MAY 1862</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">fall back to your first position</div></div>`,
  "left:70px;top:190px;");   // fix r1 (critic A): upper left under the plaque, on empty ground clear of Hancock's banner/boxes and the fort
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, t); tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("tick", t + 0.05); return el; };
NOTE(T_FALL + 0.05, T_SUM - 0.2);
// "The general over him, Edwin Sumner": tag SUMNER on the centre box; "did not want to weaken the centre": the centre boxes pulse (they stay put)
Object.keys(UC).forEach((id, i) => PULSE(BLK(id), T_WEAK + 0.6 + i * 0.1, 1.2));
// under it, the forward line holds and shuffles (no idle boxes): small moves along the line
["h1", "h2", "h3"].forEach((id, i) => march(id, [FWD[id], [FWD[id][0] + 3, FWD[id][1] - 4], FWD[id]], T_INST + 0.2 + i * 0.3, 3.0, { trail: false, dust: false }));
// fix1: one officer carries it all: "the order came back": a small blue rider from Sumner's centre up to Hancock (arrives on "fall back");
//   "Hancock sent an officer to argue": he rides back down to Sumner; "The answer was the same": back up to Hancock, then he fades
const OF_S = [1692, 816], OF_H = [1788, 634], OF_M = [[1712, 760], [1742, 700], [1768, 660]];
UNIT("of", "allies", OF_S, "cavalry", { ech: "", t: T_INST + 0.05 });
march("of", [OF_S, ...OF_M, OF_H], T_INST + 0.25, Math.max(1.2, T_FALL - T_INST - 0.35), { trail: false, dustSize: 18, dustOp: 0.4 });
march("of", [OF_H, ...OF_M.slice().reverse(), OF_S], T_ARGUE + 0.2, 1.8, { trail: false, dustSize: 18, dustOp: 0.4 });
march("of", [OF_S, ...OF_M, OF_H], T_SAME + 0.05, 1.3, { trail: false, dustSize: 18, dustOp: 0.4 });
tl.to(B.units.of.el, { autoAlpha: 0, duration: 0.4 }, T_SAME + 1.5);
// the SUMNER tag leaves once the officer has reached him (label time)
tl.to(B.units.u2.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_ARGUE + 2.1);
// "The answer was the same": the note returns
NOTE(T_SAME + 0.25, END - 0.35);
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 27, 31], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 2.5, cwind: [14, -8], capBoxes: [BW.capBox("target", [1590, 620, 1680, 720], TS1 + 0.4, END + 1)] }) });
}
