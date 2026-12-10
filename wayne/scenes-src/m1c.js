// M1C (m1-3, m1-4), Wayne #24, MOVE 1 THE NIGHT ASSAULT: Stony Point by day, the works, and Wayne's plan. Style W borrow look (lock v2 = r22).
// Build (from wayne/): python3 kit/build_scene.py m1c stony m1-3 m1-4 --borrow
// DAY scene, NO fire at all (no smoke preset, no BW.gl): the plan is drawn as thin SOLID ink arrows on their words.
// FACTS (FACT_NOTES move 1): ~150 ft above the Hudson, water on three sides + marsh / causeway on the west [V]; garrison "more than six hundred"
//   [H], 15 guns [V]; two lines of abatis [V]; a sloop (Vulture) in the river [V] (position unsourced: the ship is NOT captioned); Wayne scouted it
//   himself; right column (Wayne, ~700) through the south marsh, left column (Butler, ~300) along the north side, 20-man axe parties at the heads,
//   Murfree's centre party on the causeway firing as a feint [V]; columns with unloaded muskets, bayonets fixed [V].
// stony map px (kit/PLACES.md + water mask): fort summit 1662,706; abatis_outer 1562,718 (N shore 1556,644 .. S shore 1570,766); abatis_inner
//   1622,709 (1616,650 .. 1628,752); marsh_causeway 1475,733 (the neck between the N cove 1437-1572 x 603-698 and the S cove 1447-1602 x
//   738-783); south_beach 1592,786; north_side 1576,603; vulture 1837,842 (water). The peninsula is land x 1440-1745.
// m1-3 (s 2.45 -> 2.65): frame 0 = the hill by day, three red boxes in the works + the British flag pin; "Stony Point": live label;
//   "Hudson": carved river name; "water on three sides": the camera eases round the point; "a marsh": the light on the marsh;
//   "six hundred British soldiers": two more red boxes; "fifteen guns": three kit gun boxes; "sharpened trees, called abatis": the outer row of
//   sharpened-tree ink strokes, then the inner row; "a warship": a red ship in the river (no name); "Wayne scouted it himself": a blue box west
//   of the marsh + Wayne's banner (blue); "did not think an assault was possible": the works pulse; "made a plan": the camera widens to the
//   whole peninsula.
// m1-4 (s 2.45): "make three": three blue groups west of the marsh (right column, left column, centre party); "the right one wading through the
//   marsh on the south side": a thin solid blue arrow through the south cove to the south end of the works; "the left one along the north
//   shore": the same along the north shore; "muskets would stay unloaded, bayonets fixed": tag UNLOADED by the columns; "Twenty men with
//   axes": a small engineer box (gear) at the head of each column; "cut through the abatis": a gap opens in both rows at each end; "in the
//   centre": a small blue box on the causeway + a short solid arrow up it; "fire as loudly as they could": it pulses (no fire yet).
// Voice pauses (scene s): 3.74-4.10, 7.07-7.64, 11.19-11.55, 13.79-13.98, 14.90-15.26, 16.89-17.60, 19.16-19.51, 22.75-23.25, 24.26-25.07,
//   26.97-27.63, 29.84-30.26, 34.56-35.16, 38.03-38.33, 41.11-41.73, 45.63-46.11, 46.89-47.18, 49.13-49.64, 52.95-.
{
const P1 = "m1-3", P2 = "m1-4";
const T_SP = at(P1, "Stony Point was"), T_HUD = at(P1, "Hudson"), T_WATER = at(P1, "water on three sides"), T_MARSH = at(P1, "a marsh on the fourth"),
  T_600 = at(P1, "six hundred British"), T_GUNS = at(P1, "fifteen guns"), T_ABA = at(P1, "sharpened trees"), T_CALLED = at(P1, "called abatis"),
  T_WAR = at(P1, "a warship"), T_SCOUT = at(P1, "Wayne scouted it himself"), T_NOT = at(P1, "did not think"), T_PLAN = at(P1, "Then he made a plan");
const T_THREE = at(P2, "make three"), T_TWO = at(P2, "Two columns"), T_RIGHT = at(P2, "the right one wading"), T_LEFT = at(P2, "the left one along"),
  T_UNL = at(P2, "stay unloaded"), T_AXES = at(P2, "Twenty men with axes"), T_CUT = at(P2, "cut through the abatis"), T_CEN = at(P2, "in the centre"),
  T_CWAY = at(P2, "march up the causeway"), T_LOUD = at(P2, "fire as loudly");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
camera([[0, 1640, 712, 2.45], [T_WATER + 0.2, 1650, 712, 2.55, "sine.inOut"], [T_600, 1640, 716, 2.65, "sine.inOut"], [T_WAR - 0.4, 1660, 740, 2.6, "sine.inOut"],
  [T_SCOUT + 0.5, 1560, 730, 2.5, "power2.inOut"], [T_PLAN, 1566, 728, 2.5], [T_THREE + 0.6, 1548, 718, 2.42, "sine.inOut"], [T_AXES, 1552, 716, 2.45],
  [T_CEN + 0.6, 1540, 720, 2.5, "sine.inOut"], [END, 1544, 718, 2.52]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("JULY 1779");
BW.legend(T_600 + 1.2, END + 1, [{ name: "Americans", sub: "Wayne's light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: the garrison in the works on the summit (they shift: not idle) + the British flag on the works
const RD = { i1: [1648, 676], i2: [1702, 700], i3: [1648, 736], i4: [1594, 705], i5: [1722, 728] };
["i1", "i2"].forEach((id, i) => { UNIT(id, "british", RD[id], "infantry", { ech: "II" }); B.move(id, 0.5 + i * 0.4, 3.0, RD[id][0] + 3, RD[id][1] - 2); });
UNIT("i3", "british", RD.i3, "infantry", { ech: "II" });
SIDEFLAG("gb", "i1");
PLACE_LABEL("Stony Point", [1690, 662], T_SP + 0.3, { dx: 30, dy: -64, size: 30 });
RIVER("hudson", "Hudson", T_HUD + 0.05, { near: [1830, 640], s: 2.55 });
// "water on three sides": the shore of the point pulses (a light ring) ; "a marsh on the fourth": the light on the marsh
focus([1690, 706], 80, T_WATER + 0.1, T_MARSH - 0.2);
focus([1488, 735], 62, T_MARSH + 0.1, T_600 + 0.6);
// "six hundred British soldiers": two more boxes; "fifteen guns": three kit gun boxes in the works
UNIT("i4", "british", RD.i4, "infantry", { ech: "II", t: T_600 + 0.1 }); UNIT("i5", "british", RD.i5, "infantry", { ech: "II", t: T_600 + 0.25 });
const GN = { g1: [1676, 706], g2: [1690, 668], g3: [1682, 742] };
Object.entries(GN).forEach(([id, p], i) => UNIT(id, "british", p, "artillery", { ech: "", t: T_GUNS + 0.1 + i * 0.15 }));
// "two lines of sharpened trees, called abatis": rows of sharpened-tree ink strokes across the hill (outer, then inner), drawn on
const NS_ = "http://www.w3.org/2000/svg", ABA = {};
const ABATIS = (key, a, b, t, n) => { const g = document.createElementNS(NS_, "g"); OVL.appendChild(g); const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy),
    ux = dx / L, uy = dy / L, ox = -uy, oy = ux;   // ox,oy = across the row (points west, the side the attack comes from)
  const w = ox < 0 ? 1 : -1, list = [];
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, x = a[0] + dx * k + (i % 2 ? 1.2 : -1.2) * ox, y = a[1] + dy * k + (i % 2 ? 1.2 : -1.2) * oy;
    const tx = x + w * ox * 9, ty = y + w * oy * 9;   // the sharpened tip toward the attacker
    const p = document.createElementNS(NS_, "path");
    p.setAttribute("d", `M${(x - w * ox * 3).toFixed(1)} ${(y - w * oy * 3).toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)} M${(x + w * ox * 2).toFixed(1)} ${(y + w * oy * 2).toFixed(1)} l${(w * ox * 3 + ux * 3).toFixed(1)} ${(w * oy * 3 + uy * 3).toFixed(1)} M${(x + w * ox * 2).toFixed(1)} ${(y + w * oy * 2).toFixed(1)} l${(w * ox * 3 - ux * 3).toFixed(1)} ${(w * oy * 3 - uy * 3).toFixed(1)}`);
    p.setAttribute("stroke", "#2a1f12"); p.setAttribute("stroke-width", "1.5"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("fill", "none");
    p.style.filter = "drop-shadow(0 0 1px rgba(240,230,200,.55))"; g.appendChild(p); gsap.set(p, { autoAlpha: 0 });
    tl.to(p, { autoAlpha: 1, duration: 0.12 }, t + 0.9 * k); list.push([p, k]); }
  ABA[key] = list; return g; };
ABATIS("outer", [1556, 644], [1570, 766], T_ABA + 0.05, 22);
ABATIS("inner", [1616, 650], [1628, 752], T_CALLED + 0.05, 18);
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
const WORKS = FORT(0);   // the upper works on the summit from frame 0 (= the hook scenes, m1d, m1e)
// "a warship anchored in the river": a red ship (placeholder position, no caption)
UNIT("ship", "british", [1806, 812], "ship", { ech: "", px: 64, t: T_WAR + 0.05 });
// "Wayne scouted it himself": a blue box on the high ground west of the marsh + Wayne's banner
const W0 = [1402, 782];
UNIT("w0", "allies", W0, "infantry", { ech: "", t: T_SCOUT + 0.05 });
const WAY = BANNER("wayne", "Anthony Wayne", "us", "w0", T_SCOUT + 0.1, { side: "sw" });
// "did not think an assault was possible": the works pulse
["i1", "i2", "i3", "i4", "i5", "g1", "g2", "g3"].forEach((id, i) => PULSE(BLK(id), T_NOT + 0.2 + i * 0.05, 1.12));
// ---------------------------------------------------------------------------------------------------------------------------------
// m1-4: "he would make three": the right column (w0 + r2), the left column (l1, l2), the centre party (c1) west of the marsh
UNIT("r2", "allies", [1436, 818], "infantry", { ech: "II", t: T_THREE + 0.05 });
UNIT("l1", "allies", [1414, 664], "infantry", { ech: "II", t: T_THREE + 0.2 }); UNIT("l2", "allies", [1384, 640], "infantry", { ech: "II", t: T_THREE + 0.3 });
UNIT("c1", "allies", [1388, 734], "infantry", { ech: "", t: T_THREE + 0.45 });
// "the right one wading through the marsh on the south side" / "the left one along the north shore": thin solid blue arrows (the plan)
arw({ pts: [[1420, 786], [1470, 792], [1530, 796], [1592, 788], [1636, 766], [1660, 738]], side: "carth", t: T_RIGHT + 0.1, dur: 1.6, width: AW(2.45, 9) });
arw({ pts: [[1426, 650], [1462, 632], [1510, 612], [1568, 612], [1612, 640], [1650, 676]], side: "carth", t: T_LEFT + 0.1, dur: 1.6, width: AW(2.45, 9) });
// "muskets would stay unloaded, bayonets fixed": the tag by the columns
wstampL("UNLOADED", 1452, 704, T_UNL + 0.05, T_AXES - 0.2, null, 48);
// "Twenty men with axes would lead each column": a small engineer box at each head; "cut through the abatis": a gap opens in both rows at each end
UNIT("ax1", "allies", [1446, 790], "engineers", { ech: "", t: T_AXES + 0.05 }); UNIT("ax2", "allies", [1444, 642], "engineers", { ech: "", t: T_AXES + 0.2 });
march("ax1", [[1446, 790], [1500, 794], [1552, 786]], T_CUT - 1.2, 1.6, { dustSize: 14, dustOp: 0.3, trail: false });
march("ax2", [[1444, 642], [1490, 622], [1536, 628]], T_CUT - 1.1, 1.6, { dustSize: 14, dustOp: 0.3, trail: false });
const GAP = (key, k0, k1, t) => ABA[key].filter(([, k]) => k >= k0 && k <= k1).forEach(([p], i) => tl.to(p, { autoAlpha: 0, rotation: 30, transformOrigin: "50% 50%", duration: 0.25 }, t + i * 0.06));
GAP("outer", 0.0, 0.14, T_CUT + 0.4); GAP("outer", 0.86, 1.0, T_CUT + 0.5); GAP("inner", 0.0, 0.14, T_CUT + 0.9); GAP("inner", 0.86, 1.0, T_CUT + 1.0);
// "in the centre, one small party ... march up the causeway": a short solid arrow up the causeway; "fire as loudly as they could": it pulses
march("c1", [[1388, 734], [1430, 733]], T_CEN + 0.2, 1.2, { dustSize: 12, dustOp: 0.25, trail: false });
arw({ pts: [[1446, 733], [1490, 730], [1532, 724]], side: "carth", t: T_CWAY + 0.1, dur: 1.0, width: AW(2.5, 9) });
[0, 0.45, 0.9].forEach((d) => PULSE(BLK("c1"), T_LOUD + 0.1 + d, 1.25));
if (GD.var.audit) LABEL_AUDIT([2, 10, 20, 30, 40, 50], { show: true });
}
