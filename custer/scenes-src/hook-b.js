// HOOK-B (hook-4, hook-5), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-b gettys hook-4 hook-5 --borrow --inset cedar --inset appo
//   (the insets only feed the full-frame layers of snap cuts 2 and 3: Cedar Creek and Appomattox Station, each on its own real map)
// Model: scenes-src-longstreet-ref/hook-b.js (hard cuts behind a black frame, name slam, three snap cuts, gold title). No cloud calls (lock v2).
// Voice (voice.wav, scene s = film s - 43.66): hook-4 "Two years earlier," 0.04-0.84 | "he had graduated last in his class at West Point." 1.30-3.89 ||
//   hook-5 "Everyone remembers how this man died." 4.77-6.83 | "Almost nobody remembers how he won." 7.47-9.59 | "His name was George Armstrong
//   Custer." 10.19-12.34 | "He would stop Jeb Stuart at Gettysburg." 12.85-14.91 | "He would turn a retreat into a stampede at Cedar Creek."
//   15.52-18.26 | "And at Appomattox, he would close the last road out for Robert E. Lee." 18.89-22.85 | "These are George Armstrong Custer's three
//   greatest tactical moves." 23.59-27.43 | end 29.16.
// Gold text: "GEORGE A. CUSTER" (16 letters, as JAMES LONGSTREET): the locked gold title's fit ignores the canvas letterSpacing, so the full
//   "GEORGE ARMSTRONG CUSTER" was clipped at both ends in the local snapshot.
// Beats: hard cut to dark: East Cavalry Field at night (the column, the fresh box, no banner); "Two years earlier": the plaque rolls BACK to
//   June / 1861 (ticks); "last in his class": the stamp LAST (cream on dark, hit). In the pause 3.89-4.77 the plaque rolls forward to July / 1863 and
//   the "?" banner returns on the fresh box (still dark: "Everyone remembers how this man died. Almost nobody remembers how he won." = the quiet
//   dark field, a slow push onto the "?" banner; nothing about the Little Bighorn shown). "George Armstrong Custer": the "?" banner reveals Custer
//   (BN.reveal, hit) + BW.goldSlam (map dimmed), the field comes up to day. Three snap cuts (black frame, whoosh + hit), each on the real map:
//   1 "He would stop Jeb Stuart at Gettysburg" (gettys): the fresh box + two Michigan boxes charge head-on into the column, which breaks back north;
//     Stuart's banner on "Jeb Stuart"; stamp GETTYSBURG on its word
//   2 "He would turn a retreat into a stampede at Cedar Creek" (cedar layer): the red line south of Middletown, blue boxes press from the north,
//     the blue cavalry sweeps round its west end, the red boxes rout south toward Cedar Creek; stamp CEDAR CREEK on its word
//   3 "And at Appomattox, he would close the last road out for Robert E. Lee" (appo layer): blue cavalry rides up the LeGrand road into Appomattox
//     Station, the red trains are captured, then the blue boxes line up across the stage road; stamp APPOMATTOX on its word; Lee's banner on his name
//   gold title GEORGE ARMSTRONG CUSTER / THREE GREATEST TACTICAL MOVES on "These are George Armstrong Custer's three greatest tactical moves".
// full-r1: the night field = hook-d's full-r1 end layout (2 x 4 column, flank lines outside it, Stuart's box on the ridge); the dark hold pushes in
//   onto the "?" banner with a pulse on "died" and on "won" (critic B F4).
// polish (pilot-2): the night field = hook-d's new end layout (column DV 30,90; three-box flank lines incl. Gregg's two boxes; Michigan boxes with
//   the X); cut 1 also hides Gregg's boxes (only the charge and the column).
{
const H4 = "hook-4", H5 = "hook-5";
const T_TWO = at(H4, "Two years earlier"), T_LAST = Math.max(at(H4, "last in his class"), 2.72);   // "last" ~2.76 (after the gap 2.69-2.76 in voice.wav)
const T_EVERY = at(H5, "Everyone remembers"), T_NOBODY = at(H5, "Almost nobody remembers"), T_NAME = at(H5, "His name was"),
  T_GAC = Math.max(at(H5, "George Armstrong Custer."), 10.9), T_STOP = at(H5, "He would stop Jeb Stuart"), T_JEB = at(H5, "Jeb Stuart at"),
  T_GBG = at(H5, "at Gettysburg"), T_TURN = at(H5, "He would turn a retreat"), T_CC = at(H5, "at Cedar Creek"), T_APPO = at(H5, "And at Appomattox"),
  T_CLOSE = at(H5, "close the last road out"), T_LEE = at(H5, "Robert E. Lee"), T_THESE = at(H5, "These are"), T_GACS = at(H5, "George Armstrong Custer's"),
  T_MOVES = at(H5, "three greatest tactical moves");
const T_FWD = 3.95;                                       // the pause 3.89-4.77: the plaque back to July 1863, the "?" banner returns
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (one timeline-driven path; every jump hidden by a black cut frame). gettys px until T2, then layer px (cedar / appo)
// ---------------------------------------------------------------------------------------------------------------------------------
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
const T1 = T_STOP - 0.04, T2 = T_TURN - 0.04, T3 = T_APPO - 0.04, T4 = T_THESE;   // snap-cut times
// full-r1 (critic B F4, 48.0-54.8 film s): the dark hold now MOVES: a gentle drift to the pause, then from "Everyone remembers" a slow push-in onto
//   the "?" banner (1.85 -> 2.4) through "died" and "won" (each with a pulse of the banner, below), continuing into the name slam
const CN0 = [1840, 630, 1.75], CNA = [1846, 655, 1.85], CN1 = [1858, 772, 2.4], CB1 = [1858, 776, 2.5];   // night field -> push onto the "?" banner (f0 at 1880,768, banner staked sw)
const C1 = [1800, 640, 1.8], C2 = [1220, 960, 1.55], C3 = [1330, 900, 1.5];       // gettys / cedar / appo px
seg(0, T_EVERY - 0.2, CN0, CNA);
seg(T_EVERY - 0.18, T_GAC - 0.2, CNA, CN1, "sine.inOut");
seg(T_GAC - 0.2, T1 - 0.05, CN1, CB1);
const cseg = (t, c, until, d) => seg(t, until, c, [c[0] + d[0], c[1] + d[1], c[2] * d[2]], "sine.out");
cseg(T1, C1, T2 - 0.05, [0, -30, 1.05]); cseg(T2, C2, T3 - 0.05, [-30, 10, 1.05]); cseg(T3, C3, END + 1, [-20, -30, 1.06]);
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
// gettys' living layers (water shimmer, cloud shadows, dust) use gettys' masks: hidden while a layer is up
onCam(() => { const k = tl.time() >= T2 - 0.01; document.querySelectorAll(".lv-water,.lv-clouds,.lv-dust").forEach((l) => { l.style.visibility = k ? "hidden" : "visible"; }); });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.set(el, { autoAlpha: 1 }, o.t); if (o.until != null) tl.set(el, { autoAlpha: 0 }, o.until); return id; };
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: Afternoon / 1863 (hook-d) -> "Two years earlier": back to June / 1861 (ticks) -> the pause: forward to July / 1863
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ0 = BW.date("AFTERNOON 1863", 0, null, false, { month: "1863", day: "Afternoon", note: "x" });
  tl.getTweensOf(PQ0).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ0, { autoAlpha: 1, y: 0 }); }
BW.date("JUNE 1861", T_TWO + 0.12, null, true, { month: "1861", day: "June", note: "x" }); for (let k = 0; k < 5; k++) SFX("tick", T_TWO + 0.16 + k * 0.12);
const PQ = BW.date("JULY 1863", T_FWD, null, true, { month: "1863", day: "July", note: "x" });
tl.to(PQ, { autoAlpha: 0, duration: 0.15 }, T2 - 0.06);   // the snap cuts to 1864 / 1865 run without a date (no unspoken date on screen)
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-4 + the start of hook-5: East Cavalry Field at night (= hook-d's end layout), LAST; the "?" banner returns in the pause
// ---------------------------------------------------------------------------------------------------------------------------------
gsap.set(CUTB, { autoAlpha: 1 }); tl.to(CUTB, { autoAlpha: 0, duration: 0.35 }, T_TWO + 0.04); SFX("hit", T_TWO + 0.04);
LIGHT("night", 0, 0.01, 0.85);
const VIG = scr0(`<div style="position:absolute;inset:0;background:radial-gradient(ellipse 60% 62% at 50% 55%, rgba(6,8,16,0) 0%, rgba(6,8,16,.22) 50%, rgba(4,5,10,.66) 100%)"></div>`, "inset:0;");
gsap.set(VIG, { autoAlpha: 1 }); tl.to(VIG, { autoAlpha: 0, duration: 0.4 }, T_GAC - 0.05);
// full-r1: = hook-d's NEW end layout: Stuart's box on Cress Ridge (r0) + the 2 x 4 column (r1..r8) advanced 175 px SSE along its axis, the six
//   flank boxes outside both flanks, the gun, f0 in the column's path
const H0 = [1840, 520], CU = [0.25, 0.97], CNV = [0.97, -0.25], SADV = 175;
const SLOT = (k, j) => [H0[0] - k * 38 * CU[0] + j * 23 * CNV[0] + CU[0] * SADV, H0[1] - k * 38 * CU[1] + j * 23 * CNV[1] + CU[1] * SADV];
const RN = [[1720, 470]]; for (let k = 0; k < 4; k++) for (const j of [-1, 1]) RN.push(SLOT(k, j));
RN.forEach((p, i) => UNITF("r" + i, "british", p, "cavalry", { ech: "X", t: 0, until: T2 - 0.01 }));
// cut 1 keeps its approved choreography: behind its black frame the column and the gun step to the pilot's cut-1 layout (RC)
const RC = [[1790, 490], [1825, 548], [1862, 490], [1790, 432], [1862, 432], [1790, 374], [1862, 374]].map((p) => [p[0] + 20, p[1] + 175]);
// polish (pilot-2): = hook-d's new end: the flank lines (Michigan boxes with the X, as every hook scene; Gregg's two boxes beside them)
const MF = [[1761, 505], [1777, 565], [1911, 505], [1927, 565]];   // = hook-d's WL / EL (Michigan), Gregg's two below them
MF.forEach((p, i) => UNITF("m" + i, "allies", p, "cavalry", { ech: "X", t: 0, until: T2 - 0.01 }));
[[1792, 625], [1942, 625]].forEach((p, i) => UNITF("g" + i, "allies", p, "cavalry", { ech: "X", t: 0, until: T2 - 0.01 }));
UNITF("gun", "allies", [1960, 735], "artillery", { ech: "", t: 0, until: T2 - 0.01 });
const FR = [1880, 768];
UNITF("f0", "allies", FR, "cavalry", { ech: "", t: 0, until: T2 - 0.01 });
// "last in his class": the stamp LAST (cream on dark, hit), centre screen
{ const st = scr0(stampHTML("LAST", "#f0e6c8", 72, -6), "left:0;right:0;top:420px;display:flex;justify-content:center;");
  slam(st, T_LAST - 0.03, { from: 2.2, shake: 3, until: T_FWD - 0.1 }); }
// the "?" banner returns in the pause; "George Armstrong Custer": the reveal (BN.reveal) + the gold name slam; the field comes up to day
const BAN = BANNER("custer", "George Armstrong Custer", "us", "f0", T_FWD + 0.25, { myst: T_GAC, mystName: "?", side: "sw", pop: 1.4, bright: 1.18, until: T2 - 0.02 });   // (sw = hook-d)
// full-r1 (critic B F4): a pulse of the "?" banner on "died" and again on "won" (scale only; nothing new named, nothing of the Little Bighorn)
const T_DIED = 6.42, T_WON = 9.12;   // voice.wav: "...how this man died." 4.77-6.83, "...how he won." 7.47-9.59 (critic B: ~50.2 / ~52.7 film s)
[T_DIED, T_WON].forEach((tp) => { tl.to(BAN.firstElementChild, { scale: 1.16, duration: 0.22, ease: "power2.out" }, tp);
  tl.to(BAN.firstElementChild, { scale: 1, duration: 0.6, ease: "sine.inOut" }, tp + 0.24); });
LIGHT("day", T_GAC - 0.05, 0.6);
SFX("hit", T_GAC + 0.05);
const TG1 = T_GAC + 1.45;
BW.goldSlam("GEORGE A. CUSTER", T_GAC, TG1, { y: 850, w: 1240, tGrow: T_GAC + 0.45 });
{ const st = document.createElement("style"); st.textContent = '[data-bwslam="1"] .bn-name,[data-bwslam="1"] .bn-name ~ div{opacity:0 !important}'; document.head.appendChild(st);
  tl.set(SCN, { attr: { "data-bwslam": "1" } }, T_GAC - 0.05); tl.set(SCN, { attr: { "data-bwslam": "0" } }, T_GAC + 1.65); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the three snap cuts
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 1 (gettys): "He would stop Jeb Stuart at Gettysburg": the head-on countercharge; the column breaks back north ----------
cut(T1);
BANNER("stuart", "Jeb Stuart", "gb", "r2", T_JEB, { side: "ne", pop: 1.3, bright: 1.1, until: T2 - 0.02 });
const CH = [[1808, 792], [1740, 760], [1880, 790]], CHE = [[1830, 690], [1772, 668], [1890, 690]];
RC.forEach((p, i) => B.move("r" + i, T1 - 0.02, 0.01, ...p)); B.move("gun", T1 - 0.02, 0.01, 1862, 752);
["r7", "r8"].forEach((id) => tl.set(B.units[id].el, { autoAlpha: 0 }, T1 - 0.02));   // full-r1: the cut keeps its approved 7-box column
["f0", "m1", "m2"].forEach((id, i) => { B.move(id, T1 - 0.02, 0.01, ...CH[i]);
  march(id, [CH[i], CHE[i]], T1 + 0.25 + 0.05 * i, 1.1, { trail: false, dustSize: 26, dustOp: 0.45 }); });
["m0", "m3", "g0", "g1"].forEach((id) => tl.set(B.units[id].el, { autoAlpha: 0 }, T1 - 0.02));   // the cut: only the charge and the column
RC.forEach((p, i) => { if (i > 2) return; BW.hit("r" + i, T1 + 1.3 + 0.1 * i, { from: CHE[i], at: p, loss: 0.08 }); });
RC.forEach((p, i) => B.move("r" + i, T1 + 1.55 + 0.05 * i, 1.0, p[0], p[1] - 120));
wstampL("GETTYSBURG", 1600, 830, T_GBG + 0.15, T2 - 0.1, null, 40);
// ---------- CUT 2 (cedar layer): "He would turn a retreat into a stampede at Cedar Creek" ----------
const LCC = layer("cedar"); tl.set(LCC, { autoAlpha: 1 }, T2 - 0.01); tl.set(LCC, { autoAlpha: 0 }, T3 - 0.01);
cut(T2);
const RL = [[1110, 905], [1210, 925], [1310, 945]];            // the Confederate line north of Belle Grove / west of Middletown, facing north
RL.forEach((p, i) => UNITF("v" + i, "british", p, "infantry", { ech: "X", t: T2 - 0.02, until: T3 - 0.01 }));
const BI = [[1130, 760], [1230, 775], [1330, 795]];            // the Union infantry pressing from the north
BI.forEach((p, i) => { UNITF("w" + i, "allies", p, "infantry", { ech: "XX", t: T2 - 0.02, until: T3 - 0.01 });
  march("w" + i, [p, [p[0] + 5, p[1] + 85]], T2 + 0.2 + 0.06 * i, 1.4, { trail: false, dustSize: 30, dustOp: 0.35 }); });
const BC = [[930, 820], [870, 870]], BCE = [[1000, 1010], [1080, 1065]];   // Custer's cavalry sweeps round the west end of the red line
BC.forEach((p, i) => { UNITF("k" + i, "allies", p, "cavalry", { ech: "X", t: T2 - 0.02, until: T3 - 0.01 });
  march("k" + i, [p, [p[0] + 20, p[1] + 120], BCE[i]], T2 + 0.3 + 0.1 * i, 1.9, { dustSize: 30, dustOp: 0.45 }); });
RL.forEach((p, i) => { BW.hit("v" + i, T2 + 1.6 + 0.15 * i, { from: [p[0], p[1] - 80], at: p, loss: 0.1 }); BW.rout("v" + i, T2 + 2.0 + 0.15 * i, { dir: [-0.2, 1], n: 4 }); });
wstampL("CEDAR CREEK", 1220, 1180, T_CC + 0.1, T3 - 0.1, null, 40);
// ---------- CUT 3 (appo layer): "And at Appomattox, he would close the last road out for Robert E. Lee" ----------
const LAP = layer("appo"); tl.set(LAP, { autoAlpha: 1 }, T3 - 0.01);
cut(T3);
const TR = [[1185, 995], [1300, 1040]];                         // the Confederate supply trains at Appomattox Station
TR.forEach((p, i) => UNITF("s" + i, "british", p, "supply", { ech: "", t: T3 - 0.02, until: T4 - 0.3 }));
const LEGR = [[1560, 1330], [1441, 1206], [1340, 1110]];         // the LeGrand road from the south-east into the station
const AB = [[1255, 760], [1345, 730], [1435, 705]];             // then across the stage road (the road out to Lynchburg)
AB.forEach((p, i) => { const s0 = [LEGR[0][0] + 40 * i, LEGR[0][1] + 30 * i];
  UNITF("a" + i, "allies", s0, "cavalry", { ech: "X", t: T3 - 0.02, until: T4 - 0.3 });
  march("a" + i, [s0, LEGR[1], LEGR[2]], T3 + 0.2 + 0.1 * i, 1.6, { dustSize: 30, dustOp: 0.45 });
  march("a" + i, [LEGR[2], [1290, 900], p], T_CLOSE - 0.1 + 0.1 * i, 1.5, { trail: false, dustSize: 30, dustOp: 0.45 }); });
TR.forEach((p, i) => BW.captured("s" + i, T3 + 1.9 + 0.2 * i));
const LA = [[1620, 700], [1730, 770], [1680, 860]];              // Lee's army east, round the Court House
LA.forEach((p, i) => UNITF("l" + i, "british", p, "infantry", { ech: i === 0 ? "XX" : "X", t: T3 - 0.02, until: T4 - 0.3 }));
BANNER("lee", "Robert E. Lee", "gb", "l1", T_LEE, { side: "east", pop: 1.3, bright: 1.1, until: T4 - 0.3 });
wstampL("APPOMATTOX", 1010, 1130, T3 + 0.25, T4 - 0.1, null, 40);
// ---------------------------------------------------------------------------------------------------------------------------------
// the title: the Appomattox shot dims, GEORGE ARMSTRONG CUSTER / THREE GREATEST TACTICAL MOVES
// ---------------------------------------------------------------------------------------------------------------------------------
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, T4);
SFX("hit", T_GACS + 0.1);
tl.to([...document.getElementById("pins").children, ...[...OVL.children].filter((e) => !["defs", "style"].includes(e.tagName.toLowerCase()))], { autoAlpha: 0, duration: 0.4 }, T_GACS - 0.3);   // no units / flags under the letters
BW.goldTitle("GEORGE A. CUSTER", T_GACS - 0.15, END + 5, { y: 470, w: 1420, tGrow: T_GACS + 0.4, sub: ["THREE GREATEST TACTICAL MOVES", T_MOVES] });
// THE ARMIES: steps out for the name slam and the title (one big thing at a time)
const ENT = [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }];
BW.legend(0, T_GAC - 0.15, ENT);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(TG1 + 0.4, T4 - 0.3, [{ name: "Union", sub: "Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
}
