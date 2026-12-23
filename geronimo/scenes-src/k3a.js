// K3A (ch3-1, ch3-2), Battle 29 "Geronimo Was Never Caught", CHAPTER 3 THE WALK IN: August 1886, two Apache women walk into Fronteras to talk
// peace; Gatewood, Kayitah and Martine follow their trail into the mountains above the great bend of the Bavispe; some Mexican officials want no
// American surrender; ~24 Aug the two scouts climb alone to the camp under a white flag; Kayitah stays with the band, Martine comes back down:
// Geronimo would talk, and to Gatewood. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k3a border ch3-1 ch3-2 --borrow
// Map `border` (z9, 3.82 px/km). Map px (kit/PLACES.md): Fronteras 1326,918 (painted town: units >= 20 px off), the Bavispe bend 1450,948,
//   Sierra de Teras 1501,973 (LOW), Gatewood's meeting place 1469,934 (LOW). The band's camp on the heights is drawn on the Teras side (LOW).
// FACTS (FACT_NOTES_part1 D-E, FACTCHECK_A): ~19-20 Aug word of two women at Fronteras; Gatewood followed their trail; the Arispe prefect opposed
//   the mission ("some Mexican officials"); ~23-24 Aug Martine and Kayitah climbed to the camp "under a white flag" (fact-check: not "unarmed");
//   Kayitah stayed, Martine came back. Plaque AUGUST 1886 (frame 0), 24 AUGUST 1886 on "twenty-fourth of August".
// Beats (voice pauses, scene s: 0.66-1.02, 7.12-7.80, 8.31-8.74, 15.36-16.03, 18.12-18.43, 20.59-21.37 | ch3-2 21.33: 24.78-25.26, 27.61-28.28,
//   31.15-31.71, 34.20-34.70, 36.95-37.40, 40.03-end 40.81):
//   frame 0: title card CHAPTER 3 / THE WALK IN alone over Fronteras and the bend (to ~2.9 s); the red band on the Teras heights; Gatewood's small
//   blue box + two scout marks north of Fronteras; plaque AUGUST 1886; "two Apache women": two small red marks walk from the hills toward the
//   town; "Fronteras": label; "Gatewood": his banner; "Kayitah" / "Martine": tags on the two blue marks; "picked up their trail": the women walk
//   back out, the party follows (blue route, steady), the camera follows; "into the mountains": the light on the heights; "Bavispe River": the
//   carved name; "Some Mexican officials": a grey mark at the town + tag (pulses). ch3-2 "The two scouts went up first": the marks leave
//   Gatewood and climb (ink trace), a small white flag on Kayitah's mark on "white flag"; "If anyone was going to be shot": the light on the two
//   marks; "twenty-fourth of August": plaque; "they climbed to the camp": the marks reach the red boxes; "Kayitah stayed": his tag again +
//   pulse; "Martine came back down": his mark returns to Gatewood; "Geronimo would talk": GERONIMO tag on the lead red box; "to Gatewood": a
//   gold ring breathes between them, the banner pulses.
{
const P = "ch3-1", Q = "ch3-2";
const T_WOMEN = at(P, "two Apache women"), T_FRON = at(P, "Fronteras"), T_GW = at(P, "Gatewood, Kayitah"), T_KAY = at(P, "Kayitah and Martine"),
  T_MAR = at(P, "Martine picked up"), T_TRAIL = at(P, "picked up their trail"), T_MTN = at(P, "into the mountains"), T_BAV = at(P, "Bavispe River"),
  T_OFF = at(P, "Some Mexican officials"), T_NONE = at(P, "no American surrender");
const T_UP = at(Q, "The two scouts went up first"), T_FLAG = at(Q, "under a white flag"), T_SHOT = at(Q, "If anyone was going to be shot"),
  T_24 = at(Q, "twenty-fourth of August"), T_CLIMB = at(Q, "they climbed to the camp"), T_STAY = at(Q, "Kayitah stayed"), T_DOWN = at(Q, "Martine came back down"),
  T_TALK = at(Q, "Geronimo would talk"), T_TOGW = at(Q, "talk to Gatewood");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const FRON = [1326, 918];
camera([[0, 1420, 930, 1.5], [T_WOMEN, 1418, 930, 1.52], [T_FRON + 0.2, 1395, 925, 1.62, "sine.inOut"], [T_TRAIL + 0.3, 1400, 925, 1.62],
  [T_MTN + 1.4, 1450, 945, 1.6, "sine.inOut"], [T_OFF, 1440, 940, 1.58], [T_UP + 0.4, 1470, 960, 1.85, "sine.inOut"], [T_CLIMB + 0.8, 1478, 965, 1.95, "sine.inOut"],
  [END, 1475, 960, 2.0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => { const s0 = +gsap.getProperty(el, "scale") || 1; return tl.fromTo(el, { scale: s0 }, { scale: s0 * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t); };
const BLK = (id) => B.units[id].el.querySelector(".blk");
const SMALL = (id, k = 0.74) => gsap.set(BLK(id), { scale: k });
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const MARK = (p, t, col = "#bc2528", tag = null, r = 7, tagSide = "r") => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div class="dot" style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div>
  ${tag ? `<div class="tg" style="position:absolute;${tagSide === "l" ? "right:14px" : "left:14px"};top:-34px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.12em;color:#f4eedd;background:rgba(27,25,20,.88);padding:2px 9px;border-left:3px solid ${col}">${tag}</div>` : ""}</div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); if (t <= 0) gsap.set(el, { autoAlpha: 1 }); else tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); return el; };
const TAGAT = (el, t, until) => { const g = el.querySelector(".tg"); gsap.set(g, { autoAlpha: 0 }); tl.fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); tl.to(g, { autoAlpha: 0, duration: 0.4 }, until); };
const MOVE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "none" }, t + (k - 1) * dur / (pts.length - 1)); };
const ROUTE_T = (pts, t, dur, until, col = "#2c57b7", w = 3.6) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
const RINGP = (p, t, r0 = 12, r1 = 30) => { const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); c.setAttribute("r", r0);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2.2, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(255,212,90,.8))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.9 }, duration: 0.35 }, t); tl.fromTo(c, { attr: { r: r0 } }, { attr: { r: r1 }, duration: 1.4, ease: "sine.out", immediateRender: false }, t);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.8 }, t + 1.2); return c; };
const DUST = { trail: false, dustSize: 16, dustOp: 0.3 };
// ---------------------------------------------------------------------------------------------------------------------------------
// the chapter title card, alone over the map to ~2.9 s
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(40,33,26);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE WALK IN</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: 3.9 });
BW.dateNow("AUG. 1886");
BW.date("24 AUGUST 1886", T_24 + 0.3); SFX("tick", T_24 + 0.4);
const A2 = [{ name: "US Army", sub: "Gatewood + two scouts", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band", color: "#bc2528" }];
BW.legend(4.2, END + 1, A2);
// frame 0: the band on the heights above the bend (small mounted boxes + family marks); Gatewood's party north of Fronteras
const CAMP = { r1: [1505, 1000], r2: [1570, 1012], r3: [1530, 1062] };
Object.entries(CAMP).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "" }); SMALL(id); });
const FAM = [[1548, 1046], [1582, 1052], [1470, 1036]].map((p) => MARK(p, 0, "#bc2528", null, 6));
const GW0 = [1372, 848];
UNIT("gw", "allies", GW0, "cavalry", { ech: "" }); SMALL("gw");
const KY = MARK([1330, 852], 0, "#2c57b7", "KAYITAH", 7, "l"); TAGAT(KY, T_KAY + 0.02, T_KAY + 3.2);
const MT = MARK([1408, 884], 0, "#2c57b7", "MARTINE"); TAGAT(MT, T_MAR + 0.02, T_MAR + 3.2);
// "two Apache women had walked into the Mexican town of Fronteras": two small red marks walk from the hills toward the town (stop off the town)
const W1 = MARK([1430, 975], T_WOMEN + 0.05, "#bc2528", null, 6), W2 = MARK([1452, 986], T_WOMEN + 0.12, "#bc2528", null, 6);
MOVE(W1, [null, [1395, 955], [1356, 940]], T_WOMEN + 0.3, 2.2); MOVE(W2, [null, [1418, 968], [1378, 952]], T_WOMEN + 0.35, 2.2);
PLACE_LABEL("Fronteras", [FRON[0] - 4, FRON[1] - 26], T_FRON + 0.05, { size: 28 });
// "Gatewood, Kayitah and Martine": the banner, then the tags (above)
BANNER("gatewood", "Charles Gatewood", "us", "gw", T_GW + 0.05, { side: "ne" });
SFX("hit", T_GW + 0.1);
// "picked up their trail and followed it into the mountains above a great bend of the Bavispe River": the women walk back out to the hills;
// the party follows the trail (blue route, steady speed) and halts by the river below the camp
MOVE(W1, [null, [1400, 960], [1460, 985], [1490, 1018]], T_TRAIL - 0.4, 3.0); MOVE(W2, [null, [1420, 972], [1478, 996], [1515, 1030]], T_TRAIL - 0.35, 3.0);
tl.to([W1, W2], { autoAlpha: 0, duration: 0.6 }, T_TRAIL + 2.7);
const GR = [GW0, [1395, 880], [1410, 912], [1432, 926], [1450, 926]];
ROUTE_T(GR, T_TRAIL + 0.1, 3.6, T_OFF + 2.0);
march("gw", GR, T_TRAIL + 0.1, 3.6, DUST);
MOVE(KY, [null, [1352, 872], [1385, 900], [1405, 922], [1418, 936]], T_TRAIL + 0.25, 3.6);
MOVE(MT, [null, [1422, 890], [1440, 884], [1462, 900], [1478, 908]], T_TRAIL + 0.35, 3.6);
focus([1530, 1025], 95, T_MTN + 0.2, T_OFF - 0.2);
RIVER("bavispe_b", "Bavispe", T_BAV + 0.05, { near: [1430, 965], side: "below", size: 34 });
// "Some Mexican officials in the area wanted no American surrender at all": a grey mark at the town + tag; it pulses
const MXO = MARK([1300, 958], T_OFF + 0.05, "#8d8a82", "MEXICAN OFFICIALS", 8, "l");
TAGAT(MXO, T_OFF + 0.15, T_OFF + 3.5);
PULSE(MXO.querySelector(".dot"), T_NONE + 0.1, 1.35);
tl.to(MXO, { autoAlpha: 0, duration: 0.6 }, T_UP + 0.6);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch3-2 "The two scouts went up first, alone": the two marks leave Gatewood and climb to the camp (ink trace up); "under a white flag": a small
// white flag on Kayitah's mark
const KUP = [[1418, 936], [1448, 956], [1470, 976], [1484, 996]], MUP = [[1478, 908], [1500, 930], [1508, 952], [1520, 976]];
inkTrace([[1430, 930], [1460, 950], [1480, 972], [1496, 990]], T_UP + 0.1, T_CLIMB + 1.0, 2.2);
MOVE(KY, KUP, T_UP + 0.2, (T_CLIMB + 0.4) - (T_UP + 0.2));
MOVE(MT, MUP, T_UP + 0.25, (T_CLIMB + 0.4) - (T_UP + 0.25));
{ const f = document.createElement("div"); f.style.cssText = "position:absolute;left:0;top:-34px;width:0;height:0";
  f.innerHTML = `<svg width="26" height="34" viewBox="0 0 26 34" style="position:absolute;left:-2px;top:0;overflow:visible;filter:drop-shadow(1px 1.5px 1px rgba(0,0,0,.6))"><line x1="2" y1="0" x2="2" y2="30" stroke="#4a3826" stroke-width="2"/><path d="M3 1 L22 4 L20 9 L23 13 L3 13 Z" fill="#f7f3ea" stroke="#9a9182" stroke-width=".8"/></svg>`;
  KY.firstElementChild.appendChild(f); gsap.set(f, { autoAlpha: 0 }); tl.fromTo(f, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.35, immediateRender: false }, T_FLAG + 0.1);
  tl.to(f, { autoAlpha: 0, duration: 0.5 }, T_STAY + 0.2); }
// "If anyone was going to be shot, it would be them": the light on the two marks as they climb
focus([1470, 960], 70, T_SHOT + 0.1, T_CLIMB + 0.3);
// "they climbed to the camp": they reach the red boxes; the light on the camp
focus([1515, 1005], 85, T_CLIMB + 0.5, T_DOWN + 0.2);
// "Kayitah stayed with the band, his own people": his tag again + pulse
TAGAT(KY, T_STAY + 0.05, T_STAY + 2.8); PULSE(KY.querySelector(".dot"), T_STAY + 0.2, 1.4);
// "Martine came back down with a message": his mark returns to Gatewood (tag on)
TAGAT(MT, T_DOWN + 0.05, T_DOWN + 2.8);
MOVE(MT, [MUP[3], [1505, 950], [1485, 925], [1470, 915]], T_DOWN + 0.2, 2.2);
// "Geronimo would talk": GERONIMO tag on the lead red box; "and he would talk to Gatewood": a gold ring between them, the box and banner pulse
{ const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:22px;top:-40px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f4eedd;background:#bc2528;padding:2px 9px">GERONIMO</div></div>`, CAMP.r2[0], CAMP.r2[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TALK + 0.05); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_TALK + 3.4); }
PULSE(BLK("r2"), T_TALK + 0.2, 1.25);
PULSE(BLK("gw"), T_TOGW + 0.3, 1.25);
RINGP([1470, 934], T_TOGW + 0.3, 12, 34);
focus([1490, 960], 90, T_TOGW + 0.2, END + 1);
if (GD.var.audit) LABEL_AUDIT([3, 6, 9, 12, 15, 18, 22, 26, 30, 34, 38], { show: true });
}
