// HOOK-B (hook-4, hook-5), Anthony Wayne #24. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-b stony hook-4 hook-5 --borrow --inset green --inset maumee
//   (the insets only feed the full-frame layers of snap cuts 2 and 3: Green Spring and Fallen Timbers, each on its own real map)
// Model: scenes-src-custer-ref/hook-b.js (hard cuts behind a black frame, name slam, three snap cuts, gold title). No cloud calls, no fire
//   (bayonets / a charge with dust only), no smoke preset.
// Voice (voice.wav, scene s = film s - 51.45): hook-4 "Two years earlier," 0.04-0.81 | "the British had done exactly this to him." 1.28-3.29 |
//   pause 3.29-4.17 || hook-5 "Men called him mad." 4.17-5.16 ("mad" ~4.8) | "But he planned everything." 5.79-6.92 ("planned" ~6.1) |
//   "His name was Anthony Wayne." 7.62-9.22 ("Anthony Wayne" ~8.4) | "He would storm Stony Point in the dark." 9.88-11.91 ("Stony Point" ~10.67) |
//   "He would charge the main British army at Green Spring, and get away." 12.63-16.18 ("Green Spring" ~14.25, "get away" ~15.3) |
//   "And at Fallen Timbers, he would beat the confederacy that had destroyed an American army." 16.86-21.74 ("Fallen Timbers" ~17.3) |
//   "These are his three greatest tactical moves." 22.53-24.91 ("three greatest tactical moves" ~23.4) | end 26.7.
// Gold text: "ANTHONY WAYNE" (13 letters: fits the locked gold fit-to-width).
// Beats: hard cut to dark, away from the fort: a small blue camp in the woods west of the point, the map dimmed (vignette); "Two years earlier":
//   the plaque rolls BACK to September / 1777 (ticks) + the stamp TWO YEARS EARLIER (cream on dark, hit); "the British had done exactly this to
//   him": two red boxes thrust into the camp with the bayonet (thin red arrow, dust, NO flashes), the camp box is hit and routs. In the pause
//   3.29-4.17 a black cut back to the night attack (= hook-d's end), the plaque rolls forward to July / 1779 and the "?" banner returns.
//   "Men called him mad.": the stamp MAD (hit); "But he planned everything": MAD is struck through + the stamp PLANNED EVERYTHING; the camera
//   pushes onto the "?" banner; "Anthony Wayne": the reveal (BN.reveal, hit) + the gold name slam ANTHONY WAYNE (map dimmed 35 %).
//   Three snap cuts (black frame, whoosh + hit), each on its real map:
//   1 "He would storm Stony Point in the dark" (stony, night): THE NIGHT ASSAULT: both columns round both ends of the point onto the works, the
//     garrison goes grey, blue hatching; stamp STONY POINT on its word
//   2 "He would charge the main British army at Green Spring, and get away" (green layer, day): THE CHARGE: a thin blue line of three boxes
//     charges a big red line of five south of the causeway, halts, and on "get away" pulls back north up the causeway; stamp GREEN SPRING
//   3 "And at Fallen Timbers, he would beat the confederacy..." (maumee layer): THE FALLEN TIMBERS: the blue Legion line pushes NE into the dark
//     tangle of storm-felled trunks; the red boxes of the Confederacy (no flag) are hit and fall back NE; stamp FALLEN TIMBERS
//   gold title ANTHONY WAYNE / THREE GREATEST TACTICAL MOVES on "These are his three greatest tactical moves".
{
const H4 = "hook-4", H5 = "hook-5";
const _p = [at(H4, "Two years earlier"), at(H4, "had done exactly this to him"), at(H5, "Men called him mad"), at(H5, "But he planned everything"),
  at(H5, "His name was Anthony Wayne"), at(H5, "He would storm Stony Point in the dark"), at(H5, "He would charge the main British army at Green Spring"),
  at(H5, "and get away"), at(H5, "And at Fallen Timbers"), at(H5, "the confederacy that had destroyed an American army"), at(H5, "These are his three greatest tactical moves")];
const T_TWO = 0.04, T_THIS = 1.28, T_FWD = 3.35, T_MAD = 4.8, T_BUT = 5.79, T_PLAN = 6.1, T_NAME = 8.4,
  T_STORM = Math.max(at(H5, "He would storm"), 9.88), T_SP = 10.67, T_CHG = Math.max(at(H5, "He would charge"), 12.63), T_GS = 14.25, T_AWAY = 15.3,
  T_FT0 = Math.max(at(H5, "And at Fallen Timbers"), 16.86), T_FT = 17.3, T_THESE = Math.max(at(H5, "These are"), 22.53), T_MOVES = 23.4;
LIVING({ clouds: 0.1, light: "night" });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (one timeline-driven path; every jump hidden by a black cut frame). stony px until T2, then layer px (green / maumee)
// ---------------------------------------------------------------------------------------------------------------------------------
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
const T1 = T_STORM - 0.04, T2 = T_CHG - 0.04, T3 = T_FT0 - 0.04, T4 = T_THESE;   // snap-cut times
const CP0 = [1175, 860, 2.6], CP1 = [1185, 858, 2.75];                               // the camp in the woods west of the point (the 1777 flashback)
const CN0 = [1605, 752, 2.9], CN1 = [1626, 772, 3.4], CB1 = [1628, 774, 3.5];       // the night attack -> push onto the "?" banner
const C1 = [1610, 716, 2.5], C2 = [1170, 850, 1.9], C3 = [1195, 505, 1.9];          // stony / green / maumee px
seg(0, T_FWD - 0.1, CP0, CP1);
seg(T_FWD, T_MAD - 0.2, CN0, CN0, "none");
seg(T_MAD - 0.18, T_NAME - 0.2, CN0, CN1, "sine.inOut");
seg(T_NAME - 0.2, T1 - 0.05, CN1, CB1);
const cseg = (t, c, until, d) => seg(t, until, c, [c[0] + d[0], c[1] + d[1], c[2] * d[2]], "sine.out");
cseg(T1, C1, T2 - 0.05, [10, 6, 1.06]); cseg(T2, C2, T3 - 0.05, [0, -20, 1.05]); cseg(T3, C3, END + 1, [15, -10, 1.06]);
camera(camKeys());
// ---------------------------------------------------------------------------------------------------------------------------------
// the hard cuts (a black frame hides each camera jump) + the full-frame layers of the other maps
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const CUTB = scr0("", "inset:0;background:#030406;");
const cut = (t, o = {}) => { tl.fromTo(CUTB, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, immediateRender: false }, t - 0.06); tl.to(CUTB, { autoAlpha: 0, duration: o.slow || 0.16 }, t + 0.04);
  if (o.whoosh !== false) SFX("whoosh", t - 0.25); SFX("hit", t + 0.02); K.shake(t + 0.02, 3, 0.25); };
const layer = (map) => { const im = document.createElement("img"); im.src = `assets/inset_${map}_close.jpg`; im.alt = "";
  im.style.cssText = "position:absolute;left:0;top:0;width:2880px;height:1620px;max-width:none;pointer-events:none"; WORLD.insertBefore(im, document.querySelector(".lv-water") || OVL); gsap.set(im, { autoAlpha: 0 }); return im; };
// stony's living layers (water shimmer, cloud shadows, dust) use stony's masks: hidden while a layer is up
onCam(() => { const k = tl.time() >= T2 - 0.01; document.querySelectorAll(".lv-water,.lv-clouds,.lv-dust").forEach((l) => { l.style.visibility = k ? "hidden" : "visible"; }); });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.set(el, { autoAlpha: 1 }, o.t); if (o.until != null) tl.set(el, { autoAlpha: 0 }, o.until); return id; };
// the abatis (= hook-a / hook-c / hook-d), gone with the stony shots
const ABATIS = (pts, until) => { const g = document.createElementNS(NSs, "g"); let d = "M" + pts.map((q) => q.join(" ")).join(" L"), sp = "";
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 6.8));
    for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, s = k % 2 ? 4.4 : 6;
      sp += `M${x.toFixed(1)} ${y.toFixed(1)} L${(x - s).toFixed(1)} ${(y - s * 0.45).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} L${(x - s).toFixed(1)} ${(y + s * 0.45).toFixed(1)} `; } }
  g.innerHTML = `<path d="${d}" fill="none" stroke="#2a2114" stroke-width="1.04" stroke-linecap="round" stroke-linejoin="round"/><path d="${sp}" fill="none" stroke="#3b2e1b" stroke-width="0.72" stroke-linecap="round"/>`;
  g.style.opacity = 0.9; OVL.appendChild(g); tl.set(g, { opacity: 0 }, until); return g; };
ABATIS([[1566, 636], [1560, 668], [1561, 702], [1565, 736], [1572, 764]], T2 - 0.01); ABATIS([[1618, 646], [1613, 676], [1615, 708], [1622, 738], [1630, 754]], T2 - 0.01);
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
const WORKS = FORT(0, { until: T2 - 0.01 });   // = hook-c / hook-d (off screen during the 1777 flashback), gone with the stony shots
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: Midnight / 1779 (hook-d) -> "Two years earlier": back to September / 1777 (ticks) -> the pause: forward to July / 1779
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ0 = BW.date("MIDNIGHT 1779", 0, null, false, { month: "1779", day: "Midnight", note: "x" });
  tl.getTweensOf(PQ0).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ0, { autoAlpha: 1, y: 0 }); }
BW.date("SEPTEMBER 1777", T_TWO + 0.12, null, true, { month: "1777", day: "September", note: "x" }); for (let k = 0; k < 5; k++) SFX("tick", T_TWO + 0.16 + k * 0.12);
const PQ = BW.date("JULY 1779", T_FWD + 0.05, null, true, { month: "1779", day: "July", note: "x" }); for (let k = 0; k < 3; k++) SFX("tick", T_FWD + 0.1 + k * 0.12);
tl.to(PQ, { autoAlpha: 0, duration: 0.15 }, T2 - 0.06);   // the snap cuts to 1781 / 1794 run without a date (no unspoken date on screen)
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-4: the 1777 flashback, dark: a small blue camp in the woods; two red boxes thrust in with the bayonet (no flashes)
// ---------------------------------------------------------------------------------------------------------------------------------
gsap.set(CUTB, { autoAlpha: 1 }); tl.to(CUTB, { autoAlpha: 0, duration: 0.35 }, T_TWO + 0.04); SFX("hit", T_TWO + 0.04);
const VIG = scr0(`<div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 62% at 50% 55%, rgba(6,8,16,0) 0%, rgba(6,8,16,.25) 50%, rgba(4,5,10,.7) 100%)"></div>`, "inset:0;");
gsap.set(VIG, { autoAlpha: 1 }); tl.to(VIG, { autoAlpha: 0, duration: 0.4 }, T_NAME - 0.05);
const CAMP = [1205, 868];
{ const g = document.createElementNS(NSs, "g"); let d = "";
  [[-30, -14], [-14, -24], [8, -26], [30, -14], [-34, 12], [34, 14], [-12, 26], [14, 28]].forEach(([dx, dy]) => { const x = CAMP[0] + dx, y = CAMP[1] + dy; d += `M${x - 4} ${y + 3} L${x} ${y - 4} L${x + 4} ${y + 3} Z `; });
  g.innerHTML = `<path d="${d}" fill="#e9e1c6" stroke="#2a2114" stroke-width="0.8" stroke-linejoin="round"/>`; g.style.opacity = 0; OVL.appendChild(g);
  tl.set(g, { opacity: 0.85 }, 0); tl.to(g, { opacity: 0, duration: 0.2 }, T_FWD - 0.06); }
UNITF("k0", "allies", CAMP, "infantry", { ech: "", t: 0, until: T_FWD - 0.06 });
const QR = [[[1085, 800], [1150, 838], [1188, 856]], [[1080, 900], [1145, 884], [1185, 878]]];
QR.forEach((r, i) => { UNITF("q" + i, "british", r[0], "infantry", { ech: "", t: 0, until: T_FWD - 0.06 });
  march("q" + i, r, T_THIS + 0.1 + 0.1 * i, 1.3, { trail: false, dustSize: 26, dustOp: 0.45 }); });
arw({ pts: [[1060, 850], [1120, 856], [1176, 866]], side: "rome", t: T_THIS, dur: 0.6, width: 9 / 2.7, until: T_FWD - 0.1 });
BW.hit("k0", T_THIS + 1.4, { from: [1150, 860], at: CAMP, loss: 0.1 }); BW.rout("k0", T_THIS + 1.65, { dir: [1, 0.2], n: 4 });
{ const st = scr0(stampHTML("TWO YEARS EARLIER", "#f0e6c8", 64, -5), "left:0;right:0;top:400px;display:flex;justify-content:center;");
  slam(st, T_TWO + 0.08, { from: 2.2, shake: 3, until: T_THIS + 0.1 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the night attack (= hook-d's end layout); the "?" banner returns in the pause; MAD / PLANNED EVERYTHING; the name slam
// ---------------------------------------------------------------------------------------------------------------------------------
cut(T_FWD + 0.02, { whoosh: false });
const RW = { r0: [1654, 694], r1: [1700, 712], r2: [1632, 732], p0: [1582, 704], p1: [1584, 740] };
Object.entries(RW).forEach(([id, p]) => UNITF(id, "british", p, "infantry", { ech: "X", t: T_FWD, until: T2 - 0.01 }));
const GW = { g0: [1646, 672], g1: [1688, 742], g2: [1716, 686] };
Object.entries(GW).forEach(([id, p]) => UNITF(id, "british", p, "artillery", { ech: "", t: T_FWD, until: T2 - 0.01 }));
const SL = [[1622, 764], [1598, 776], [1572, 776]], NL = [[1578, 640], [1552, 632]], CF = [[1540, 712], [1542, 744]];
SL.forEach((p, i) => UNITF("s" + i, "allies", p, "infantry", { ech: "", t: T_FWD, until: T2 - 0.01 }));
NL.forEach((p, i) => UNITF("n" + i, "allies", p, "infantry", { ech: "", t: T_FWD, until: T2 - 0.01 }));
CF.forEach((p, i) => UNITF("c" + i, "allies", p, "infantry", { ech: "", t: T_FWD, until: T2 - 0.01 }));
BANNER("wayne", "Anthony Wayne", "us", "s0", T_FWD + 0.25, { myst: T_NAME, mystName: "?", side: [-46, 2], pop: 1.4, bright: 1.18, until: T2 - 0.02 });   // (= hook-d: the pole on land by the lead box)
// "Men called him mad." / "But he planned everything."
{ const st = scr0(`<div style="position:relative">${stampHTML("MAD", "#f0e6c8", 84, -6)}<div class="strk" style="position:absolute;left:-12%;width:124%;top:44%;height:12px;background:#bc2528;box-shadow:0 2px 6px rgba(0,0,0,.6);transform-origin:0 50%;transform:rotate(-8deg) scaleX(0)"></div></div>`, "left:0;right:0;top:150px;display:flex;justify-content:center;");
  slam(st, T_MAD - 0.12, { from: 2.2, shake: 3, until: T_NAME - 0.5 });
  tl.fromTo(st.querySelector(".strk"), { scaleX: 0, rotate: -8 }, { scaleX: 1, rotate: -8, duration: 0.18, ease: "power2.out", immediateRender: false }, T_BUT + 0.05);   // "But": MAD struck through
  const st2 = scr0(stampHTML("PLANNED EVERYTHING", "#f0e6c8", 54, -4), "left:0;right:0;top:285px;display:flex;justify-content:center;");
  slam(st2, T_PLAN - 0.1, { from: 2.0, shake: 3, until: T_NAME - 0.5 }); }
SFX("hit", T_NAME + 0.05);
const TG1 = T_NAME + 1.45;
BW.goldSlam("ANTHONY WAYNE", T_NAME, TG1, { y: 850, w: 1240, tGrow: T_NAME + 0.45 });
{ const st = document.createElement("style"); st.textContent = '[data-bwslam="1"] .bn-name,[data-bwslam="1"] .bn-name ~ div{opacity:0 !important}'; document.head.appendChild(st);
  tl.set(SCN, { attr: { "data-bwslam": "1" } }, T_NAME - 0.05); tl.set(SCN, { attr: { "data-bwslam": "0" } }, T_NAME + 1.65); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the three snap cuts
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 1 (stony, night): "He would storm Stony Point in the dark": both columns round both ends onto the works ----------
cut(T1);
const SW1 = [[1560, 778], [1534, 776], [1508, 774]], NW1 = [[1520, 630], [1494, 622]];    // behind the cut frame: back at the two ends
SW1.forEach((p, i) => B.move("s" + i, T1 - 0.03, 0.01, ...p)); NW1.forEach((p, i) => B.move("n" + i, T1 - 0.03, 0.01, ...p));
const SE1 = [[1662, 760], [1632, 774], [1604, 770]], NE1 = [[1686, 664], [1600, 648]];
SW1.forEach((p, i) => march("s" + i, [p, [p[0] + 50, p[1] + 2], SE1[i]], T1 + 0.2 + 0.08 * i, 1.5, { trail: false, dustSize: 24, dustOp: 0.5 }));
NW1.forEach((p, i) => march("n" + i, [p, [p[0] + 60, p[1] + 14], NE1[i]], T1 + 0.25 + 0.08 * i, 1.5, { trail: false, dustSize: 24, dustOp: 0.5 }));
["p0", "p1", "r2", "r0", "r1", "g0", "g2", "g1"].forEach((id, i) => BW.captured(id, T1 + 1.75 + 0.09 * i));
HATCH([[1572, 632], [1640, 640], [1692, 660], [1742, 706], [1742, 726], [1700, 748], [1650, 754], [1608, 784], [1575, 768], [1566, 700]], "allies", T1 + 1.7, { hold: 0.7 });
REDOUBT_TAKEN(WORKS, T1 + 1.7);   // the works taken (rim blue)
wstampL("STONY POINT", 1640, 840, T_SP + 0.1, T2 - 0.1, null, 48);
// ---------- CUT 2 (green layer, day): "He would charge the main British army at Green Spring, and get away" ----------
const LGS = layer("green"); tl.set(LGS, { autoAlpha: 1 }, T2 - 0.01); tl.set(LGS, { autoAlpha: 0 }, T3 - 0.01);
cut(T2);
LIGHT("day", T2 - 0.03, 0.02);
const RL = [[1118, 916], [1176, 912], [1234, 904], [1292, 896], [1350, 888]];     // the main British army (five boxes), south of the causeway's end
RL.forEach((p, i) => UNITF("v" + i, "british", p, "infantry", { ech: "X", t: T2 - 0.02, until: T3 - 0.01 }));
const BL = [[1095, 790], [1150, 786], [1205, 792]], BH = [[1112, 852], [1165, 848], [1218, 846]], BA = [[1050, 700], [1010, 660], [1100, 690]];   // a thin blue line
BL.forEach((p, i) => { UNITF("w" + i, "allies", p, "infantry", { ech: "", t: T2 - 0.02, until: T3 - 0.01 });
  march("w" + i, [p, BH[i]], T2 + 0.15 + 0.05 * i, 1.1, { trail: false, dustSize: 30, dustOp: 0.5 });
  march("w" + i, [BH[i], [1120, 790], BA[i]], T_AWAY - 0.05 + 0.08 * i, 1.0, { trail: false, dustSize: 30, dustOp: 0.45 }); });
RL.forEach((p, i) => B.move("v" + i, T2 + 1.5 + 0.04 * i, 1.0, p[0] + (i < 2 ? 6 : -4), p[1] - 30));      // the big red line comes on
wstampL("GREEN SPRING", 1200, 1010, T_GS + 0.1, T3 - 0.1, null, 48);
// ---------- CUT 3 (maumee layer): "And at Fallen Timbers, he would beat the confederacy..." ----------
const LFT = layer("maumee"); tl.set(LFT, { autoAlpha: 1 }, T3 - 0.01);
cut(T3);
// the storm-felled timber: a band of thin dark fallen-trunk strokes on the ground (no new art style), along the bluff
{ const g = document.createElementNS(NSs, "g"); let d = ""; let sd = 97; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  for (let i = 0; i < 90; i++) { const u = R() * 2 - 1, v = R() * 2 - 1, x = 1240 + u * 105 * 0.83 + v * 40 * 0.55, y = 470 - u * 105 * 0.55 + v * 40 * 0.83, a = R() * Math.PI, L = 9 + R() * 14;
    d += `M${(x - Math.cos(a) * L / 2).toFixed(1)} ${(y - Math.sin(a) * L / 2).toFixed(1)} L${(x + Math.cos(a) * L / 2).toFixed(1)} ${(y + Math.sin(a) * L / 2).toFixed(1)} `; }
  g.innerHTML = `<path d="${d}" fill="none" stroke="#231a0f" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/><path d="${d}" fill="none" stroke="#5a4a32" stroke-width="0.9" stroke-linecap="round" opacity="0.7"/>`;
  g.style.opacity = 0; OVL.appendChild(g); tl.set(g, { opacity: 1 }, T3 - 0.01); }
const FR = [[1215, 452], [1272, 470], [1250, 410], [1196, 500]];                                 // the Confederacy's warriors in the timber (red, no flag)
FR.forEach((p, i) => UNITF("f" + i, "british", p, "infantry", { ech: "", t: T3 - 0.02 }));
const LB = [[1080, 560], [1135, 580], [1190, 594], [1040, 525]], LE = [[1150, 512], [1200, 530], [1250, 545], [1110, 478]];   // the Legion line
LB.forEach((p, i) => { UNITF("l" + i, "allies", p, "infantry", { ech: "", t: T3 - 0.02 });
  march("l" + i, [p, LE[i]], T3 + 0.3 + 0.06 * i, 1.6, { trail: false, dustSize: 30, dustOp: 0.5 }); });
FR.forEach((p, i) => { BW.hit("f" + i, T3 + 1.85 + 0.12 * i, { from: LE[Math.min(i, 3)], at: p, loss: 0.08 });
  march("f" + i, [p, [p[0] + 110, p[1] - 85]], T3 + 2.3 + 0.1 * i, 1.6, { trail: false, dustSize: 30, dustOp: 0.45 }); });
LE.forEach((p, i) => march("l" + i, [p, [p[0] + 60, p[1] - 45]], T3 + 2.6 + 0.06 * i, 1.6, { trail: false, dustSize: 30, dustOp: 0.45 }));
wstampL("FALLEN TIMBERS", 1150, 650, T_FT + 0.1, T4 - 0.1, null, 48);
// ---------------------------------------------------------------------------------------------------------------------------------
// the title: the Fallen Timbers shot dims, ANTHONY WAYNE / THREE GREATEST TACTICAL MOVES
// ---------------------------------------------------------------------------------------------------------------------------------
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, T4);
SFX("hit", T4 + 0.25);
tl.to([...document.getElementById("pins").children, ...[...OVL.children].filter((e) => !["defs", "style"].includes(e.tagName.toLowerCase()))], { autoAlpha: 0, duration: 0.4 }, T4 - 0.1);   // no units / flags under the letters
BW.goldTitle("ANTHONY WAYNE", T4 + 0.1, END + 5, { y: 470, w: 1420, tGrow: T4 + 0.6, sub: ["THREE GREATEST TACTICAL MOVES", T_MOVES] });
// THE ARMIES: steps out for the name slam and the snap cuts to other wars (one big thing at a time)
BW.legend(0, T_NAME - 0.15, [{ name: "Americans", sub: "the light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 });
  // fix agent r1 (critic A 7): no "Stony Point garrison" over Paoli 1777: the key steps out on the hard cut to the flashback (under the black
  //   cut frame) and is back on the cut back to the 1779 night attack
  tl.set(LG, { autoAlpha: 0 }, T_TWO + 0.02); tl.set(LG, { autoAlpha: 1 }, T_FWD + 0.03); }
BW.legend(TG1 + 0.4, T2 - 0.3, [{ name: "Americans", sub: "Wayne's light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }]);
}
