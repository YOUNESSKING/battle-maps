// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// HOOK-A (hook-1, hook-2), James Longstreet #22. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-a nva hook-1 hook-2 --borrow --inset manassas
// Model: marion/scenes-src/test-bw-hook-a.js (r22). The film's first ~8.4 s are the DIVE BLOCK (longstreet/dive, films/longstreet.json: the v6
// 3D world + clouds + dive over `nva`, landing on `manassas`), composited over this scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6 s,
// so this scene's camera is the r22 path (wide -> fall -> land) and HOLDS the landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey).
// Its content before the hand-off is covered by the dive (kept so the scene reads on its own and the sounds sit on their words).
// hook-1 ("In August eighteen sixty-two, Robert E. Lee split his army in two, right in front of a bigger Union army, and sent half of it around
//   the enemy, to Manassas."): `nva` wide under the dive (Pope's red boxes, Lee's army, the split + ink trace); plaque 1862 (hit at 0.6 s, in the gap
//   after "August"); fall + white-out onto the `manassas` inset; landed (hold SW+0.75..SW+1.8 = landKey); then Jackson's column marches in to the
//   unfinished railroad, the Union boxes on "the enemy", MANASSAS carved on its word; the plaque rolls to "August / 1862" after the hand-off.
// hook-2 (new take: "Then the other half, twenty-five thousand men, slipped in beside them and hid in the woods for more than a day. When they
//   finally moved, they smashed the Union army in a few hours, and sent it running back toward Washington."): 25,000 / MEN card on "twenty-five
//   thousand men" (HID IN THE WOODS on its words); the other wing marches in from the west beside Jackson's right, dims ("hid in the woods");
//   dusk -> day ("more than a day"); "When they finally moved": out of the woods, east to a halt line, VOLLEY 1 in the pause 20.29-20.58 (the whole
//   front, 4 boxes, ~310 screen px, from where they stand), on to a second halt line, VOLLEY 2 in the pause 23.20-23.53; the red line is hit, falls
//   back and fades; "running back toward Washington": the rest retreat over the Stone Bridge along the pike + a thin red trail east.
// No hero name, no Longstreet banner before the name slam (hook-b).
const H1 = "hook-1", H2 = "hook-2";
// at() offsets: the proportional estimate runs early on these phrases (checked against the pauses in voice.wav: "Robert E. Lee split ..." 2.30-4.82 s,
// "right in front of ..." 5.34-7.44, "and sent half ..." 7.76-9.61, "they smashed the Union army" 17.93-19.53, "and sent it running back ..." 19.86-22.14)
// v2 STAKES re-voice (2026-12-06, research/HOOK_STAKES_AUDIT.md; UNBUILT, UNRENDERED): hook-1 is now "In August eighteen sixty-two, Robert E. Lee
//   had to beat one Union army before another joined it. So he split his army, and sent half of it around the enemy, to Manassas." (atempo 1.06,
//   0-10.98 s); voice.wav pauses: "In August eighteen sixty-two," 0-1.74 | "Robert E. Lee had to beat one Union army before another joined it."
//   2.13-6.06 | "So he split his army," 6.70-7.83 | "and sent half of it around the enemy," 7.95-9.72 | "to Manassas." 10.03-10.92.
//   Owner (a): no split stamp; the split is motion in the fall, from the pause before "So he split" (6.10). The whoosh keeps its old time
//   (4.89 s: the dive camera did not move). Everything before the hand-off is covered by the dive (dive/films/longstreet.json carries the look).
const T_DATE = at(H1, "eighteen sixty-two"), T_SPLIT = 6.10, T_FRONT = 5.34,
  T_SENT = at(H1, "sent half of it around", 0.45), T_ENEMY = at(H1, "the enemy", 0.15), T_MAN = at(H1, "to Manassas", 0.25);
// hook-2 (new take): "Then the other half," 11.55-12.53 | "twenty-five thousand men," 12.88-14.40 | "slipped in beside them and hid in the woods for more
// than a day." 14.77-18.24 | "When they finally moved," 18.97-20.29 | "they smashed the Union army in a few hours," 20.58-23.20 | "and sent it running back
// toward Washington." 23.53-25.81 (pauses in voice.wav). The two volleys start IN the pauses 20.29-20.58 and 23.20-23.53 (no word under the onset).
const T_OTHER = at(H2, "the other half"), T_25 = at(H2, "twenty-five thousand men"), T_SLIP = at(H2, "slipped in beside them", 0.2), T_HID = at(H2, "hid in the woods"),
  T_DAY = at(H2, "for more than a day"), T_MOVED = at(H2, "When they finally moved"), T_SMASH = at(H2, "smashed the Union army"),
  T_RUN = at(H2, "running back"), T_WASH = at(H2, "toward Washington");
const V1 = 20.32, V2 = 23.23;   // volley onsets (scene s = film s: hook-a starts at 0), in the two pauses
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `nva`; the manassas map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1 });
const MAN = INSET("manassas", { s0: 2.2, s1: 2.8 });
const PP = (x, y) => [MAN.box[0] + x * MAN.k, MAN.box[1] + y * MAN.k];          // manassas map px -> nva map px
const SP = (s) => s / MAN.k;                                                      // manassas camera scale -> nva camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut", path = null) => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease), path }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]), q = posOn(g.path, v); c = [q[0], q[1], s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (films/longstreet.json): target TGT, swap SW = 7.0, landing SW + 1.4; the landed framing CEND (= landKey) held SW + 0.75 .. SW + 1.8
const SW = 7.0, TGT = PP(1610, 800);                     // the dive target: Brawner farm / Groveton, where the hidden wing stood
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [...PP(1690, 770), SP(1.7)];               // landed: the whole field (Haymarket road .. the Stone Bridge), Jackson's grade in the middle
const CH2 = [...PP(1700, 790), SP(1.78)];               // hook-2: a slow push onto the field
const CH3 = [...PP(1790, 760), SP(1.72)];               // "smashed": follow the surge east
const CH4 = [...PP(1880, 730), SP(1.72)];   // (the nva world layer rasterised blurry in local stills below ~13x: keep the scale up)                // "running back toward Washington": the pike east over the Stone Bridge
const A0 = [1235, 1010, 1.05], A1 = [1262, 985, 1.15], AD = [TGT[0], TGT[1] - 4, 8.0];
seg(0, 5.6, A0, A1, "sine.inOut");
seg(5.6, SW, A1, AD, "power2.in", [[A1[0], A1[1]], [AD[0], AD[1]]]);
seg(SW, TZ1, [AD[0], AD[1], 9.2], CEND, "power2.out");
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
SFX("whoosh", T_FRONT - 0.45);
seg(THOLD + 0.02, T_MOVED, CEND, CH2, "sine.inOut");
seg(T_MOVED + 0.02, V2 + 0.6, CH2, CH3, "sine.inOut");
seg(V2 + 0.62, END, CH3, CH4, "sine.inOut");
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/longstreet.json landKey
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "eighteen sixty-two" -> 1862 lands with a hit + shake (the stamp of the first second)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const d = B.date("1862", 0.33);   // the hit (+0.27) lands at ~0.6 s, in the gap after "August" (critic B)   // month-only "AUGUST 1862" overflows the locked plaque (measured): the year alone, as r22 ("1780"); the dive plaque shows the same

  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, 0.33);
  SFX("hit", 0.6); K.shake(0.6, 3, 0.25); }
// after the landing the plaque rolls to "August / 1862" (said at ~0.3 s; the one-line "AUGUST 1862" overflows the locked plaque)
BW.date("AUGUST 1862", THOLD + 0.4, null, true, { month: "1862", day: "August", note: "x" });
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-1 on `nva` wide (under the dive): Pope's army on the Rappahannock - Warrenton line; Lee's army west of it; the split
// ---------------------------------------------------------------------------------------------------------------------------------
const TRACE = (pts, t, until, w = 4, draw = 1.0) => { const g = document.createElementNS(NS, "g"), d = "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(20,16,8,.6)" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f3e6b8" stroke-linecap="round" stroke-linejoin="round"/>`;
  OVL.appendChild(g); const [a, b] = g.querySelectorAll("path"), L = b.getTotalLength();
  onCam((s) => { a.setAttribute("stroke-width", ((w + 3) / s).toFixed(3)); b.setAttribute("stroke-width", (w / s).toFixed(3)); });
  [a, b].forEach((p) => gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } })); gsap.set(g, { autoAlpha: 0 });
  tl.to(g, { autoAlpha: 0.9, duration: 0.2 }, t); tl.to([a, b], { attr: { "stroke-dashoffset": 0 }, duration: draw, ease: "sine.inOut" }, t);
  tl.to(g, { autoAlpha: 0, duration: 0.6 }, until); return g; };
const POPE = [LYT(38.70, -77.80), LYT(38.60, -77.76), LYT(38.52, -77.87), LYT(38.66, -77.62)];   // Warrenton, Rappahannock Station, toward Culpeper, Warrenton Junction
POPE.forEach((p, i) => UNIT("p" + i, "british", NUDGE(p, { s: 1.1 }), "infantry", { ech: "XX" }));
const LEEW = [LYT(38.66, -77.98), LYT(38.58, -78.02)];                                            // Lee's army west of the Rappahannock (Jeffersonton)
LEEW.forEach((p, i) => UNIT("l" + i, "allies", NUDGE(p, { s: 1.1 }), "infantry", { ech: "XX" }));
SIDEFLAG("gb", LYT(38.60, -77.55), 0, SW - 0.3); SIDEFLAG("sc", LYT(38.74, -78.10), 0, SW - 0.3);
// "split his army in two": the northern wing (Jackson) swings round the red line: Amissville - Salem - Thoroughfare Gap - Gainesville - Manassas
const JROUTE = LLYT([[38.66, -77.98], [38.75, -77.98], [38.86, -77.88], [38.8246, -77.7158], [38.8121, -77.6368], [38.7961, -77.6126], [38.7509, -77.4753]]);
TRACE(JROUTE, T_SPLIT, SW - 0.2, 4, 0.8);
march("l0", JROUTE.slice(0, 4), T_SPLIT + 0.1, SW - T_SPLIT - 0.5, { trail: false, dustSize: 70, dustOp: 0.45 });
hideU(["p0", "p1", "p2", "p3", "l0", "l1"], SW - 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed on the Manassas field (inset): Jackson's column arrives at the unfinished railroad; the Union on the east side; MANASSAS
// ---------------------------------------------------------------------------------------------------------------------------------
const RRM = [[1700, 575], [1680, 608], [1650, 646], [1627, 679], [1598, 702], [1563, 728], [1528, 746], [1464, 780], [1382, 825]];   // manassas_bake rails "unfinished" (NE -> SW)
const NW = [-0.62, -0.79];
const JP = [0.14, 0.38, 0.62, 0.86].map((f) => { const q = posOn(RRM, f); return [q[0] + NW[0] * 22, q[1] + NW[1] * 22]; });   // manassas px
// units that appear at high zoom fade in (the kit drop-in falls from far above at 13x)
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); return id; };
const TJ = Math.max(T_SENT + 0.1, SW + 1.65);        // after the seam (8.0 - 8.6 s): nothing new pops in during the hand-off dissolve
// R1 A8 (pilot D3/N8): the two lead boxes of Jackson's column (j0, j1) are already standing on the landed framing (faded in under the white-out
// at SW + 0.3, so the landing is not an empty field; no trails, no march until TJ); the dive's blue pins come down the same western road (JR trace)
// the column comes in along the north-west side of the grade (one file, the lead box goes farthest: no box crosses another)
const RRoff = (f0, f1) => sub(RRM, f0, f1, 10).map((q) => [q[0] + NW[0] * 30, q[1] + NW[1] * 30]);
const DUST = { dustSize: 4.5, dustOp: 0.45 };            // map px: ~60 screen px at the landed scale (nva px x 13.6)
JP.forEach((p, i) => { const s0 = i < 2 ? [1335 - 50 * i, 792 + 7 * i] : [1270 - 75 * i, 795 + 8 * i], fEnd = [0.14, 0.38, 0.62, 0.86][i];
  UNITF("j" + i, "allies", PP(...s0), "infantry", { ech: i === 1 ? "XX" : "X", t: i < 2 ? SW + 0.3 + 0.05 * i : TJ + 0.08 * i, fade: i < 2 ? 0.3 : 0.4 });
  march("j" + i, [PP(...s0), ...RRoff(1.0, fEnd).map((q) => PP(...q)), PP(...p)], TJ + 0.15 + 0.08 * i, T_MAN - TJ - 0.1, { ...DUST, trail: false }); });
const RED = [[1830, 715], [1800, 830], [1870, 900], [1960, 760], [1810, 640]];   // the Union army east and south-east of the grade (manassas px)
RED.forEach((p, i) => UNITF("u" + i, "british", PP(...p), "infantry", { ech: i === 3 ? "XX" : "X", t: T_ENEMY + 0.08 * i }));
SIDEFLAG("gb", PP(2020, 700), T_ENEMY + 0.2); SIDEFLAG("sc", PP(1500, 640), TJ + 0.5);
// R3 (round 3): "Manassas" is spoken 10.07-10.83 s (after "to" 9.94; pauses in voice.wav), after the landing (8.3-8.8): carved on the landed framing
//   from the onset of the word (nothing on screen before the narrator says it)
PLACE_LABEL("Manassas", PP(1735, 905), Math.min(T_MAN, 10.07), { dy: 26, size: 42, hold: 3.6 });
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-2: the hidden 25,000 and the smash
// ---------------------------------------------------------------------------------------------------------------------------------
// THE ARMIES enters after the landing; steps out 0.15 s before the number card, back after it
const ENT = [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "Pope's army", color: "#bc2528" }];   // v2 (owner 2026-12-06): "Pope's army" (the words no longer say "bigger")
const T25C = T_25 + 0.02;
BW.legend(THOLD - 0.3, T25C - 0.15, ENT);
// "twenty-five thousand men": the number plaque (r22 card style), count-up with ticks, slam + hit; "hid in the woods" subline on its words
const CARD = (big, l1, l2) => `<div style="box-sizing:border-box;width:320px;min-height:130px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div style="font-size:20px;letter-spacing:.2em;color:#2a4a8e;margin-top:6px">${l1}</div>${l2 ? `<div class="l2" style="font-size:18px;letter-spacing:.2em;color:#5A4F3A;margin-top:3px">${l2}</div>` : ""}</div>`;
const TCARD_OFF = T_MOVED - 0.3;
{ const el = scr(CARD("0", "MEN", "HID IN THE WOODS"), "right:58px;top:63px;display:flex;justify-content:center;transform-origin:50% 30%;", T25C, null, { autoAlpha: 0 });
  slam(el, T25C, { from: 1.35, sfx: false, shake: false, until: TCARD_OFF });   // pilot 2: on its words, no slam hit (it masked "twenty-five")
  const l2 = el.querySelector(".l2"); gsap.set(l2, { autoAlpha: 0 }); tl.fromTo(l2, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, T_HID);
  const v = el.querySelector(".v"), st = { x: 0 };
  tl.fromTo(st, { x: 0 }, { x: 25000, duration: 0.9, ease: "power2.out", immediateRender: false, onUpdate: () => { v.textContent = (Math.round(st.x / 1000) * 1000).toLocaleString("en-US"); } }, T25C + 0.2);
  for (let k = 0; k < 4; k++) SFX("tick", T25C + 0.55 + k * 0.14); }
BW.legend(TCARD_OFF + 0.5, END + 1, ENT);
// "slipped in beside them": the other wing comes in from the west (the Thoroughfare Gap road) and forms on Jackson's right, south of the pike;
// "hid in the woods": dimmed
const HW = [[1530, 790], [1515, 850], [1500, 910], [1485, 970]];                 // a north-south line beside Jackson's right (manassas px)
const HS = HW.map((p, i) => [1180 + 0 * i, 760 + 70 * i]);                        // in from the west edge
HW.forEach((p, i) => { UNITF("h" + i, "allies", PP(...HS[i]), "infantry", { ech: i === 0 ? "XX" : "X", t: T_SLIP + 0.1 * i });
  march("h" + i, [PP(...HS[i]), PP(...p)], T_SLIP + 0.15 + 0.1 * i, T_HID - T_SLIP + 0.3, { ...DUST, trail: false });
  tl.to(B.units["h" + i].el, { autoAlpha: 0.5, duration: 0.5 }, T_HID + 0.5 + 0.08 * i); });
// "for more than a day": the light passes dusk and comes back
LIGHT("dusk", T_DAY, 0.8); LIGHT("day", T_DAY + 1.3, 0.9);
// "When they finally moved": out of the woods, east to a halt line; HALT, volley 1 (pause 20.29-20.58); on, halt, volley 2 (pause 23.20-23.53)
HW.forEach((p, i) => tl.to(B.units["h" + i].el, { autoAlpha: 1, duration: 0.3 }, T_MOVED + 0.05 * i));
const HM = [[1675, 772], [1662, 832], [1649, 892], [1636, 952]], HE = [[1765, 765], [1752, 825], [1739, 885], [1726, 945]];   // fronts ~180 manassas px = ~310 screen px
HW.forEach((p, i) => { march("h" + i, [PP(...p), PP(...HM[i])], T_MOVED + 0.1, V1 - T_MOVED - 0.25, { ...DUST, trail: false });
  march("h" + i, [PP(...HM[i]), PP(...HE[i])], V1 + 0.9, V2 - V1 - 1.15, { ...DUST, trail: false }); });
const MUZ = (L, dx) => [PP(L[0][0] + dx, L[0][1]), PP(L[L.length - 1][0] + dx, L[L.length - 1][1])];   // the muzzles: ~20 px ahead (east) of the halted boxes
// N3: explicit aim at the red box in front of each muzzle (volley 2 pointed north along the line with auto-aim)
const AIMR = (cands) => (x, y) => cands.map((c) => PP(...c)).reduce((b, q) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(b[0] - x, b[1] - y) ? q : b));
const AIM1 = AIMR([[1830, 715], [1800, 830], [1870, 900]]);
// volley 1 opens from the CENTRE of the front (two opening shots there), then ripples out both ways: a fuller first frame
{ const [A, Bp] = MUZ(HM, 20), C = [(A[0] + Bp[0]) / 2, (A[1] + Bp[1]) / 2];
  BW.musketVolley([C, A], V1, 0.55, 14, { seed: 22, aim: AIM1, shake: ["u1", "u2"] });
  BW.musketVolley([C, Bp], V1, 0.55, 14, { seed: 23, aim: AIM1 }); }
BW.musketVolley(MUZ(HE, 20), V2, 0.55, 28, { seed: 41, aim: AIM1, shake: ["u1", "u2", "u0"] });
// the red line in front of them: hit by volley 1, routed by volley 2; the rest fall back over the Stone Bridge toward Washington
BW.hit("u1", V1 + 0.35, { from: PP(1670, 830), at: PP(1800, 830), loss: 0.12, marks: 2 });
BW.hit("u2", V1 + 0.5, { from: PP(1650, 900), at: PP(1870, 900), loss: 0.12, marks: 2, shaken: true });
// (no BW.rout / BW.wipe in this scene: at the nva 13x camera both left the whole world layer rasterised blurry from their pieces' animation on;
//  bisected 2026-12-02 in local stills, also seen in the GPU pilot. Here the broken boxes are hit again, fall back and fade instead.)
BW.hit("u1", V2 + 0.35, { from: PP(1760, 825), at: PP(1800, 830), loss: 0.15, marks: 0, shaken: true });   // N9: no marks (they read as stains in the haze)
BW.hit("u2", V2 + 0.5, { from: PP(1745, 885), at: PP(1870, 900), loss: 0.15, marks: 0, shaken: true });
B.move("u1", V2 + 0.8, 1.2, ...PP(1850, 800)); B.move("u2", V2 + 0.9, 1.2, ...PP(1925, 860));
hideU(["u1", "u2"], V2 + 1.6);
// "toward Washington": a thin red retreat trail east along the pike (Stone Bridge -> Centreville -> off the frame)
// R1 A5: half the width (core ~4 px + a ~3 px dark edge instead of a ~17 px pipe: arw's edge is 1.2 / CAM_S map px, set at build time with CAM_S = 1,
// so it is reset here), ends ~200 px west of Centreville (2334, 580) so the head (~15 px wide) shows on the frame
const PIKE_E = [[1820, 752], [1936, 676], [2077, 632], [2135, 619]];   // manassas_bake road "pike"
{ const g = arw({ pts: PIKE_E.map((q) => PP(...q)), side: "rome", t: T_WASH, dur: 1.2, width: 8 / CH4[2] }), w = 4 / CH4[2];
  g.querySelectorAll("path")[0].setAttribute("stroke-width", (w + 3 / CH4[2]).toFixed(3)); }
// N7: three separate lanes (north / middle / south of the pike), the easternmost box leads: no box rides on another
[["u4", [1810, 640], [1900, 615], [2010, 585]], ["u0", [1830, 715], [1930, 690], [2105, 650]], ["u3", [1960, 760], [2050, 705], [2200, 640]]].forEach(([id, p, m, e], i) => {
  march(id, [PP(...p), PP(...m), PP(...e)], T_RUN + 0.1 + 0.15 * i, Math.max(1.2, END - T_RUN - 0.5), { trail: false, dust: false }); });
// ---------------------------------------------------------------------------------------------------------------------------------
// BW: gun smoke (ONE preset: musket day; K = 1 / the camera scale at the volleys; wind direction only), tilt (r22's path)
// ---------------------------------------------------------------------------------------------------------------------------------
BW.gl({ mpu: 128, volley: BW.smoke("musket.day", { K: 1 / SP(1.74), wind: [40, -14] }) });
BW.tilt([[0, 38, 1.0], [5.6, 36, 1.0], [SW - 0.02, 10, 1.0, "power2.in"], [SW, 14, 1.0, "none"], [TZ1, 0, 1.0, "power2.out"]]);   // flat after the landing (owner 2026-12-02: the 3D tilt blurs every frame)
