// K3C (ch3-5, ch3-6), Battle 27 "After the Little Bighorn", CHAPTER 3: Fort Abraham Lincoln hears the news (6 July 1876); the country wants
// revenge: Congress adds cavalry and pays for posts on the Yellowstone; the great village has scattered; the government turns to signatures.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k3c plains ch3-5 ch3-6 --borrow
// Map `plains` (z7, 1.17 px/km). Map px (kit/PLACES.md): Fort Abraham Lincoln 1728,659 (W bank, S of Bismarck), Bismarck 1733,652 (painted
//   town), Last Stand Hill 1129,815, Tongue River mouth / Fort Keogh 1272,709, Black Hills ~1480,1010. The 1868 unceded hunting ground (LOW,
//   schematic): 104W .. the Bighorn summits, the North Platte .. the Yellowstone (scratch geo: lat/lon -> LYT of the plains bake).
// FACTS (FACT_NOTES 1 "Libbie Custer told" + Congress): officers went from house to house before dawn, 6 July; Libbie lost her husband, two
//   brothers-in-law (Tom, Boston), a nephew (Autie Reed) and a brother-in-law (James Calhoun) [as spoken]; Boots and Saddles: "This battle
//   wrecked the lives of twenty-six women at Fort Lincoln" (her words, as spoken). Act of 15 Aug 1876: up to 2,500 more enlisted cavalrymen;
//   money for posts on the Yellowstone (Tongue River Cantonment, later Fort Keogh: shown as boxes at the Tongue mouth, no label).
// Voice (scene s; pauses 3.08-3.51, 6.65-7.34, 8.97-9.32, 10.67-10.97, 11.57-11.93, 13.26-13.86, 18.74-19.24, 20.38-21.01, 24.70-25.47 | ch3-6
//   25.43: 27.93-28.42, 32.63-32.95, 35.81-36.06, 38.14-38.75, 41.34-41.65, 43.54-44.15, 44.76-45.11, 48.02-48.63, 50.73-51.19, 52.56-end 54.14).
// Beats: frame 0 night over Fort Abraham Lincoln: the label on its words, a gold ring on the fort, "Bismarck" across the river on its word;
//   "house to house before dawn": small lamp glints at the fort; "Early on the morning of the sixth": the light turns to morning, plaque 6 JULY
//   1876; "Custer's wife, Elizabeth" ... "Libbie": a parchment name tag at the fort; "Her husband, two of his brothers, a nephew and a
//   brother-in-law": a parchment list, each on its word; "died on that ridge": the camera pulls west, an ink line from the fort to the Little
//   Bighorn and a ring on the ridge; "this battle wrecked the lives": the parchment note (her words). ch3-6 "revenge": the camera widens;
//   "Congress": wax seal ACT OF CONGRESS; "twenty-five hundred": card + three new blue cavalry boxes at Fort Lincoln; "new posts on the
//   Yellowstone": blue boxes at the Tongue mouth, the carved name, the new cavalry rides west; "Lakota hunting ground": a light red wash;
//   "the great village ... scattered": red boxes at the Little Bighorn break apart in all directions (small arrows); "as the Army had feared":
//   the blue boxes pulse; "a quicker way to win": the camera goes to the reservation, the light on the Black Hills; "sign": a parchment sheet,
//   an ink stroke on its line.
{
const P = "ch3-5", Q = "ch3-6";
const T_FAL = at(P, "Fort Abraham Lincoln"), T_BIS = at(P, "Bismarck"), T_HOUSE = at(P, "house to house"), T_EARLY = at(P, "Early on the morning"),
  T_SIXTH = at(P, "the sixth"), T_WIFE = at(P, "Custer's wife"), T_ELIZ = at(P, "Elizabeth"), T_LIB = at(P, "Libbie"), T_HUS = at(P, "Her husband"),
  T_BRO = at(P, "two of his brothers"), T_NEP = at(P, "a nephew"), T_BIL = at(P, "a brother-in-law"), T_DIED = at(P, "had all died"),
  T_RIDGE = at(P, "that ridge"), T_YEARS = at(P, "Years later"), T_WRECK = at(P, "this battle wrecked");
const T_REV = at(Q, "The country wanted revenge"), T_CONG = at(Q, "Congress"), T_2500 = at(Q, "twenty-five hundred"), T_MONEY = at(Q, "money came through"),
  T_POSTS = at(Q, "new posts"), T_YS = at(Q, "Yellowstone"), T_HUNT = at(Q, "Lakota hunting ground"), T_VIL = at(Q, "The great village"),
  T_SCAT = at(Q, "scattered"), T_FEAR = at(Q, "exactly as the Army had feared"), T_GOV = at(Q, "the government had found"), T_QUICK = at(Q, "a quicker way"),
  T_BEAT = at(Q, "didn't need to beat"), T_SIGN = at(Q, "It only needed them"), T_SIGNW = at(Q, "to sign");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "night" });
const FAL = [1728, 659], BIS = [1733, 652], LSH = [1129, 815], BH = [1480, 1010];
// fix full r2 (critic B 6): no 7.5 s static hold at the fort: a slow push in on Fort Abraham Lincoln from frame 0 (2.25 -> 3.5)
camera([[0, 1698, 677, 2.25], [T_HOUSE + 0.4, 1707, 671, 2.95, "sine.inOut"], [T_DIED - 0.2, 1710, 669, 3.5, "sine.inOut"], [T_YEARS, 1440, 742, 1.5, "power2.inOut"], [T_REV, 1450, 745, 1.48, "sine.inOut"],
  [T_CONG + 0.6, 1480, 740, 1.32, "power2.inOut"], [T_GOV, 1440, 760, 1.32, "sine.inOut"], [T_QUICK + 1.4, 1530, 990, 1.95, "power2.inOut"], [END, 1520, 1000, 2.05, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
// territory hatch (fix full r2, critic A 5: lines 5.6/13 px at full opacity + a 14 px band so a 720p crop samples locked red; fix full r1, critic A 8; the SAME helper in c3, k3c, k4a, k4b, k4c-free, k4d, k6a, p2): the kit's HATCH_LAYER in the locked side colour
//   (#bc2528 red / #2c57b7 blue), lines wide enough to read RED (not brown) over the green map, a side-colour band inside the edge and a thin gold boundary
//   line on the edge (proper polygons only: no clipping rectangles). TERR_T(polys, side, t, { out, fin, fout }) = in at t (t <= 0: up at frame 0), out at o.out.
const TERR = (polys, side) => { const col = side === "allies" ? "#2c57b7" : "#bc2528", d = HATCH_LAYER(polys, col, 5.6, 13, 1), sv = d.querySelector("svg"), NS = "http://www.w3.org/2000/svg", E = [];
  (Array.isArray(polys[0][0]) ? polys : [polys]).forEach((pl, i) => { const pts = pl.map((q) => q.join(",")).join(" "), id = `${sv.querySelector("pattern").id}c${i}`;
    const cp = document.createElementNS(NS, "clipPath"), cq = document.createElementNS(NS, "polygon"); cp.setAttribute("id", id); cq.setAttribute("points", pts); cp.appendChild(cq); sv.querySelector("defs").appendChild(cp);
    [[col, 14, 0.95, `url(#${id})`], ["#ecc762", 2.2, 0.95, null]].forEach(([c, w, op, clip]) => { const e = document.createElementNS(NS, "polygon"); e.setAttribute("points", pts);
      Object.entries({ fill: "none", stroke: c, "stroke-linejoin": "round", opacity: op, "stroke-width": w }).forEach(([k, v]) => e.setAttribute(k, v)); if (clip) e.setAttribute("clip-path", clip);
      e.dataset.w = w; sv.appendChild(e); E.push(e); }); });
  onCam((s) => E.forEach((e) => e.setAttribute("stroke-width", (e.dataset.w / s).toFixed(3)))); return d; };
const TERR_T = (polys, side, t, o = {}) => { const d = TERR(polys, side); if (t <= 0) gsap.set(d, { autoAlpha: 1 }); else tl.to(d, { autoAlpha: 1, duration: o.fin ?? 0.5, ease: "sine.inOut" }, t);
  if (o.out != null) tl.to(d, { autoAlpha: 0, duration: o.fout ?? 0.8, ease: "sine.inOut" }, o.out); return d; };
BW.dateNow("JULY 1876");
BW.date("6 JULY 1876", T_SIXTH + 0.1); SFX("tick", T_SIXTH + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch3-5: Fort Abraham Lincoln at night; Bismarck across the river
RING(FAL, 30, T_FAL + 0.05, T_DIED);
PLACE_LABEL("Fort Abraham Lincoln", FAL, T_FAL + 0.1, { size: 26, dy: 34 });
PLACE_LABEL("Bismarck", BIS, T_BIS + 0.05, { size: 24, dy: -58 });
// "house to house before dawn": lamp glints at the fort's houses, one after another
[[-14, -6], [-4, 10], [9, -10], [16, 6], [-18, 12]].forEach(([dx, dy], i) => { const el = pinS(GG.pin(`<div style="width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#fff4c2 0%,#ffc24a 45%,rgba(255,170,40,0) 72%)"></div>`, FAL[0] + dx, FAL[1] + dy, {}));
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.25 }, T_HOUSE + 0.15 + i * 0.32); tl.to(el, { autoAlpha: 0, duration: 0.8 }, T_EARLY + 1.4 + i * 0.1); });
// fix full r2 (critic B 6): "the officers had gone from house to house": two small blue officer marks walk the fort's row, lamp to lamp
{ const OR = [[[-20, 2], [-14, -6], [-4, 10], [9, -10], [16, 6]], [[22, -2], [16, 6], [9, -10], [-4, 10], [-18, 12]]];
  OR.forEach((pts, j) => { const p0 = [FAL[0] + pts[0][0], FAL[1] + pts[0][1]];
    const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:#2c57b7;border:2px solid #f3e6c8;box-shadow:0 1px 2px rgba(0,0,0,.65)"></div></div>`, p0[0], p0[1], {}));
    gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.3 }, T_HOUSE - 0.1 + j * 0.25);
    pts.slice(1).forEach((q, k) => tl.to(el, { x: q[0] - pts[0][0], y: q[1] - pts[0][1], duration: 0.62, ease: "sine.inOut" }, T_HOUSE + 0.05 + j * 0.25 + k * 0.7));
    tl.to(el, { autoAlpha: 0, duration: 0.6 }, T_EARLY + 1.2 + j * 0.15); }); }
LIGHT("morning", T_EARLY + 0.1, 2.4);
// "Custer's wife, Elizabeth, whom everyone called Libbie": the parchment name tag at the fort
const LTAG = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:46px;top:-64px;white-space:nowrap;padding:8px 18px 10px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 10px 20px rgba(0,0,0,.5);transform:rotate(-1.5deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:22px;letter-spacing:.16em;color:#2a2014">ELIZABETH CUSTER</div>
  <div class="lb" style="font-family:Georgia,serif;font-style:italic;font-size:24px;color:#7a2f1c">&ldquo;Libbie&rdquo;</div></div></div>`, FAL[0], FAL[1], {});
pinS(LTAG); gsap.set(LTAG, { autoAlpha: 0 }); tl.fromTo(LTAG, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, immediateRender: false }, T_ELIZ + 0.02);
{ const lb = LTAG.querySelector(".lb"); gsap.set(lb, { autoAlpha: 0 }); tl.to(lb, { autoAlpha: 1, duration: 0.3 }, T_LIB + 0.05); }
tl.to(LTAG, { autoAlpha: 0, duration: 0.4 }, T_DIED);
// "Her husband, two of his brothers, a nephew and a brother-in-law": the parchment list, each on its word
const LIST = scr0(`<div style="padding:18px 40px 22px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);transform:rotate(-1deg);min-width:380px">
  ${["her husband", "two of his brothers", "a nephew", "a brother-in-law"].map((w) => `<div class="li" style="font-family:Georgia,serif;font-style:italic;font-size:42px;color:#2a2014;margin-top:4px">${w}</div>`).join("")}</div>`,
  "left:170px;top:330px;");
tl.fromTo(LIST, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, T_HUS - 0.05);
[...LIST.querySelectorAll(".li")].forEach((li, i) => { const t = [T_HUS, T_BRO, T_NEP, T_BIL][i]; gsap.set(li, { autoAlpha: 0 }); tl.fromTo(li, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.3, immediateRender: false }, t + 0.02); SFX("tick", t + 0.05); });
tl.to(LIST, { autoAlpha: 0, duration: 0.4 }, T_YEARS + 0.6);
// "had all died on that ridge": the camera pulls west; the ink line to the Little Bighorn and the ring on the ridge
inkTrace([[1718, 664], [1600, 700], [1450, 745], [1300, 790], [1140, 812]], T_DIED + 0.1, T_WRECK + 0.5, 2.6);
RING(LSH, 26, T_RIDGE + 0.2, T_REV + 0.6);
LIGHT("day", T_YEARS + 0.4, 2.0);
// "this battle wrecked the lives of twenty-six women at Fort Lincoln": the parchment note (her words)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">ELIZABETH CUSTER &middot; YEARS LATER</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;This battle wrecked the lives of twenty-six women at Fort Lincoln.&rdquo;</div></div>`,
  "left:0;right:0;top:760px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_WRECK - 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_REV + 1.4); SFX("tick", T_WRECK);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch3-6 "Within weeks Congress": the wax seal (screen, right)
{ let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const SEAL = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">1876</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:26px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 16px;border:2px solid #efe6cc">CONGRESS</div></div>`,
    "left:1380px;top:220px;");
  tl.fromTo(SEAL, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, T_CONG + 0.05);
  tl.to(SEAL, { autoAlpha: 0, duration: 0.4 }, T_2500 + 1.6); SFX("hit", T_CONG + 0.37); K.shake(T_CONG + 0.37, 3, 0.25); }
// "up to twenty-five hundred more cavalrymen": the card + three new cavalry boxes at Fort Lincoln
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:60px;letter-spacing:0.05em;color:#f7f3ea;white-space:nowrap">UP TO 2,500 MORE CAVALRYMEN</div>`, "", 860, T_2500 + 0.05, T_YS + 0.2);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
const NC = { n1: [1690, 700], n2: [1752, 712], n3: [1700, 752] };
Object.entries(NC).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "", t: T_2500 + 0.2 + i * 0.15 }));
// "money came through for new posts on the Yellowstone": the posts at the Tongue mouth; the new cavalry rides west toward them
UNIT("k1", "allies", [1252, 688], "infantry", { ech: "", t: T_POSTS + 0.05 });
UNIT("k2", "allies", [1306, 716], "supply", { ech: "", t: T_POSTS + 0.25 });
RIVER("yellowstone_p", "Yellowstone", T_YS + 0.05, { near: [1360, 650], side: "above", size: 30 });
const NC1 = { n1: [1520, 690], n2: [1580, 706], n3: [1530, 746] };
Object.keys(NC).forEach((id, i) => march(id, [NC[id], NC1[id]], T_YS + 0.2 + i * 0.1, 3.2, { trail: false, dustSize: 14, dustOp: 0.4 }));
BW.legend(T_YS + 0.4, T_QUICK + 1.0, [{ name: "US Army", sub: "new cavalry, new posts", color: "#2c57b7" }, { name: "Lakota · Cheyenne", sub: "the great village", color: "#bc2528" }]);
// "in the heart of Lakota hunting ground": a light red wash over the hunting grounds the treaty left open
// the 1868 unceded hunting grounds as a proper polygon (fix full r1, critic A 8: no clipping rectangle): north of the North Platte, east of the Bighorn
//   summits, up to the Yellowstone, west of the reservation's 104.05 W line (river courses from kit/data/river_lines.json; LOW, schematic)
const UNC_LL = [[42.85, -106.32], [42.86, -105.99], [42.84, -105.8], [42.85, -105.59], [42.83, -105.44], [42.7, -105.39], [42.64, -105.24], [42.6, -105.06], [42.48, -104.98],
  [42.39, -104.91], [42.33, -104.83], [42.25, -104.69], [42.21, -104.54], [42.13, -104.38], [42.05, -104.2], [41.99, -104.05], [47.72, -104.05], [47.52, -104.27], [47.36, -104.39],
  [47.26, -104.6], [47.1, -104.73], [46.92, -104.88], [46.85, -105.14], [46.78, -105.42], [46.63, -105.56], [46.48, -105.77], [46.34, -105.97], [46.29, -106.22], [46.27, -106.48],
  [46.26, -106.76], [46.31, -107.0], [46.32, -107.22], [46.17, -107.45], [45.75, -107.62], [45.3, -107.92], [45.0, -107.85], [44.7, -107.5], [44.38, -107.2], [44.0, -107.0],
  [43.6, -106.85], [43.2, -106.6]];
TERR_T(LLYT(UNC_LL), "british", T_HUNT + 0.05, { fin: 0.8, out: T_SCAT + 2.4, fout: 1.2 });
// "The great village had already broken up and scattered": red boxes at the Little Bighorn break apart in all directions
const RV = { v1: [1129, 770], v2: [1172, 800], v3: [1158, 852], v4: [1100, 852], v5: [1086, 800] };
const RV1 = { v1: [1150, 645], v2: [1340, 830], v3: [1250, 965], v4: [1080, 990], v5: [985, 760] };
Object.entries(RV).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_VIL + 0.1 + i * 0.08 }));
Object.keys(RV).forEach((id, i) => { march(id, [RV[id], RV1[id]], T_SCAT + 0.05 + i * 0.06, 2.4, { trail: false, dustSize: 14, dustOp: 0.4 });
  const a = RV[id], b = RV1[id]; arw({ pts: [[a[0] + (b[0] - a[0]) * 0.25, a[1] + (b[1] - a[1]) * 0.25], [a[0] + (b[0] - a[0]) * 0.8, a[1] + (b[1] - a[1]) * 0.8]], side: "rome", t: T_SCAT + 0.1 + i * 0.06, dur: 0.8, width: AW(1.0, 8) }); });
SFX("whoosh", T_SCAT + 0.1);
// "exactly as the Army had feared": the blue boxes pulse
["k1", "k2", "n1", "n2", "n3"].forEach((id, i) => PULSE(BLK(id), T_FEAR + 0.2 + i * 0.07, 1.2));
Object.keys(RV).forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_GOV + 0.4 + i * 0.08));
// "a quicker way to win than fighting": the light on the Black Hills, inside the reservation (the boxes step out: no idle units)
["k1", "k2", "n1", "n2", "n3"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_QUICK + 0.4 + i * 0.06));
focus(BH, 100, T_QUICK + 0.2, T_BEAT + 2.6);
// "It only needed them to sign": a parchment sheet; an ink stroke runs along its signature line on "sign"
const DOC = scr0(`<div style="width:360px;height:200px;padding:20px 30px;box-sizing:border-box;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);transform:rotate(1.4deg);position:relative">
  <div style="font-family:Georgia,serif;font-style:italic;font-size:34px;line-height:1.15;color:#2a2014;text-align:center">It only needed them<br>to sign.</div>
  <div style="position:absolute;left:30px;right:30px;bottom:38px;border-bottom:2px solid rgba(60,48,24,.7)"></div>
  <svg width="280" height="60" viewBox="0 0 280 60" style="position:absolute;left:30px;bottom:30px;overflow:visible"><path class="sig" d="M6 40 C30 10 44 52 66 30 S100 8 112 34 S150 50 168 22 S212 26 236 30" fill="none" stroke="#2a2014" stroke-width="3.2" stroke-linecap="round"/></svg></div>`,
  "left:1380px;top:300px;");
tl.fromTo(DOC, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, T_SIGN + 0.05);
{ const sg = DOC.querySelector(".sig"); gsap.set(sg, { attr: { "stroke-dasharray": 300, "stroke-dashoffset": 300 } });
  tl.to(sg, { attr: { "stroke-dashoffset": 0 }, duration: 0.9, ease: "sine.inOut" }, T_SIGNW + 0.05); SFX("tick", T_SIGNW + 0.1); }
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 27, 31, 35, 39, 42, 46, 50, 53], { show: true });
}
