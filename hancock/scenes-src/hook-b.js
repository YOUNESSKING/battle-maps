// HOOK-B (hook-4), Winfield Scott Hancock #26. Style W borrow look (LOCK v2 = r22). Build (from hancock/):
//   python3 kit/build_scene.py hook-b gettys hook-4 hook-4 --borrow --inset wburg --inset gburg
//   (the insets only feed the full-frame layers of the snap cuts: Williamsburg (wburg) and the Gettysburg field close (gburg), each its real map)
// Model: scenes-src-stuart-ref/hook-b.js (hard cuts behind a black frame, name slam, three snap cuts, gold title). No cloud calls (lock v2).
// NOTE: hook-b crashes in the local snapshot ("Target closed", LOCK.md 2): judge it from earlier frames / the code; the gold title from an mp4.
// Voice (voice.wav silences + syllable timing, scene s = film s - 57.33): "His name was Winfield Scott Hancock," 0.03-2.37 ("Winfield Scott Hancock"
//   ~0.72) | "named after the general Winfield Scott." 2.67-4.79 ("Winfield Scott" ~3.9) | pause | "At Williamsburg," 5.48-6.11 | "he would cross a
//   narrow dam," 6.17-8.07 ("narrow dam" ~7.4) | "and take an earthwork nobody was guarding." 8.34-10.47 ("nobody was guarding" ~9.4) | pause |
//   "At Gettysburg," 11.10-11.88 | "he would choose the ground," 12.00-13.22 ("the ground" ~12.8) | "and then save it with one regiment and five
//   minutes." 13.47-16.37 ("one regiment" ~14.3, "five minutes" ~15.6) | pause | "And on the third day," 16.84-17.83 | "he would stand where Pickett's
//   Charge hit." 18.03-19.90 ("Pickett's Charge hit" ~19.0) | pause 19.90-20.58 (VOLLEY 19.95) | "These are his three greatest tactical moves."
//   20.58-22.99 ("three greatest tactical moves" ~21.2) | silence to 24.72.
// Beats: frame 0 = hook-d's last frame (gettys: the blue line on Cemetery Hill, the "?" banner on the rider, the red boxes at the town's edge);
//   "Winfield Scott Hancock": the "?" banner reveals Hancock (hit) + BW.goldSlam WINFIELD SCOTT HANCOCK (map dimmed); "named after the general
//   Winfield Scott": stamp NAMED AFTER WINFIELD SCOTT. Three snap cuts (black frame, whoosh + hit), each on its real map:
//   1 "At Williamsburg ..." (wburg layer): Cub Dam Creek, the mill dam drawn across the pond, an empty red-outlined redoubt on the far bank; a blue
//     column (3 boxes) runs over the dam (Hancock's banner); stamp WILLIAMSBURG on "At Williamsburg" (fix1: spoken words only); "nobody was guarding": the redoubt fills blue, the head box
//     steps in.
//   2 "At Gettysburg ..." (gburg layer): "choose the ground": Cemetery Ridge traced in gold; "one regiment": ONE small blue box charges down from the
//     ridge at ONE big red block (1.6x) at Plum Run (it stops, is hit); stamp GETTYSBURG on "At Gettysburg"; the ridge trace is ink width.
//   3 "And on the third day ..." (gburg layer): the stone wall at the Angle (ink), the blue line behind it under Hancock's banner; the red line comes
//     across the field and halts ~40 screen px short on "Pickett's Charge hit": stamp PICKETT'S CHARGE (out before the title, with the banner); the blue VOLLEY in the pause (auto-aim), the red boxes hit.
//   gold title WINFIELD SCOTT HANCOCK / THREE GREATEST TACTICAL MOVES on "These are his three greatest tactical moves". ONE smoke preset (musket.day).
{
const H4 = "hook-4";
const _p = [at(H4, "His name was Winfield Scott Hancock"), at(H4, "named after the general Winfield Scott"), at(H4, "At Williamsburg"), at(H4, "narrow dam"),
  at(H4, "nobody was guarding"), at(H4, "At Gettysburg"), at(H4, "choose the ground"), at(H4, "one regiment"), at(H4, "five minutes"), at(H4, "And on the third day"),
  at(H4, "Pickett's Charge hit"), at(H4, "These are his three greatest tactical moves")];
const W_ = { name: 0.72, named: 2.67, dam: 7.4, nobody: 9.4, ground: 12.8, regt: 14.3, five: 15.6, pick: 19.0, these: 20.58, moves: 21.2 };
const T1 = 5.43, T2 = 11.05, T3 = 16.79, T4 = W_.these;     // snap-cut times (each a hair before its sentence)
const V1 = 19.95;                                            // the pause 19.90-20.58
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (one timeline-driven path; every jump hidden by a black cut frame). gettys px until T1, then layer px (wburg / gburg)
// ---------------------------------------------------------------------------------------------------------------------------------
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  [...new Set(_VTB)].forEach((tv) => { ts.add(+(tv - 0.13).toFixed(3)); ts.add(+(tv + 0.03).toFixed(3)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
const _VTB = [V1];
const CF0 = [1078, 913, 1.683], CF1 = [1095, 800, 2.3];     // = hook-d's end, a push onto the banner through the slam
const C1 = [1815, 525, 2.6], C2 = [1440, 900, 1.9], C3 = [1430, 705, 2.4];   // wburg (the dam) / gburg (Plum Run) / gburg (the Angle)
seg(0, T1 - 0.05, CF0, CF1, "power2.inOut");
seg(T1, T2 - 0.05, C1, [C1[0] - 20, C1[1] - 5, C1[2] * 1.06], "sine.out");
seg(T2, T3 - 0.05, C2, [C2[0] - 15, C2[1] + 5, C2[2] * 1.07], "sine.out");
seg(T3, V1 - 0.13, C3, [C3[0] + 8, C3[1], C3[2] * 1.05], "sine.out");
seg(V1 + 0.03, END + 1, [C3[0] + 8, C3[1], C3[2] * 1.05], [C3[0] + 12, C3[1], C3[2] * 1.07], "sine.out");
camera(camKeys());
// ---------------------------------------------------------------------------------------------------------------------------------
// the hard cuts (a black frame hides each camera jump) + the full-frame layers of the other maps
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const CUTB = scr0("", "inset:0;background:#030406;");
const cut = (t, o = {}) => { tl.fromTo(CUTB, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, immediateRender: false }, t - 0.06); tl.to(CUTB, { autoAlpha: 0, duration: o.slow || 0.16 }, t + 0.04);
  if (o.whoosh !== false) SFX("whoosh", t - 0.25); SFX("hit", t + 0.02); K.shake(t + 0.02, 3, 0.25); };
const layer = (map) => { const im = document.createElement("img"); im.src = `assets/inset_${map}.jpg`; im.alt = "";
  im.style.cssText = "position:absolute;left:0;top:0;width:2880px;height:1620px;max-width:none;pointer-events:none"; WORLD.insertBefore(im, document.querySelector(".lv-water") || OVL); gsap.set(im, { autoAlpha: 0 }); return im; };
// gettys's living layers (water shimmer, cloud shadows, dust) use gettys's masks: hidden while a layer is up
onCam(() => { const k = tl.time() >= T1 - 0.01; document.querySelectorAll(".lv-water,.lv-clouds,.lv-dust").forEach((l) => { l.style.visibility = k ? "hidden" : "visible"; }); });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.set(el, { autoAlpha: 1 }, o.t); if (o.until != null) tl.set(el, { autoAlpha: 0 }, o.until); return id; };
const stampAt = (txt, t, until) => { const st = scr0(stampHTML(txt, "#f0e6c8", 54, -5), "left:0;right:0;top:830px;display:flex;justify-content:center;"); slam(st, t, { from: 2.0, shake: 3, until }); return st; };
const svgP = (d, attrs, t0, t1) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", d);
  Object.entries({ fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", ...attrs, opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p);
  tl.set(p, { attr: { opacity: attrs.opacity ?? 1 } }, t0); tl.set(p, { attr: { opacity: 0 } }, t1); return p; };
const LD = (pts) => "M" + pts.map((q) => q.join(" ")).join(" L");
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: = hook-d's (1 JULY 1863); off at cut 1 (no date spoken for the snap cuts)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("1 JULY 1863", 0, null, false); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); tl.to(PQ, { autoAlpha: 0, duration: 0.12 }, T1 - 0.06); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = hook-d's end (gettys px): the line on Cemetery Hill, the rider + "?" banner, the reserve, the red boxes at the town's edge
// ---------------------------------------------------------------------------------------------------------------------------------
const HD = { b0: [1042, 748], b1: [1068, 742], b2: [1126, 744], b3: [1154, 752], v0: [1140, 800] };   // = hook-d fix1 end (the line on the hill)
Object.entries(HD).forEach(([id, p]) => UNITF(id, "allies", p, "infantry", { ech: "XX", t: 0, until: T1 - 0.01 }));
UNITF("rider", "allies", [1097, 772], "cavalry", { ech: "", t: 0, until: T1 - 0.01 });
const RD = { r0: [1045, 664], r1: [1084, 656], r2: [1124, 668], r3: [915, 668] };
Object.entries(RD).forEach(([id, p]) => UNITF(id, "british", p, "infantry", { ech: "XX", t: 0, until: T1 - 0.01 }));
BANNER("hancock", "Winfield Scott Hancock", "us", "rider", 0, { myst: W_.name, mystName: "?", side: [-70, 200], pop: 1.4, bright: 1.18, until: T1 - 0.02 });   // = hook-d fix1
SFX("hit", W_.name + 0.05);
const TG1 = W_.name + 1.5;
const GNAME = " ".repeat(5) + "WINFIELD SCOTT HANCOCK" + " ".repeat(5);   // fix1: the kit fits the text without its fixed 18 px letter spacing (W / K clipped); 5 blank
//   spaces each side shrink the fit so the name sits at ~90 % of the gold canvas (measured in Chrome: 1843 / 2048 px)
BW.goldSlam(GNAME, W_.name, TG1, { y: 850, w: 1450, tGrow: W_.name + 0.45 });
{ const st = document.createElement("style"); st.textContent = '[data-bwslam="1"] .bn-name,[data-bwslam="1"] .bn-name ~ div{opacity:0 !important}'; document.head.appendChild(st);
  tl.set(SCN, { attr: { "data-bwslam": "1" } }, W_.name - 0.05); tl.set(SCN, { attr: { "data-bwslam": "0" } }, W_.name + 1.7); }
wstampL("NAMED AFTER WINFIELD SCOTT", 1095, 905, W_.named + 0.05, T1 - 0.15, null, 34);
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 1 (wburg layer): "At Williamsburg, he would cross a narrow dam, and take an earthwork nobody was guarding" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
const LWB = layer("wburg"); tl.set(LWB, { autoAlpha: 1 }, T1 - 0.01); tl.set(LWB, { autoAlpha: 0 }, T2 - 0.01);
cut(T1);
// the mill dam across Cub Dam Creek's pond (timber line on a pale bank) and the redoubt on the far (west) bank (wburg px)
svgP(LD([[1806, 494], [1838, 504]]), { stroke: "#d9cfae", "stroke-width": 6, opacity: 0.9 }, T1 - 0.02, T2 - 0.01);
svgP(LD([[1806, 494], [1838, 504]]), { stroke: "#5a4326", "stroke-width": 3 }, T1 - 0.02, T2 - 0.01);
const RDB = [1743, 547], RDP = [[1726, 532], [1760, 532], [1766, 552], [1743, 566], [1720, 552], [1726, 532]];
svgP(LD(RDP), { stroke: "#bc2528", "stroke-width": 3.2 }, T1 - 0.02, W_.nobody + 0.05);
{ const f = document.createElementNS(NSs, "path"); f.setAttribute("d", LD(RDP) + " Z");
  Object.entries({ fill: "#2c57b7", "fill-opacity": 0.45, stroke: "#2c57b7", "stroke-width": 3.2, opacity: 0 }).forEach(([k, v]) => f.setAttribute(k, v)); OVL.appendChild(f);
  tl.to(f, { attr: { opacity: 1 }, duration: 0.3 }, W_.nobody + 0.05); tl.set(f, { attr: { opacity: 0 } }, T2 - 0.01); SFX("hit", W_.nobody + 0.1); }
// the column over the dam (east -> west), Hancock's banner riding with the head box
const DROAD = [[1905, 560], [1880, 520], [1855, 506], [1835, 503], [1824, 500], [1812, 496], [1796, 494], [1773, 503], [1752, 530]];
["d0", "d1", "d2"].forEach((id, i) => { UNITF(id, "allies", DROAD[0], "infantry", { ech: "X", t: T1 - 0.02, until: T2 - 0.01 }); });
march("d0", DROAD, T1 + 0.4, W_.nobody - T1 - 0.4, { dustSize: 5, dustOp: 0.4, trail: false });
march("d1", DROAD.slice(0, 7), T1 + 0.9, W_.nobody - T1 - 0.6, { dustSize: 5, dustOp: 0.4, trail: false });
march("d2", DROAD.slice(0, 4), T1 + 1.4, W_.nobody - T1 - 1.0, { dustSize: 5, dustOp: 0.4, trail: false });
BANNER("hancock", "Winfield Scott Hancock", "us", "d0", T1 + 0.05, { side: "ne", pop: 1.2, bright: 1.1, until: T2 - 0.02 });
stampAt("WILLIAMSBURG", T1 + 0.1, T2 - 0.12);   // fix1: the spoken word ("At Williamsburg"), not the unspoken THE DAM
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 2 (gburg layer): "At Gettysburg, he would choose the ground, and then save it with one regiment and five minutes" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
const LGB = layer("gburg"); tl.set(LGB, { autoAlpha: 1 }, T2 - 0.01);
cut(T2);
const RIDGE = [[1638, 424], [1535, 623], [1471, 683], [1489, 707], [1510, 743], [1463, 818], [1469, 916], [1510, 1027], [1475, 1205], [1493, 1354]];
{ const d = LD(RIDGE), g = document.createElementNS(NSs, "g");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.7)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e8c463" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  OVL.appendChild(g); const ps = [...g.querySelectorAll("path")], L = ps[0].getTotalLength();
  gsap.set(ps, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } }); gsap.set(g, { opacity: 0 });
  tl.set(g, { opacity: 1 }, W_.ground); tl.to(ps, { attr: { "stroke-dashoffset": 0 }, duration: 1.0, ease: "sine.inOut" }, W_.ground); tl.to(g, { opacity: 0, duration: 0.4 }, W_.regt + 0.6); }
const UB2 = { e0: [1500, 800], e1: [1505, 1010], e2: [1500, 1120] };
Object.entries(UB2).forEach(([id, p]) => UNITF(id, "allies", p, "infantry", { ech: "XX", t: T2 - 0.02, until: T3 - 0.01 }));
UNITF("mn", "allies", [1469, 916], "infantry", { ech: "III", t: T2 - 0.02, until: T3 - 0.01 });   // the one regiment
BANNER("hancock", "Winfield Scott Hancock", "us", "e0", T2 + 0.05, { side: "ne", pop: 1.2, bright: 1.1, until: T3 - 0.02 });
const WX = { w1: [[1290, 925], [1352, 935]] };   // fix1: ONE big red block (Wilcox, drawn 1.6x) toward the gap
Object.entries(WX).forEach(([id, r], i) => { UNITF(id, "british", r[0], "infantry", { ech: "X", t: T2 - 0.02, until: T3 - 0.01 });
  gsap.set(B.units[id].el.querySelector(".blk"), { scale: 1.6, transformOrigin: "50% 50%" });
  march(id, r, T2 + 0.2 + 0.1 * i, W_.regt - T2 - 0.2, { dustSize: 6, dustOp: 0.4, trail: false }); });
march("mn", [[1469, 916], [1440, 925], [1408, 933]], W_.regt + 0.05, 1.0, { dustSize: 7, dustOp: 0.55, trail: false });
["w1"].forEach((id, i) => BW.hit(id, W_.regt + 1.0 + 0.1 * i, { from: [1408, 933], at: WX[id][1], loss: 0.08 }));
stampAt("GETTYSBURG", T2 + 0.1, T3 - 0.12);   // fix1: the spoken word ("At Gettysburg")
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 3 (gburg layer): "And on the third day, he would stand where Pickett's Charge hit" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
cut(T3);
const WALL = [[1458, 600], [1460, 650], [1462, 680], [1482, 686], [1480, 730], [1476, 790]];   // the stone wall + the Angle (ink)
svgP(LD(WALL), { stroke: "#d9cfae", "stroke-width": 6.5, opacity: 0.8 }, T3 - 0.02, T4 + 0.3);
svgP(LD(WALL), { stroke: "#4a4033", "stroke-width": 3.6, "stroke-dasharray": "5 2.5" }, T3 - 0.02, T4 + 0.3);
const WB = { f0: [1488, 625], f1: [1490, 668], f2: [1505, 712], f3: [1500, 760] };
Object.entries(WB).forEach(([id, p]) => UNITF(id, "allies", p, "infantry", { ech: "XX", t: T3 - 0.02, until: T4 + 0.3 }));
BANNER("hancock", "Winfield Scott Hancock", "us", "f2", T3 + 0.05, { side: "east", pop: 1.2, bright: 1.1, until: T4 - 0.25 });
const PR = { p0: [[1290, 620], [1405, 630]], p1: [[1285, 668], [1408, 672]], p2: [[1295, 716], [1424, 712]], p3: [[1300, 764], [1420, 760]] };
Object.entries(PR).forEach(([id, r], i) => { UNITF(id, "british", r[0], "infantry", { ech: "XX", t: T3 - 0.02, until: T4 + 0.3 });
  march(id, r, T3 + 0.1 + 0.05 * i, W_.pick - T3 - 0.1 - 0.05 * i, { dustSize: 6, dustOp: 0.4, trail: false }); });
stampAt("PICKETT'S CHARGE", W_.pick, T4 - 0.25);   // fix1: the spoken words; gone before the title (one big text at a time)
// the blue VOLLEY from behind the wall along the whole front, in the pause (auto-aim at the red line), the red boxes hit
{ const f0 = Math.round(V1 * 30) / 30 + 0.001, MZ = [[1470, 618], [1472, 666], [1490, 712], [1486, 762]];
  BW.musketShot(MZ[0], f0); BW.musketVolley(MZ, f0 + 2 / 30, 0.3, 21, { seed: 41, shake: ["p0", "p1", "p2", "p3"] }); }
["p0", "p1", "p2", "p3"].forEach((id, i) => BW.hit(id, V1 + 0.25 + 0.06 * i, { from: WB["f" + i], at: PR[id][1], loss: 0.08 }));
// ---------------------------------------------------------------------------------------------------------------------------------
// the title: the shot dims, WINFIELD SCOTT HANCOCK / THREE GREATEST TACTICAL MOVES
// ---------------------------------------------------------------------------------------------------------------------------------
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, T4);
SFX("hit", T4 + 0.1);
tl.to([...document.getElementById("pins").children, ...[...OVL.children].filter((e) => !["defs", "style"].includes(e.tagName.toLowerCase()))], { autoAlpha: 0, duration: 0.4 }, T4 + 0.25);   // no units / flags under the letters
BW.goldTitle(GNAME, T4 + 0.35, END + 5, { y: 470, w: 1500, tGrow: T4 + 0.8, sub: ["THREE GREATEST TACTICAL MOVES", W_.moves] });   // fix1: fades in from ~20.4 (after the caption + banner are gone)
// THE ARMIES: steps out for the name slam and the title (one big thing at a time)
BW.legend(0, W_.name - 0.15, [{ name: "Union", sub: "broken corps", color: "#2c57b7" }, { name: "Confederates", sub: "right behind", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(TG1 + 0.4, T4 - 0.3, [{ name: "Union", sub: "Hancock", color: "#2c57b7" }, { name: "Confederates", sub: "attacking", color: "#bc2528" }]);
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volley; wind east, away from the red line... (the shots face west: smoke drifts back over the wall)
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / (C3[2] * 1.05), wind: [36, -22] }) });
}
