// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-longstreet-ref/m2c.js.
const _VT = [];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "sine.inOut"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0);
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M2C (m2-3, m2-4), Stuart #25, MOVE 2 THE GUNS: the night of 2 May (Jackson shot by his own men, A. P. Hill wounded, the corps without a
// commander, Stuart sent for), Stuart takes over, dawn of 3 May: the log works and the guns on Fairview. Style W borrow look (LOCK v2 = r22),
// content only, smoke preset "musket.night" (one volley: the 18th North Carolina's).
// Build (from stuart/): python3 kit/build_scene.py m2c chanc m2-3 m2-4 --borrow
// Map `chanc` (z14). Map px: Jackson wounded 1209,919 (on the turnpike / Plank Road ahead of the lines); Fairview 1288,971; Hazel Grove
//   1189,1024; Chancellorsville 1386,948 (painted hamlets, no baked names).
// FACTS (FACT_NOTES move 2): night of 2 May, bright (full) moonlight; Jackson rode out ahead of his lines and was shot by the 18th North Carolina;
//   A. P. Hill wounded; Stuart given the Second Corps, had never led infantry, did not know Jackson's plans, called off the night attack; 3 May:
//   the Union behind log works, guns massed on Fairview (~34 guns).
// Voice (voice.wav, scene s; word times from the pauses + syllable counts): "Then, that night, in bright moonlight," 0-1.87 | "Jackson rode out
//   ahead of his lines," 2.23-~4.0 | "and his own men shot him by mistake." ~4.0-5.96 | pause 5.96-6.76 | "The next general in line," 6.76-~7.9 |
//   "A. P. Hill," ~8.0-9.2 | "was wounded too." 9.37-10.22 | "Jackson's corps," 10.99-11.91 | "about thirty thousand men in a dark forest,"
//   12.12-14.90 | "a few hundred yards from the enemy," 15.26-~16.8 | "had no commander." ~16.9-18.01 | "They sent for Stuart." 18.57-19.52 ||
//   m2-4: "Stuart was a cavalryman." 20.38-21.77 | "He had never led infantry in a battle," 22.40-24.28 | "and he did not know Jackson's plans."
//   24.58-26.45 | "So he called off the night attack," 27.21-28.83 | "and spent the dark hours putting his lines in order." 29.33-32.25 | "By dawn
//   on the third of May," 33.07-34.59 | "he had to attack an enemy dug in behind log works," 34.99-38.22 | "with guns massed on a hill called
//   Fairview." 38.59-41.12 | to 41.89.
// Beats: frame 0 = m2b's last frame (1150,930 x1.8, dusk): the blue line after the attack, Jackson's staff box + banner behind it, the red corps.
//   "that night": night (start value set); "bright moonlight": a lighter night grade; "Jackson rode out ahead of his lines": his box rides east
//   ahead of the line along the road and turns back; VOLLEY (musket.night) in the pause 5.96 from the blue line toward him (aimed: his own men);
//   hit, his banner dips; carried back west, fades; "A. P. Hill": the tag on the front box, "wounded too": hit; "Jackson's corps": the boxes
//   pulse; "a few hundred yards from the enemy": the red corps pulse; "had no commander": caption NO COMMANDER; "They sent for Stuart": Stuart's
//   box rides in from the west, his banner on "Stuart"; "never led infantry": card (THE ARMIES steps out); "called off the night attack": the
//   blue boxes pull back a little; "putting his lines in order": a second line comes up behind; "By dawn": morning light; "third of May":
//   plaque 3 MAY 1863; "log works": the red works (trench) west of Fairview; "guns massed": four red gun boxes on Fairview;
//   "Fairview": label. Last frame (1220,970 x1.9) = m2d's frame 0.
{
const P3 = "m2-3", P4 = "m2-4";
const _ph = [at(P3, "that night"), at(P3, "bright moonlight"), at(P3, "Jackson rode out"), at(P3, "shot him by mistake"), at(P3, "The next general"),
  at(P3, "A. P. Hill"), at(P3, "was wounded too"), at(P3, "Jackson's corps"), at(P3, "a few hundred yards"), at(P3, "had no commander"), at(P3, "They sent for Stuart"),
  at(P4, "Stuart was a cavalryman"), at(P4, "never led infantry"), at(P4, "did not know Jackson's plans"), at(P4, "called off the night attack"),
  at(P4, "putting his lines in order"), at(P4, "By dawn"), at(P4, "third of May"), at(P4, "log works"), at(P4, "guns massed"), at(P4, "Fairview")];   // phrases (checked to exist)
// word onsets from voice.wav (the pauses + syllable timing; at() runs early / late on this paragraph)
const W_ = { night: 0.45, moon: 1.05, rode: 2.25, shot: 4.9, next: 6.78, hill: 8.0, wounded: 9.4, corps: 11.0, yards: 15.3, nocmd: 16.95,
  sent: 18.6, stuart: 19.1, cav: 20.4, never: 22.75, plans: 25.6, called: 27.25, lines: 29.4, dawn: 33.1, may3: 33.9, logw: 37.2, guns: 38.9, fview: 40.4 };
const V1 = 5.98;   // the 18th North Carolina's volley, in the pause 5.96-6.76
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "dusk", lightK: 0.4 });
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });   // night start value (no black snap)
// F2 r1 (critic B 9): night must read as night, dawn as dawn. The map washes are tweened with EXPLICIT start values (Longstreet lesson 5):
//   dusk (m2b's end) -> night (dark blue-grey, k 0.9) on "that night" -> moonlight (the same night, a cooler blue lift) -> a warm dawn from the
//   east on "By dawn" -> m2d's morning (k 0.4) by the end. The unit / line night tint follows the kit's switch (NIGHT_SCHED, as LIGHT does).
{ const LE = [...LV.layers.light.children], PR = LV.presets, IX = {}; let k = 0;
  Object.entries(PR).forEach(([nm, ly]) => { IX[nm] = ly.map(() => k++); });
  const OP = (nm, i, kk) => PR[nm][i].op * kk;
  const FT = (nm, i, a, b, t, dur) => tl.fromTo(LE[IX[nm][i]], { opacity: a }, { opacity: b, duration: dur, ease: "sine.inOut", immediateRender: false }, t);
  const dk0 = OP("dusk", 0, 0.4), dk1 = OP("dusk", 1, 0.4), n0 = OP("night", 0, 0.9), n1 = OP("night", 1, 0.9), m0 = OP("night", 0, 0.8), m1 = OP("night", 1, 1.3);
  FT("dusk", 0, dk0, 0, W_.night, 2.0); FT("dusk", 1, dk1, 0, W_.night, 2.0); FT("night", 0, 0, n0, W_.night, 2.0); FT("night", 1, 0, n1, W_.night, 2.0);
  FT("night", 0, n0, m0, W_.moon + 0.6, 1.6); FT("night", 1, n1, m1, W_.moon + 0.6, 1.6);   // "bright moonlight": a cool blue moonlit night (no moon drawn)
  const dawn = OP("dusk", 0, 0.5), mo = OP("morning", 0, 0.4);
  FT("night", 0, m0, 0, W_.dawn + 0.05, 3.0); FT("night", 1, m1, 0, W_.dawn + 0.05, 3.0); FT("dusk", 0, 0, dawn, W_.dawn + 0.05, 3.0);   // warm dawn (the low sun from the east)
  FT("dusk", 0, dawn, 0, W_.logw, 3.0); FT("morning", 0, 0, mo, W_.logw, 3.0);   // = m2d's morning at the seam
  NIGHT_SCHED.push([W_.night, true]); TINT_REG.forEach((r) => TINT_AT(r, W_.night, true, 2.0)); NIGHT_DIM(W_.night, 0.72, 2.0);
  NIGHT_DIM(W_.moon + 0.6, 0.8, 1.6);
  NIGHT_SCHED.push([W_.dawn + 0.05, false]); TINT_REG.forEach((r) => TINT_AT(r, W_.dawn + 0.05, false, 3.0)); NIGHT_DIM(W_.dawn + 0.05, 1, 3.0); }
const _CK = [[0, 1150, 930, 1.8], [W_.rode - 0.2, 1172, 912, 2.25, "power2.inOut"], [V1 - 0.4, 1176, 914, 2.3], [W_.corps, 1172, 916, 2.25],
  [W_.yards + 0.6, 1190, 930, 1.9, "power2.inOut"], [W_.sent, 1170, 925, 1.9], [W_.cav + 0.8, 1110, 915, 2.0, "power2.inOut"], [W_.never + 2.0, 1116, 918, 2.0],
  [W_.called, 1150, 925, 1.95, "sine.inOut"], [W_.dawn, 1170, 935, 1.95], [W_.logw - 0.3, 1220, 950, 1.9, "power2.inOut"], [END, 1220, 970, 1.9, "sine.inOut"]];
const CAMS = (t) => { const K = _CK; if (t <= K[0][0]) return K[0][3]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return K[i - 1][3] + (K[i][3] - K[i - 1][3]) * (t - K[i - 1][0]) / Math.max(K[i][0] - K[i - 1][0], 0.01); return K[K.length - 1][3]; };
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
// VOLLEY FRONT: shots along the WHOLE front of the firing boxes, ~28 shots per ~300 screen px (r22 m3f density)
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAMS(t0), m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(10, Math.min(30, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// plaque (2 MAY 1863 from m2b), THE ARMIES on screen at frame 0
BW.dateNow("2 MAY 1863");
BW.date("3 MAY 1863", W_.may3 + 0.05); SFX("tick", W_.may3 + 0.15);
const ARMIES = [{ name: "Confederates", sub: "Jackson's corps", color: "#2c57b7" }, { name: "Union", sub: "Hooker's army", color: "#bc2528" }];
BW.legend(0, W_.never - 0.2, ARMIES);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
BW.legend(W_.plans + 0.4, END + 1, [{ name: "Confederates", sub: "Stuart, Jackson's corps", color: "#2c57b7" }, { name: "Union", sub: "Hooker's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2b ends)
const RED = { v: [1318, 862], ii: [1480, 962], xii: [1322, 1042], iii: [1196, 1056], l1: null };
delete RED.l1;
Object.entries(RED).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX" }));
BANNER("hooker", "Joseph Hooker", "gb", "ii", 0, { side: "ne" });
const JL = { j3: [1150, 846], j2: [1156, 904], j1: [1152, 962] };
Object.entries(JL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX", name: id === "j2" ? "A. P. HILL" : "", nameAt: W_.hill + 0.05 }));
UNIT("jp", "allies", [1096, 896], "cavalry", { ech: "" });
const JK = BANNER("jackson", "Stonewall Jackson", "sc", "jp", 0, { side: "nw", pop: 1.4, bright: 1.18 });
// "Jackson rode out ahead of his lines": his box rides east ahead of the line along the road, then turns back toward it
march("jp", [[1096, 896], [1130, 912], [1200, 916], [1246, 918]], W_.rode + 0.1, 1.5, { trail: false, dustSize: 12, dustOp: 0.3 });
march("jp", [[1246, 918], [1222, 922], [1209, 919]], W_.rode + 1.75, 0.9, { trail: false, dustSize: 12, dustOp: 0.3 });
// "and his own men shot him by mistake": VOLLEY from the two south boxes (the 18th North Carolina) toward the riders (aimed: they took them for
// Union cavalry); hit, his banner dips; he is carried back west and fades
const AIMJ = (x, y) => [1212, 919];
VFRONT([JL.j2, JL.j1], [1209, 919], V1, { seed: 531, aim: AIMJ, shake: ["jp"] });
BW.hit("jp", V1 + 0.3, { from: JL.j1, at: [1209, 919], loss: 0.1, marks: 1, until: W_.corps });
BW.dip(JK, V1 + 0.45);
march("jp", [[1209, 919], [1180, 908], [1120, 900], [1040, 896]], V1 + 1.3, 2.2, { trail: false, dustSize: 10, dustOp: 0.25 });
tl.to([B.units.jp.el, JK], { autoAlpha: 0, duration: 0.6 }, V1 + 2.9);
// "A. P. Hill" (the tag on the front box), "was wounded too": hit
BW.hit("j2", W_.wounded + 0.1, { from: [1260, 910], at: JL.j2, loss: 0.08, marks: 1, until: W_.called });
tl.to(B.units.j2.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.5 }, W_.corps + 0.6);
// "Jackson's corps, about thirty thousand men in a dark forest": the boxes pulse; "a few hundred yards from the enemy": the red corps pulse;
// "had no commander": caption
Object.keys(JL).forEach((id, i) => PULSE(BLK(id), W_.corps + 0.1 + i * 0.08, 1.15));
["v", "xii", "iii"].forEach((id, i) => PULSE(BLK(id), W_.yards + 0.1 + i * 0.08, 1.15));
B.caption("NO COMMANDER", W_.nocmd + 0.05, W_.sent + 0.2);
// "They sent for Stuart": his box rides in from the west on the road; his banner on "Stuart"
UNIT("st", "allies", [760, 884], "cavalry", { ech: "", t: W_.sent - 0.1 });
march("st", [[760, 884], [880, 878], [980, 890], [1080, 902]], W_.sent + 0.2, 2.6, { trail: false, dustSize: 16, dustOp: 0.45 });
const ST = BANNER("stuart", "Jeb Stuart", "sc", "st", W_.stuart + 0.05, { side: "nw", pop: 1.4, bright: 1.18 });
PULSE(ST.firstElementChild, W_.cav + 0.2, 1.12);
// "He had never led infantry in a battle": card (lower third; THE ARMIES stepped out)
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:58px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">NEVER LED INFANTRY</div>`, "", 850, W_.never + 0.05, W_.plans + 0.2);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// "So he called off the night attack": the blue boxes pull back a little into line; "putting his lines in order": a second line comes up behind
const JL2 = { j3: [1110, 850], j2: [1114, 906], j1: [1112, 962] };   // F2 r1: the pull-back reads (~40 px)
Object.keys(JL2).forEach((id, i) => march(id, [JL[id], JL2[id]], W_.called + 0.3 + i * 0.12, 1.4, { trail: false, dustSize: 12, dustOp: 0.3 }));
const R2 = { r1: [[820, 860], [1052, 870]], r2: [[820, 930], [1050, 948]] };
Object.entries(R2).forEach(([id, pts], i) => { UNIT(id, "allies", pts[0], "infantry", { ech: "XX", t: W_.lines - 0.2 + i * 0.15 });
  march(id, pts, W_.lines + 0.1 + i * 0.2, 2.4, { trail: false, dustSize: 14, dustOp: 0.35 }); });
march("st", [[1080, 902], [1000, 906]], W_.lines + 0.2, 1.6, { trail: false, dustSize: 10, dustOp: 0.25 });
// "By dawn on the third of May, he had to attack an enemy dug in behind log works": the red works west of Fairview + a red box behind them
UNIT("f1", "british", [1272, 860], "infantry", { ech: "XX", t: W_.logw - 0.6 });
TRENCH([[1232, 828], [1240, 880], [1246, 932], [1238, 990]], W_.logw + 0.05, { side: "british", enemy: [1120, 900], dur: 1.4 });
// "with guns massed on a hill called Fairview": four red gun boxes on Fairview, then the label
const FG = { fg1: [1306, 922], fg2: [1332, 990], fg3: [1272, 1012], fg4: [1362, 900] };
Object.entries(FG).forEach(([id, p], i) => UNIT(id, "british", p, "artillery", { ech: "", t: W_.guns + 0.1 + i * 0.15 }));
PLACE_LABEL("Fairview", [1288, 971], W_.fview + 0.05, { dx: -170, dy: -24, size: 28 });
focus([1310, 962], 75, W_.fview + 0.1, END + 0.5);   // the hill itself lit (the label sits west of the works, clear of the guns)
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 16, 20, 26, 32, 38, 41], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.night", { K: 1 / 2.3, wind: [30, -30] }) });
}
