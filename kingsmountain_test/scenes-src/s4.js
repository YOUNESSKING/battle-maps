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
// S4 (k-4), Kings Mountain TEST V1 "OURS". Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day).
// Build (from kingsmountain_test/): python3 kit/build_scene.py s4 kmridge k-4 k-4 --borrow
// Map `kmridge`: crest SW (1328,873) -> NE (1557,739).
// FACTS (FACT_NOTES 9-11): white flags went up; the firing did not stop at once (Shelby 1823; "Buford's play"); Colonel William Campbell rode
//   among his men: "It is murder to kill them now" (Andrew Evins's statement, remembered in 1823: the card carries that attribution). No portrait
//   of Campbell exists: a blue name TAG on his box, after his name. Respect: the firing after the flags is shown plainly: boxes fade (BW.wipe,
//   no marks), no slam, no shake on the deaths; the rest turn grey (BW.captured) after the quote.
// Voice (word_times.json, scene s = film s - 60.36): "White flags went up." 0.12-1.25 ("flags" 0.34) | pause 1.25-1.89 | "The firing did not
//   stop." 1.89-3.57 | pause 3.57-4.06 (VOLLEY 1) | "Some of the victors, remembering Patriots cut down while surrendering that spring," 4.06-8.60 |
//   "kept shooting," 8.82-9.50 | pause 9.50-9.85 (VOLLEY 2) | "until their own commander," 9.85-11.18 | "Colonel William Campbell," 11.42-12.58 |
//   "rode among them," 12.86-13.9 ("them" 13.54) | "shouting:" 13.92-14.45 | pause | "It is murder to kill them now." 14.96-16.52 | to 17.24.
// Beats (LAND ON THE WORD; rows in SPEC_V1.md): frame 0 = s3's end (6 red on the crest: Ferguson's is gone; 8 blue close round it), the camera pulls back over the whole
//   ridge; "White flags" 0.12: white flags rise over the red boxes, the first on the phrase, all up by "up" 1.06; a ragged volley in the pause 1.30
//   ("The firing did not stop" names it); VOLLEY 1 in the pause 3.59, two red boxes fade (4.0, 7.14 "surrendering"); "kept shooting" 8.82 -> VOLLEY 2 in
//   the pause 9.52, a third red box fades; "Colonel William Campbell": the blue tag CAMPBELL on his box, on the surname 12.0; "rode among them" 12.86: his box
//   rides up among the surrendered, arriving on "them" 13.54; THE ARMIES steps out; "It is murder" 14.96: the parchment card, fully in 3 frames
//   after the phrase start; after the quote the three red boxes left turn grey (prisoners).
{
const P = "k-4";
const _p = [at(P, "White flags"), at(P, "The firing did not stop"), at(P, "remembering Patriots"), at(P, "kept shooting"), at(P, "Colonel William Campbell"),
  at(P, "rode among them"), at(P, "It is murder to kill them now")];   // (the phrases, checked to exist)
const W_ = { white: 0.12, up: 1.06, firing: 1.89, patriots: 5.56, surr: 7.14, surname: 12.0, kept: 8.82, camp: 11.42, rode: 12.86, them: 13.54, murder: 14.96, now: 16.14 };   // measured onsets (scene s)
const V0 = 1.3, V1 = 3.59, V2 = 9.52;   // the voice pauses 1.25-1.89, 3.57-4.06, 9.50-9.85
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const KEYS = [[0, 1526, 748, 3.42], [1.15, 1444, 806, 2.62, "sine.inOut"], [V2 - 0.2, 1438, 810, 2.72, "sine.inOut"], [W_.rode, 1404, 828, 2.95, "sine.inOut"],
  [END, 1398, 830, 3.02, "sine.inOut"]];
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
// plaque + THE ARMIES as s3 left them; the key steps out for the quote card (one big card at a time)
BW.dateNow("7 OCTOBER 1780");   // r2 (critic B 7): the date plaque, as s3
const ARMIES = [{ name: "Patriot militia", sub: "about 900 riflemen", color: "#2c57b7" }, { name: "Loyalist militia", sub: "about 1,000 on the ridge", color: "#bc2528" }];
BW.legend(0, W_.murder - 0.75, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// the boxes as s3 left them
const RU = [0.04, 0.19, 0.35, 0.5, 0.66, 0.81, 0.96], RED = RU.map((_, i) => "r" + i), RC = RU.map((u) => RP(u, 0));
const REDL = RED.filter((_, i) => i !== 5);   // r5 = Ferguson's box: gone (s3)
REDL.forEach((id) => UNIT(id, "british", RC[RED.indexOf(id)], "infantry", { ech: "" }));
const BS = { cam: [0.08, -1], sev: [0.36, -1], mcd: [0.64, -1], win: [0.92, -1], she: [0.08, 1], wil: [0.36, 1], cle: [0.64, 1], chr: [1, 0] }, BLUE = Object.keys(BS), TREE = 30;
const ST = (id, d) => { const [u, sd] = BS[id]; return sd ? RP(u, sd * d) : RP(1 + (d - 10) / LEN_AB, 0); };
BLUE.forEach((id) => UNIT(id, "allies", ST(id, TREE), "infantry", { ech: "", ...(id === "cam" ? { name: "CAMPBELL", nameAt: W_.surname - 0.1 } : {}) }));
// "White flags went up": a white flag over every red box (the first on the phrase, the last by "up")
const FLAG_T = [0.02, 0.06, 0.2, 0.34, 0.5, 0.64, 0.78], FLAG = {};   // r2 (critic B 2): from the scene's first frames (the phrase starts at 0.12)
REDL.forEach((id) => { const i = RED.indexOf(id); const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="66" height="78" viewBox="0 0 34 40" style="position:absolute;left:6px;top:-84px;overflow:visible;transform-origin:10% 100%">
  <path d="M3 39 L3 2" stroke="#2b2116" stroke-width="2.4" stroke-linecap="round"/><path d="M4 3 Q13 0 20 4 T32 5 L32 19 Q25 16 18 19 T4 19 Z" fill="#f6f2e6" stroke="#3a2e20" stroke-width="1.3"/></svg></div>`, RC[i][0], RC[i][1], { t: FLAG_T[i] }));
  FLAG[id] = el; tl.fromTo(el.querySelector("svg"), { scale: 1.7 }, { scale: 1, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, FLAG_T[i]); });   // r2 (critic A 6): twice the size + a small pop
// the firing does not stop: a ragged volley in the first pause, VOLLEY 1 after "did not stop.", VOLLEY 2 after "kept shooting,"
const AT = (ids) => ids.map((id) => ST(id, TREE));
VFRONT(AT(["she", "wil", "cle"]), RP(0.4, 0), V0, { seed: 61, shake: REDL, span: 0.3 });
VFRONT(AT(["cam", "sev", "mcd", "win"]), RP(0.5, 0), V1, { seed: 62, shake: REDL, span: 0.26 });
VFRONT(AT(["she", "wil", "cle"]), RP(0.4, 0), V1 + 0.07, { seed: 63, shake: REDL, span: 0.26 });
VFRONT(AT(["mcd", "win"]), RP(0.8, 0), V2, { seed: 64, shake: REDL, span: 0.2 });
VFRONT(AT(["wil", "cle"]), RP(0.6, 0), V2 + 0.05, { seed: 65, shake: REDL, span: 0.2 });
// the men cut down under the flags: three red boxes fade, their flags fall with them (no marks, no slam)
const FALL = (i, t) => { BW.wipe(RED[i], t, { at: RC[i], marks: 0 }); tl.to(FLAG[RED[i]], { autoAlpha: 0, duration: 0.5 }, t + 0.1); };
FALL(1, V1 + 0.42); FALL(4, W_.surr); FALL(6, V2 + 0.4);   // r2 (critic B 9): the second on "surrendering" 7.14 (was 5.56: nothing new 5.5-9.5); no fourth box (three of six already overstates the dead)
// "Colonel William Campbell": the blue tag (UNIT nameAt); "rode among them": his box rides up among the surrendered, arriving on "them"
march("cam", [ST("cam", TREE), RP(0.15, -13), RP(0.19, -1)], W_.rode + 0.03, W_.them - W_.rode - 0.03, { trail: false, dust: false });
// "It is murder to kill them now": the parchment card (the spoken words; remembered in 1823). In 0.45 s, started 0.35 s early (in the pause): fully in 3 frames after the phrase start.
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.3em;color:#7a2f1c">COLONEL WILLIAM CAMPBELL &middot; AS A SOLDIER REMEMBERED IT, 1823</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:54px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;It is murder to kill them now.&rdquo;</div></div>`,
  "left:0;right:0;top:760px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, W_.murder - 0.35);
SFX("tick", W_.murder);
// after the quote: the three red boxes left are prisoners (grey, their side-colour edge)
[0, 2, 3].forEach((i, k) => BW.captured(RED[i], W_.now + 0.42 + 0.12 * k, 0.5));
BW.gl({ mpu: 2, volley: BW.smoke("musket.day", { K: 1 / 2.7, wind: [38, -18] }) });
camera(_camH(KEYS));
}
