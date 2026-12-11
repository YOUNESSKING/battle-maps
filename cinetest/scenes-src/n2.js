// N2 (c-6b, round 3 two-minute version): frame 0 = c4's opening frame (the hill held, evening light). "Fourteen hours of fighting" (chip) ->
//   wide: THE LARGEST CAVALRY BATTLE OF THE WAR -> casualty card UNION ABOUT 900 / CONFEDERATE ABOUT 500 -> Pleasonton's banner -> "without ever
//   finding Lee's infantry": the camera travels south-west to Culpeper, Lee's infantry, never found (ring + pulse; pays off the stakes line) ->
//   holds there to the end: the headline card (assembly) covers the cut into c4.
// Build (from cinetest/): bash tools_ct/build_ct.sh n2 c-6b c-6b
{
const P = "c-6b";
const T_14 = at(P, "Fourteen hours"), T_LARG = at(P, "The largest"), T_NINE = at(P, "About nine hundred"), T_FIVE = at(P, "about five hundred"),
  T_CMD = at(P, "the Union commander"), T_PLE = at(P, "Alfred Pleasonton"), T_BACK = at(P, "rode back"), T_WITH = at(P, "without ever"), T_INF = at(P, "Lee's infantry");
LIVING({ clouds: 0.03, light: "afternoon", lightK: 0.3 });
RIDGE(0);
camera([[0, 1400, 712, 2.4], [T_LARG, 1440, 690, 1.45, "power2.inOut"], [T_CMD, 1450, 686, 1.38, "sine.inOut"], [T_PLE + 0.2, 1500, 640, 1.5, "sine.inOut"],
  [T_BACK + 0.2, 1480, 660, 1.45, "sine.inOut"], [T_WITH, 900, 960, 1.3, "power2.inOut"], [END, 860, 975, 1.42, "sine.inOut"]]);
BW.time(0, { header: "9 JUNE 1863", label: "Evening" }); NOW0(BW.O.root.querySelector(".pdate"));
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
HATCH([[[1318, 640], [1372, 620], [1448, 640], [1500, 676], [1498, 720], [1440, 735], [1380, 745], [1330, 735], [1306, 700]]], "allies", 0);
PLACE_LABEL("Fleetwood Hill", [1335, 668], 0, { dx: -150, dy: -30, size: 28, hold: 1e3 });
const BL = { cJ: [1440, 712], cH: [1366, 722], cL: [1402, 620], hq: [1318, 640] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
UNIT("gn", "allies", [1405, 712], "artillery", { ech: "" });
UNIT("mc", "allies", [1345, 688], "cavalry", { ech: "" });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" }); NOW0(STU);
const RD = { g1: [1430, 820], g2: [1530, 790], gi: [1580, 770], b1: [1490, 512], b2: [1540, 500], bi: [1440, 526] };
Object.entries(RD).forEach(([id, p]) => UNIT(id, "british", p, id.endsWith("i") ? "infantry" : "cavalry", { ech: "X" }));
// "Fourteen hours of fighting."
CHIP(T_14 + 0.1, T_WITH, [[T_14 + 0.1, "9 JUNE 1863", "14 HOURS"]]); SFX("tick", T_14 + 0.12);
// "The largest cavalry battle of the war." (one big card at a time)
const CARD = (html, t, until) => { const el = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:12px 48px 16px;background:rgb(14,12,10);border-top:6px solid #c9b48a;box-shadow:0 20px 44px rgba(0,0,0,.6)">${html}</div>`,
  "left:0;right:0;top:820px;display:flex;justify-content:center;transform-origin:50% 40%;"); slam(el, t, { from: 1.35, shake: false, sfx: false, until }); return el; };
CARD(`<div style="font-size:24px;letter-spacing:0.38em;color:#c9b48a">BRANDY STATION</div><div style="font-size:58px;letter-spacing:0.08em;color:#f7f3ea">THE LARGEST CAVALRY BATTLE OF THE WAR</div>`, T_LARG + 0.05, T_NINE - 0.25);
// casualty card on its words
const COLS = (side, col, n) => `<div style="padding:4px 46px;text-align:center"><div style="font-size:24px;letter-spacing:0.32em;color:${col}">${side}</div>
  <div style="font-size:68px;letter-spacing:0.04em;color:#f7f3ea;line-height:1.05">ABOUT ${n}</div><div style="font-size:18px;letter-spacing:0.3em;color:#c9b48a">CASUALTIES</div></div>`;
CARD(`<div style="display:flex;align-items:center">${COLS("UNION", "#e3a097", "900")}<div style="width:2px;height:110px;background:rgba(201,180,138,.45)"></div>${COLS("CONFEDERATE", "#9fb8e3", "500")}</div>`,
  T_NINE + 0.05, T_CMD - 0.2);
// "And the Union commander, Alfred Pleasonton, rode back across the river"
const PLB = BANNER("pleasonton", "Alfred Pleasonton", "gb", "b2", T_PLE - 0.05, { side: "ne", until: T_WITH + 0.4 });
["b1", "b2", "bi", "g1", "g2", "gi"].forEach((id, k) => PULSE(BLK(id), T_BACK + k * 0.06, 1.12));
// "without ever finding Lee's infantry": Culpeper, the infantry the whole fight never reached (ring + pulse)
const INF = { i1: [650, 940], i2: [770, 920], i3: [880, 1000], i4: [790, 1075], i5: [660, 1080] };
Object.entries(INF).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_WITH - 0.3 + i * 0.1 }));
const LEEB = BANNER("lee", "Robert E. Lee", "sc", [742, 958], T_INF - 0.05, { side: "nw" });
const RG = GRING([765, 1000], T_INF + 0.1, END + 1, 150); SFX("hit", T_INF + 0.25);
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_INF + 0.4 + i * 0.06, 1.15));
}
