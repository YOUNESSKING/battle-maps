// C3 (c-3), Battle 29 "Geronimo Was Never Caught". Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py c3 border c-3 c-3 --borrow --inset skel
//   (one camera over `border` with `skel` nested 8x, as c1: the scene opens close on Skeleton Canyon and pulls back to the border country for the
//   train east; the Southern Pacific is baked on border as a thin dark rail.)
// Map px: skel surrender bluff 1460,675 / canyon point 1568,708 (skel px); border: Bowie Station 1353,310; the Southern Pacific east via ~1640,296 /
//   1736,372 / Deming 1984,332 / ~2320,430 / El Paso 2446,551, on off the east edge; Silver City 1793,115 (painted town: the arrow passes >= 40 px north of it).
// FACTS (FACT_NOTES part1 D-E, part2 H; OWNER_DECISIONS 3, 5): early September 1886, Skeleton Canyon (Geronimo met Miles there on 3-4 Sept: the
//   narration says only "early that September"); he surrendered on a promise (never "captured"); within days (8 Sept) the prisoners left Bowie Station by
//   train; almost all the Chiricahua, about 500 people, were sent east, most of whom never joined the breakout (the Fort Apache people went by train from
//   Holbrook, north of this map: shown as an arrow coming in from the north edge, no place label).
// Voice (voice_kokoro.wav silences + char timing, scene s = film s - 50.79): "Then, early that September, in a place called Skeleton Canyon," 0.06-3.38
//   ("September" ~0.97, "Skeleton Canyon" ~2.52) | "he chose to stop." 3.78-4.71 | "He laid down his rifle on a promise." 5.43-7.44 ("a promise" ~6.88) |
//   "Within days," 7.95-8.79 | "he was on a train going east." 9.01-10.70 ("train" ~9.77) | "Almost every Chiricahua Apache alive was sent east too,"
//   11.28-15.04 ("sent east" ~14.08) | "about five hundred people," 15.45-17.10 | "most of whom had never joined the breakout." 17.48-19.54 ("never joined"
//   ~18.25) | silence to 20.29 (then the archive c-4).
// Beats: frame 0 = Skeleton Canyon close: a blue column at the canyon mouth (Lawton's camp, 3 boxes), the band (3 small red mounted boxes) up the canyon
//   to the east, already riding down; plaque MAY 1886 -> SEPT. 1886 on "September" (SEPTEMBER overflows the plaque); label SKELETON CANYON on its words; the band comes down the canyon
//   and stops beside the soldiers ("he chose to stop"; no fire); "a promise": the wax seal A PROMISE; "Within days": the boxes leave and the camera pulls
//   back out of the canyon to the border country; "a train going east": a train mark (red: the prisoners) leaves Bowie Station east along the Southern
//   Pacific with an ink trace, tag TRAIN on its word; "Almost every Chiricahua": a thin ink trace of their route comes in from the north edge to the railway and on east (tag ALMOST EVERY CHIRICAHUA); card ABOUT 500
//   PEOPLE on "about five hundred" (alone: THE ARMIES out); "never joined the breakout": stamp NEVER JOINED THE BREAKOUT.
{
const P = "c-3";
const _p = [at(P, "September"), at(P, "Skeleton Canyon"), at(P, "he chose to stop"), at(P, "a promise"), at(P, "Within days"), at(P, "a train going east"),
  at(P, "sent east too"), at(P, "about five hundred people"), at(P, "never joined the breakout")];   // (the phrases, checked to exist)
const W_ = { sept: 0.97, skel: 2.52, stop: 3.78, rifle: 5.43, prom: 6.88, days: 7.95, train: 9.77, almost: 11.28, sent: 14.08, five: 15.45, never: 18.25 };   // measured onsets
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const SK = INSET("skel", { s0: 1.5, s1: 1.9, close: true });   // fix pilot r1 (critic A 6): the skel art stays until the border scale is near native (no soft up-scaled border)
const PP = (x, y) => [SK.box[0] + x * SK.k, SK.box[1] + y * SK.k];          // skel map px -> border map px
const SP = (s) => s / SK.k;                                                  // skel camera scale -> border camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut", path = false) => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease), path }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]); c = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
const C0 = [...PP(1590, 694), SP(2.55)], C1 = [...PP(1520, 694), SP(2.7)], C2 = [...PP(1505, 692), SP(2.78)];
const CW = [2090, 470, 1.27], CE = [2110, 480, 1.25];
seg(0, W_.stop, C0, C1, "sine.inOut");
seg(W_.stop + 0.02, W_.days, C1, C2, "sine.inOut");
seg(W_.days + 0.02, W_.train + 1.0, C2, CW, "power2.inOut", true);
seg(W_.train + 1.02, END, CW, CE, "sine.inOut");
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const BLK = (id) => B.units[id].el.querySelector(".blk");
const DUST = { dustSize: 2.4, dustOp: 0.4, trail: false };   // border px at the close scale
// plaque: MAY 1886 (c2's last date) -> SEPT. 1886 on "September" (SEPTEMBER overflows the plaque) (no day spoken)
BW.dateNow("MAY 1886");
BW.date("SEPT. 1886", W_.sept + 0.05); SFX("tick", W_.sept + 0.15);
// THE ARMIES (units on screen; out for the card)
BW.legend(0.3, W_.five - 0.3, [{ name: "US Army", color: "#2c57b7" }, { name: "Chiricahua Apache", color: "#bc2528" }]);   // fix pilot r1 (critic B 5): no subtitles
// ---------------------------------------------------------------------------------------------------------------------------------
// Skeleton Canyon (skel px): the soldiers' camp at the canyon mouth, the band riding down the canyon from the east; it stops beside them
const BB = { b0: [1392, 668], b1: [1360, 730], b2: [1318, 618] };              // west of the bluff (1460,675), off the wash
Object.entries(BB).forEach(([id, p]) => UNIT(id, "allies", PP(...p), id === "b1" ? "infantry" : "cavalry", { ech: "" }));
const RS = { r0: [1740, 690], r1: [1802, 706], r2: [1864, 690] };              // up the canyon (east), riding down from frame 0
const RF = { r0: [1446, 704], r1: [1498, 716], r2: [1550, 702] };   // fix pilot r1 (critics A 5 / B 4): ~80-100 screen px beside the soldiers on "stop" (no standoff)              // beside the camp: r0 ~70 skel px (~190 screen px) off b0, no box on another or on the painted woods (skel ~1515-1565, 738-798)
Object.entries(RS).forEach(([id, p]) => UNIT(id, "british", PP(...p), "cavalry", { ech: "" }));
gsap.set(Object.keys(RS).map(BLK), { scale: 0.82 });
Object.keys(RS).forEach((id, i) => march(id, [RS[id], [RS[id][0] - 110, RS[id][1] + 6], RF[id]].map((q) => PP(...q)), 0.0 + 0.1 * i, W_.stop + 0.1 - 0.1 * i, DUST));
// "He laid down his rifle": the band's boxes turn a touch greyer (no slam, no shake: the act of laying down arms)
tl.fromTo(Object.keys(RS).map(BLK), { filter: "saturate(1) brightness(1)" }, { filter: "saturate(0.45) brightness(0.92)", duration: 0.8, stagger: 0.1, ease: "sine.inOut", immediateRender: false }, W_.rifle + 0.4);
// the soldiers stir as the band comes in (no idle boxes): they step out toward the bluff and halt
march("b0", [BB.b0, [1418, 680]].map((q) => PP(...q)), 1.4, 1.6, DUST);
march("b2", [BB.b2, [1346, 636]].map((q) => PP(...q)), 1.6, 1.6, DUST);
march("b1", [BB.b1, [1388, 724]].map((q) => PP(...q)), 1.8, 1.4, DUST);
// "Skeleton Canyon": the carved place name, on its words (north of the canyon, off the boxes)
PLACE_LABEL("Skeleton Canyon", PP(1610, 640), W_.skel, { size: 38 });   // fix pilot r1 (critic B 7): +25 %
// "a promise": the wax seal (screen, upper right, off the boxes)
{ let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const SEAL = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">1886</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:32px;letter-spacing:.24em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 16px;border:2px solid #efe6cc">A PROMISE</div></div>`,
    "left:860px;top:250px;");   // fix pilot r1 (critic A 5): above the meeting point, off the woods
  tl.fromTo(SEAL, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, W_.prom + 0.05);
  tl.to(SEAL, { autoAlpha: 0, duration: 0.4 }, W_.days + 0.6); SFX("hit", W_.prom + 0.37); K.shake(W_.prom + 0.37, 3, 0.25); }
// "Within days": the boxes leave as the camera pulls back out of the canyon (at border scale they would stack)
tl.to([...Object.keys(BB), ...Object.keys(RS)].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.6, stagger: 0.04, ease: "sine.inOut" }, W_.days + 0.1);
// "a train going east": the train (red: the prisoners on board) leaves Bowie Station east along the Southern Pacific, an ink trace behind it
const RAIL = LLYT([[32.32, -109.49], [32.35, -108.709], [32.269, -107.758], [31.759, -106.487], [31.40, -105.75]]);   // = GEO sp_railroad (r2 straight runs: Bowie Station, Lordsburg, Deming, El Paso), on east off the map
UNIT("tr", "british", RAIL[0], "supply", { ech: "", t: W_.train - 0.35, name: "TRAIN", nameAt: W_.train + 0.02 });
gsap.set(BLK("tr"), { scale: 0.85 });
march("tr", RAIL, W_.train + 0.25, 4.3, { trail: false, dust: false });
inkTrace(RAIL, W_.train + 0.25, W_.train + 3.7, 2.4);
tl.to(B.units.tr.el, { autoAlpha: 0, duration: 0.5 }, W_.train + 4.5);
// "Almost every Chiricahua Apache alive was sent east too": a red arrow in from the north edge, east off the map (no place label)
// fix full r2 (critic A 4): the Fort Apache people in r22 grammar = a thin solid ink trace (the kit's inkTrace style, steady speed, no life cap): their
//   route comes in from the north edge (Holbrook, off the map) down to the Southern Pacific and on east along it, off the right edge; tag right of its
//   northern leg (clear of the plaque, ~95 px below Silver City 1793,115) on "Almost every Chiricahua"; it stays to the cut, under NEVER JOINED THE BREAKOUT
const FA = [[1600, 40], [1622, 140], [1652, 236], [1700, 300], ...RAIL.slice(2)];
{ const pth = document.createElementNS(NSs, "path"); pth.setAttribute("d", "M" + FA.map((q) => q.join(" ")).join(" L")); pth.__w = 4.6;
  Object.entries({ fill: "none", stroke: "#463a1e", "stroke-width": 4.6, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => pth.setAttribute(k, v));
  OVL.appendChild(pth); INKS.push(pth); const L = pth.getTotalLength(); gsap.set(pth, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(pth, { opacity: 1, duration: 0.2 }, W_.almost + 0.2); tl.to(pth, { attr: { "stroke-dashoffset": 0 }, duration: 2.6, ease: "none" }, W_.almost + 0.2); }
wstampL("ALMOST EVERY CHIRICAHUA", 1800, 212, W_.almost + 0.35, W_.five - 0.3, null, 30);
// "about five hundred people": the card (alone)
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">ABOUT 500 PEOPLE</div>`, "", 860, W_.five + 0.05, W_.never - 0.4);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// "most of whom had never joined the breakout": the stamp (phone size)
wstampL("NEVER JOINED THE BREAKOUT", 1830, 212, W_.never + 0.05, END + 0.5, null, 44);   // on the Fort Apache arrow (the people who never joined), at its head, clear of the rail
camera(camKeys());
if (GD.var.audit) LABEL_AUDIT([1, 3, 5, 7, 9, 11, 13, 15, 17, 19], { show: true });
}
