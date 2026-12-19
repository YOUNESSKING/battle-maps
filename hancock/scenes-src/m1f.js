// M1F (m1-9, m1-10), Winfield Scott Hancock #26, MOVE 1 THE DAM: 23 minutes; the ledger; that night the line abandoned (hatching); McClellan: turned the
// enemy's left; HANCOCK THE SUPERB; method card row 1 TAKE WHAT THEY LEAVE. m1-10 is covered by an archive still (archive_inserts.json): still map.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset).
// FACTS (FACTS_A 1.5-1.8): "Twenty-three minutes" [S]; Hancock 10 k + 88 w + 31 m = 129 ("about 130") [S]; Confederates ~500 (Hancock's estimate 530,
//   Early's brigade returns 508) [H]; "The Fifth North Carolina was annihilated" (his words) [S]; the line abandoned in the night [S]; McClellan
//   6 May: Hancock's engagement "had the effect to turn the left of the enemy's line of works" [S]; the press name "Hancock the Superb" [S].
// Beats (pauses 1.88-2.31, 4.50-5.06, 11.03-11.67, 14.80-15.48, 18.88-19.10, 20.73-21.25, 22.37-23.10, 23.61-24.02, 26.59-27.43; m1-10 from 27.43;
//   end 34.29): frame 0 = m1e's end. "It was over": the ledger WILLIAMSBURG (THE ARMIES out), rows on "twenty-three minutes" / "a hundred and
//   thirty" / "five hundred" / "annihilated"; the line walks back up to the crest. "That night": night light; "abandoned the whole Williamsburg
//   line": the fort garrison marches off W, every red work turns blue S -> N, blue hatching on the line; "McClellan reported": his banner on the
//   centre; "turned the enemy's left": a thin blue arrow round the line's left; "Hancock the Superb": the newspaper headline card, Hancock's banner
//   pulses; "take what the enemy leaves you": method card THE HANCOCK METHOD row 1 (alone to the cut; m1-10 under the archive still).
// Build (from hancock/): python3 kit/build_scene.py m1f wburg m1-9 m1-10 --borrow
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
const P = "m1-9", Q = "m1-10";
const T_OVER = at(P, "It was over"), T_23 = at(P, "twenty-three minutes"), T_HL = at(P, "Hancock lost about"), T_130 = at(P, "a hundred and thirty men"),
  T_CL = at(P, "The Confederates lost about"), T_500 = at(P, "five hundred"), T_NC = at(P, "one North Carolina regiment"), T_ANN = at(P, "was annihilated"),
  T_NIGHT = at(P, "That night"), T_ABAN = at(P, "abandoned the whole Williamsburg line"), T_MCC = at(P, "McClellan reported"), T_LEFT = at(P, "turned the enemy's left"),
  T_PAPERS = at(P, "the papers had a new name for him"), T_SUP = at(P, "Hancock the Superb"), T_RULE = at(P, "Rule one"), T_TAKE = at(P, "take what the enemy leaves you"),
  T_GIVE = at(P, "do not give it back");
const T_YEAR = at(Q, "A year later");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "morning", lightK: 0.85 });
LIGHT("dusk", T_NIGHT + 0.05, 2.2, 0.5);   // "That night": a dusk grade (r1 critic A: the night ramp snapped the units black; Stuart m1d fix)
const C0 = [1680, 575, 2.9], CW = [1600, 700, 1.6];   // C0 = m1e's last framing
camera([[0, ...C0], [T_OVER + 0.3, 1682, 575, 2.9], [T_NIGHT - 0.2, 1680, 585, 2.6, "sine.inOut"], [T_ABAN + 1.4, ...CW, "power2.inOut"], [T_SUP, ...CW],
  [T_RULE + 0.4, 1640, 660, 1.75, "sine.inOut"], [END, 1645, 640, 1.78, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
CLOCK0("17:10");
BW.legend(0, 0.4, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());   // T_OVER = the scene start: out at once (a fade-out before 0.05 would be killed by NOW0)
BW.legend(T_ABAN + 0.4, T_SUP - 0.25, ARMIES);   // fix1: steps out for the headline card
// frame 0 (as m1e ends): the works, the fort garrison, the Union centre, Hancock's line at the foot of the slope, the garrison in R11, the battery;
//   Early's brigade gone back into the woods (two small grey groups of stragglers left where they broke)
const W = WORKS({ rhTaken: true });
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "" }));
UNIT("fg", "british", FGUN, "artillery", { ech: "" });
Object.entries(UC).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "" }));
const FT = Object.fromEntries(Object.entries(CREST).map(([k, p]) => [k, [p[0] + NV[0] * 26, p[1] + NV[1] * 26]]));   // = m1e end (fix1)
["h1", "h2", "h3", "h4"].forEach((id) => UNIT(id, "allies", FT[id], "infantry", { ech: "" }));
UNIT("h5", "allies", H5_IN, "infantry", { ech: "" }); UNIT("hg", "allies", HG_BACK, "artillery", { ech: "" });
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", "h4", 0, { side: "ne" });
// "It was over in twenty-three minutes": the line comes back up to the crest (no idle boxes); the ledger, each row on its words (THE ARMIES out)
["h1", "h2", "h3", "h4"].forEach((id, i) => march(id, [FT[id], CREST[id]], T_OVER + 0.3 + i * 0.1, 3.0, { trail: false, dustSize: 16, dustOp: 0.3 }));
BW.O.ledger.show(T_OVER - 0.05, { title: "WILLIAMSBURG", sub: "5 May 1862" });   // fix1: no unspoken sub-line
BW.rowParts("blue", [["Over in ", T_OVER + 0.05], ["23 minutes", T_23 + 0.1]]);
BW.rowParts("blue", [["Lost ", T_HL + 0.05], ["about 130", T_130 + 0.1]]);
BW.rowParts("red", [["Lost ", T_CL + 0.05], ["about 500", T_500 + 0.1]]);
BW.rowParts("red", [["One regiment ", T_NC + 0.05], ["\u201Cannihilated\u201D", T_ANN + 0.1]]);
BW.O.ledger.hide(T_NIGHT - 0.1);
// "That night, the Confederates abandoned the whole Williamsburg line": the fort garrison marches off W and fades; every red work turns blue
//   S -> N; blue hatching over the line (FORM 1: the ground changes hands)
["g1", "g2", "g3", "fg"].forEach((id, i) => { const p = id === "fg" ? FGUN : FG[id]; march(id, [p, [p[0] - 70, p[1] - 30]], T_NIGHT + 0.6 + i * 0.1, 2.4, { trail: false, dustSize: 18, dustOp: 0.3 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_NIGHT + 2.6 + i * 0.1); });
const ORDER = ["r1", "r2", "r3", "r4", "r5", "fm", "r7", "n8", "n9", "r12", "r13"];
ORDER.forEach((k, i) => REDOUBT_TAKEN(W[k], T_ABAN + 0.3 + i * 0.12));
HATCH(BAND(LINEPTS, 34), "allies", T_ABAN + 0.3, { hold: 2.6 });
// fix1: on the wide shot the four crest boxes would touch (28 map px x1.6 = 45 px): h1 and h3 close up into h2 / h4 and fade (one line, 2 boxes)
[["h1", "h2"], ["h3", "h4"]].forEach(([a, b], i) => { march(a, [CREST[a], [(CREST[a][0] + CREST[b][0]) / 2, (CREST[a][1] + CREST[b][1]) / 2]], T_NIGHT + 0.4 + i * 0.1, 1.2, { trail: false, dust: false });
  tl.to(B.units[a].el, { autoAlpha: 0, duration: 0.6 }, T_NIGHT + 1.0 + i * 0.1); });
SFX("hit", T_ABAN + 0.35);
// "McClellan reported that Hancock's fight had turned the enemy's left": McClellan's banner on the centre; a thin blue arrow round the line's left
const MB = BANNER("mcclellan", "George McClellan", "us", "u2", T_MCC + 0.05, { side: "se", until: T_RULE - 0.2 });
arw({ pts: [[1716, 566], [1650, 610], [1585, 668], [1530, 735], [1490, 790]], side: "carth", t: T_LEFT + 0.05, dur: 1.4, width: AW(1.6, 10) });
// "and the papers had a new name for him: Hancock the Superb": a newspaper headline card; his banner pulses
const NEWS = scr0(`<div style="padding:16px 52px 20px;background:linear-gradient(#efe7d3,#ddd1b3);border:1.5px solid #5d5236;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1deg)">
  <div style="border-top:2px solid #2a2418;border-bottom:1px solid #2a2418;padding:4px 0 6px;font-family:Georgia,serif;font-size:58px;font-weight:700;color:#1d1810;letter-spacing:.04em">HANCOCK THE SUPERB</div></div>`,
  "left:0;right:0;top:56px;display:flex;justify-content:center;");   // fix r1 (critic A): up at the top edge, clear of Hancock's banner (its top ~y 275)
tl.fromTo(NEWS, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_SUP + 0.05);
tl.to(NEWS, { autoAlpha: 0, duration: 0.35 }, T_RULE - 0.15); SFX("tick", T_SUP + 0.1);
PULSE(HB.firstElementChild, T_SUP + 0.3, 1.14);
// "Rule one: take what the enemy leaves you, and do not give it back": the method card, row 1 only (on its words), alone to the cut
GG.METHOD = ["TAKE WHAT THEY LEAVE", "BUY THE MINUTES", "STAND WHERE IT HITS"]; GG.METHOD_TITLE = "THE HANCOCK METHOD";
const MC = GG.method(1, T_TAKE - 0.15, null, [T_TAKE + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
focus(RH, 70, T_GIVE + 0.1, END + 1);
// m1-10 "A year later ..." is covered by an archive still (archive_inserts.json): the map stays still under it
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 33], { show: true });
}
