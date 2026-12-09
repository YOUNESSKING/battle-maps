// M1E (m1-7), Wayne #24, MOVE 1 THE NIGHT ASSAULT: Fleury into the fort, the capture, the ledger, the letter (archive insert), method card 1.
// Style W borrow look (lock v2 = r22). Build (from wayne/): python3 kit/build_scene.py m1e stony m1-7 m1-7 --borrow
// NIGHT (LIVING night at frame 0, no tween). NO fire (the columns storm with the bayonet: dust, no flash; no smoke preset, BW.gl not called).
// FACTS (FACT_NOTES move 1): Fleury first in, struck the British flag [V/H]; ~30 minutes [V]; US 15 killed, 83 wounded [V]; British 20 killed,
//   74 wounded, 472 prisoners [V official] -> "more than four hundred and seventy"; quarter given; Wayne to Washington before dawn, "Our officers
//   and men behaved like men who are determined to be free" [V].
// m1-7 (s 2.6 -> 2.9 -> 2.75): frame 0 = m1d's last frame (the southern column at the south end of the works, the northern at the north end, the
//   centre party on the causeway, the garrison, Wayne's banner, the watch at Midnight); "A French volunteer": a blue box steps out of the
//   southern column; "Fleury": its tag FLEURY; "the first man into the fort": it runs up to the flag on the summit, both columns storm in
//   (dust, no flash), the garrison boxes they reach are hit; "tore down the British flag": the flag on the works falls; "In about thirty
//   minutes, it was over": both columns meet on the summit, the garrison is captured (grey), FORM 1 blue hatching of the hill; the ledger
//   (THE ARMIES steps out), each number on its words; "given quarter": the light on the captured garrison; "Before dawn, Wayne wrote" ..
//   "determined to be free.": the map stays calm (the coordinator splices the archive insert over it); "the first part of Wayne's method": the
//   light on Wayne's banner; method card THE WAYNE METHOD 1. PLAN EVERY STEP on "Plan every step" (alone to the end).
// Voice pauses (scene s): 3.51-3.90, 5.51-5.82, 7.54-8.09, 9.97-10.53, 13.53-14.10, 15.86-16.07, 17.28-17.62, 20.14-20.59, 23.12-23.32,
//   25.98-26.51, 27.28-27.62, 29.07-29.57, 33.50-34.35, 36.47-36.97, 39.14-39.51, 41.80-.
{
const P = "m1-7";
const T_FRENCH = at(P, "A French volunteer"), T_FLEURY = at(P, "de Fleury"), T_FIRST = at(P, "the first man into the fort"), T_TORE = at(P, "tore down the British flag"),
  T_OVER = at(P, "In about thirty minutes"), T_15 = at(P, "Fifteen Americans"), T_83 = at(P, "eighty-three wounded"), T_BL = at(P, "The British lost"),
  T_20 = at(P, "twenty killed"), T_74 = at(P, "seventy-four wounded"), T_470 = at(P, "more than four hundred and seventy"), T_THOUGH = at(P, "And though Wayne's men"),
  T_QUART = at(P, "the garrison was given quarter"), T_DAWN = at(P, "Before dawn"), T_FREE = at(P, "determined to be free"), T_PART = at(P, "That was the first part"),
  T_PLAN = at(P, "Plan every step"), T_KNOWS = at(P, "every man knows");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night", lightK: 0.72 });
camera([[0, 1580, 724, 2.6], [T_FRENCH + 1.0, 1600, 722, 2.7, "sine.inOut"], [T_FIRST + 0.6, 1640, 712, 2.9, "power2.inOut"], [T_OVER + 1.0, 1646, 712, 2.9],
  [T_15 - 0.2, 1640, 716, 2.75, "sine.inOut"], [T_PART, 1636, 716, 2.75], [T_PLAN + 1.5, 1628, 714, 2.8, "sine.inOut"], [END, 1626, 714, 2.82]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); };
// plaque (cut continuity: the watch at Midnight is up at frame 0), THE ARMIES (up at frame 0; steps out for the ledger)
BW.dateNow("15 JULY 1779");
BW.time(0, { hands: "00:00", header: "15 JULY 1779", label: "Midnight" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach(NOW0); }
const ARMIES = [{ name: "Americans", sub: "Wayne's light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }];
BW.legend(0, T_15 - 0.5, ARMIES); NOW0(BW.O.root.querySelector(".legend"));
BW.legend(T_THOUGH + 0.4, T_PLAN - 0.4, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m1d's end state
const NS_ = "http://www.w3.org/2000/svg";
const ABATIS = (pts) => { const g = document.createElementNS(NS_, "g"); let sp = "";
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 5.6));
    for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
      sp += `M${(x + 3).toFixed(1)} ${y.toFixed(1)} L${(x - 9).toFixed(1)} ${(y + (k % 2 ? 1.2 : -1.2)).toFixed(1)} M${(x + 2).toFixed(1)} ${y.toFixed(1)} l3 3 M${(x + 2).toFixed(1)} ${y.toFixed(1)} l3 -3 `; } }
  g.innerHTML = `<path d="${sp}" fill="none" stroke="#2a1f12" stroke-width="1.5" stroke-linecap="round"/>`; g.style.filter = "drop-shadow(0 0 1px rgba(240,230,200,.55))"; OVL.appendChild(g); return g; };
ABATIS([[1556, 644], [1563, 705], [1570, 766]]); ABATIS([[1616, 650], [1622, 701], [1628, 752]]);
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
const WORKS = FORT(0);   // = m1c / m1d; taken on "it was over"
const RD = { i1: [1651, 674], i2: [1705, 698], i3: [1646, 740], i4: [1604, 742], i5: [1722, 728], g1: [1676, 706], g2: [1690, 668], g3: [1682, 742] };
Object.entries(RD).forEach(([id, p]) => UNIT(id, "british", p, id[0] === "g" ? "artillery" : "infantry", { ech: id[0] === "g" ? "" : "II" }));
UNIT("ship", "british", [1806, 812], "ship", { ech: "", px: 64 });
const FLAG = SIDEFLAG("gb", "i1");
const BL0 = { s0: [1640, 770], s1: [1614, 778], s2: [1588, 780], n0: [1590, 640], n1: [1562, 630], c0: [1546, 722] };
Object.entries(BL0).forEach(([id, p]) => { UNIT(id, "allies", p, "infantry", { ech: "" }); const d = document.createElement("div");   // the hat papers (m1d)
  d.style.cssText = "position:absolute;right:3px;top:3px;width:11px;height:9px;background:#fbf8ef;border:1px solid #1e1a14;box-shadow:0 0 4px rgba(255,255,255,.8);pointer-events:none"; BLK(id).appendChild(d); });
const WAY = BANNER("wayne", "Anthony Wayne", "us", "s0", 0, { side: "se", pop: 1.4, bright: 1.18 });
// "A French volunteer ... de Fleury": a blue box steps out at the head of the southern column, its tag on his name
UNIT("fl", "allies", [1662, 762], "infantry", { ech: "", name: "FLEURY", nameAt: T_FLEURY + 0.05, t: T_FRENCH + 0.2 });
// "the first man into the fort": he runs up to the flag; both columns storm in (dust, no flash); the boxes they reach are hit
const DUST = { dustSize: 20, dustOp: 0.5, trail: false };
march("fl", [[1662, 762], [1636, 744], [1628, 716], [1626, 688]], T_FIRST - 0.2, 1.5, DUST);
const BL1 = { s0: [1630, 718], s1: [1664, 762], s2: [1610, 766], n0: [1626, 652], n1: [1592, 662], c0: [1578, 716] };
Object.keys(BL1).forEach((id, i) => march(id, [BL0[id], BL1[id]], T_FIRST + 0.3 + i * 0.1, 1.9, DUST));
[["i4", [1612, 766]], ["i3", [1664, 762]], ["i1", [1626, 688]]].forEach(([id, from], i) => BW.hit(id, T_FIRST + 1.4 + i * 0.15, { from, at: RD[id], loss: 0.12, marks: 1, shaken: true, until: END }));
// "tore down the British flag": the flag on the works falls
tl.to(FLAG, { rotation: -85, transformOrigin: "0% 100%", duration: 0.5, ease: "power2.in" }, T_TORE + 0.2); tl.to(FLAG, { autoAlpha: 0, duration: 0.5 }, T_TORE + 0.7);
PULSE(BLK("fl"), T_TORE + 0.3, 1.25);
// "In about thirty minutes, it was over": both columns meet on the summit; the garrison captured (grey); blue hatching of the hill
march("s0", [BL1.s0, [1640, 724]], T_OVER + 0.05, 1.0, { dustSize: 14, dustOp: 0.3, trail: false }); march("n0", [BL1.n0, [1628, 658]], T_OVER + 0.1, 1.0, { dustSize: 14, dustOp: 0.3, trail: false });
Object.keys(RD).forEach((id, i) => BW.captured(id, T_OVER + 0.4 + i * 0.07));
HATCH([[[1556, 644], [1600, 638], [1660, 662], [1700, 673], [1738, 716], [1720, 727], [1660, 748], [1602, 780], [1570, 766]]], "allies", T_OVER + 0.2);
REDOUBT_TAKEN(WORKS, T_OVER + 0.2);   // the works taken: the rim turns blue
B.move("ship", T_OVER + 0.6, 7, 1880, 900);   // the ship slips away down the river (no caption)
// the ledger, each number on its words (THE ARMIES stepped out); alone ~10 s
BW.O.ledger.show(T_15 - 0.05, { title: "STONY POINT", sub: "killed, wounded and prisoners" });
BW.rowParts("blue", [["Americans: 15 killed", T_15 + 0.05]]); BW.rowParts("blue", [["83 wounded", T_83 + 0.1]]);   // one short row each (a long row wraps)
BW.rowParts("red", [["British: 20 killed", T_20 + 0.05]]); BW.rowParts("red", [["74 wounded", T_74 + 0.1]]); BW.rowParts("red", [["470+ prisoners", T_470 + 0.2]]);
BW.O.ledger.hide(T_THOUGH + 0.1);
// "the garrison was given quarter when it surrendered": the light on the captured garrison
focus([1676, 712], 70, T_QUART + 0.05, T_DAWN - 0.2);
// "Before dawn, Wayne wrote" .. "determined to be free.": calm (the archive insert covers it)
// "That was the first part of Wayne's method": the light on Wayne's banner; method card 1 on "Plan every step"
focus([1640, 724], 60, T_PART + 0.1, T_PLAN + 1.0);
PULSE(WAY.firstElementChild, T_PART + 0.5, 1.12);
GG.METHOD = ["PLAN EVERY STEP", "ATTACK THE TRAP", "TRAIN FIRST"]; GG.METHOD_TITLE = "THE WAYNE METHOD";
const MC = GG.method(1, T_PLAN - 0.15, null, [T_PLAN + 0.05]); MC.querySelector(".inner").style.background = "rgb(18,16,12)"; MC.style.top = "150px";
// "every man knows exactly where to go": the blue boxes on the summit pulse
["s0", "s1", "s2", "n0", "n1", "c0", "fl"].forEach((id, i) => PULSE(BLK(id), T_KNOWS + 0.2 + i * 0.07, 1.15));
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38], { show: true });
}
