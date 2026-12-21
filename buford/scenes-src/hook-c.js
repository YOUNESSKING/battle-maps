// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds.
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
// HOOK-C (hook-2, hook-3), John Buford #28. Style W borrow look (LOCK v2 = r22). Build (from buford/):
//   python3 kit/build_scene.py hook-c gettys hook-2 hook-3 --borrow
// Models: scenes-src-hancock-ref/hook-c.js (cards, gold trace, rings), hook-d.js (volley wrapper + camera holds). Map `gettys` (z14). 27.70 s.
// Voice (voice.wav silences; scene s = film s - 9.47): hook-2 "There, on the first of July," 0.06-1.72 ("first of July" ~0.9) | "about twenty-seven
//   hundred Union cavalrymen got off their horses," 2.13-6.08 ("twenty-seven hundred" ~2.57, "cavalrymen" ~4.0, "got off their horses" ~4.98) |
//   "and fought on foot," 6.48-7.42 | pause 7.42-8.03 (BLUE CARBINE VOLLEY 7.47) | "against a Confederate infantry division of about seven thousand
//   men." 8.03-12.08 ("Confederate infantry division" ~8.6, "seven thousand" ~11.1) | pause 12.08-12.93 (RED VOLLEY 12.15) || hook-3 (from 12.87)
//   "For about two hours, they held the ridges west of the town," 12.93-16.24 | pause (BLUE VOLLEY 16.26) | "until the Union infantry came up."
//   16.55-18.63 | pause (RED VOLLEY 18.66) | "And the hills south of Gettysburg stayed in Union hands." 19.19-22.39 ("hills" ~19.8, "stayed in
//   Union hands" ~21.2) | pause | "Two days later," 23.20-24.04 | pause (BLUE VOLLEY 24.06) | "the Union army won the battle from those hills."
//   24.34-27.01 ("won the battle" ~25.4) | silence to 27.70.
// Beats: frame 0 = hook-a's landed frame (gettys x2.3 on the baked Pike): Heth's column (6 red boxes) marching down the Pike, Buford's thin blue line
//   of cavalry boxes on McPherson's Ridge (+ one N of the town). "first of July": plaque 1 JULY 1863; "twenty-seven hundred": card 2,700 /
//   CAVALRYMEN; "got off their horses": each blue box drops a small horse-holder mark that steps back behind the ridge, the boxes go flat (firing
//   line); "fought on foot": stamp ON FOOT; BLUE CARBINE VOLLEY in the pause along the whole blue front (auto-aim), the column's head is hit;
//   "Confederate infantry division": gold rings ripple down the red column; "seven thousand": card 7,000 / MEN; RED VOLLEY from the head box.
//   hook-3: white flash; "For about two hours": the red boxes leave the road and deploy into a line one by one; BLUE VOLLEY, the red line hit;
//   "until the Union infantry came up": three blue infantry boxes march up from the south behind the blue line (dust); RED VOLLEY; camera eases
//   south-east; "the hills south of Gettysburg": gold ring on Cemetery Hill, two blue boxes on the hill, "stayed in Union hands": blue hatching on
//   the hill; "Two days later": the 1 July boxes leave, plaque 3 JULY 1863, the Union line on the hills (blue) and a red line coming at it from
//   Seminary Ridge; BLUE VOLLEY; "won the battle from those hills": the ridge traced in gold, the red line routs back west.
// Ridge labels not shown (not spoken); CEMETERY HILL carved on "the hills south of Gettysburg" (full r1). ONE smoke preset (musket.day).
// r2 (pilot critics, 2026-12-21): Buford's line ~50 px east onto the McPherson crest with the creek in front (A3; live ink ridge lines on "the ridges",
//   no names: not spoken); one box width of open ground at contact (A4); no white flash at hook-3 (A8); the Confederate flag inside the frame, clear of
//   the plaque (A9); the horse-holders stay until the 1 July boxes leave (A12); plaque "1863" until "first of July" (A10); THE ARMIES sub-lines only
//   after their words (B2); volleys in voice_owner.wav pauses: V1 16.90 (pause 16.91-17.50, ripple <= 0.4 s), V2 21.62 (21.55-22.45), the 25.8 one
//   dropped, V4 28.00 (27.98-28.66), V5 33.54 (33.52-33.83, ripple ~0.22 s) (B1).
{
const H2 = "hook-2", H3 = "hook-3";
const _p = [at(H3, "the ridges west of the town"), at(H2, "first of July"), at(H2, "twenty-seven hundred"), at(H2, "cavalrymen"), at(H2, "got off their horses"), at(H2, "fought on foot"),
  at(H2, "Confederate infantry division"), at(H2, "seven thousand men"), at(H3, "For about two hours"), at(H3, "until the Union infantry came up"),
  at(H3, "the hills south of Gettysburg"), at(H3, "stayed in Union hands"), at(H3, "Two days later"), at(H3, "won the battle from those hills")];
const W_ = { divw: 9.05, july: 0.9, k27: 2.57, cav: 4.0, off: 4.98, foot: 6.5, div: 8.6, k7: 11.1, two: 12.93, inf: 16.55, hills: 19.8, hands: 21.2, days: 23.2, won: 25.4 };
const V1 = 7.43, V2 = 12.15, V4 = 18.53, V5 = 27.04;   // full r1 (critic B #2): V5 was 24.07 (film 33.54, a 0.30 s gap: the ripple ran under "the Union army"); now in the 0.75 s pause after "hills." (film 36.47-37.22)   // pilot 16.90 / 21.62 / 28.00 / 33.54 (voice_owner.wav pauses)
const TF = 12.87;   // hook-3 starts: the white flash
LIVING({ clouds: 0.1 });
const crPath = (P) => { let d = `M${P[0][0]} ${P[0][1]}`; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)];
  d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`; } return d; };
const goldTrace = (pts, t, until, w = 2.2) => { const d = crPath(pts), g = document.createElementNS(NSs, "g");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.75)" stroke-width="${w * 2.1}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e8c463" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  OVL.appendChild(g); const ps = [...g.querySelectorAll("path")], L = ps[0].getTotalLength();
  gsap.set(ps, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } }); gsap.set(g, { opacity: 0 });
  tl.to(g, { opacity: 1, duration: 0.15 }, t); tl.to(ps, { attr: { "stroke-dashoffset": 0 }, duration: 1.1, ease: "sine.inOut" }, t); tl.to(g, { opacity: 0, duration: 0.5 }, until); return g; };
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, o.until); return id; };
const RING = (id, t, hold = 0.8) => { const blk = B.units[id].el.querySelector(".blk"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:5px solid #f3cf5a;border-radius:4px;box-shadow:0 0 18px 7px rgba(255,212,90,.8);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d);
  tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "sine.out", immediateRender: false }, t); tl.to(d, { opacity: 0, duration: 0.35, ease: "sine.in" }, t + hold); };
const DUST = { dustSize: 7, dustOp: 0.45, trail: false };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// ---------------------------------------------------------------------------------------------------------------------------------
// the BAKED Chambersburg Pike (W -> E, = hook-a) and Heth's column on it
// ---------------------------------------------------------------------------------------------------------------------------------
const PIKE = [[2,346],[32,353],[62,359],[93,368],[124,376],[155,382],[185,390],[215,397],[244,407],[275,416],[305,424],[336,432],[366,440],[396,450],[427,458],[458,466],[489,471],[519,478],[550,487],[580,494],[610,502],[641,508],[670,517],[702,526],[731,536],[762,544],[792,551],[823,560],[853,568],[882,576],[912,582],[943,588],[975,594],[1005,600],[1036,607],[1066,614],[1077,616]];
const onPike = (d) => { let acc = 0; for (let i = 1; i < PIKE.length; i++) { const a = PIKE[i - 1], b = PIKE[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (acc + L >= d || i === PIKE.length - 1) { const q = Math.min(1, (d - acc) / L); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; } acc += L; } };
const pikeSub = (d0, d1, step = 12) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => onPike(d0 + (d1 - d0) * k / n)); };
const COL = [0, 1, 2, 3, 4, 5].map((i) => "h" + i), D1 = 600, D2 = 852, GAP = 40, TSTOP = 7.0;   // head stops at (825, 560): east of the creek, ~57 px short of the blue line
COL.forEach((id, i) => UNIT(id, "british", onPike(D1 - GAP * i), "infantry", { ech: "X" }));
COL.forEach((id, i) => march(id, pikeSub(D1 - GAP * i, D2 - GAP * i), 0, TSTOP, DUST));
const HEAD = onPike(D2), SLOT0 = COL.map((_, i) => onPike(D2 - 30 * i));
// the column closes up behind its halted head (gap 40 -> 30) while the division is named: no idle boxes
COL.forEach((id, i) => { if (i) march(id, pikeSub(D2 - GAP * i, D2 - 30 * i, 6), 8.2 + 0.1 * i, 3.4, { ...DUST, dustOp: 0.3 }); });
// ---------------------------------------------------------------------------------------------------------------------------------
// Buford's thin line on McPherson's Ridge (= hook-a) + Devin's box N of the town; the dismount on "got off their horses"
// ---------------------------------------------------------------------------------------------------------------------------------
const BLUE = { b0: [870, 440], b1: [876, 492], b2: [882, 544], b3: [884, 596] };   // the McPherson crest, the creek in front (A3)
Object.entries(BLUE).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
UNIT("n0", "allies", [1105, 440], "cavalry", { ech: "X" });
B.move("n0", 1.0, 5.0, 1100, 452);   // the northern brigade edges toward the Pike (watching)
Object.entries(BLUE).forEach(([id, p], i) => { const t = W_.off + 0.08 * i, hid = "hh" + i;
  UNITF(hid, "allies", p, "cavalry", { ech: "", t, fade: 0.2 }); gsap.set(B.units[hid].el.querySelector(".blk"), { scale: 0.55, transformOrigin: "50% 50%" });
  march(hid, [p, [p[0] + (i === 3 ? 18 : 24), p[1] + (i === 3 ? -6 : 2)]], t + 0.15, 0.7, { dust: false, trail: false });
  tl.to(B.units[id].el.querySelector(".blk"), { scaleX: 1.32, scaleY: 0.7, duration: 0.35, ease: "power2.out" }, t + 0.25);
  tl.to(B.units[hid].el, { autoAlpha: 0, duration: 0.4 }, W_.days - 0.05); });   // the horse-holders stay back behind the ridge until the 1 July boxes leave (A12)
// "they held the ridges": live ink ridge lines (no names: not spoken here): Herr Ridge (PLACES) and the McPherson crest under the blue line
{ const T_R = at(H3, "the ridges west of the town"), ink = (pts) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", crPath(pts));
    Object.entries({ fill: "none", stroke: "#4a3b22", "stroke-width": 3.4, "stroke-linecap": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.insertBefore(p, OVL.firstChild);
    const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
    tl.to(p, { attr: { opacity: 0.72 }, duration: 0.2 }, T_R); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: 0.9, ease: "sine.inOut" }, T_R); tl.to(p, { attr: { opacity: 0 }, duration: 0.5 }, W_.days - 0.1); };
  ink([[701, 325], [707, 385], [713, 443], [706, 490], [699, 528], [695, 553], [680, 605], [660, 659]]);
  ink([[860, 360], [866, 410], [872, 466], [878, 520], [882, 570], [884, 600], [892, 670]]); }
SIDEFLAG("us", [975, 445], 0); SIDEFLAG("gb", [700, 640], 0);   // gb: inside every framing of this scene, clear of the plaque and the left edge (A9)
// ---------------------------------------------------------------------------------------------------------------------------------
// camera
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [820, 540, 2.3];
// VOLLEY FRONT (Longstreet m1a): the whole front of the firing boxes, from their muzzle edges; r22 density
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// the deployed red line (hook-3) just east of Willoughby Run, ~38 map px (~85 screen px) in front of the blue line
const RL = { h0: [809, 548], h1: [803, 494], h2: [811, 600], h3: [798, 440], h4: [818, 652], h5: [730, 500] };   // full r1 (critic A #3): ~12 px further W (~1.6 boxes of open ground at contact, on the creek bank)   // ~61 px W of the blue boxes (one box width of open ground), just E of the creek
// the Union infantry coming up from the south (hook-3) behind the blue line
const IU = { i0: [[990, 846], [960, 700], [948, 462]], i1: [[1010, 868], [966, 720], [954, 520]], i2: [[1030, 890], [970, 750], [950, 578]] };   // behind the crest, clear of the horse-holders
// 3 July: the Union on the hills (fish-hook) and the red line from Seminary Ridge
const J3B = { j0: [1140, 770], j1: [1068, 772], j2: [1022, 846], j3: [1004, 928] }, J3R = { k0: [[900, 790], [962, 792]], k1: [[890, 860], [954, 860]], k2: [[880, 930], [944, 934]] };   // the boxes ~30 px W of the gold ridge trace
const CS = [880, 600, 2.15], CH = [985, 690, 1.85], C3 = [1005, 832, 1.72];
camera(_camH([[0, ...C0], [W_.off - 0.3, 830, 540, 2.38, "sine.inOut"], [V1 - 0.2, 842, 545, 2.5, "sine.inOut"], [TF - 0.1, 845, 545, 2.45, "sine.inOut"],
  [16.36, 850, 552, 2.38, "sine.inOut"], [V4 - 0.1, ...CS, "power2.inOut"], [W_.hills + 0.6, ...CH, "power2.inOut"], [W_.days - 0.1, CH[0] + 6, CH[1] + 4, CH[2], "sine.inOut"],
  [W_.days + 0.6, ...C3, "power2.inOut"], [END, C3[0] + 6, C3[1], C3[2] * 1.03, "sine.inOut"]]));
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque, THE ARMIES (out for the cards / stamp, back for the fight)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("1863", 0, null, false); NOW0(PQ); }   // year only until "first of July" (A10)
BW.date("1 JULY 1863", W_.july + 0.05); SFX("tick", W_.july + 0.15);
BW.legend(0, W_.k27 - 0.25, [{ name: "Union", color: "#2c57b7" }, { name: "Confederates", color: "#bc2528" }]);   // = hook-a (names only)
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// back between the ON FOOT stamp and the 7,000 card: "cavalry on foot" (both said by then); "infantry division" fills ON its words (B2)
BW.legend(W_.div - 0.5, W_.k7 - 0.25, [{ name: "Union", sub: "cavalry on foot", color: "#2c57b7" }, { name: "Confederates", sub: "infantry division", color: "#bc2528" }]);
{ const s2 = [...BW.O.root.querySelectorAll(".legend")].pop().querySelectorAll(".s")[1]; gsap.set(s2, { autoAlpha: 0 });
  tl.fromTo(s2, { autoAlpha: 0, x: -6 }, { autoAlpha: 1, x: 0, duration: 0.3, immediateRender: false }, W_.divw); }
BW.legend(TF + 0.4, W_.days - 0.2, [{ name: "Union", sub: "cavalry on foot", color: "#2c57b7" }, { name: "Confederates", sub: "infantry division", color: "#bc2528" }]);
BW.legend(W_.days + 0.7, END + 1, [{ name: "Union", sub: "the army on the hills", color: "#2c57b7" }, { name: "Confederates", sub: "attacking", color: "#bc2528" }]);
// cards: 2,700 / CAVALRYMEN, then 7,000 / MEN (after the stamp leaves)
const CARD = (big, l1) => `<div style="box-sizing:border-box;width:330px;min-height:130px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div class="l1" style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">${l1}</div></div>`;
const CARDAT = (big, l1, t, tl1, until, css = "right:58px;top:63px;") => { const el = scr(CARD(big, l1), css + "display:flex;justify-content:center;transform-origin:50% 30%;", t, null, { autoAlpha: 0 });
  slam(el, t, { from: 1.35, shake: false, until }); const q = el.querySelector(".l1"); gsap.set(q, { autoAlpha: 0 });
  tl.fromTo(q, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, tl1); return el; };
CARDAT("2,700", "CAVALRYMEN", W_.k27 + 0.03, W_.cav, W_.foot - 0.2);
CARDAT("7,000", "MEN", W_.k7 + 0.03, W_.k7 + 0.6, TF - 0.15);
// "fought on foot": the stamp (the narrator's words) over the blue line
wstampL("ON FOOT", 905, 700, W_.foot, W_.div - 0.3, null, 40);
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-2 fire: BLUE CARBINE VOLLEY (the whole front), the head hit; rings down the column; RED VOLLEY from the head
// ---------------------------------------------------------------------------------------------------------------------------------
VFRONT(Object.values(BLUE), HEAD, V1, { seed: 281, shake: ["h0"], span: 0.3 });   // ripple <= ~0.4 s: the pause ends 17.50
BW.hit("h0", V1 + 0.3, { from: BLUE.b2, at: HEAD, loss: 0.1, marks: 2, until: TF + 1 });
COL.forEach((id, i) => RING(id, W_.div + 0.06 + 0.12 * i, 0.7));
VFRONT([HEAD], BLUE.b2, V2, { seed: 77, shake: ["b2"] });
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-3: white flash; the red boxes deploy into a line one by one; BLUE VOLLEY; the infantry comes up; RED VOLLEY
// ---------------------------------------------------------------------------------------------------------------------------------
// (A8: no full-frame flash here any more: the flash-forward reads from the words + the plaque; the whoosh stays)
SFX("whoosh", TF - 0.15);
const DEP = ["h1", "h2", "h3", "h4", "h5"];
march("h0", [HEAD, RL.h0], W_.two + 0.1, 0.8, { ...DUST, dustOp: 0.3 });
DEP.forEach((id, i) => { const t0 = W_.two + 0.35 + 0.45 * i, s = SLOT0[COL.indexOf(id)], e = RL[id];
  march(id, [s, [(s[0] + e[0]) / 2 + (e[1] < s[1] ? -6 : 6), (s[1] + e[1]) / 2], e], t0, 1.4, DUST); });
const RLPOS = ["h3", "h1", "h0", "h2", "h4"].map((id) => RL[id]);
// (the 25.8 s blue volley is dropped: it sat on "until the" (B1))
Object.entries(IU).forEach(([id, r], i) => { UNITF(id, "allies", r[0], "infantry", { ech: "XX", t: W_.inf + 0.05 + 0.15 * i, fade: 0.3 });
  march(id, r, W_.inf + 0.25 + 0.15 * i, 2.0, DUST); });
VFRONT(["h3", "h1", "h0", "h2"].map((id) => RL[id]), BLUE.b1, V4, { seed: 418, shake: ["b1", "b2"], span: 0.32 });
// "the hills south of Gettysburg": gold ring on Cemetery Hill, two blue boxes on it; "stayed in Union hands": blue hatching on the hill
{ const C = [1097, 753], c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", C[0]); c.setAttribute("cy", C[1]); c.setAttribute("r", 30);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 3.5, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 6px rgba(255,212,90,.9))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 1 }, duration: 0.25 }, W_.hills); tl.fromTo(c, { attr: { r: 30 } }, { attr: { r: 52 }, duration: 0.6, ease: "sine.out", immediateRender: false }, W_.hills);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.5 }, W_.hills + 1.2); SFX("hit", W_.hills + 0.05); }
UNITF("ch0", "allies", [1076, 744], "infantry", { ech: "XX", t: W_.hills + 0.5, until: W_.days + 0.1 });
UNITF("ch1", "allies", [1132, 760], "infantry", { ech: "XX", t: W_.hills + 0.7, until: W_.days + 0.1 });
// full r1 (critic B #8): the carved CEMETERY HILL label on "the hills south of Gettysburg" (the [MAP] note asks for it; the hill is the payoff)
PLACE_LABEL("Cemetery Hill", [1097, 753], W_.hills + 0.1, { dx: 0, dy: 104, size: 32, until: W_.days - 0.15 });
HATCH([[[1040, 742], [1068, 712], [1112, 706], [1150, 722], [1172, 760], [1150, 796], [1102, 806], [1058, 792]]], "allies", W_.hands);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Two days later": the 1 July boxes leave; plaque 3 JULY 1863; the army on the hills + the red line from Seminary Ridge; BLUE VOLLEY;
//   "won the battle from those hills": the ridge traced in gold, the red line routs
// ---------------------------------------------------------------------------------------------------------------------------------
hideU([...COL, ...Object.keys(BLUE), "n0", ...Object.keys(IU)], W_.days - 0.05);
BW.date("3 JULY 1863", W_.days + 0.1); SFX("tick", W_.days + 0.2);
Object.entries(J3B).forEach(([id, p], i) => UNITF(id, "allies", p, "infantry", { ech: "XX", t: W_.days + 0.2 + 0.08 * i, fade: 0.35 }));
Object.entries(J3R).forEach(([id, r], i) => { UNITF(id, "british", r[0], "infantry", { ech: "XX", t: W_.days + 0.25 + 0.08 * i, fade: 0.3 });
  march(id, r, W_.days + 0.3 + 0.05 * i, V5 - 0.35 - (W_.days + 0.3 + 0.05 * i), DUST); });
VFRONT([J3B.j1, J3B.j2, J3B.j3], J3R.k1[1], V5, { seed: 524, shake: ["k0", "k1", "k2"], span: 0.22 });
Object.entries(J3R).forEach(([id, r], i) => BW.hit(id, V5 + 0.1 + 0.05 * i, { from: J3B["j" + (i + 1)], at: r[1], loss: 0.1, marks: 2 }));
goldTrace([[1232, 850], [1214, 806], [1192, 778], [1160, 752], [1118, 742], [1080, 752], [1058, 790], [1044, 840], [1028, 888], [1021, 960], [1020, 1040], [1022, 1100]], W_.won - 0.6, END + 1, 2.0);
// full r1: the charge reaches the hills on "won the battle", the volley in the pause after "hills." breaks it (rout on the volley)
Object.keys(J3R).forEach((id, i) => BW.rout(id, V5 + 0.22 + 0.08 * i, { dir: [-1, 0.06 * (i - 1)], n: 4, seed: 60 + i }));
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (~2.5 .. 1.7); wind north-west
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.2, wind: [-24, -26] }) });
}
