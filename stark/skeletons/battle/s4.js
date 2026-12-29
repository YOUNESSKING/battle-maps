/* SKELETON: scene s4 of the first film (Kings Mountain #30). Copy it, keep its structure, change ALL its content (skeletons/README.md). Its facts, places and names are not this film's. */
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
// S4 (k-4), Kings Mountain (Battle 30). Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day).
// Build (from kingsmountain/): python3 kit/build_scene.py s4 kmridge k-4 k-4 --borrow
// Map `kmridge`: crest SW (1328,873) -> NE (1557,739).
// FACTS: white flags went up; the firing did not stop at once; Colonel William Campbell RAN among his men, ON FOOT: "It is murder to kill them now" (Andrew
//   Evins's statement of 1823: the card carries that attribution). No likeness of him exists: a banner with his name and side colour, no face, on an INFANTRY
//   box that hurries along the slope among the riflemen's boxes: no cavalry mark, no dust, no trail. Respect: the firing after the flags is shown plainly; a
//   box that falls leaves within half a second (no slam, no marks, no grey remnant); the three red boxes left keep their colour and their white flags.
// Voice (word_times.json, scene s = film s - 60.36): "White flags went up." 0.10-1.34 | (VOLLEY 0) | "The firing did not stop." 1.87-3.57 | (VOLLEY 1) | "Some of
//   the victors," 4.07 | "remembering Patriots cut down while surrendering that spring," 5.07-8.57 ("surrendering" 7.12) | "kept shooting," 8.79-9.48 |
//   (VOLLEY 2) | "until their own commander," 9.89-11.1 | "Colonel William Campbell," 11.34-12.58 ("Campbell" 12.02) | "ran among them," 12.83 ("them" 13.42) |
//   "shouting:" 13.74-14.29 | "It is murder to kill them now." 14.83-16.44 | to 17.15.
{
const P = "k-4";
const _p = [at(P, "White flags"), at(P, "The firing did not stop"), at(P, "remembering Patriots"), at(P, "kept shooting"), at(P, "Colonel William Campbell"),
  at(P, "ran among them"), at(P, "It is murder to kill them now")];   // (the phrases, checked to exist)
const W_ = { white: 0.10, up: 1.04, firing: 1.87, some: 4.07, remember: 5.07, surr: 7.12, kept: 8.79, until: 9.89, camp: 11.34, surname: 12.02, ran: 12.83, them: 13.42, murder: 14.83, now: 16.0 };   // measured onsets (scene s)
const V0 = 1.38, V1 = 3.6, V2 = 9.5;   // the voice pauses 1.34-1.87, 3.57-4.07, 9.48-9.83
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const KEYS = [[0, 1500, 758, 3.6], [0.34, 1500, 758, 3.6, "none"], [1.24, 1446, 802, 3.15, "sine.inOut"], [V1 - 0.2, 1442, 804, 3.2, "sine.inOut"], [6.9, 1436, 806, 3.55, "sine.inOut"],
  [V2 - 0.2, 1438, 806, 3.6, "sine.inOut"], [W_.surname - 0.1, 1412, 826, 4.15, "sine.inOut"], [END, 1410, 831, 4.28, "sine.inOut"]];   // (held under the dissolve from s3: no doubled boxes; a slow push toward the flags 3.4-6.9)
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
BW.dateNow("7 OCTOBER 1780");
const ARMIES = [{ name: "Patriot militia", sub: "about 900 riflemen", color: "#2c57b7" }, { name: "Loyalist militia", sub: "about 1,000 on the ridge", color: "#bc2528" }];
BW.legend(0, W_.murder - 0.75, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// the boxes as s3 left them (r5 = Ferguson's: gone)
const RU = [0.02, 0.18, 0.34, 0.5, 0.66, 0.82, 0.98], RC = RU.map((u) => RP(u, 0)), REDL = [0, 1, 2, 3, 4, 6].map((i) => "r" + i), RI = (id) => +id.slice(1);
REDL.forEach((id) => UNIT(id, "british", RC[RI(id)], "infantry", { ech: "" }));
const BS = { cam: [0.08, -1], sev: [0.36, -1], mcd: [0.64, -1], win: [0.92, -1], she: [0.08, 1], wil: [0.36, 1], cle: [0.64, 1], chr: [1, 0] }, BLUE = Object.keys(BS), TREE = 34;
const ST = (id, d) => { const [u, sd] = BS[id]; return sd ? RP(u, sd * d) : RP(1 + (d + 1) / LEN_AB, 0); };
BLUE.forEach((id) => UNIT(id, "allies", ST(id, TREE), "infantry", { ech: "" }));
// "White flags went up": a white flag over every red box (the first on the phrase, the last by "up")
const FLAG_T = [0.78, 0.6, 0.44, 0.2, 0.04, 0, 0.1], FLAG = {};
REDL.forEach((id) => { const i = RI(id), el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="52" height="52" viewBox="0 0 52 52" style="position:absolute;left:-46px;top:-76px;overflow:visible;transform-origin:90% 100%">
  <path d="M46 50 L46 2" stroke="#2b2116" stroke-width="3.6" stroke-linecap="round"/><path d="M45 3 Q33 0 24 4 T3 5 L3 29 Q14 25 24 29 T45 28 Z" fill="#f8f4e8" stroke="#3a2e20" stroke-width="1.8"/></svg></div>`, RC[i][0], RC[i][1], { t: FLAG_T[i] }));
  // a short pole straight above its OWN red box, the cloth flying west, away from the next box up the ridge (pilot critics: no flag may touch a blue box)
  FLAG[id] = el; const sv = el.querySelector("svg"); tl.fromTo(sv, { scale: 1.5 }, { scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, FLAG_T[i]);
  tl.to(sv, { rotation: -4, duration: 0.9, yoyo: true, repeat: 17, ease: "sine.inOut" }, FLAG_T[i] + 0.3 + 0.05 * i); });   // (waved, so they are seen)
const NWD = 50, IN = 28, NW4 = ["she", "wil", "cle"], AT = (ids, d = TREE) => ids.map((id) => ST(id, d));
NW4.forEach((id, i) => B.move(id, 0.36 + 0.03 * i, 0.8, ...ST(id, NWD)));   // the north-west side stands off: clear of every flag
["sev", "mcd", "win"].forEach((id, i) => B.move(id, W_.remember + 0.12 * i, 0.6, ...ST(id, IN)));   // "remembering ...": the south-east side presses in
VFRONT(AT(NW4, NWD), RP(0.4, 0), V0, { seed: 61, shake: REDL, span: 0.3 });
VFRONT(AT(["cam", "sev", "mcd", "win"]), RP(0.5, 0), V1, { seed: 62, shake: REDL, span: 0.26 });
VFRONT(AT(NW4, NWD), RP(0.4, 0), V1 + 0.07, { seed: 63, shake: REDL, span: 0.26 });
VFRONT(AT(["mcd", "win"], IN), RP(0.8, 0), V2, { seed: 64, shake: REDL, span: 0.2 });
VFRONT(AT(["wil", "cle"], NWD), RP(0.6, 0), V2 + 0.05, { seed: 65, shake: REDL, span: 0.2 });
// single shots in the breaths of the sentence ("victors," 4.55, "spring," 8.6): the firing goes on
{ const M = (id, to, d) => { const p = ST(id, d), q = RC[to], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / l * 11, p[1] + (q[1] - p[1]) / l * 9]; };
  [["cle", 4, 4.567, NWD], ["wil", 3, 8.6, NWD], ["mcd", 4, 8.7, IN]].forEach(([id, to, t, d]) => BW.musketShot(M(id, to, d), t, { aim: RC[to] })); }
// the men cut down under the flags: three red boxes are gone, their flags with them
const FALL = (i, t, s) => { const n = [NN[0] * 9 * s, NN[1] * 9 * s]; GONE("r" + i, t, RC[i], ...n); tl.to(FLAG["r" + i], { autoAlpha: 0, duration: 0.35 }, t + 0.05); };
FALL(1, V1 + 0.42, 1); FALL(2, W_.surr, -1); FALL(6, V2 + 0.4, 1);
// "until their own commander": the riflemen's boxes stop and draw back a little, one after the other
["win", "mcd", "chr"].forEach((id, i) => B.move(id, W_.until + 0.12 * i, 0.6, ...ST(id, TREE + 9)));
// "Colonel William Campbell": the banner on the surname; "ran among them": on foot along the slope into the riflemen's line, there on "them"
const PC = [1395, 893], CB = BANNER("campbell", "Campbell", "us", "cam", W_.surname - 0.2, { photo: "assets/media/campbell_noface.png", side: "up" }); FLAGPOLE(CB);
march("cam", [ST("cam", TREE), [1378, 901], PC], W_.ran, W_.them - W_.ran + 0.05, Q);
B.move("sev", W_.until + 0.2, 0.5, ...ST("sev", TREE + 9));
// "It is murder to kill them now": the parchment card, fully in 3 frames after the phrase start
const NOTE = scr0(`<div style="padding:12px 46px 18px;background:linear-gradient(175deg,#f3e9d2,#e2d3b2);box-shadow:0 10px 22px rgba(0,0,0,.6),inset 0 0 26px rgba(120,90,40,.25);text-align:center">
  <div style="font-family:'YT Garamond',Georgia,serif;font-style:italic;font-size:76px;color:#1c140e;line-height:1.12">&ldquo;It is murder to kill them now.&rdquo;</div>
  <div style="font:700 30px/1.2 Cinzel,serif;letter-spacing:3px;color:#4a3826;margin-top:4px">CAMPBELL, AS A SOLDIER REMEMBERED IT IN 1823</div></div>`,
  "left:0;right:0;top:876px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: "none", immediateRender: false }, W_.murder - 0.07);
tl.to([NOTE, CB], { autoAlpha: 0, duration: 0.22 }, 16.68);   // both clear before the rise's cloud (film 77.3)
SFX("tick", W_.murder);
BLUE.filter((id) => !["cam", "chr", ...NW4].includes(id)).forEach((id, i) => B.move(id, W_.now + 0.05 * i, 0.6, ...ST(id, TREE + 17)));   // the guns are down: the ring opens
BW.gl({ mpu: 2, volley: BW.smoke("musket.day", { K: 1 / 3.3, wind: [38, -18] }) });
camera(_camH(KEYS));
}
