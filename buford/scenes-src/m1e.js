// M1E (m1-8, m1-9), John Buford #28, MOVE 1 THE WARNING: the ledger, the warning that stopped on the way up, method card row 1.
// Style W borrow look (lock v2 = r22), content only. Build (from buford/): python3 kit/build_scene.py m1e manassas m1-8 m1-9 --borrow
// Map `manassas` (z13). Union BLUE ("allies", "us"), Confederates RED ("british", "gb"). No gunfire (no smoke preset).
// FACTS (FACTS_A consistency): Second Manassas losses Union ~14,500 / Confederates ~7,400 (= Longstreet #22); the note stopped with McDowell (Pope saw
//   it ~7 pm): "It had simply stopped on the way up" (NOT "Pope ignored it").
// m1-9 ("The next time Buford found Lee's army ...") is covered by an archive photo (archive_inserts.json; coordinator note): the map just stays still
//   under it (a slow drift north); the ledger and method row 1 sit fully inside m1-8.
// Voice (voice.wav silences; scene s): m1-8 "Pope lost about fourteen and a half thousand men," 0.04-2.86 ("fourteen and a half thousand" ~1.1) | "Lee
//   about seventy-four hundred." 2.98-4.71 ("seventy-four hundred" ~3.5) | "Buford's warning had been right." 5.26-6.88 | "It had simply stopped on the
//   way up." 7.38-9.17 ("stopped on the way up" ~8.0) | "Rule one:" 9.70-10.42 | "never guess what you see." 10.58-11.82 | "Count it, and send it."
//   12.21-13.19 || m1-9 (archive) 13.91-21.62.
// Beats: frame 0 = m1d's end (Lewis Ford at dusk: Buford's brigade over the ford with his banner, the red cavalry drawn back, the blue columns over
//   the Stone Bridge); the camera pulls back over the whole field, the red infantry holding it; "Pope lost": the ledger SECOND MANASSAS, rows on their
//   words (THE ARMIES out); "Buford's warning had been right": the ledger leaves, a gold ring on the Gainesville crossroads (where he counted);
//   "stopped on the way up": the note's road drawn in gold from Gainesville to Ricketts to McDowell, the note there, then a stop bar and the line
//   turns grey; "Rule one": method card THE BUFORD METHOD, row 1 COUNT, DON'T GUESS on "Count it" (alone to the end of m1-8); m1-9: still map.
{
const P8 = "m1-8", P9 = "m1-9";
const _p = [at(P8, "Pope lost"), at(P8, "fourteen and a half thousand"), at(P8, "Lee about"), at(P8, "seventy-four hundred"), at(P8, "Buford's warning had been right"),
  at(P8, "stopped on the way up"), at(P8, "Rule one"), at(P8, "never guess"), at(P8, "Count it"), at(P9, "The next time Buford found Lee's army")];
const W_ = { pope: 0.04, k145: 1.1, lee: 2.98, k74: 3.5, right: 5.26, stop: 7.38, rule: 9.70, guess: 10.58, count: 12.21, arch: 13.91 };
LIVING({ clouds: 0.06 });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, o.until); return id; };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// ---------------------------------------------------------------------------------------------------------------------------------
// light (dusk from frame 0, start value), camera, plaque
// ---------------------------------------------------------------------------------------------------------------------------------
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("dusk", 0, 0.01, 0.45);
const C0 = [1942, 778, 2.66], CW = [1730, 730, 1.9], CE = [1722, 700, 1.9];   // the ford + the Stone Bridge clear of the ledger (top right)
camera([[0, ...C0], [0.3, C0[0] - 4, C0[1], 2.64, "sine.inOut"], [2.8, ...CW, "power2.inOut"], [W_.rule, CW[0] - 6, CW[1] - 4, 1.92, "sine.inOut"], [W_.arch, CW[0] - 8, CW[1] - 8, 1.92, "sine.inOut"], [END, ...CE, "sine.inOut"]]);
{ const PQ = BW.date("30 AUGUST 1862", 0, null, false); NOW0(PQ); }
const ARMIES = [{ name: "Union", sub: "Pope's army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(W_.right + 0.3, W_.rule - 0.2, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m1d's end; the red infantry holding the field shows as the camera pulls back
// ---------------------------------------------------------------------------------------------------------------------------------
const BU = { u0: [1945, 758], u1: [1978, 770], u2: [2010, 792] };
Object.entries(BU).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
const BUF = BANNER("buford", "John Buford", "us", "u1", 0, { side: "nw" });
if (BUF && BUF.firstElementChild) gsap.set(BUF.firstElementChild, { rotation: 5, transformOrigin: "50% 100%" });   // = m1d (hit in the knee)
const RC = { r0: [1906, 808], r1: [1930, 830], r2: [1950, 858], r3: [1878, 840] };   // = m1d end (RCF drawn back 22 px)
Object.entries(RC).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "X" }); gsap.set(B.units[id].el.querySelector(".blk"), { scale: 1.15, transformOrigin: "50% 50%" }); });
const SBC = { s0: [2060, 648], s1: [1997, 666], s2: [1922, 690] };
Object.entries(SBC).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
march("s0", [SBC.s0, [2110, 636]], 0.1, 2.6, { dustSize: 12, dustOp: 0.35, trail: false }); march("s1", [SBC.s1, [2050, 652]], 0.2, 2.6, { dustSize: 12, dustOp: 0.35, trail: false });
march("s2", [SBC.s2, [1985, 668]], 0.3, 2.6, { dustSize: 12, dustOp: 0.35, trail: false });
const FIELD = { f0: [1762, 896], f1: [1736, 862], f2: [1734, 808], f3: [1688, 868], f4: [1708, 762], f5: [1660, 802] };   // = m1d's surge end
Object.entries(FIELD).forEach(([id, p], i) => UNITF(id, "british", p, "infantry", { ech: "X", t: 1.2 + 0.08 * i, fade: 0.4 }));
// ---------------------------------------------------------------------------------------------------------------------------------
// the ledger (alone ~5 s), each row on its words
// ---------------------------------------------------------------------------------------------------------------------------------
BW.O.ledger.show(W_.pope - 0.02, { title: "SECOND MANASSAS" });
BW.rowParts("blue", [["Pope lost ", W_.pope + 0.05], ["about 14,500", W_.k145 + 0.1]]);
BW.rowParts("red", [["Lee lost ", W_.lee + 0.05], ["about 7,400", W_.k74 + 0.1]]);
BW.O.ledger.hide(W_.right - 0.1);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Buford's warning had been right": a gold ring at the Gainesville crossroads; "stopped on the way up": the note's road, then a stop bar, grey
// ---------------------------------------------------------------------------------------------------------------------------------
const GV = [1280, 905], RK = [1548, 1010], MCD = [1732, 958];   // = m1b / m1c
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", GV[0]); c.setAttribute("cy", GV[1]); c.setAttribute("r", 18);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 3, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 5px rgba(255,212,90,.9))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 1 }, duration: 0.25 }, W_.right + 0.1); tl.fromTo(c, { attr: { r: 18 } }, { attr: { r: 30 }, duration: 0.6, ease: "sine.out", immediateRender: false }, W_.right + 0.1);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.5 }, W_.stop + 0.3); SFX("hit", W_.right + 0.15); }
const CHAIN = [GV, [1302, 942], [1350, 930], [1400, 916], [1450, 902], [1478, 890], [1490, 940], [1515, 990], RK, [1590, 1004], [1640, 992], [1690, 972], MCD];   // = the courier's road (m1b, m1c)
const g = document.createElementNS(NSs, "g"), d = "M" + CHAIN.map((q) => q.join(" ")).join(" L");
g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.7)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path class="c" d="${d}" fill="none" stroke="#e8c463" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
OVL.appendChild(g); { const ps = [...g.querySelectorAll("path")], L = ps[0].getTotalLength();
  gsap.set(ps, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } }); gsap.set(g, { opacity: 0 });
  tl.to(g, { opacity: 1, duration: 0.15 }, W_.stop); tl.to(ps, { attr: { "stroke-dashoffset": 0 }, duration: 1.0, ease: "sine.inOut" }, W_.stop);
  tl.to(g.querySelector(".c"), { attr: { stroke: "#8f8a7e" }, duration: 0.5 }, W_.stop + 1.15); tl.to(g, { opacity: 0, duration: 0.5 }, W_.rule - 0.1); }
const NOTE = document.createElementNS(NSs, "g");
NOTE.innerHTML = `<rect x="-11" y="-8" width="22" height="16" rx="1" fill="#e8dcb8" stroke="#4e4532" stroke-width="1.1"/><path d="M-7 -4 H7 M-7 0 H7 M-7 4 H4" stroke="#5a4a30" stroke-width="1"/>`
  + `<path d="M14 -14 L14 14" stroke="#bc2528" stroke-width="4" stroke-linecap="round"/>`;
NOTE.setAttribute("transform", `translate(${MCD[0] + 4} ${MCD[1] + 22})`); OVL.appendChild(NOTE); gsap.set(NOTE, { opacity: 0 });
tl.to(NOTE, { opacity: 1, duration: 0.25 }, W_.stop + 1.0); tl.to(NOTE.querySelector("rect"), { attr: { fill: "#b5b0a4" }, duration: 0.5 }, W_.stop + 1.2); tl.to(NOTE, { opacity: 0, duration: 0.5 }, W_.rule - 0.1);
SFX("tick", W_.stop + 1.05);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Rule one": THE BUFORD METHOD, row 1 on "Count it" (alone to the end of m1-8; m1-9 under the archive photo)
// ---------------------------------------------------------------------------------------------------------------------------------
GG.METHOD = ["COUNT, DON'T GUESS", "HIT THEM IN CAMP", "TRADE GROUND FOR TIME"]; GG.METHOD_TITLE = "THE BUFORD METHOD";
const MC = GG.method(1, W_.rule - 0.05, null, [W_.count + 0.02]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 17, 21], { show: true });
}
