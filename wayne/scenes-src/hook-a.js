// HOOK-A (hook-1, hook-2), Anthony Wayne #24. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-a hwide hook-1 hook-2 --borrow --inset stony
// Model: scenes-src-custer-ref/hook-a.js. The film's first ~8.8 s are the DIVE BLOCK (dive/films/wayne.json: the v6 3D world + clouds + dive
// over `hwide`, landing on `stony` round the fort), composited over this scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6 s, so this
// scene's camera is the r22 path (wide -> fall -> land) and HOLDS the landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey).
// SW = 7.4: landing SW + 1.4 = 8.8 s, 0.55 s before "to a British fort on a rock called Stony Point" (9.35); the dive's camera moves from frame 0.
// Voice (voice.wav word onsets, scene s = film s): "In the summer of" 0-0.94 | "seventeen seventy-nine," 0.99-2.06 | pause 2.06-2.69 |
//   "the Revolution was losing its road across the Hudson," 2.69-5.46 ("losing" ~3.75, "Hudson" ~5.15) | pause 5.46-6.12 |
//   "the ferry between New England and the rest of the states," 6.12-8.68 | pause 8.85-9.35 | "to a British fort on a rock called Stony Point."
//   9.35-12.09 ("British" 9.65, "Stony Point" 11.52) || hook-2: "More than six hundred British soldiers held it," 13.04-15.52 ("six hundred"
//   13.77, "British soldiers" 14.32) | pause 15.52-16.0 | "with fifteen cannon." 16.0-17.0 ("fifteen" 16.26) | pause 17.0-17.82 |
//   "In about thirty minutes," 17.82-18.99 | "in the middle of the night," 19.07-20.12 | pause 20.12-20.55 | "American light infantry took the
//   fort," 20.55-22.64 ("took" 21.88) | pause 22.64-23.2 | "and almost every man inside it." 23.2-24.96 | 24.96-25.82 silence.
// Beats: under the dive (dive/films/wayne.json): blue Continental boxes round West Point + in the hills west of the river, the red box on Stony
//   Point from frame 0, plaque SUMMER 1779 on "seventeen seventy-nine" (1.05), the red box on Verplanck's Point drops on "losing" (3.85), the carved
//   "Hudson" on its word (5.15), the King's Ferry ink trace on "the ferry" (6.15), white-out, landing on the fort (8.8).
//   2D (from the hand-off): stony CLOSE look (= hook-c / hook-d / hook-b), day: the British works on the summit (3 red boxes), two rows of abatis
//   (sharpened-tree lines across the neck); "British fort": the British pole flag on the works; "Stony Point": the live place name; "six hundred":
//   the 600+ card (hit), BRITISH SOLDIERS on its words; "fifteen cannon": three kit gun boxes drop into the works + 15 CANNON on the card; "In about
//   thirty minutes": the camera widens, the blue columns appear at both ends of the marsh + the centre party on the causeway; "in the middle of
//   the night": night falls (LIGHT with its start value), the plaque turns to Night; the columns march in (dust); "American light infantry": THE
//   ARMIES; "took the fort": they reach the works, blue hatching on the hill, the British flag comes down; "almost every man inside it": the red
//   boxes go grey one by one (captured). Then a dip to black (hook-c rewinds to midnight). No fire in this scene (bayonets; the fire is hook-c/d).
//   No hero name (hook-b).
const H1 = "hook-1", H2 = "hook-2";
// every phrase checked to exist (at() throws on a missing phrase); the measured onsets in voice.wav win where at()'s estimate differs
const _p = [at(H1, "seventeen seventy-nine"), at(H1, "losing its road across the Hudson"), at(H1, "the ferry between New England"), at(H1, "a British fort"),
  at(H1, "Stony Point"), at(H2, "More than six hundred"), at(H2, "British soldiers"), at(H2, "fifteen cannon"), at(H2, "In about thirty minutes"),
  at(H2, "in the middle of the night"), at(H2, "American light infantry"), at(H2, "took the fort"), at(H2, "almost every man inside it")];
const W_ = { brit: 9.65, stony: 11.52, six: 13.77, sold: 14.32, fifteen: 16.26, thirty: 17.82, night: 19.07, amer: 20.55, took: 21.88, every: 23.2 };
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `hwide`; the stony map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1 });
const ST = INSET("stony", { s0: 2.2, s1: 2.8, close: true });   // the CLOSE look from the landing on (= hook-c / hook-d / hook-b): one woods style across the cuts
const PP = (x, y) => [ST.box[0] + x * ST.k, ST.box[1] + y * ST.k];          // stony map px -> hwide map px
const SP = (s) => s / ST.k;                                                  // stony camera scale -> hwide camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]); c = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (dive/films/wayne.json): target TGT = the landed centre, swap SW = 7.4, landing SW + 1.4 = 8.8; CEND (= landKey) held SW + 0.75 .. SW + 1.8
const SW = 7.4, LC = [1615, 715], TGT = PP(...LC);
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [...TGT, SP(3.2)];                          // landed: the fort hill, both coves of the marsh, the river east of the point
const CWD = [...PP(1590, 712), SP(2.7)];                 // "In about thirty minutes": widen so the causeway and both ends of the marsh are in frame
const CTK = [...PP(1632, 708), SP(3.15)];                // "took the fort": push onto the works
{ const A0 = [TGT[0] + 70, TGT[1] + 60, 1.05], A1 = [TGT[0] + 35, TGT[1] + 30, 1.15], AD = [TGT[0], TGT[1] - 1, 16.0];
  seg(0, 5.6, A0, A1, "sine.inOut");
  SEGS.push({ t0: 5.6, t1: SW, a: A1, b: AD, e: gsap.parseEase("power2.in"), path: true }); SEGS.sort((p, q) => p.t0 - q.t0);
  seg(SW, TZ1, [AD[0], AD[1], 18.5], CEND, "power2.out"); }
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
seg(THOLD + 0.02, W_.six - 0.1, CEND, [...PP(1622, 714), SP(3.3)], "sine.inOut");   // a slow push onto the works through "Stony Point" (never static)
seg(W_.thirty - 0.1, W_.amer, [...PP(1622, 714), SP(3.3)], CWD, "sine.inOut");
seg(W_.took - 0.4, END, CWD, CTK, "sine.inOut");
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "seventeen seventy-nine" -> SUMMER 1779 lands with a hit + shake (the stamp of the first second) = the dive's plaque
// ---------------------------------------------------------------------------------------------------------------------------------
const TP = 1.05;
{ const d = B.date("Summer 1779", TP);
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-1 on `hwide` wide (under the dive; the same layout as the dive pins, hidden before the swap)
// ---------------------------------------------------------------------------------------------------------------------------------
const WB = [[1395, 205], [1462, 238], [1290, 330], [1322, 440], [1238, 560]];   // = films/wayne.json blue box pins (West Point + the hills west of the river)
WB.forEach((p, i) => UNIT("w" + i, "allies", p, "infantry", { ech: "X" }));
UNIT("sp", "british", [1360, 778], "infantry", { ech: "X" });
UNIT("vp", "british", [1414, 734], "infantry", { ech: "X", t: 3.85 });
SIDEFLAG("gb", [1446, 712], 0, SW - 0.3); SIDEFLAG("us", [1352, 252], 0, SW - 0.3);
hideU(["w0", "w1", "w2", "w3", "w4", "sp", "vp"], SW - 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed on Stony Point (inset, stony px): the works, the abatis, the garrison
// ---------------------------------------------------------------------------------------------------------------------------------
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.3 }, o.until); return id; };
// the abatis: two rows of felled, sharpened trees across the neck below the works (stony px; drawn as a dark trunk line with spikes pointing west)
const ABATIS = (pts, t, o = {}) => { const g = document.createElementNS(NSs, "g"), pp = pts.map((q) => PP(...q)); let d = "M" + pp.map((q) => q.join(" ")).join(" L"), sp = "";
  for (let i = 1; i < pp.length; i++) { const a = pp[i - 1], b = pp[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 0.85));
    for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, s = k % 2 ? 0.55 : 0.75;
      sp += `M${x.toFixed(2)} ${y.toFixed(2)} L${(x - s).toFixed(2)} ${(y - s * 0.45).toFixed(2)} M${x.toFixed(2)} ${y.toFixed(2)} L${(x - s).toFixed(2)} ${(y + s * 0.45).toFixed(2)} `; } }
  g.innerHTML = `<path d="${d}" fill="none" stroke="#2a2114" stroke-width="0.13" stroke-linecap="round" stroke-linejoin="round"/><path d="${sp}" fill="none" stroke="#3b2e1b" stroke-width="0.09" stroke-linecap="round"/>`;
  g.style.opacity = 0; OVL.appendChild(g); tl.to(g, { opacity: 0.9, duration: 0.4 }, t); return g; };
const AB_OUT = [[1566, 636], [1560, 668], [1561, 702], [1565, 736], [1572, 764]], AB_IN = [[1618, 646], [1613, 676], [1615, 708], [1622, 738], [1630, 754]];
ABATIS(AB_OUT, SW + 0.3); ABATIS(AB_IN, SW + 0.3);
const RW = { r0: [1662, 690], r1: [1700, 712], r2: [1640, 730], p0: [1588, 700], p1: [1592, 738] };   // p0 / p1: the pickets in the outer works          // the garrison in the upper works (summit)
Object.entries(RW).forEach(([id, p], i) => UNITF(id, "british", PP(...p), "infantry", { ech: "X", t: SW + 1.6 + 0.05 * i, fade: 0.3 }));   // after the seam (critic A F7)
const GW = { g0: [1646, 672], g1: [1688, 742], g2: [1716, 686] };          // "fifteen cannon": three kit gun boxes in the works
Object.entries(GW).forEach(([id, p], i) => UNITF(id, "british", PP(...p), "artillery", { ech: "", t: W_.fifteen + 0.05 + 0.15 * i, fade: 0.3 }));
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
// "a British fort": the works are inked on its word (draw-on), the British pole flag on the works (one flag per side)
const WORKS = FORT(W_.brit + 0.05, { tf: PP, k: ST.k, draw: 1.0 });
const GBF = SIDEFLAG("gb", "r0", W_.brit + 0.05, W_.took + 0.3);
// "Stony Point": the live place name, on the river east of the point
PLACE_LABEL("Stony Point", PP(1790, 760), W_.stony + 0.02, { size: 30 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "six hundred": the number card (Custer card style), BRITISH SOLDIERS on its words, 15 CANNON on "fifteen cannon"
// ---------------------------------------------------------------------------------------------------------------------------------
const CARD = (big, l1, l2) => `<div style="box-sizing:border-box;width:330px;min-height:150px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div class="l1" style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">${l1}</div><div class="l2" style="font-size:20px;letter-spacing:.2em;color:#1E180E;margin-top:4px">${l2}</div></div>`;
const TCOFF = 17.35;
{ const el = scr(CARD("600+", "BRITISH SOLDIERS", "15 CANNON"), "right:58px;top:63px;display:flex;justify-content:center;transform-origin:50% 30%;", W_.six, null, { autoAlpha: 0 });
  slam(el, W_.six, { from: 1.35, shake: false, until: TCOFF });
  const l1 = el.querySelector(".l1"), l2 = el.querySelector(".l2"); gsap.set([l1, l2], { autoAlpha: 0 });
  tl.fromTo(l1, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, W_.sold);
  tl.fromTo(l2, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, W_.fifteen); }
// ---------------------------------------------------------------------------------------------------------------------------------
// "In about thirty minutes, in the middle of the night": the two columns + the centre party; night falls; they march in
// ---------------------------------------------------------------------------------------------------------------------------------
const DUST = { dustSize: 4, dustOp: 0.45, trail: false };
const SC = [[1440, 770], [1414, 774], [1388, 780]];                        // the southern column, at the west end of the south marsh
const NC = [[1478, 640], [1450, 628]];                                      // the northern column, by the north cove
const CP = [1430, 730];                                                     // the centre party, on the causeway road
SC.forEach((p, i) => UNITF("s" + i, "allies", PP(...p), "infantry", { ech: "", t: W_.thirty + 0.1 + 0.12 * i, fade: 0.3 }));
NC.forEach((p, i) => UNITF("n" + i, "allies", PP(...p), "infantry", { ech: "", t: W_.thirty + 0.35 + 0.12 * i, fade: 0.3 }));
UNITF("c0", "allies", PP(...CP), "infantry", { ech: "", t: W_.thirty + 0.6, fade: 0.3 });
// routes (stony px): the south column through the marsh water and round the south end of the abatis; the north column along the north shore
const RS = [[[1440, 770], [1520, 772], [1592, 778], [1625, 766], [1655, 764]], [[1414, 774], [1500, 772], [1585, 780], [1620, 772]], [[1388, 780], [1480, 773], [1560, 779], [1598, 781]]];
const RN = [[[1478, 640], [1530, 628], [1580, 640], [1640, 646], [1688, 662]], [[1450, 628], [1510, 622], [1565, 636], [1598, 646]]];
const TM0 = W_.night + 0.3, TMD = W_.took + 0.15 - TM0;                    // they arrive on "took the fort"
// the wading legs (the coves) without dust, the dry legs onto the works with it (critic A F4): each route split at the shore, same pace
const MARCH2 = (id, r, k, t0, d) => { const P = r.map((q) => PP(...q)), L = (a) => a.slice(1).reduce((s, q, j) => s + Math.hypot(q[0] - a[j][0], q[1] - a[j][1]), 0);
  const d0 = d * L(P.slice(0, k + 1)) / L(P); march(id, P.slice(0, k + 1), t0, d0, { dust: false, trail: false }); if (k < P.length - 1) march(id, P.slice(k), t0 + d0, d - d0, DUST); };
RS.forEach((r, i) => MARCH2("s" + i, r, [2, 2, 3][i], TM0 + 0.08 * i, TMD - 0.08 * i));
RN.forEach((r, i) => MARCH2("n" + i, r, 2, TM0 + 0.1 + 0.08 * i, TMD - 0.1 - 0.08 * i));
march("c0", [PP(...CP), PP(1490, 727), PP(1540, 722)], TM0 + 0.2, TMD - 0.6, DUST);   // the centre party halts below the outer abatis
// "in the middle of the night": night (explicit start values: no black snap, README lesson 5)
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", W_.night + 0.05, 1.4);
BW.time(W_.night + 0.6, { header: "1779", label: "Night" }); SFX("tick", W_.night + 0.7);
// "took the fort": blue hatching on the hill; "almost every man inside it": the garrison goes grey, box by box
const HILL = [[1572, 632], [1640, 640], [1692, 660], [1742, 706], [1742, 726], [1700, 748], [1650, 754], [1608, 784], [1575, 768], [1566, 700]];
HATCH(HILL.map((q) => PP(...q)), "allies", W_.took + 0.1, { hold: 2.6 });
["p0", "p1", "r2", "r0", "r1", "g0", "g2", "g1"].forEach((id, i) => BW.captured(id, W_.every + 0.2 + 0.13 * i));
SIDEFLAG("us", "s0", W_.took + 0.6);
REDOUBT_TAKEN(WORKS, W_.took + 0.6);   // the works change hands with the flags
// THE ARMIES (on "American light infantry": the first time both sides are named)
BW.legend(W_.amer + 0.05, END + 1, [{ name: "Americans", sub: "the light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }]);
// the dip to black into hook-c (the rewind to midnight)
{ const el = document.createElement("div"); el.style.cssText = "position:absolute;inset:0;background:#030406;"; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: 1, duration: 0.3, ease: "sine.in" }, END - 0.32); SFX("whoosh", END - 0.2); }
// ---------------------------------------------------------------------------------------------------------------------------------
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/wayne.json landKey
