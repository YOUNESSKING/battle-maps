// coordinator pattern (= littlebighorn c2): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds.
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
// S3 (k-3), Kings Mountain TEST V1 "OURS". Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day).
// Build (from kingsmountain_test/): python3 kit/build_scene.py s3 kmridge k-3 k-3 --borrow
// Map `kmridge`: crest SW (1328,873) -> NE (1557,739); Ferguson's camp 1508,762; where he fell 1553,722 (kit/PLACES.md, 30 m).
// FACTS (FACT_NOTES 7-8): Major Patrick Ferguson, the only Briton on the field; every other man on both sides an American (NOT "American-born");
//   he tried to cut his way out and was shot from the saddle, hit by at least six bullets. No portrait on the map (assets/media/ferguson_head.png
//   does not exist): a red name TAG on his mounted box. Respect: his death = the box fades (BW.wipe, no marks), the tag falls; no slam, no shake.
// Voice (word_times.json, scene s = film s - 45.53): "Their commander," 0.04 | "Major Patrick Ferguson," 0.83-2.21 | pause | "was the only Briton
//   on the field." 2.60-4.42 | pause | "Every other man," 4.97 | "on both sides," 5.76 | "was an American." 6.82-7.88 | pause 7.88-8.55 (VOLLEY) |
//   "Ferguson tried to cut his way out," 8.55-10.6 ("out" 10.02) | "and was shot from the saddle," 10.84-12.05 | pause | "hit by at least six
//   bullets." 12.42-14.15 | silence to 14.83.
// Beats (LAND ON THE WORD; rows in SPEC_V1.md): frame 0 = s2's end (7 red on the crest, 8 blue close round it, THE ARMIES; the plaque is back on the date 7 OCTOBER 1780); the
//   camera closes on the north-east end; "Major Patrick Ferguson" 0.83: his mounted red box drops in at his camp (in place of the box there) ; the tag FERGUSON on his surname 1.52;
//   "was the only Briton" 2.60: the light circle on him; "Every other man" 4.97: every other box, red and blue, pulses; "on both sides" 5.76: both
//   rows of THE ARMIES pulse; "was an American" 6.82: the card AMERICANS ON BOTH SIDES; the volley in the pause 7.9; "Ferguson tried" 8.55: his
//   box rides along the crest for the gap at the north-east end, arriving on "out" 10.02; six single shots in the breath 10.56-10.80; "and was
//   shot" 10.84: the box fades ON the phrase, the tag tips and falls; "hit by at least six bullets" 12.42: the light circle on the spot.
{
const P = "k-3";
const _p = [at(P, "Major Patrick Ferguson"), at(P, "was the only Briton"), at(P, "Every other man"), at(P, "on both sides"), at(P, "was an American"),
  at(P, "Ferguson tried"), at(P, "and was shot"), at(P, "hit by at least six bullets")];   // (the phrases, checked to exist)
const W_ = { ferg: 0.83, surname: 1.52, briton: 2.60, every: 4.97, both: 5.76, amer: 6.82, tried: 8.55, out: 10.02, shot: 10.84, six: 12.42 };   // measured onsets (scene s)
const V1 = 8.0;   // the voice pause 7.88-8.55 (r2: after the card has left)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const KEYS = [[0, 1440, 808, 2.56], [W_.briton, 1490, 774, 3.05, "sine.inOut"], [V1 - 0.2, 1494, 772, 3.1, "sine.inOut"], [W_.out, 1522, 752, 3.3, "sine.inOut"],
  [END, 1526, 748, 3.42, "sine.inOut"]];
CAM_KEYS = KEYS;
const A = [1328, 873], Bq = [1557, 739], LEN_AB = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]);
const AX = [(Bq[0] - A[0]) / LEN_AB, (Bq[1] - A[1]) / LEN_AB], NN = [AX[1], -AX[0]];
const RP = (u, d) => [+(A[0] + AX[0] * u * LEN_AB + NN[0] * d).toFixed(1), +(A[1] + AX[1] * u * LEN_AB + NN[1] * d).toFixed(1)];
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = (o.wide ?? 26) / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(6, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, wide: _wd, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// parchment card (the quote card's family: r2, critic A 8: no black slab beside the ivory plaque / ledger); 0.45 s rise
const PCARD = (txt, top, t, until, size = 58) => { const el = scr0(`<div style="padding:16px 44px 18px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center">
  <div style="font-family:Oswald;font-weight:700;font-size:${size}px;letter-spacing:.06em;color:#2a2014;white-space:nowrap">${txt}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  if (until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); return el; };
const PULSE = (el, t, k = 1.22) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
// plaque + THE ARMIES as s2 left them
BW.dateNow("7 OCTOBER 1780");   // r2 (critic B 7): the date plaque, not the watch (Ferguson fell about an hour after three)
const ARMIES = [{ name: "Patriot militia", sub: "about 900 riflemen", color: "#2c57b7" }, { name: "Loyalist militia", sub: "about 1,000 on the ridge", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); const LEG = [...BW.O.root.querySelectorAll(".legend")].pop(); NOW0(LEG);
// the boxes as s2 left them: 7 red on the crest, 8 blue 30 px off it
const RU = [0.04, 0.19, 0.35, 0.5, 0.66, 0.81, 0.96], RED = RU.map((_, i) => "r" + i), RC = RU.map((u) => RP(u, 0));
RED.forEach((id, i) => UNIT(id, "british", RC[i], "infantry", { ech: "" }));
const BS = { cam: [0.08, -1], sev: [0.36, -1], mcd: [0.64, -1], win: [0.92, -1], she: [0.08, 1], wil: [0.36, 1], cle: [0.64, 1], chr: [1, 0] }, BLUE = Object.keys(BS), TREE = 30;
const ST = (id, d) => { const [u, sd] = BS[id]; return sd ? RP(u, sd * d) : RP(1 + (d - 10) / LEN_AB, 0); };
BLUE.forEach((id) => UNIT(id, "allies", ST(id, TREE), "infantry", { ech: "" }));
// "Major Patrick Ferguson": his mounted box at his camp, the red name tag
// (his mounted box takes the place of the red box at his camp, r5, which steps out under the drop-in: no crowding on the crest; the 0.6 s
//   drop-in starts 0.22 s early so the box LANDS on his name)
const F0 = RC[5], FPATH = [F0, RP(0.9, 20), RP(0.99, 30)], FEND = FPATH[FPATH.length - 1];
tl.to(B.units.r5.el, { autoAlpha: 0, duration: 0.2 }, W_.ferg - 0.2);
UNIT("fg", "british", F0, "cavalry", { ech: "", t: W_.ferg - 0.22, name: "FERGUSON", nameAt: W_.surname - 0.1 });
// "was the only Briton on the field": the light circle on him
focus(F0, 46, W_.briton, W_.every - 0.2);
// "Every other man": every other box pulses, red and blue; "on both sides": both rows of THE ARMIES
[...RED, ...BLUE].forEach((id, i) => PULSE(BLK(id), W_.every + 0.012 * i));
PULSE(LEG, W_.both, 1.12);
// "was an American": the card (the spoken words)
PCARD("AMERICANS &middot; ON BOTH SIDES", 956, W_.amer - 0.3, W_.amer + 0.85);   // r2 (critics A 3 / B 3): low in the frame (clear of every box), in 0.3 s early, gone before the volley
// the volley in the pause (the fight goes on round him)
const AT = (ids) => ids.map((id) => ST(id, TREE));
VFRONT(AT(["cam", "sev", "mcd", "win"]), RP(0.5, 0), V1, { seed: 51, shake: RED, span: 0.24 });
VFRONT(AT(["she", "wil", "cle"]), RP(0.4, 0), V1 + 0.06, { seed: 52, shake: RED, span: 0.24 });
VFRONT(RC.slice(2, 6), RP(0.6, -TREE), V1 + 0.26, { seed: 53, span: 0.2 });
// "Ferguson tried to cut his way out": he rides along the crest for the gap at the north-east end, arriving on "out"
march("fg", FPATH, W_.tried + 0.05, W_.out - W_.tried - 0.05, { n: 40, trail: false, dust: false });
// six single shots in the breath before "and was shot" (from the three nearest blue boxes, aimed at him)
{ const M = (id, k) => { const p = ST(id, TREE), l = Math.hypot(FEND[0] - p[0], FEND[1] - p[1]); return [p[0] + (FEND[0] - p[0]) / l * 8 + (k - 1) * 2.5, p[1] + (FEND[1] - p[1]) / l * 8 - (k - 1) * 2]; };
  [["chr", 0, 10.57], ["cle", 0, 10.61], ["win", 0, 10.65], ["chr", 2, 10.7], ["win", 2, 10.74], ["chr", 1, 10.79]].forEach(([id, k, t]) => BW.musketShot(M(id, k), t, { aim: FEND })); }
// "and was shot from the saddle": the box fades ON the phrase (no marks), the tag tips and falls
BW.wipe("fg", W_.shot, { at: FEND, marks: 0 });
{ const tg = B.units.fg.el.querySelector(".tag"); if (tg) { tl.to(tg, { rotation: 14, y: 9, duration: 0.7, ease: "power2.in" }, W_.shot); tl.to(tg, { autoAlpha: 0, duration: 0.6 }, W_.shot + 0.9); } }
// "hit by at least six bullets": the light circle on the spot where he fell
focus(FEND, 40, W_.six, END + 1);
BW.gl({ mpu: 2, volley: BW.smoke("musket.day", { K: 1 / 3.1, wind: [38, -18] }) });
camera(_camH(KEYS));
}
