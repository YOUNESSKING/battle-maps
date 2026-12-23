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
// S2 (k-2), Kings Mountain (Battle 30). Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day).
// Build (from kingsmountain/): python3 kit/build_scene.py s2 kmridge k-2 k-2 --borrow
// Map `kmridge` (z16, 1.95 m / map px). The crest runs SW (1328,873) -> NE (1557,739), ~265 map px (kit/PLACES.md). Units stand ON the crest / slopes;
//   the riflemen's stations are in the painted woods on the slopes (they fought from tree to tree): the boxes lie over the trees, never under them.
// FACTS (research/FACT_NOTES_part1.md, the columns): right column round the SW end along the SE side (Campbell, Sevier, McDowell, Winston), left column
//   along the NW side (Shelby, Williams/Lacey, Cleveland), Chronicle/Hambright at the NE end. Campbell's men = Virginia; Winston = North Carolina;
//   Shelby's = beyond the mountains. The Loyalists charged downhill with the bayonet "again and again".
// Voice (word_times.json, scene s = film s - 20.97): "They were hunted by about nine hundred riflemen:" 0.03-2.45 ("about" 0.76) | "Patriot militia from
//   Virginia," 2.96-4.79 ("Virginia" 4.10) | "the Carolinas," 5.05 | "and the settlements beyond the mountains." 5.94-7.81 ("beyond" 6.56) | "At about three
//   in the afternoon," 8.38 | "the riflemen surrounded the ridge," 10.29 ("surrounded" 10.94) | "and climbed it from every side." 12.46-13.95 | pause
//   (VOLLEY 1) | "The Loyalists charged downhill with the bayonet," 14.70-17.42 ("charged" 15.42, "downhill" 15.88) | "again and again." 17.83-18.80 |
//   pause (VOLLEY 2) | "Each time, the riflemen gave ground," 19.55 ("gave" 21.06, "ground" 21.34) | "then came back," 21.84 ("back" 22.34) | "from tree
//   to tree." 22.70-23.80 | silence to 24.56 (VOLLEY 3).
// Beats: frame 0 = three red boxes on the crest, the count and places of s1 and the dive; they open out along the crest into seven (0.3-1.15 s); 8 blue boxes already ride in from the west ("They were hunted": back at the beginning; blue never leaves the screen at the join); the origin tags on their words; the two columns
//   ride round the ridge; the ring CLOSES on "surrounded"; the climb lands on "climbed" / "every"; VOLLEY 1. CHARGE 1 (three SW boxes): a clear push 52 map px
//   (~165 screen px) down the SE slope, moving on "charged", down by "downhill", held, then back up; the riflemen below give ground in front of it and follow it
//   back. CHARGE 2 (four NE boxes) down the NW slope on "again and again", VOLLEY 2 into it, back up. "gave ground": every blue box steps back; "came back":
//   all return, landing on "back"; bounds from tree to tree; VOLLEY 3. (The test's charges were 0.7 s long and 30 map px.)
{
const P = "k-2";
const _p = [at(P, "about nine hundred riflemen"), at(P, "Patriot militia"), at(P, "At about three"), at(P, "the riflemen surrounded"), at(P, "and climbed it"),
  at(P, "from every side"), at(P, "The Loyalists charged"), at(P, "again and again"), at(P, "Each time"), at(P, "gave ground"), at(P, "then came back"),
  at(P, "from tree to tree")];   // (the phrases, checked to exist)
const W_ = { about: 0.76, patriot: 2.96, virginia: 4.10, carolinas: 5.16, beyond: 6.56, three: 8.38, surr: 10.94, climbed: 12.56, every: 13.36, loyal: 14.70, charged: 15.42,
  downhill: 15.88, again1: 17.83, again2: 18.44, each: 19.55, gave: 21.06, ground: 21.34, then: 21.84, back: 22.34, tree: 22.70, tree2: 23.26 };   // measured onsets (scene s)
const V1 = 13.97, V2 = 18.83, V3 = 23.83;   // the voice pauses
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const KEYS = [[0, 1366, 804, 2.45], [W_.patriot, 1358, 808, 2.4, "sine.inOut"], [W_.three - 0.3, 1420, 808, 2.45, "sine.inOut"], [W_.surr, 1442, 808, 2.75, "sine.inOut"], [V1 - 0.2, 1442, 806, 3.0, "sine.inOut"],
  [W_.downhill, 1420, 832, 3.2, "sine.inOut"], [16.9, 1424, 822, 3.15, "sine.inOut"], [W_.again2, 1452, 786, 3.15, "sine.inOut"], [20.3, 1444, 802, 3.05, "sine.inOut"],
  [W_.ground, 1442, 806, 2.95, "sine.inOut"], [V3 - 0.2, 1442, 806, 3.2, "sine.inOut"], [END, 1446, 804, 3.24, "sine.inOut"]];
CAM_KEYS = KEYS;   // CAM_AT (VFRONT) reads the path before camera() at the end (after the volleys fill _VT)
// the ridge geometry (kmridge map px): axis A -> B, unit vector AX, the NW normal NN; RP(u, d) = fraction u along the crest, d px off it (d > 0 = NW)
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
// a paper tag beside a unit box (the desk's slip: Cinzel on paper, phone size; screen px, it travels with the box), full on its spoken word
const TAG = (id, text, dx, dy, t, until) => { const d = document.createElement("div");
  d.style.cssText = `position:absolute;left:calc(50% + ${dx}px);top:${dy}px;transform:translate(-50%,0);padding:11px 20px 8px;background:linear-gradient(175deg,#f3e9d2,#e2d3b2);box-shadow:0 8px 18px rgba(0,0,0,.6),inset 0 0 20px rgba(120,90,40,.25);font:700 40px/1 Cinzel,serif;letter-spacing:3px;color:#1c140e;white-space:nowrap`;
  d.textContent = text; B.units[id].el.firstElementChild.appendChild(d); gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 0.1 }, t - 0.07); tl.to(d, { autoAlpha: 0, duration: 0.2 }, until); B.units[id].el.style.zIndex = 30; };
BW.dateNow("7 OCTOBER 1780");
BW.time(W_.three - 0.55, { hands: "15:00", header: "7 OCTOBER 1780" }); SFX("tick", W_.three);
BW.legend(W_.patriot, END + 1, [{ name: "Patriot militia", sub: "about 900 riflemen", color: "#2c57b7" }, { name: "Loyalist militia", sub: "about 1,000 on the ridge", color: "#bc2528" }]);
// the Loyalists: 7 red boxes along the crest from frame 0
const RU = [0.02, 0.18, 0.34, 0.5, 0.66, 0.82, 0.98], RED = RU.map((_, i) => "r" + i), RC = RU.map((u) => RP(u, 0));
// three boxes first, as in the dive and s1: each opens out into its companies, so the viewer sees 3 become 7
const R3 = [0, 0, 1, 1, 1, 2, 2].map((k) => RP([0.02, 0.5, 0.98][k], 0));
RED.forEach((id, i) => { UNIT(id, "british", R3[i], "infantry", { ech: "" }); if (i % 3) B.move(id, 0.3, 0.85, ...RC[i], "power2.inOut"); });
// the Patriots: 8 blue boxes. Stations: [fraction along the crest, side (+1 NW / -1 SE / 0 = the NE end, on the axis)]
const BS = { cam: [0.08, -1], sev: [0.36, -1], mcd: [0.64, -1], win: [0.92, -1], she: [0.08, 1], wil: [0.36, 1], cle: [0.64, 1], chr: [1, 0] };
const BLUE = Object.keys(BS);
const ST = (id, d) => { const [u, sd] = BS[id]; return sd ? RP(u, sd * d) : RP(1 + (d + 1) / LEN_AB, 0); };   // the station d px off the crest
const RING = 66, CLIMB = 38, BACK = 100, STEP = 82, NEAR1 = 46, TREE = 34;
// the two columns' roads round the ridge
const LR = [[860, 792], [980, 800], [1090, 822], [1180, 870], [1246, 921], [1304, 965], RP(0, -95), RP(0.36, -95), RP(0.64, -95), RP(0.92, -95)];
const LL = [[860, 738], [980, 748], [1090, 760], [1180, 772], RP(0, 95), RP(0.36, 95), RP(0.64, 95), RP(1, 95), [1586, 649], [1639, 691]];
const S0 = { win: 300, mcd: 245, sev: 190, cam: 135, chr: 300, cle: 245, wil: 190, she: 135 };   // start arc lengths (the farthest-going box leads)
const NEAR = (L, p) => { let best = 0, bd = 1e9, acc = 0;
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const q = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (d * d))), x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, e = Math.hypot(p[0] - x, p[1] - y);
    if (e < bd) { bd = e; best = acc + d * q; } acc += d; }
  return best; };
const ROUTE = {}, Q = { trail: false, dust: false };
BLUE.forEach((id, i) => { const L = BS[id][1] < 0 ? LR : LL, end = ST(id, RING), s1 = id === "chr" ? LLEN(LL) : NEAR(L, end);
  ROUTE[id] = [...SLICE(L, S0[id], s1), end];
  UNIT(id, "allies", ROUTE[id][0], "infantry", { ech: "" }); });   // on screen from frame 0, riding
TAG("cam", "VIRGINIA", -170, 44, W_.virginia, 7.9); TAG("win", "THE CAROLINAS", 215, 50, W_.carolinas, 7.9); TAG("she", "BEYOND THE MOUNTAINS", -120, -100, W_.beyond, 8.0);
const T_RIDE = 0.02;
BLUE.forEach((id) => march(id, ROUTE[id], T_RIDE, W_.surr - T_RIDE, { n: 60, dust: false }));
// the climb: the SE side lands on "climbed", the NW side and the NE end on "every"
const SE = ["cam", "sev", "mcd", "win"], NW = ["she", "wil", "cle", "chr"];
const GO = (ids, d0, d1, t0, t1, st = 0.03) => ids.forEach((id, i) => march(id, [ST(id, d0), ST(id, d1)], t0 + st * i, t1 - t0 - st * i, Q));
GO(SE, RING, CLIMB, W_.climbed - 0.9, W_.climbed); GO(NW, RING, CLIMB, W_.every - 0.9, W_.every);
const AT = (ids, d) => ids.map((id) => ST(id, d));
VFRONT(AT(SE, CLIMB), RP(0.5, 0), V1, { seed: 21, shake: RED, span: 0.26 });
VFRONT(AT(["she", "wil", "cle"], CLIMB), RP(0.4, 0), V1 + 0.06, { seed: 22, shake: RED, span: 0.26 });
VFRONT([ST("chr", CLIMB)], RC[6], V1 + 0.1, { seed: 23, span: 0.2, wide: 14 });
VFRONT(RC.slice(0, 4), RP(0.3, -CLIMB), V1 + 0.3, { seed: 24, shake: SE, span: 0.2 });
// the bayonet charges: red boxes from the crest to d (signed), and back; the riflemen in front give ground and follow
const RUSH = (ids, d, t0, t1) => ids.forEach((i, k) => march(RED[i], [RC[i], RP(RU[i], d)], t0 + 0.05 * k, t1 - t0 - 0.05 * k, { dust: false }));
const HOME = (ids, d, t0, t1) => ids.forEach((i, k) => march(RED[i], [RP(RU[i], d), RC[i]], t0 + 0.04 * k, t1 - t0 - 0.04 * k, Q));
const D1 = -54, D2 = 54;
RUSH([0, 1, 2], D1, W_.loyal + 0.02, W_.downhill + 0.1); GO(["cam", "sev"], CLIMB, BACK, W_.loyal + 0.25, W_.downhill + 0.3); GO(["mcd"], CLIMB, RING, W_.loyal + 0.4, W_.downhill + 0.3);
HOME([0, 1, 2], D1, 16.4, 17.35); GO(["cam", "sev"], BACK, CLIMB, 16.55, 17.6); GO(["mcd"], RING, CLIMB, 16.6, 17.5);
RUSH([3, 4, 5, 6], D2, W_.again1 - 0.48, W_.again2 + 0.06); GO(["wil"], CLIMB, RING, W_.again1 - 0.2, W_.again2 + 0.1); GO(["cle"], CLIMB, BACK, W_.again1 - 0.3, W_.again2 + 0.16);
march("chr", [ST("chr", CLIMB), RP(1.32, 0)], W_.again1 - 0.2, 0.8, Q);
VFRONT([...AT(["cam", "sev"], CLIMB), ...AT(["mcd", "win"], CLIMB)], RP(0.5, 0), V2, { seed: 31, shake: RED, span: 0.26 });
VFRONT([ST("she", CLIMB), ST("wil", RING), ST("cle", BACK)], RP(0.6, 30), V2 + 0.06, { seed: 32, shake: RED, span: 0.26 });
VFRONT([RP(1.32, 0)], RP(RU[6], D2), V2 + 0.1, { seed: 33, span: 0.2, wide: 14 });
HOME([3, 4, 5, 6], D2, V2 + 0.42, 20.1); GO(["wil"], RING, CLIMB, V2 + 0.6, 20.2); GO(["cle"], BACK, CLIMB, V2 + 0.6, 20.3); march("chr", [RP(1.32, 0), ST("chr", CLIMB)], V2 + 0.6, 0.8, Q);
// "gave ground": the whole crest pushes out, every blue box steps back, down on "ground"; "then came back": all of them return, landing on "back"
RED.forEach((id, i) => { const d = (i % 2 ? 1 : -1) * 22; B.move(id, W_.gave - 0.55, 0.75, ...RP(RU[i], d)); B.move(id, W_.then - 0.1, 0.6, ...RC[i]); });
GO(BLUE, CLIMB, STEP, W_.gave - 0.5, W_.ground, 0.01); GO(BLUE, STEP, NEAR1, W_.then - 0.1, W_.back, 0.01);
// "from tree to tree": short bounds forward, one side then the other
SE.forEach((id, i) => B.move(id, W_.tree + 0.05 + 0.06 * i, 0.35, ...ST(id, TREE)));
NW.forEach((id, i) => B.move(id, W_.tree2 + 0.06 * i, 0.35, ...ST(id, TREE)));
VFRONT(AT(SE, TREE), RP(0.5, 0), V3, { seed: 41, shake: RED, span: 0.26 });
VFRONT(AT(["she", "wil", "cle"], TREE), RP(0.4, 0), V3 + 0.06, { seed: 42, shake: RED, span: 0.26 });
VFRONT([ST("chr", TREE)], RC[6], V3 + 0.1, { seed: 43, span: 0.2, wide: 14 });
VFRONT(RC.slice(3, 7), RP(0.6, CLIMB), V3 + 0.28, { seed: 44, shake: NW, span: 0.2 });
BW.gl({ mpu: 2, volley: BW.smoke("musket.day", { K: 1 / 3.1, wind: [38, -18] }) });
camera(_camH(KEYS));
}
