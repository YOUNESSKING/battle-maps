// S6 (k-6), Kings Mountain TEST V1 "OURS". Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from kingsmountain_test/): python3 kit/build_scene.py s6 kmwide k-6 k-6 --borrow
// Map `kmwide`: Biggerstaff's 1140,509 (150 m); Gilbert Town 971,571 (the column came up from there). Dusk -> night (LIGHT with a start value).
// FACTS (FACT_NOTES 16-18): Saturday 14 October 1780, Biggerstaff's (Bickerstaff's) Old Fields; the prisoners tried by the victors' officers;
//   more than thirty condemned (30 / 32 / 36: the card says MORE THAN THIRTY); nine hanged that evening, three at a time, from an oak, by
//   torchlight. Respect: no gallows drawing, no bodies, no slam: the ledger states it, the light narrows to the torches.
// Voice (word_times.json, scene s = film s - 93.86): "One week after the battle," 0.09-1.3 | "at a farm called Biggerstaff's," 1.42-3.32
//   ("Biggerstaff's" 2.40) | pause | "the victors put their prisoners on trial." 3.71-5.93 ("trial" 5.34) | pause | "More than thirty were
//   condemned to death." 6.42-8.44 | pause 8.44-9.03 | "Nine were hanged that night," 9.03-10.43 ("night" 10.08) | "three at a time," 10.70 |
//   "from an oak," 11.64 | "by torchlight." 12.53-13.3 | silence to 14.06.
// Beats (LAND ON THE WORD; rows in SPEC_V1.md): frame 0 = the farm country at dusk, the column (blue, three red, blue) coming up from the
//   south-west; "One week after the battle" 0.09: the plaque turns to 14 OCTOBER 1780 ON the phrase; the column ARRIVES on "Biggerstaff's" 2.40
//   with the place label; "the victors put their prisoners on trial" 3.71: the blue boxes close round the red ones, the ring complete on "trial"
//   5.34; "More than thirty" 6.42: the card MORE THAN THIRTY CONDEMNED (fully in 3 frames after the phrase start); "Nine were hanged" 9.03: the
//   key and the card step out, the ledger BIGGERSTAFF'S / 14 October 1780 is in on the phrase, row NINE HANGED on "Nine", the light falls to night
//   by "night" 10.08; row THREE AT A TIME on its words 10.70; the light circle on the farm from "that night" 9.68, wider on "by torchlight" 12.53. (r2: the place label starts 0.45 s early: readable ON its word.)
{
const P = "k-6";
const _p = [at(P, "One week after the battle"), at(P, "at a farm called Biggerstaff's"), at(P, "the victors put their prisoners on trial"), at(P, "More than thirty"),
  at(P, "Nine were hanged"), at(P, "three at a time"), at(P, "by torchlight")];   // (the phrases, checked to exist)
const W_ = { week: 0.09, bigg: 2.40, victors: 3.71, trial: 5.34, thirty: 6.42, nine: 9.03, night: 10.08, three: 10.70, oak: 11.64, torch: 12.53 };   // measured onsets (scene s)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "dusk", lightK: 0.35 });
const BIG = [1140, 509];
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// parchment card (the quote card's family: r2, critic A 8: no black slab beside the ivory plaque / ledger); 0.45 s rise
const PCARD = (txt, top, t, until, size = 58) => { const el = scr0(`<div style="padding:16px 44px 18px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center">
  <div style="font-family:Oswald;font-weight:700;font-size:${size}px;letter-spacing:.06em;color:#2a2014;white-space:nowrap">${txt}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  if (until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); return el; };
camera([[0, 1110, 530, 2.2], [W_.bigg, 1136, 512, 2.45, "sine.inOut"], [W_.nine, 1140, 510, 2.6, "sine.inOut"], [END, 1140, 509, 2.75, "sine.inOut"]]);
// plaque: s5 ended on DECEMBER 1780; "One week after the battle" -> 14 OCTOBER 1780 on the phrase
{ const el = BW.date("DECEMBER 1780", 0, undefined, true, { month: "1780", day: "December", note: "x" }); tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }
BW.date("14 OCTOBER 1780", W_.week); SFX("tick", W_.week);
// THE ARMIES (on from frame 0 as s5 left it; out for the ledger)
BW.legend(0, W_.nine - 0.6, [{ name: "Patriot militia", sub: "the victors", color: "#2c57b7" }, { name: "Loyalist militia", sub: "the prisoners", color: "#bc2528" }]);
{ const el = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); }
// the column comes up from the south-west (Gilbert Town lies that way) and ARRIVES on "Biggerstaff's"
const DIR = [0.938, -0.345], PT = (s) => [BIG[0] + DIR[0] * s, BIG[1] + DIR[1] * s];   // along the line Gilbert Town -> Biggerstaff's (s = map px past the farm)
const COL = [["bh", "allies", 80], ["p0", "british", 40], ["p1", "british", 0], ["p2", "british", -40], ["bt", "allies", -80]], LEAD = 96;   // 40 map px = ~95 screen px
COL.forEach(([id, side, s]) => { UNIT(id, side, PT(s - LEAD), "infantry", { ech: "" }); march(id, [PT(s - LEAD), PT(s)], 0.05, W_.bigg - 0.05, { n: 40, trail: false, dust: false }); });
PLACE_LABEL("Biggerstaff's", BIG, W_.bigg - 0.45, { size: 34, dx: -56, dy: -172, hold: 3.4 });   // above the farm, clear of the column and of the ring
// "the victors put their prisoners on trial": two more blue boxes step in, the four close round the prisoners; the ring is complete on "trial"
const RING = { bh: [BIG[0] + 62, BIG[1] - 48], bt: [BIG[0] - 62, BIG[1] + 48], bn: [BIG[0] - 30, BIG[1] - 40], bs: [BIG[0] + 30, BIG[1] + 40] };
UNIT("bn", "allies", [BIG[0] - 92, BIG[1] - 54], "infantry", { ech: "", t: W_.victors });
UNIT("bs", "allies", [BIG[0] + 92, BIG[1] + 54], "infantry", { ech: "", t: W_.victors + 0.08 });
march("bh", [PT(80), RING.bh], W_.victors + 0.1, W_.trial - W_.victors - 0.1, { trail: false, dust: false });
march("bt", [PT(-80), RING.bt], W_.victors + 0.1, W_.trial - W_.victors - 0.1, { trail: false, dust: false });
march("bn", [[BIG[0] - 92, BIG[1] - 54], RING.bn], W_.victors + 0.7, W_.trial - W_.victors - 0.7, { trail: false, dust: false });
march("bs", [[BIG[0] + 92, BIG[1] + 54], RING.bs], W_.victors + 0.7, W_.trial - W_.victors - 0.7, { trail: false, dust: false });
// "More than thirty were condemned to death": the card (0.7 s rise, started 0.25 s early in the pause)
PCARD("MORE THAN THIRTY CONDEMNED", 880, W_.thirty - 0.3, W_.nine - 0.7, 60);
// "Nine were hanged that night": the ledger alone (0.6 s fade, started 0.4 s early in the pause), the light falls to night by "night"
BW.O.ledger.show(W_.nine - 0.4, { title: "BIGGERSTAFF'S", sub: "14 October 1780" });
BW.rowParts("red", [["Nine hanged", W_.nine]]);
BW.rowParts("red", [["three at a time", W_.three]]);
// (start value for the night dim: without it the kit's brightness tween starts from "none" = black boxes mid-way)
gsap.set(["#pins", "#overlay"], { filter: "brightness(1) saturate(1)" });
LIGHT("night", W_.nine - 0.4, W_.night - W_.nine + 0.4);
// "by torchlight": the light circle on the farm
// r2 (critic A 7): the light from "that night" on (the kit's focus light lasts 3.5 s: two in a row), wider on "by torchlight"
focus(BIG, 84, W_.night - 0.4, W_.torch + 0.1);
focus(BIG, 100, W_.torch, END + 1);
}
