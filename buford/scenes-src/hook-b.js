// HOOK-B (hook-5), John Buford #28. Style W borrow look (LOCK v2 = r22). Build (from buford/):
//   python3 kit/build_scene.py hook-b gettys hook-5 hook-5 --borrow --inset manassas --inset brandy
//   (the insets only feed the full-frame layers of the first two snap cuts, each its real map: Gainesville (manassas), Beverly's Ford (brandy);
//   the third cut is on the base map gettys)
// Model: scenes-src-hancock-ref/hook-b.js (hard cuts behind a black frame, name slam, three snap cuts, gold title). No cloud calls (lock v2).
// r2 (pilot critics 2026-12-21): A6 both snap cuts = the same clean 5-frame hard dip to pure black (CUTB re-appended on top of every overlay,
//   hard on / hard off, no fades, no ghosts); A7 the white fog ellipses at Beverly's Ford removed; B5 the Brandy cut reads in ~3.5 s: the column
//   crosses the ford at once and hits the camps on "straight into the camps"; B4 the volley in the pause after "came." (voice_owner.wav 79.86-80.58:
//   first shot 79.88); A11 frame 0 = hook-d's darkened / backlit portrait with a blank tag, revealed (photo + name) on "John Buford"; cut 3 =
//   hook-c's moved line (McPherson crest, the creek in front, one box width of open ground).
// NOTE: hook-b crashes in the local snapshot in r22 ("Target closed", LOCK.md 2): judge it from earlier frames / the code; the gold title from an mp4.
// Voice (voice.wav silences; scene s = film s - 58.06): "His name was John Buford," 0.05-1.66 ("John Buford" ~0.67) | "a quiet Kentuckian in old
//   corduroys," 1.96-4.33 ("a quiet Kentuckian" 1.96, "old corduroys" ~3.2) | "with a huge pipe sticking out of his pocket." 4.58-6.69 ("a huge pipe"
//   ~4.9) | "At Second Manassas," 7.33-8.52 | "he would see the enemy coming, and count them." 8.73-10.76 ("count them" ~10.2) | "At Brandy Station,"
//   11.45-12.51 | "he would cross a river at dawn," 12.68-14.24 | "straight into the camps of the most famous cavalry in the South." 14.56-17.98
//   ("the camps" ~15.3) | "And at Gettysburg," 18.48-19.38 | "he would hold the roads until the army came." 19.65-21.84 ("hold the roads" ~20.1,
//   "until the army came" ~20.9) | pause 21.84-22.52 (BLUE VOLLEY 21.88) | "These are his three greatest tactical moves." 22.52-24.99 | to 26.70.
// Beats: frame 0 = hook-d's last frame (gettys, night: Buford's few boxes round the town, the "?" banner on the HQ box). "John Buford": the "?" banner
//   reveals Buford (hit + shake) + BW.goldSlam JOHN BUFORD (map dimmed); "a quiet Kentuckian": stamp A QUIET KENTUCKIAN; "a huge pipe": stamp A HUGE
//   PIPE (his words, Lyman 1863). Three snap cuts (black frame, whoosh + hit), the stamps = the spoken place names (no unspoken THE WARNING / THE FORD /
//   THE RIDGES text, 1c):
//   1 "At Second Manassas ..." (manassas layer, day): a long red column marches east along the Thoroughfare Gap road through the Gainesville
//     crossroads onto the turnpike; Buford's blue rider box watches from the rise north of it (his banner); stamp SECOND MANASSAS; "count them":
//     gold rings tick down the column one by one.
//   2 "At Brandy Station ..." (brandy layer, dawn): fog over the Rappahannock at Beverly's Ford; a blue column crosses the ford and rides up the
//     road (Buford's banner on the lead box); stamp BRANDY STATION; "the camps": red cavalry camp boxes by St. James Church, hit and scattered.
//   3 "And at Gettysburg ..." (gettys, day): the thin dismounted blue line on McPherson's Ridge across the Pike, Buford's banner; the red boxes
//     deploy in front of it; stamp GETTYSBURG; "hold the roads": the Pike pulses; BLUE VOLLEY in the pause (auto-aim), the red boxes hit.
//   gold title JOHN BUFORD / THREE GREATEST TACTICAL MOVES on "These are his three greatest tactical moves". ONE smoke preset (musket.day).
{
const H5 = "hook-5";
const _p = [at(H5, "His name was John Buford"), at(H5, "a quiet Kentuckian"), at(H5, "a huge pipe"), at(H5, "At Second Manassas"), at(H5, "count them"),
  at(H5, "At Brandy Station"), at(H5, "cross a river at dawn"), at(H5, "straight into the camps"), at(H5, "the camps"), at(H5, "And at Gettysburg"), at(H5, "hold the roads"),
  at(H5, "These are his three greatest tactical moves")];
const W_ = { straight: 14.56, name: 0.67, quiet: 1.96, pipe: 4.9, count: 10.2, river: 13.3, camps: 15.3, roads: 20.1, these: 22.52, moves: 23.4 };
const T1 = 6.99, T2 = 11.09, T3 = 18.14, T4 = W_.these;     // snap-cut times; full r1 (critic B #4): each ~0.29 s earlier, inside the silent hole (film 65.05 / 69.15 / 76.20), so the hit lands BEFORE "At / At / And", not on it
const V1 = 21.82;                                            // the pause 21.80-22.52 (voice_owner.wav 79.86-80.58 film s)
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (one timeline-driven path; every jump hidden by a black cut frame)
// ---------------------------------------------------------------------------------------------------------------------------------
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const _VTB = [V1];
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  [...new Set(_VTB)].forEach((tv) => { ts.add(+(tv - 0.13).toFixed(3)); ts.add(+(tv + 0.03).toFixed(3)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
const CF0 = [990, 570, 2.45], CF1 = [988, 580, 2.72];        // = hook-d's end (CE), a push onto the banner through the slam (full r1: hq NW of the town)
const C1 = [1300, 860, 2.6], C2 = [1540, 560, 2.7], C3 = [850, 530, 2.5];   // manassas (Gainesville) / brandy (Beverly's Ford) / gettys (McPherson's Ridge)
seg(0, T1 - 0.05, CF0, CF1, "power2.inOut");
seg(T1, T2 - 0.05, C1, [C1[0] + 25, C1[1] - 5, C1[2] * 1.06], "sine.out");
// full r1 (critic B #7): the Brandy cut was 7 s of near-static map: drift onto the ford for the crossing, then push into the camps on the charge
seg(T2, W_.straight, C2, [C2[0] - 30, C2[1] + 12, C2[2] * 1.04], "sine.inOut");
seg(W_.straight, T3 - 0.05, [C2[0] - 30, C2[1] + 12, C2[2] * 1.04], [1480, 615, 3.05], "power2.inOut");
seg(T3, V1 - 0.13, C3, [C3[0] + 6, C3[1], C3[2] * 1.05], "sine.out");
seg(V1 + 0.03, END + 1, [C3[0] + 6, C3[1], C3[2] * 1.05], [C3[0] + 10, C3[1], C3[2] * 1.07], "sine.out");
camera(camKeys());
// ---------------------------------------------------------------------------------------------------------------------------------
// the hard cuts (a black frame hides each camera jump) + the full-frame layers of the other maps
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const CUTB = scr0("", "inset:0;background:#000;z-index:60;");
// A6: one identical dip per cut: pure black, hard on 2 frames before t, hard off 3 frames after (5 black frames), nothing over it (re-appended last)
const cut = (t, o = {}) => { tl.set(CUTB, { autoAlpha: 1 }, Math.round(t * 30 - 2) / 30 - 0.001); tl.set(CUTB, { autoAlpha: 0 }, Math.round(t * 30 + 3) / 30 - 0.001);
  if (o.whoosh !== false) SFX("whoosh", t - 0.25); SFX("hit", t + 0.02); K.shake(t + 0.02, 3, 0.25); };
const layer = (map) => { const im = document.createElement("img"); im.src = `assets/inset_${map}.jpg`; im.alt = "";
  im.style.cssText = "position:absolute;left:0;top:0;width:2880px;height:1620px;max-width:none;pointer-events:none"; WORLD.insertBefore(im, document.querySelector(".lv-water") || OVL); gsap.set(im, { autoAlpha: 0 }); return im; };
// gettys's living layers (water shimmer, cloud shadows, dust) use gettys's masks: hidden while a layer is up
onCam(() => { const t = tl.time(), k = t >= T1 - 0.01 && t < T3 - 0.01; document.querySelectorAll(".lv-water,.lv-clouds,.lv-dust").forEach((l) => { l.style.visibility = k ? "hidden" : "visible"; }); });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.set(el, { autoAlpha: 1 }, o.t); if (o.until != null) tl.set(el, { autoAlpha: 0 }, o.until); return id; };
const stampAt = (txt, t, until) => { const st = scr0(stampHTML(txt, "#f0e6c8", 54, -5), "left:0;right:0;top:830px;display:flex;justify-content:center;"); slam(st, t, { from: 2.0, shake: 3, until }); return st; };
const RING = (id, t, hold = 0.6) => { const blk = B.units[id].el.querySelector(".blk"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:5px solid #f3cf5a;border-radius:4px;box-shadow:0 0 18px 7px rgba(255,212,90,.8);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d);
  tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "sine.out", immediateRender: false }, t); tl.to(d, { opacity: 0, duration: 0.3, ease: "sine.in" }, t + hold); };
const PL = (P) => { const C = [0]; for (let i = 1; i < P.length; i++) C.push(C[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const at_ = (d) => { d = Math.max(0, Math.min(C[C.length - 1], d)); let i = 1; while (i < C.length - 1 && C[i] < d) i++; const f = (d - C[i - 1]) / Math.max(1e-6, C[i] - C[i - 1]);
    return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; };
  return { at: at_, sub: (d0, d1, step = 10) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => at_(d0 + (d1 - d0) * k / n)); }, len: C[C.length - 1] }; };
const DUST = { dustSize: 6, dustOp: 0.4, trail: false };
// ---------------------------------------------------------------------------------------------------------------------------------
// night (= hook-d), day for the cuts (each switch under a black cut frame)
// ---------------------------------------------------------------------------------------------------------------------------------
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", 0, 0.01, 0.85);
LIGHT("day", T1 - 0.02, 0.01);
LIGHT("morning", T2 - 0.02, 0.01, 0.5);
LIGHT("day", T3 - 0.02, 0.01);
// the plaque: = hook-d's (30 JUNE 1863); off at cut 1 (no date spoken for the snap cuts)
{ const PQ = BW.date("30 JUNE 1863", 0, null, false); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); tl.to(PQ, { autoAlpha: 0, duration: 0.12 }, T1 - 0.06); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = hook-d's end (gettys px): the boxes round the town, the battery, the HQ box with the "?" banner
// ---------------------------------------------------------------------------------------------------------------------------------
const HD = { g0: [862, 544], g1: [905, 470], d0: [1062, 452], d1: [1170, 500] };
Object.entries(HD).forEach(([id, p]) => UNITF(id, "allies", p, "cavalry", { ech: "X", t: 0, until: T1 - 0.01 }));
UNITF("gun", "allies", [930, 562], "artillery", { ech: "", t: 0, until: T1 - 0.01 });   // = hook-d (full r1)
UNITF("hq", "allies", [1000, 520], "cavalry", { ech: "", t: 0, until: T1 - 0.01 });   // = hook-d: among his brigades NW of the town (full r1)
// no side flag: Buford's banner is up in every shot of this scene (one flag per side), and a world-pinned flag would show on the layer maps
// = hook-d: the real portrait darkened / backlit, blank tag; "John Buford": lit up + the name (A11)
{ const w = BANNER("buford", "\u00a0", "us", "hq", 0, { side: "nw", pop: 1.6, bright: 0.2, until: T1 - 0.02 }), im = w.querySelectorAll("img")[1];
  const DARK = "contrast(1.6) brightness(0.2) drop-shadow(0 0 2px rgba(255,214,140,.95)) drop-shadow(0 0 5px rgba(255,190,90,.6))";
  im.style.filter = DARK; BN.reveal(w, PHOTO("buford"), "John Buford", W_.name);
  tl.fromTo(im, { filter: DARK }, { filter: "contrast(1.4) brightness(1.18) drop-shadow(0 0 0px rgba(255,214,140,0)) drop-shadow(0 0 0px rgba(255,190,90,0))", duration: 0.3, immediateRender: false }, W_.name);
  tl.fromTo(w.firstElementChild, { scale: 1 }, { scale: 1.2, duration: 0.25, ease: "power2.out", immediateRender: false }, W_.name);
  tl.to(w.firstElementChild, { scale: 1, duration: 0.5, ease: "power2.inOut" }, W_.name + 1.2); }
SFX("hit", W_.name + 0.05);
const TG1 = W_.name + 1.5;
const GNAME = " ".repeat(5) + "JOHN BUFORD" + " ".repeat(5);
BW.goldSlam(GNAME, W_.name, TG1, { y: 850, w: 1300, tGrow: W_.name + 0.45 });
{ const st = document.createElement("style"); st.textContent = '[data-bwslam="1"] .bn-name,[data-bwslam="1"] .bn-name ~ div{opacity:0 !important}'; document.head.appendChild(st);
  tl.set(SCN, { attr: { "data-bwslam": "1" } }, W_.name - 0.05); tl.set(SCN, { attr: { "data-bwslam": "0" } }, W_.name + 1.7); }
wstampL("A QUIET KENTUCKIAN", 990, 700, TG1 + 0.15, W_.pipe - 0.15, null, 30);
wstampL("A HUGE PIPE", 990, 700, W_.pipe, T1 - 0.15, null, 34);
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 1 (manassas layer): "At Second Manassas, he would see the enemy coming, and count them" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
const LMA = layer("manassas"); tl.set(LMA, { autoAlpha: 1 }, T1 - 0.01); tl.set(LMA, { autoAlpha: 0 }, T2 - 0.01);
cut(T1);
// the Thoroughfare Gap road into the Gainesville crossroads, then the turnpike east (manassas_bake "tgap" + "pike")
const R1 = PL([[1081, 742], [1110, 758], [1139, 778], [1167, 794], [1193, 809], [1217, 824], [1239, 844], [1259, 868], [1276, 894], [1278, 900], [1303, 892], [1333, 882], [1361, 873], [1390, 863], [1418, 853], [1448, 841], [1482, 831], [1516, 821]]);
const COL1 = ["c0", "c1", "c2", "c3", "c4", "c5"], G1 = 44, D1A = 250, D1B = 410;
COL1.forEach((id, i) => { UNITF(id, "british", R1.at(D1A - G1 * i), "infantry", { ech: "X", t: T1 - 0.02, until: T2 - 0.01 }); march(id, R1.sub(D1A - G1 * i, D1B - G1 * i), T1 + 0.05, T2 - T1 - 0.2, DUST); });
UNITF("rider", "allies", [1340, 795], "cavalry", { ech: "", t: T1 - 0.02, until: T2 - 0.01 });
B.move("rider", T1 + 0.3, 2.5, 1352, 800);
BANNER("buford", "John Buford", "us", "rider", T1 + 0.05, { side: "ne", pop: 1.2, bright: 1.1, until: T2 - 0.02 });
stampAt("SECOND MANASSAS", T1 + 0.1, T2 - 0.12);
COL1.forEach((id, i) => RING(id, W_.count + 0.1 + 0.11 * i, 0.5));
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 2 (brandy layer): "At Brandy Station, he would cross a river at dawn, straight into the camps ..." ----------
// ---------------------------------------------------------------------------------------------------------------------------------
const LBR = layer("brandy"); tl.set(LBR, { autoAlpha: 1 }, T2 - 0.01); tl.set(LBR, { autoAlpha: 0 }, T3 - 0.01);
cut(T2);
// (A7: the flat white fog ellipses are removed; the dawn light is LIGHT("morning"))
const R2 = PL([[1772, 396], [1738, 414], [1704, 433], [1668, 452], [1632, 474], [1599, 491], [1580, 502], [1563, 514], [1545, 527], [1539, 546], [1528, 562], [1509, 573], [1496, 588]]);
const COL2 = ["f0", "f1", "f2", "f3"], G2 = 40;
COL2.forEach((id, i) => { UNITF(id, "allies", R2.at(120 - G2 * i), "cavalry", { ech: "X", t: T2 - 0.02, until: T3 - 0.01 });
  gsap.set(B.units[id].el, { autoAlpha: 0 }); const t0 = T2 + 0.12 + 0.12 * i; tl.set(B.units[id].el, { autoAlpha: 1 }, t0 - 0.12);
  march(id, R2.sub(120 - G2 * i, 295 - G2 * i), t0, W_.straight + 0.15 - t0, DUST); });   // B5: across the ford at once, into the camps on "straight into the camps"
BANNER("buford", "John Buford", "us", "f0", T2 + 0.05, { side: "ne", pop: 1.2, bright: 1.1, until: T3 - 0.02 });
stampAt("BRANDY STATION", T2 + 0.1, T3 - 0.12);
const CAMP2 = { k0: [1446, 606], k1: [1484, 640], k2: [1418, 650] };
Object.entries(CAMP2).forEach(([id, p]) => UNITF(id, "british", p, "cavalry", { ech: "X", t: T2 - 0.02, until: T3 - 0.01 }));
Object.entries(CAMP2).forEach(([id, p], i) => { BW.hit(id, W_.straight + 0.2 + 0.12 * i, { from: R2.at(270), at: p, loss: 0.06, marks: 2, until: T3 });
  march(id, [p, [p[0] - 56, p[1] + 32], [p[0] - 96, p[1] + 60]], W_.straight + 0.6 + 0.12 * i, 2.4, DUST); });
B.move("f0", W_.straight + 0.9, 1.8, 1470, 616);   // the lead squadron rides on into the camp ground
// full r1 (critic B #7): the rest of the column follows into the camp ground behind the scattering camps (motion to the cut)
[["f1", [1500, 600]], ["f2", [1452, 640]], ["f3", [1520, 640]]].forEach(([id, q], i) => { const a = R2.at(295 - G2 * (i + 1));
  march(id, [a, q], W_.straight + 1.1 + 0.2 * i, 1.7, DUST); });
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 3 (gettys): "And at Gettysburg, he would hold the roads until the army came" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
cut(T3);
const PIKE3 = PL([[519, 478], [550, 487], [580, 494], [610, 502], [641, 508], [670, 517], [702, 526], [731, 536], [762, 544], [792, 551], [823, 560], [853, 568], [882, 576], [912, 582], [943, 588]]);
const BL3 = { b0: [870, 440], b1: [876, 492], b2: [882, 544], b3: [884, 596] };   // = hook-c's dismounted line (the McPherson crest)
Object.entries(BL3).forEach(([id, p]) => { UNITF(id, "allies", p, "cavalry", { ech: "X", t: T3 - 0.02, until: T4 + 0.3 }); gsap.set(B.units[id].el.querySelector(".blk"), { scaleX: 1.32, scaleY: 0.7 }); });
BANNER("buford", "John Buford", "us", "b1", T3 + 0.05, { side: "ne", pop: 1.2, bright: 1.1, until: T4 - 0.25 });
const RD3 = { r0: [[700, 526], [798, 444]], r1: [[660, 514], [803, 496]], r2: [[620, 503], [809, 548]], r3: [[580, 494], [811, 600]] };   // full r1: = hook-c's line, ~12 px further W   // off the Pike into a line ~61 px short of the blue (one box width open)
Object.entries(RD3).forEach(([id, r], i) => { UNITF(id, "british", r[0], "infantry", { ech: "X", t: T3 - 0.02, until: T4 + 0.3 });
  march(id, [r[0], [(r[0][0] + r[1][0]) / 2, (r[0][1] + r[1][1]) / 2 + 6], r[1]], T3 + 0.15 + 0.1 * i, V1 - 0.35 - T3 - 0.15 - 0.1 * i, DUST); });
stampAt("GETTYSBURG", T3 + 0.1, T4 - 0.25);
// "hold the roads": the Pike pulses in gold under the line
{ const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + PIKE3.sub(0, PIKE3.len, 20).map((q) => q.join(" ")).join(" L"));
  Object.entries({ fill: "none", stroke: "#e8c463", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p);
  tl.to(p, { attr: { opacity: 0.9 }, duration: 0.25 }, W_.roads); tl.to(p, { attr: { opacity: 0.35 }, duration: 0.3, yoyo: true, repeat: 3 }, W_.roads + 0.3); tl.to(p, { attr: { opacity: 0 }, duration: 0.3 }, V1 - 0.3); }
// the blue VOLLEY along the whole front, in the pause (auto-aim at the red line), the red boxes hit
{ const f0 = Math.round(V1 * 30) / 30 + 0.001, MZ = [[860, 424], [864, 472], [870, 522], [874, 572], [876, 612]];
  BW.musketShot(MZ[0], f0); BW.musketVolley(MZ, f0 + 2 / 30, 0.26, 21, { seed: 52, shake: ["r0", "r1", "r2", "r3"] }); }
Object.keys(RD3).forEach((id, i) => BW.hit(id, V1 + 0.25 + 0.06 * i, { from: BL3["b" + i], at: RD3[id][1], loss: 0.08 }));
// ---------------------------------------------------------------------------------------------------------------------------------
// the title: the shot dims, JOHN BUFORD / THREE GREATEST TACTICAL MOVES
// ---------------------------------------------------------------------------------------------------------------------------------
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, T4);
SFX("hit", T4 + 0.1);
tl.to([...document.getElementById("pins").children, ...[...OVL.children].filter((e) => !["defs", "style"].includes(e.tagName.toLowerCase()))], { autoAlpha: 0, duration: 0.4 }, T4 + 0.25);
BW.goldTitle(GNAME, T4 + 0.35, END + 5, { y: 470, w: 1300, tGrow: T4 + 0.8, sub: ["THREE GREATEST TACTICAL MOVES", W_.moves] });
// THE ARMIES: out for the name slam and the title (one big thing at a time)
BW.legend(0, W_.name - 0.15, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "two corps closing in", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(TG1 + 0.4, T4 - 0.3, [{ name: "Union", sub: "Buford's cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "the enemy", color: "#bc2528" }]);
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volley; wind north-west
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / (C3[2] * 1.05), wind: [-24, -26] }) });
SCN.insertBefore(CUTB, document.getElementById("credit"));   // A6: the cut frame above every overlay created after it (stamps, slam, title)
}
