// M2F (m2-8), Hancock #26, MOVE 2 THE FIVE MINUTES: the cost (262 charged, about 215 lost, about eight in ten), the line held, Rule two (method
// card row 2 BUY THE MINUTES), the cliffhanger: on the third day Lee aims his last great blow at the centre of the line, where Hancock stood.
// Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from hancock/): python3 kit/build_scene.py m2f gburg m2-8 m2-8 --borrow
// Map `gburg` (z15). Map px: the copse 1489,707 (the centre of the line); Ziegler's Grove 1535,623; Cemetery Ridge (1535,623) -> (1489,707) ->
//   (1463,818) -> (1469,916) -> (1510,1027) -> (1493,1354); Seminary Ridge 1224,431 .. 1152,653 .. 1037,872; Spangler's Woods 1139,724.
// FACTS (FACT_NOTES move 2): 1st Minnesota 262 men, loss 215 traditional (82 %; Meinhard 179 / 68 %) -> "about 215", "about eight out of every ten" (r2 re-voice);
//   the line held; Rule 2 BUY THE MINUTES; on 3 July Lee's attack aimed at the centre (the copse), Hancock's front. NO archive insert any more
//   (coordinator 2026-12-18): the ledger and the method card stay visible.
// Voice (voice.wav pauses, scene s, r2 re-voice): 4.77-5.13, 7.71-8.22, 10.65-11.20, 11.90-12.37, 13.39-13.66, 15.42-16.09, 20.44-20.73, 21.88-23.39 (end).
// Beats: frame 0 = m2e's last frame (1440,915 x2.1): the battered blue box at the creek, Hancock beside it, the reinforcements on the ridge,
//   the Alabamians fallen back west. "Of the two hundred and sixty-two": the ledger FIRST MINNESOTA (THE ARMIES already out), each row on its
//   words: 262 charged / about 215 lost / about 8 in 10; "But the line on Cemetery Ridge held": the ledger leaves, the camera pulls back over
//   the ridge, a blue trace runs along it and its boxes pulse on "held", the red boxes go back toward Seminary Ridge; "Rule two": method card 2
//   (row 1 lit, slot 2 a placeholder), BUY THE MINUTES on "buy time with whatever you have", the 1st Minnesota box pulses; "On the third day":
//   plaque 3 JULY 1863, the camera turns west to Seminary Ridge; "Lee would aim his last great blow": Lee's banner + a red arrow from Seminary
//   Ridge toward the centre (stops short); "the centre of that line": focus on the copse, Hancock's rider to it; "where Hancock stood": his
//   banner pulses. Last frame (1330,700 x1.3) = m3a frame 0 suggestion (the whole field between the two ridges).
{
const P = "m2-8";
const T_OF = at(P, "Of the two hundred and sixty-two"), T_215 = at(P, "about two hundred and fifteen"), T_810 = at(P, "about eight out of every ten"), T_BUT = at(P, "But the line"),
  T_HELD = at(P, "held."), T_RULE = at(P, "Rule two"), T_BREAKS = at(P, "when the line breaks"), T_BUY = at(P, "buy time with whatever you have"), T_3RD = at(P, "On the third day"),
  T_LEE = at(P, "Lee would aim"), T_CENTRE = at(P, "the centre of that line"), T_STOOD = at(P, "where Hancock stood");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
LIGHT("dusk", 0.05, 0.1, 0.25);   // as m2e ends (~7 pm); the next day's light on "On the third day"
LIGHT("day", T_3RD + 0.1, 2.0, 0.3);
const C0 = [1440, 915, 2.1], CEND = [1330, 700, 1.3];
camera([[0, ...C0], [T_BUT, 1435, 905, 1.85, "sine.inOut"], [T_HELD + 0.6, 1440, 880, 1.15, "power2.inOut"], [T_3RD, 1430, 870, 1.15],
  [T_LEE + 1.2, 1340, 720, 1.3, "power2.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const HIT0 = (id, o) => { BW.hit(id, 0, o); const blk = B.units[id].el.querySelector(".blk"), fl = blk.parentElement.lastElementChild;   // r2: a unit already hit
  if (fl !== blk) { tl.getTweensOf(fl).forEach((tw) => tw.kill()); gsap.set(fl, { opacity: 0 }); }                                          // in the previous scene:
  tl.getTweensOf(blk).filter((tw) => tw.startTime() < 0.6).forEach((tw) => { tw.startTime(0); tw.duration(0.001); }); };                  // its state at frame 0, no flash
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TRACE = (pts, t0, t1, o = {}) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.4;
  Object.entries({ fill: "none", stroke: o.col || "#2c57b7", "stroke-width": (o.w || 3.4) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.75 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: t1 - t0, ease: "sine.inOut" }, t0);
  if (o.until != null) tl.to(p, { opacity: 0, duration: 0.8 }, o.until); return p; };
// the watch at 7:00 from m2e (on screen at frame 0); 3 JULY 1863 on "the third day"
BW.time(0, { hands: "19:00", header: "2 JULY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
BW.date("3 JULY 1863", T_3RD + 0.5); SFX("tick", T_3RD + 0.6);
// THE ARMIES: out for the ledger and the method card (m2e stepped it out), back after the card
BW.legend(T_3RD + 0.9, END + 1, [{ name: "Union", sub: "Hancock's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2e's end
const BL = { ii2: [1492, 728], ii3: [1480, 1150], iii3: [1462, 1262], b1: [1446, 1082], v1: [1660, 1220], n1: [1452, 832], n2: [1522, 992] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: ["b1", "n1", "n2"].includes(id) ? "X" : id === "v1" ? "XXX" : "XX" }));
UNIT("mn", "allies", [1440, 930], "infantry", { ech: "II", name: "1ST MINNESOTA", nameAt: 0 }); gsap.set(BLK("mn"), { scale: 0.85 });
{ const tg = B.units.mn.el.querySelector(".tag"), f = parseFloat(tg.style.fontSize) || 19, pd = parseFloat((tg.style.padding || "0 4px").split(" ")[1]) || 4;   // r2: m2e's tag (x1.4) carries over the cut
  tl.getTweensOf(tg).forEach((tw) => tw.kill()); gsap.set(tg, { autoAlpha: 1 }); tg.style.fontSize = (f * 1.4).toFixed(1) + "px"; tg.style.padding = `${(f * 1.4 * 0.08).toFixed(1)}px ${(pd * 1.4).toFixed(1)}px`;
  tl.to(tg, { autoAlpha: 0, duration: 0.4 }, T_BUT + 0.2); }
HIT0("mn", { from: [1386, 942], at: [1440, 930], loss: 0.28, marks: 3, until: END + 1 });   // as m2e left it (hit hard)
UNIT("hq", "allies", [1544, 852], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
const RD = { l1: [1198, 1150], l2: [1378, 1086], l3: [1292, 1190], w1: [1300, 862], w2: [1286, 930], w3: [1306, 994], w4: [1250, 895], w5: [1240, 958], w6: [1256, 1022], r2: [1222, 440], r3: [1182, 552], r4: [1150, 662] };
Object.entries(RD).forEach(([id, p]) => { UNIT(id, "british", p, "infantry", { ech: id.startsWith("w") ? "" : "XX" }); if (id.startsWith("w")) gsap.set(BLK(id), { scale: 1.18 }); });
UNIT("rg1", "british", [1098, 1082], "artillery", { ech: "" });
// m2e's red hatching (west of Plum Run) is up at frame 0 and dissolves as the ledger comes in (FORM 1: ~3 s after the change)
{ const d = HATCH([[1236, 866], [1330, 858], [1402, 868], [1400, 960], [1374, 1036], [1398, 1108], [1414, 1160], [1424, 1240], [1378, 1332], [1320, 1372],
  [1220, 1330], [1150, 1250], [1120, 1130], [1150, 1010], [1200, 920]], "british", 0, { hold: 0.4 });
  tl.getTweensOf(d).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(d, { autoAlpha: 1 }); }
// "Of the two hundred and sixty-two men who charged, about two hundred and fifteen were killed, wounded or missing, about eight in ten": the ledger
BW.O.ledger.show(T_OF + 0.05, { title: "FIRST MINNESOTA", sub: "2 July 1863 · killed, wounded or missing" });
BW.rowParts("blue", [["262 charged", T_OF + 0.6]]);
BW.rowParts("blue", [["about 215 lost", T_215 + 0.5]]);
BW.rowParts("blue", [["about 8 out of every 10", T_810 + 0.4]]);
BW.O.ledger.hide(T_BUT - 0.1);
PULSE(BLK("mn"), T_OF + 0.6, 1.15, 0.85);
// "But the line on Cemetery Ridge held.": the camera pulls back, a blue trace along the ridge, its boxes pulse; the red boxes go back west
const RIDGE = [[1535, 623], [1505, 680], [1489, 707], [1472, 760], [1463, 818], [1466, 880], [1469, 916], [1487, 993], [1508, 1040], [1505, 1120], [1498, 1220], [1493, 1354]];
inkTrace(RIDGE, T_HELD - 0.6, T_RULE + 1.6, 5.0).setAttribute("stroke", "#2c57b7");
["ii2", "n1", "mn", "n2", "b1", "iii3"].forEach((id, i) => PULSE(BLK(id), T_HELD + 0.1 + i * 0.07, 1.18, id === "mn" ? 0.85 : 1));
SFX("hit", T_HELD + 0.15);
const RB = { w1: [1180, 790], w2: [1110, 860], w3: [1150, 950], w4: [1120, 800], w5: [1060, 880], w6: [1090, 960], l2: [1250, 1070] };
Object.entries(RB).forEach(([id, p], i) => march(id, [RD[id], p], T_BUT + 0.4 + i * 0.12, 3.0, { trail: false, dustSize: 16, dustOp: 0.4 }));
// "Rule two: when the line breaks, buy time with whatever you have": method card 2 (row 1 lit, slot 2 a placeholder until its words)
GG.METHOD = ["TAKE WHAT THEY LEAVE", "BUY THE MINUTES", "STAND WHERE IT HITS"]; GG.METHOD_TITLE = "THE HANCOCK METHOD";
const MC = GG.method(2, T_RULE + 0.05, T_3RD + 0.6, [T_RULE + 0.3, T_BUY + 0.05]); { const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; }
MC.style.top = "150px";
{ const R2 = MC.querySelectorAll(".row.lit")[1], PH = document.createElement("div"); PH.className = "row off";
  PH.innerHTML = `<div class="n">2</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R2.offsetLeft}px;top:${R2.offsetTop}px`;
  R2.parentNode.insertBefore(PH, R2); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, T_BUY + 0.05); }
SFX("tick", T_RULE + 0.1); SFX("tick", T_BUY + 0.1);
PULSE(BLK("mn"), T_BUY + 0.5, 1.2, 0.85);
// "On the third day, Lee would aim his last great blow at the centre of that line, where Hancock stood"
const LEE = BANNER("lee", "Robert E. Lee", "gb", "r4", T_LEE + 0.05, { side: "west" });
arw({ pts: [[1180, 690], [1300, 702], [1420, 706]], side: "rome", t: T_LEE + 0.8, dur: 1.4, width: AW(1.3, 10) });
march("hq", [[1544, 852], [1556, 810], [1552, 762]], T_LEE + 0.4, 2.0, { trail: false, dustSize: 12, dustOp: 0.4 });
focus([1489, 707], 80, T_CENTRE + 0.1, END);
PULSE(HAN.firstElementChild, T_STOOD + 0.1, 1.15);
PULSE(BLK("ii2"), T_STOOD + 0.3, 1.18);
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22], { show: true });
}
