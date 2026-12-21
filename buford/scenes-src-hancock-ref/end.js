// END (end), Winfield Scott Hancock #26: the recap (the method rows return) and the next film. Style W borrow look (LOCK v2 = r22), content only.
// No gunfire (no smoke preset). Build (from hancock/): python3 kit/build_scene.py end gburg end end --borrow
// Model: scenes-src-stuart-ref/end.js (method card rows on their words, a clean map at the very end for the end screen). Map `gburg` (z15), evening.
// Map px (kit/PLACES.md): Cemetery Hill 1638,424; Cemetery Ridge (1535,623) -> the Angle (1471,683) -> (1510,743) -> (1463,818) -> (1469,916) ->
//   (1510,1027) -> (1475,1205) -> Little Round Top (1493,1354); Seminary Ridge (1224,431) -> (1152,653) -> (1139,724) -> (1037,872); baked
//   "Gettysburg" at the top (town 1597,150: kept above the frame).
// The script names no question here (no E.final card: its "WHICH WAS HIS GREATEST MOVE?" / "1, 2 OR 3?" would be unspoken text); the end card is
//   the method recap (THE HANCOCK METHOD: TAKE WHAT THEY LEAVE · BUY THE MINUTES · STAND WHERE IT HITS) + NEXT · JAMES LONGSTREET on its words.
// r2: the CTA was re-voiced (see W_ below); the old voice notes that follow are superseded for the last sentence.
// Voice (voice.wav silences, scene s = film s - 689.04): "Three moves." 0.00-0.93 | "At Williamsburg, he took what the enemy left him." 1.36-3.86
//   ("took what the enemy left him" ~2.4) | "On the second day at Gettysburg, he bought five minutes with one regiment." 4.52-8.55 ("bought five
//   minutes" ~6.6) | "And on the third, he stood where the blow landed." 9.08-11.67 ("stood where the blow landed" ~10.35) | "If you want to see
//   Pickett's Charge from the other side," 12.15-14.93 ("Pickett's Charge" ~13.1, "the other side" ~14.2) | "watch our film on James Longstreet
//   next." 15.34-18.04 ("James Longstreet" ~16.7) | silence to 19.51.
// Beats: frame 0: the blue line on Cemetery Ridge (Cemetery Hill .. Little Round Top) at dusk, Hancock's banner at the centre (the Angle);
//   "Three moves": the method card (title); rows 1-2-3 light on "took what the enemy left him" / "bought five minutes" / "stood where the blow
//   landed", the boxes of each moment pulse (the line / the 1st Minnesota's sector / the Angle); "Pickett's Charge from the other side": the card
//   leaves, a red line forms on Seminary Ridge and the camera turns west toward it; "James Longstreet": Longstreet's banner (red) + the card
//   NEXT · JAMES LONGSTREET; the card leaves ~1.5 s before the end (clean map for the end screen).
{
const P = "end";
const _p = [at(P, "Three moves"), at(P, "took what the enemy left him"), at(P, "bought five minutes"), at(P, "stood where the blow landed"),
  at(P, "argued against Pickett's Charge"), at(P, "James Longstreet")];
// r2 (re-voice "If you want to meet the general who, by his own account, argued against Pickett's Charge, watch our film on James Longstreet
// next."): word times from voice.wav (silences + a word-level check): "argued" ~15.3, "Pickett's Charge" ~16.1, "James Longstreet" ~18.7
const W_ = { three: 0.05, took: 2.4, bought: 6.6, stood: 10.35, pick: 15.35, long: 18.75 };
LIVING({ clouds: 0.08, light: "dusk", lightK: 0.35 });
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
camera([[0, 930, 860, 1.05], [W_.pick - 0.2, 945, 850, 1.08, "sine.inOut"], [W_.long, 1330, 760, 1.0, "power2.inOut"], [END, 1320, 755, 1.03, "sine.inOut"]]);
BW.dateNow("3 JULY 1863");
tl.to(BW.O.root.querySelector(".pdate"), { autoAlpha: 0, duration: 0.6 }, W_.three + 0.3);   // the recap spans 1862-63: no single date over it
// the Union line on Cemetery Ridge (gburg px), Hancock's banner at the centre (the Angle)
const UL = { u0: [1645, 432], u1: [1560, 600], u2: [1505, 688], u3: [1500, 790], u4: [1480, 892], u5: [1505, 1000], u6: [1488, 1112], u7: [1495, 1240] };
Object.entries(UL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
Object.entries(UL).forEach(([id, p], i) => B.move(id, 0.2 + 0.08 * i, 2.2, p[0] - 6, p[1]));   // they dress the line (not idle)
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", "u2", 0, { side: "east" });
SIDEFLAG("us", [1640, 900], 0);
// the method card: title on "Three moves", rows on their words; the boxes of each moment pulse
GG.METHOD = ["TAKE WHAT THEY LEAVE", "BUY THE MINUTES", "STAND WHERE IT HITS"]; GG.METHOD_TITLE = "THE HANCOCK METHOD";
{ const MC = GG.method(3, W_.three + 0.1, W_.pick - 0.6, [W_.took - 0.05, W_.bought - 0.05, W_.stood - 0.05]); const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; MC.style.top = "210px";
  // unlit slots (numbered placeholders) until each row's words, so the card is never an empty black box
  [W_.took, W_.bought, W_.stood].forEach((tw, k) => { const R = MC.querySelectorAll(".row.lit")[k], PH = document.createElement("div"); PH.className = "row off";
    PH.innerHTML = `<div class="n">${k + 1}</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R.offsetLeft}px;top:${R.offsetTop}px;width:${R.offsetWidth}px;overflow:hidden`;
    R.parentNode.insertBefore(PH, R); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, tw - 0.05); }); }
Object.keys(UL).forEach((id, i) => PULSE(BLK(id), W_.took + 0.2 + 0.05 * i, 1.12));
PULSE(BLK("u4"), W_.bought + 0.2, 1.3);
PULSE(BLK("u2"), W_.stood + 0.2, 1.3); PULSE(HB.firstElementChild, W_.stood + 0.3, 1.12);
// "argued against Pickett's Charge": a red line forms on Seminary Ridge; "James Longstreet": his banner (red) + the next-film card
const RL = { r0: [1215, 455], r1: [1188, 548], r2: [1160, 645], r3: [1140, 735], r4: [1095, 805], r5: [1050, 875] };
Object.entries(RL).forEach(([id, p], i) => { UNIT(id, "british", [p[0] - 30, p[1]], "infantry", { ech: "XX", t: W_.pick + 0.05 + 0.08 * i });
  B.move(id, W_.pick + 0.4 + 0.08 * i, 1.6, p[0], p[1]); });
SIDEFLAG("gb", [1010, 640], W_.pick + 0.5);
BANNER("longstreet", "James Longstreet", "gb", "r2", W_.long + 0.05, { side: "west" }); SFX("hit", W_.long + 0.1);
BW.legend(W_.pick + 0.3, END + 1, [{ name: "Union", sub: "Hancock", color: "#2c57b7" }, { name: "Confederates", sub: "Longstreet", color: "#bc2528" }]);
{ const el = document.createElement("div"); el.style.cssText = "position:absolute;left:0;right:0;bottom:150px;display:flex;justify-content:center;";
  el.innerHTML = `<div style="text-align:center;font-family:Oswald;font-weight:700;padding:14px 56px 18px;background:rgba(18,16,12,0.95);border-top:6px solid #c9b48a;box-shadow:0 20px 44px rgba(0,0,0,.55)">
    <div style="font-size:24px;letter-spacing:0.36em;color:#c9b48a">NEXT</div><div style="font-size:72px;letter-spacing:0.08em;line-height:1.08;color:#f7f3ea">JAMES LONGSTREET</div></div>`;
  SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 });
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, W_.long); tl.to(el, { autoAlpha: 0, duration: 0.5 }, END - 1.0); SFX("tick", W_.long + 0.1); }
}
