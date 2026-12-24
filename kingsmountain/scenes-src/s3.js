// coordinator pattern (= littlebighorn c2 / hancock m2e): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later;
// flash-sync camera holds (the camera stands still from 0.13 s before each volley start to 0.03 s after it).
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
// S3 (k-3), Kings Mountain (Battle 30). Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day).
// Build (from kingsmountain/): python3 kit/build_scene.py s3 kmridge k-3 k-3 --borrow
// Map `kmridge`: crest SW (1328,873) -> NE (1557,739); Ferguson's camp 1508,762; where he fell 1553,722 (kit/PLACES.md, 30 m).
// FACTS: Major Patrick Ferguson, the only Briton on the field; every other man an American; he tried to cut his way out and was shot from the saddle,
//   hit by at least six bullets. His banner = the authentic miniature (assets/media/archive/SOURCES.md). Respect: no slam, no shake on his death.
// Voice (word_times.json, scene s = film s - 45.53): "Their commander," 0.04 | "Major Patrick Ferguson," 0.83-2.21 ("Ferguson" 1.52) | "was the only Briton
//   on the field." 2.60-4.42 | "Every other man," 4.97 | "on both sides," 5.76 | "was an American." 6.82-7.88 | pause (VOLLEY 8.0) | "Ferguson tried to cut
//   his way out," 8.55 ("out" 10.02) | "and was shot from the saddle," 10.84-12.05 | "hit by at least six bullets." 12.42-14.15 | to 14.83.
// Beats: frame 0 = s2's end, the camera already closing on the north-east end; his mounted box lands on "Major", the banner on "Ferguson"; the light circle on
//   "the only Briton"; every other box pulses on "Every other man" (the test's pulse also reset the boxes to the old small size for the rest of the scene:
//   fixed, the pulse now starts from the box's own scale); the card on "was an American"; the volley; he rides for the gap, arriving on "out"; six shots;
//   he falls: the box leaves at once, the banner goes down and lies there; the card HIT BY AT LEAST SIX BULLETS on its words.
{
const P = "k-3";
const _p = [at(P, "Major Patrick Ferguson"), at(P, "was the only Briton"), at(P, "Every other man"), at(P, "on both sides"), at(P, "was an American"),
  at(P, "Ferguson tried"), at(P, "and was shot"), at(P, "hit by at least six bullets")];   // (the phrases, checked to exist)
const W_ = { ferg: 0.83, surname: 1.52, briton: 2.60, only: 2.84, every: 4.97, both: 5.76, amer: 7.26, tried: 8.55, out: 10.02, shot: 10.84, six: 12.42 };   // measured onsets (scene s)
const V1 = 8.0;   // the voice pause 7.88-8.55
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const KEYS = [[0, 1446, 804, 3.24], [W_.briton, 1476, 770, 3.6, "sine.inOut"], [V1 - 0.2, 1470, 788, 3.6, "sine.inOut"], [W_.out, 1500, 753, 3.6, "sine.inOut"],
  [W_.six, 1500, 757, 3.6, "sine.inOut"], [END, 1500, 758, 3.6, "sine.inOut"]];   // (the whole ridge stays in the frame: no box cut by the bottom edge)
CAM_KEYS = KEYS;
const A = [1328, 873], Bq = [1557, 739], LEN_AB = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]);
const AX = [(Bq[0] - A[0]) / LEN_AB, (Bq[1] - A[1]) / LEN_AB], NN = [AX[1], -AX[0]];   // NN = (-0.505, -0.863): north-west
const RP = (u, d) => [+(A[0] + AX[0] * u * LEN_AB + NN[0] * d).toFixed(1), +(A[1] + AX[1] * u * LEN_AB + NN[1] * d).toFixed(1)];
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = (o.wide ?? 26) / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 34 / s, p[1] + d[1] * 34 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(6, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, wide: _wd, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
const SLICE = (L, s0, s1) => { const out = []; let acc = 0;   // the part of polyline L between arc lengths s0 .. s1
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), lerp = (s) => [a[0] + (b[0] - a[0]) * (s - acc) / d, a[1] + (b[1] - a[1]) * (s - acc) / d];
    if (s0 >= acc && s0 <= acc + d && !out.length) out.push(lerp(s0));
    if (out.length && s1 > acc + d) out.push(b);
    if (out.length && s1 <= acc + d) { out.push(lerp(s1)); break; }
    acc += d; }
  return out; };
const LLEN = (L) => L.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) : 0), 0);
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const Q = { trail: false, dust: false }, BSC = 1.7;   // BSC = units.json banner_scale
const FLAGPOLE = (w) => gsap.set(w.firstElementChild, { scale: BSC, transformOrigin: "50% 100%" });
// a unit is gone: a short step away and out within half a second (no grey remnant left standing, no marks, no slam)
const GONE = (id, t, from, dx, dy) => { B.move(id, t, 0.5, from[0] + dx, from[1] + dy, "power1.out"); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.42, ease: "power1.in" }, t + 0.08); };
// a paper card in the desk's slip style (Cinzel), low on the right, clear of the ridge; a 3-frame fade, full 1 frame after its word
const PCARD = (txt, t, until, size = 50) => { const el = scr0(`<div style="padding:19px 40px 14px;background:linear-gradient(175deg,#f3e9d2,#e2d3b2);box-shadow:0 10px 22px rgba(0,0,0,.6),inset 0 0 26px rgba(120,90,40,.25);font:700 ${size}px/1.1 Cinzel,serif;letter-spacing:5px;color:#1c140e;white-space:nowrap">${txt}</div>`, "right:70px;top:946px");
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: "none", immediateRender: false }, t - 0.07);
  if (until != null) tl.to(el, { autoAlpha: 0, duration: 0.15 }, until); return el; };
const PULSE = (el, t, k = 1.22) => { const s0 = +gsap.getProperty(el, "scale") || 1; tl.fromTo(el, { scale: s0 }, { scale: s0 * k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t); };   // from the box's own scale (2h: 1.5)
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("7 OCTOBER 1780");
const ARMIES = [{ name: "Patriot militia", sub: "about 900 riflemen", color: "#2c57b7" }, { name: "Loyalist militia", sub: "about 1,000 on the ridge", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); const LEG = [...BW.O.root.querySelectorAll(".legend")].pop(); NOW0(LEG);
// the boxes as s2 left them: 7 red on the crest, 8 blue 34 px off it
const RU = [0.02, 0.18, 0.34, 0.5, 0.66, 0.82, 0.98], RED = RU.map((_, i) => "r" + i), RC = RU.map((u) => RP(u, 0));
RED.forEach((id, i) => UNIT(id, "british", RC[i], "infantry", { ech: "" }));
const BS = { cam: [0.08, -1], sev: [0.36, -1], mcd: [0.64, -1], win: [0.92, -1], she: [0.08, 1], wil: [0.36, 1], cle: [0.64, 1], chr: [1, 0] }, BLUE = Object.keys(BS), TREE = 34;
const ST = (id, d) => { const [u, sd] = BS[id]; return sd ? RP(u, sd * d) : RP(1 + (d + 1) / LEN_AB, 0); };
BLUE.forEach((id) => UNIT(id, "allies", ST(id, TREE), "infantry", { ech: "" }));
// his mounted box takes the place of the red box at his camp (it steps out under the drop-in); the banner on his surname
const F0 = RC[5], FPATH = [F0, RP(0.87, 22), RP(0.99, 27)], FEND = FPATH[2];   // AT the blue line, between two of its boxes (critic A r1, 6): never beyond it
const SHUT = { cle: RP(0.8, 46), chr: RP(1.16, 23) }, BP = (id) => SHUT[id] || ST(id, TREE);   // the line closes in front of him while he rides
tl.to(B.units.r5.el, { autoAlpha: 0, duration: 0.2 }, W_.ferg - 0.2);
UNIT("fg", "british", F0, "cavalry", { ech: "", t: W_.ferg - 0.22 });
const FGB = BANNER("ferguson", "Ferguson", "gb", "fg", W_.surname - 0.2, { side: "up" }); FLAGPOLE(FGB);
focus(F0, 46, W_.briton, W_.every - 0.2);
PCARD("THE ONLY BRITON ON THE FIELD", W_.only, W_.every - 0.18);
[...RED, ...BLUE].forEach((id, i) => PULSE(BLK(id), W_.every + 0.012 * i));
PULSE(LEG, W_.both, 1.12);
PCARD("AMERICANS &middot; ON BOTH SIDES", W_.amer, W_.tried + 0.1);   // on "American"; low on the right, clear of every box and flash
const AT = (ids) => ids.map((id) => ST(id, TREE));
VFRONT(AT(["sev", "mcd", "win"]), RP(0.5, 0), V1, { seed: 51, shake: RED, span: 0.24 });   // (not from the far south-west box: in the dark edge of this close framing its flash does not show)
VFRONT(AT(["she", "wil", "cle"]), RP(0.4, 0), V1 + 0.06, { seed: 52, shake: RED, span: 0.24 });
VFRONT(RC.slice(2, 5), RP(0.5, -TREE), V1 + 0.26, { seed: 53, span: 0.2 });
Object.keys(SHUT).forEach((id) => { B.move(id, W_.tried + 0.3, 1.05, ...SHUT[id], "sine.inOut"); B.move(id, 13.0, 0.9, ...ST(id, TREE), "sine.inOut"); });   // back in their places for the next scene
march("fg", FPATH, W_.tried + 0.05, W_.out - W_.tried - 0.05, { n: 40, ...Q });
// six single shots in the breath before "and was shot" (from the three nearest blue boxes, aimed at him)
{ const M = (id, k) => { const p = BP(id), l = Math.hypot(FEND[0] - p[0], FEND[1] - p[1]); return [p[0] + (FEND[0] - p[0]) / l * 11 + (k - 1) * 2.5, p[1] + (FEND[1] - p[1]) / l * 9 - (k - 1) * 2]; };
  [["chr", 0, 10.5], ["cle", 0, 10.54], ["win", 0, 10.58], ["chr", 2, 10.63], ["win", 2, 10.67], ["chr", 1, 10.72]].forEach(([id, k, t]) => BW.musketShot(M(id, k), t, { aim: FEND })); _VT.push(10.5, 10.72); }   // (the camera stands still under the shots: flash sync)
// "and was shot from the saddle": the box leaves (its inner block only: the banner hangs on the same pin), the banner goes down
tl.to(BLK("fg"), { autoAlpha: 0, duration: 0.45, ease: "power1.in" }, W_.shot);
tl.to(FGB, { rotation: -48, transformOrigin: "50% 100%", duration: 0.7, ease: "power2.in" }, W_.shot);
tl.to(FGB, { autoAlpha: 0, duration: 0.4 }, 12.9);
focus(FEND, 40, W_.six, END + 1);
PCARD("HIT BY AT LEAST SIX BULLETS", W_.six, null);
BW.gl({ mpu: 2, volley: BW.smoke("musket.day", { K: 1 / 3.6, wind: [38, -18] }) });
camera(_camH(KEYS));
}
