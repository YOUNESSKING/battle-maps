// M1A (m1-1), John Buford #28, MOVE 1 THE WARNING: Lee's trap, late August 1862. Style W borrow look (lock v2 = r22), content only.
// Build (from buford/): python3 kit/build_scene.py m1a nva m1-1 m1-1 --borrow
// Map `nva` (z10; Longstreet #22's wide map). Sides: Union BLUE ("allies", "us"), Confederates RED ("british", "gb") = SWAPPED from Longstreet #22.
// FACTS (FACTS_A consistency = Longstreet #22): late Aug 1862 Pope hunting Jackson near the old Bull Run battlefield; Lee's plan: Jackson holds
//   Pope, Longstreet's wing (~25,000) through Thoroughfare Gap comes up beside him.
// nva px (PLACE via LYT): Thoroughfare Gap 1190,904; Gainesville 1265,931; Groveton 1312,915; Deep Cut 1308,907; Henry Hill 1332,915;
//   Centreville 1397,891; Manassas Junction 1366,973; Salem 1086,868; the tgap road (baked) 1095,883 -> 1115,865 -> gap -> 1240,913 -> Gainesville.
// Voice (voice.wav silences): "In late August eighteen sixty-two," 0.02-1.95 | "John Pope's army was hunting Stonewall Jackson near the old Bull Run
//   battlefield, in northern Virginia." 2.35-8.37 | "Lee's plan was a trap." 9.04-10.26 | "Jackson would hold Pope's attention," 10.95-12.69 | "while
//   Longstreet's wing," 13.19-14.42 | "about twenty-five thousand men," 14.55-16.28 | "marched through a pass in the mountains called Thoroughfare Gap,"
//   16.67-19.77 | "and came up beside him." 20.13-21.24 | "In other words, if nobody saw Longstreet coming," 21.95-24.71 | "half of Lee's army"
//   25.16-26.51 | "would hit Pope from the side." 26.65-27.54 | to 28.37.
// Beats: title card MOVE 1 · THE WARNING alone on the opening words (units already moving under it); plaque AUGUST 1862; "John Pope's army": Pope's
//   banner on the blue boxes east of the old battlefield, the blue boxes edge west ("hunting"); "Stonewall Jackson": Jackson's banner on the red
//   boxes along the unfinished railroad; "Bull Run": carved river name; "Lee's plan": Lee's banner west of the mountains; "Jackson would hold Pope's
//   attention": focus light on the two lines, the blue boxes push in; "Longstreet's wing": a red column (5 boxes) appears west of the gap and marches
//   (Longstreet's banner on its head); "twenty-five thousand": card 25,000 MEN; "Thoroughfare Gap": label as the column passes it; "came up beside
//   him": the column fans out on Jackson's right; "In other words": a red arrow swings from the gap into Pope's flank; "half of Lee's army": gold rings
//   on the red boxes; "hit Pope from the side": the blue boxes shake. No gunfire (no smoke preset).
{
const P = "m1-1";
const T_AUG = at(P, "eighteen sixty-two"), T_POPE = at(P, "John Pope's army"), T_JACK = at(P, "Stonewall Jackson"), T_BR = at(P, "Bull Run battlefield"),
  T_LEE = at(P, "Lee's plan was a trap"), T_HOLD = at(P, "Jackson would hold Pope's attention"), T_LW = at(P, "while Longstreet's wing"),
  T_25 = at(P, "twenty-five thousand men"), T_MARCH = at(P, "marched through a pass"), T_TG = at(P, "Thoroughfare Gap"), T_BES = at(P, "came up beside him"),
  T_OW = at(P, "In other words"), T_HALF = at(P, "half of Lee's army"), T_SIDE = at(P, "would hit Pope from the side");
LIVING({ clouds: 0.08 });
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const RING = (id, t, hold = 0.7) => { const blk = B.units[id].el.querySelector(".blk"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:5px solid #f3cf5a;border-radius:4px;box-shadow:0 0 18px 7px rgba(255,212,90,.8);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d);
  tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "sine.out", immediateRender: false }, t); tl.to(d, { opacity: 0, duration: 0.35, ease: "sine.in" }, t + hold); };
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); return id; };
const DUST = { dustSize: 2.6, dustOp: 0.4, trail: false };
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the old battlefield .. the gap .. Salem (s 3.2), west for Lee + the column, back east for the flank
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [1270, 918, 3.3], CL = [1205, 905, 3.0], CF = [1262, 922, 3.2];
camera([[0, ...C0], [T_LEE - 0.4, 1268, 916, 3.35, "sine.inOut"], [T_LW + 0.3, ...CL, "power2.inOut"], [T_BES, 1222, 910, 3.05, "sine.inOut"], [T_OW + 0.4, ...CF, "power2.inOut"], [END, CF[0] + 4, CF[1], 3.3, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (alone on the opening words), plaque, THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE WARNING</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_POPE - 0.2 });
B.date("August 1862", T_AUG + 0.05); SFX("tick", T_AUG + 0.15);
BW.legend(T_JACK + 0.8, T_25 - 0.25, [{ name: "Union", sub: "Pope's army", color: "#2c57b7" }, { name: "Confederates", sub: "Jackson", color: "#bc2528" }]);
BW.legend(T_TG + 0.6, END + 1, [{ name: "Union", sub: "Pope's army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// the old battlefield: Jackson's red boxes on the unfinished railroad (NW of Groveton), Pope's blue boxes hunting him from the east
// ---------------------------------------------------------------------------------------------------------------------------------
const JX = { jx0: [1294, 899], jx1: [1312, 884] };
Object.entries(JX).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
const PB = { p0: [1352, 914], p1: [1344, 938], p2: [1366, 893] }, PB1 = { p0: [1340, 912], p1: [1332, 934], p2: [1352, 892] };
Object.entries(PB).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
Object.entries(PB).forEach(([id, p], i) => march(id, [p, PB1[id]], 0.4 + 0.2 * i, 7.5, DUST));   // "hunting": they edge west from frame 0
BANNER("pope", "John Pope", "us", "p2", T_POPE + 0.1, { side: "ne", until: T_LW - 0.2 }); SFX("hit", T_POPE + 0.15);
BANNER("jackson", "Stonewall Jackson", "gb", "jx1", T_JACK + 0.1, { side: "nw", until: T_LW - 0.2 }); SFX("hit", T_JACK + 0.15);
RIVER("bull_run_n", "Bull Run", T_BR + 0.25, { s: 1.0 });
// "Lee's plan": Lee's banner west of the mountains (with Longstreet's wing, not yet on the move)
BANNER("lee", "Robert E. Lee", "gb", [1078, 940], T_LEE + 0.05, { side: "sw", until: T_OW - 0.2 }); SFX("hit", T_LEE + 0.1);
// "Jackson would hold Pope's attention": focus on the two lines, the blue boxes push in, Jackson's boxes brace
focus([1325, 910], 42, T_HOLD + 0.05, T_LW + 0.3);
Object.entries(PB1).forEach(([id, p], i) => march(id, [p, [p[0] - 6, p[1]]], T_HOLD + 0.2 + 0.15 * i, 1.4, DUST));
["jx0", "jx1"].forEach((id, i) => BW.shake(id, T_HOLD + 1.0 + 0.15 * i, 2));
// ---------------------------------------------------------------------------------------------------------------------------------
// "Longstreet's wing": the red column west of the gap marches through Thoroughfare Gap, Gainesville, and fans out on Jackson's right
// ---------------------------------------------------------------------------------------------------------------------------------
const ROAD = [[1092, 902], [1095, 883], [1115, 865], [1147, 880], [1174, 896], [1190, 904], [1207, 908], [1240, 913], [1265, 930]];
const SLOTS = { l0: [1281, 918], l1: [1274, 938], l2: [1258, 954], l3: [1288, 958], l4: [1242, 942] };
const IDS = Object.keys(SLOTS), T_GO = T_LW + 0.15, T_ARR = T_BES + 1.1;
const STG = 0.8, DMARCH = T_ARR - (T_GO + STG * (IDS.length - 1)) - 0.2;   // same speed for every box: the 0.8 s stagger keeps them ~35 px apart on the road
IDS.forEach((id, i) => { const t0 = T_GO + i * STG; UNITF(id, "british", ROAD[0], "infantry", { ech: "XX", t: t0, fade: 0.3 });
  march(id, [...ROAD, SLOTS[id]], t0 + 0.2, DMARCH, DUST); });
BANNER("longstreet", "James Longstreet", "gb", "l0", T_LW + 0.3, { side: "ne", until: END + 1 }); SFX("hit", T_LW + 0.35);
PLACE_LABEL("Thoroughfare Gap", PLACE("thoroughfare_gap"), T_TG + 0.05, { dy: 30, size: 26 });
// the twenty-five thousand: a parchment card on its words (THE ARMIES steps out for it)
const CARD = (big, l1) => `<div style="box-sizing:border-box;width:360px;min-height:130px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div class="l1" style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">${l1}</div></div>`;
{ const el = scr(CARD("25,000", "MEN"), "right:58px;top:63px;display:flex;justify-content:center;transform-origin:50% 30%;", T_25 + 0.03, null, { autoAlpha: 0 });
  slam(el, T_25 + 0.03, { from: 1.35, shake: false, until: T_TG + 0.4 }); }
// "In other words": the red arrow swings from the gap into Pope's flank; "half of Lee's army": rings; "from the side": the blue boxes shake
arw({ pts: [[1215, 912], [1250, 940], [1290, 952], [1318, 948]], side: "rome", t: T_OW + 0.1, dur: 1.4, width: AW(3.2, 10) });
BANNER("pope", "John Pope", "us", "p2", T_OW + 0.15, { side: "ne", until: END + 1 });
[...IDS, "jx0", "jx1"].forEach((id, i) => RING(id, T_HALF + 0.05 + 0.08 * i, 0.6));
["p0", "p1", "p2"].forEach((id, i) => BW.shake(id, T_SIDE + 0.1 + 0.1 * i, 3));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26], { show: true });
}
