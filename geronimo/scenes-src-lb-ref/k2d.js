// ---- LBH COMMON (same block in k1b..k2c): flash-sync volley wrapper + camera holds (Hancock m2a pattern), the village lodges, VFRONT ----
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
// VFRONT: one volley along the whole front of `boxes` (map px) toward `foe`, every carbine square to the front (no converging jets)
const VFRONT = (boxes, foe, t0, s, o = {}) => { const m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// the village (Custer #23 end.js): lodge marks along the WEST bank, village south 1686,1234 .. north 1335,638
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_SVG = `<svg width="15" height="17" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`;
const VILLAGE = () => LODGES.map(([x, y]) => { const el = GG.pin(LODGE_SVG, x, y, {}); gsap.set(el, { autoAlpha: 1 }); return el; });
const ARMIES = [{ name: "7th Cavalry", sub: "Custer's regiment", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }];
const RENO_HILL = [1766, 1050];
// ---- end LBH COMMON ----
// K2D (ch2-7), Battle 27 "After the Little Bighorn", CHAPTER 2 end: 52 wounded carried on litters fifteen miles down the valley to the mouth of the
// Little Bighorn, where the supply steamer Far West waited, her deck laid with fresh-cut grass; with them went the news.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k2d lbwide ch2-7 ch2-7 --borrow
// Map `lbwide` (z11, 18.6 px/km): Reno Hill 1256,560; Last Stand Hill 1183,457; the LBH mouth on the Bighorn 977,106 (the Bighorn runs N off the
//   top edge); fifteen miles ~ 24 km ~ 450 map px (Reno Hill -> the mouth along the valley ~ 560 px: the litters start at the battlefield).
// FACTS (FACT_NOTES B/C): 52 wounded (spoken), carried on mule / hand litters down the valley to the Far West at the mouth of the Little Bighorn
//   (night 29-30 June; no day spoken here: the plaque says JUNE 1876); the deck laid with fresh-cut grass (spoken). Steamer = a small drawn boat
//   mark (scene SVG, no kit code) + label FAR WEST on its word.
// Voice pauses (scene s): 4.30-4.51, 6.32-6.73, 9.73-10.39, 13.75-14.27, 14.84-15.23, 16.17-16.73, 19.16-end 20.69.
// Beats: frame 0 the battlefield end of the valley, four blue escort boxes with the litters (small marks) set off north; "Fifty-two wounded":
//   card 52 WOUNDED; "fifteen miles down the valley": ink trace of the route + label 15 MILES; "the mouth of the Little Bighorn": the carved
//   river name; "Far West": the boat mark at the confluence + label FAR WEST; "fresh-cut grass": the boat glows green-gold (focus), the litters
//   arrive; "with them went the news": the boat pulls away north down the Bighorn and leaves the top edge; "no idea": the camera eases back.
{
const P = "ch2-7";
const T_52 = at(P, "Fifty-two wounded"), T_15 = at(P, "fifteen miles"), T_MOUTH = at(P, "the mouth of the Little Bighorn"), T_FW = at(P, "the Far West"),
  T_GRASS = at(P, "fresh-cut grass"), T_NEWS = at(P, "went the news"), T_IDEA = at(P, "still had no idea");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
camera([[0, 1180, 560, 1.15], [T_52 + 0.5, 1160, 540, 1.1, "sine.inOut"], [T_15 + 1.8, 1100, 540, 1.0, "power2.inOut"], [T_FW + 1.0, 1040, 470, 1.18, "sine.inOut"],
  [T_NEWS, 1030, 460, 1.2], [T_IDEA + 0.6, 1080, 540, 1.0, "sine.inOut"], [END, 1080, 540, 1.0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("JUNE 1876");
BW.legend(0.4, END + 1, [{ name: "US Army", sub: "the wounded and their escort", color: "#2c57b7" }]);
// the litters: small marks with four escort boxes, north down the valley (W bank) to the mouth
const ROUTE = [[1250, 580], [1218, 520], [1196, 440], [1160, 350], [1110, 260], [1050, 180], [1000, 130]];
const ESC = ["e1", "e2", "e3", "e4"];
ESC.forEach((id, k) => { const p0 = [ROUTE[0][0] + k * 22, ROUTE[0][1] + k * 54];
  UNIT(id, "allies", p0, "infantry", { ech: "", t: 0.1 + k * 0.1 });
  march(id, [p0, ...ROUTE.slice(1, ROUTE.length - k).map((p, j) => [p[0] + k * 6, p[1] + k * 12])], 0.5 + k * 0.6, T_GRASS - 0.8 - k * 0.3, { trail: false, dustSize: 20, dustOp: 0.4, n: 40 }); });
const DOT = `<div style="width:8px;height:5px;border-radius:2px;background:#e9dfc6;border:1.2px solid #2c57b7;box-shadow:0 1px 2px rgba(0,0,0,.6)"></div>`;
for (let k = 0; k < 8; k++) { const el = GG.pin(DOT, ROUTE[0][0] - 14 + (k % 2) * 10, ROUTE[0][1] + 20 + k * 14, {}); gsap.set(el, { autoAlpha: 1 });
  ROUTE.slice(1).forEach((p, j) => tl.to(el, { left: p[0] - 12 + (k % 2) * 10 + "px", top: p[1] + 16 + k * 9 + "px", duration: (T_GRASS - 1.2) / 6, ease: "none" }, 0.6 + k * 0.2 + j * (T_GRASS - 1.2) / 6));
  tl.to(el, { autoAlpha: 0, duration: 0.6 }, T_NEWS - 0.2); }
// "Fifty-two wounded men": the card
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">52 WOUNDED</div>`, "", 160, T_52 + 0.05, T_15 + 1.6);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// "fifteen miles down the valley": the route traced + the distance
inkTrace(ROUTE, T_15 + 0.05, T_15 + 1.6, 2.6).setAttribute("stroke", "#efe3c8");
PLACE_LABEL("15 miles", [1180, 330], T_15 + 0.4, { dx: 130, dy: 0, size: 44 });
// "to the mouth of the Little Bighorn": the carved name
RIVER("little_bighorn_w", "Little Bighorn", T_MOUTH + 0.05, { near: [1130, 300], side: "right", size: 40 });
// "a supply steamer called the Far West": the boat mark at the confluence (hull, cabin, two stacks, stern wheel) + label
const BOAT = GG.pin(`<svg width="46" height="26" viewBox="-23 -16 46 26" style="display:block;overflow:visible;filter:drop-shadow(0 2px 2px rgba(0,0,0,.55))">
  <path d="M-21 2 L19 2 L15 8 L-19 8 Z" fill="#efe6cf" stroke="#2a2014" stroke-width="1.2"/><rect x="-14" y="-4" width="24" height="6" fill="#efe6cf" stroke="#2a2014" stroke-width="1"/>
  <rect x="-9" y="-15" width="3" height="11" fill="#2a2014"/><rect x="-3" y="-15" width="3" height="11" fill="#2a2014"/><rect x="18" y="-2" width="5" height="10" rx="1" fill="#7a2f1c" stroke="#2a2014" stroke-width=".8"/></svg>`,
  984, 96, {});
gsap.set(BOAT, { autoAlpha: 0, rotation: -70 });
tl.fromTo(BOAT, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, T_FW + 0.05);
PLACE_LABEL("Far West", [984, 96], T_FW + 0.15, { dx: -120, dy: 10, size: 42 }); SFX("tick", T_FW + 0.1);
// "Her deck was laid with fresh-cut grass to make beds for them": the light on the boat; the litters come aboard
focus([990, 110], 70, T_GRASS - 0.1, T_NEWS + 0.6);
tl.fromTo(BOAT, { scale: 1 }, { scale: 1.2, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, T_GRASS + 0.6);
ESC.forEach((id, k) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_NEWS + 0.6 + k * 0.1));
// "And with them went the news": the boat pulls away north down the Bighorn and leaves the top edge
tl.to(BOAT, { top: "-60px", left: "960px", duration: END - T_NEWS - 0.6, ease: "power1.in" }, T_NEWS + 0.3);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
}
