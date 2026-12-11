// C2 (c-2, c-3): title out of black + U9 move tracker; U1 stakes on the wide map; U6 scale change: the map drops into the dark before dawn on
//   "Here is how it came to that" (a flash-back), fog on Beverly's Ford, U7 clock chip 4:30 AM ticking, light rising; Buford out of the fog.
// Build (from cinetest/): bash tools_ct/build_ct.sh c2 c-2 c-3
{
const P2 = "c-2", P3 = "c-3";
const T_HILL = at(P2, "The hill"), T_IF = at(P2, "If that hill"), T_LEE = at(P2, "Lee's march north"), T_FOUND = at(P2, "found out"), T_HERE = at(P2, "Here is how");
const T_9 = at(P3, "The ninth of June"), T_1863 = at(P3, "eighteen sixty-three"), T_430 = at(P3, "Half past four"), T_FOG = at(P3, "Fog on the"), T_RAPP = at(P3, "Rappahannock"),
  T_OUT = at(P3, "Out of it rode"), T_BUF = at(P3, "John Buford"), T_CAMPS = at(P3, "into Stuart's camps"), T_STU = at(P3, "Stuart's camps");
LIVING({ clouds: 0.03 });
RIDGE(0);
// U10: every hold drifts; the wide stakes frame pushes slowly, then the camera travels to the ford for the dawn
camera([[0, 1150, 800, 1.05], [T_IF, 1160, 795, 1.1, "sine.inOut"], [T_HERE, 1185, 780, 1.16, "sine.inOut"], [T_9 + 0.2, 1500, 560, 1.75, "power2.inOut"],
  [T_430, 1508, 556, 1.8, "sine.inOut"], [T_OUT, 1520, 548, 1.92, "sine.inOut"], [END, 1505, 556, 2.02, "sine.inOut"]]);
// title out of black (the cold open cut), with the move tracker under it (U9: I and II done, III glows)
{ const BK = scr0("", "left:0;top:0;width:1920px;height:1080px;background:#000;"); gsap.set(BK, { autoAlpha: 1 }); tl.to(BK, { autoAlpha: 0, duration: 0.5 }, 0.05); }
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE HILL</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_IF - 0.25 });
TRACKER(0.45, T_IF - 0.25, 3, null, "left:0;right:0;top:520px;");
// U1 the stakes, as action: Lee's infantry round Culpeper and the march north; "that hill" = Fleetwood (ring); "found out": the infantry pulses
BW.dateNow("1863");
const INF = { i1: [650, 940], i2: [770, 920], i3: [880, 1000], i4: [790, 1075], i5: [660, 1080] };
Object.entries(INF).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_LEE + 0.05 + i * 0.12 }));
const LEEB = BANNER("lee", "Robert E. Lee", "sc", [742, 958], T_LEE + 0.05, { side: "nw", until: T_HERE + 0.3 });
arw({ pts: [[800, 900], [820, 800], [860, 690], [900, 560]], side: "carth", t: T_LEE + 0.3, dur: 1.3, width: AW(1.1, 9) });
const RG = GRING([1380, 704], T_IF + 0.15, T_HERE, 70); SFX("hit", T_IF + 0.3);
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_FOUND + 0.1 + i * 0.06, 1.18));
// the camps along the river and Buford's wing beyond it (on screen from "Here is how": the dark frame of the flash-back)
const CAMP = { cL: [1390, 520], cJ: [1520, 548], cH: [1300, 690], hq: [1372, 700] };
Object.entries(CAMP).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: id === "hq" ? "" : "X", t: T_HERE + 0.6 + i * 0.1 }));
const RW = { b1: [1655, 465, "cavalry"], b2: [1712, 498, "cavalry"], bi: [1700, 432, "infantry"] };
Object.entries(RW).forEach(([id, [x, y, ty]], i) => UNIT(id, "british", [x, y], ty, { ech: "X", t: T_HERE + 1.0 + i * 0.1, name: id === "b1" ? "BUFORD" : undefined, nameAt: T_BUF + 0.1 }));
// U6: into the dark before dawn on "Here is how it came to that", the light rising from "Out of it rode"
LIGHT("night", T_HERE + 0.2, 1.6, 0.95);
LIGHT("morning", T_OUT, 4.0, 0.6);
// plaque: the year until the day is spoken, then the day, then the watch
BW.date("9 JUNE 1863", T_9 + 0.05); SFX("tick", T_9 + 0.15);
BW.time(T_430 + 0.1, { hands: "04:30", header: "9 JUNE 1863", label: "Dawn" }); SFX("tick", T_430 + 0.2);
// U7: the clock chip, minutes ticking while Buford crosses
CHIP(T_430 + 0.15, END + 1, [[T_430 + 0.15, "BEFORE DAWN", "4:30 AM"], [T_FOG + 0.6, "BEFORE DAWN", "4:34 AM"], [T_OUT, "DAWN", "4:39 AM"], [T_CAMPS, "DAWN", "4:45 AM"]]);
[T_FOG + 0.6, T_OUT, T_CAMPS].forEach((t) => SFX("tick", t + 0.02));
// the fog on the ford (a pale wash only there, as in stuart m3b), thinning as Buford comes out of it
{ const F = GG.pin(`<div style="position:absolute;left:-200px;top:-140px;width:400px;height:280px;border-radius:50%;background:radial-gradient(closest-side,rgba(236,236,226,.55),rgba(236,236,226,.3) 55%,rgba(236,236,226,0))"></div>`, 1598, 488, {});
  gsap.set(F, { autoAlpha: 0 }); tl.to(F, { autoAlpha: 1, duration: 1.4 }, T_FOG - 0.2); tl.to(F, { autoAlpha: 0, duration: 3.0, ease: "sine.inOut" }, T_BUF + 0.6); }
PLACE_LABEL("Rappahannock", [1640, 420], T_RAPP + 0.05, { dx: 0, dy: -20, size: 24, rot: -28 });
// "Out of it rode John Buford's troopers, straight into Stuart's camps": over the ford and down the road (dust); Jones's camp is hit
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", T_STU + 0.05, { side: "up" });
const HIT = [1576, 514];
march("b1", [RW.b1.slice(0, 2), [1622, 480], [1597, 491], [1586, 503], HIT], T_OUT + 0.05, T_CAMPS - T_OUT + 0.2, { trail: false, dustSize: 20, dustOp: 0.45 });
march("bi", [RW.bi.slice(0, 2), [1640, 462], [1606, 484]], T_BUF + 0.2, 2.2, { trail: false, dustSize: 16, dustOp: 0.3 });
BW.hit("cJ", T_CAMPS + 0.45, { from: HIT, at: CAMP.cJ, loss: 0.08, marks: 1, until: END });
PULSE(STU.firstElementChild, END - 0.6, 1.15);
BW.legend(T_OUT + 0.5, END + 1, ARMIES);
}
