// M3A (m3-1, m3-2), Wayne #24, MOVE 3 THE FALLEN TIMBERS: St. Clair's defeat (4 Nov 1791) and the Western Confederacy's plan. Style W borrow look
// (LOCK v2 = r22), content only (no gunfire: the defeat is shown as BW.wipe / rout, no volleys; no BW.gl). Respectful framing: the Confederacy's boxes
// are drawn like any army (red side colour, NO flag, no portraits: name tags only).
// Build (from wayne/): python3 kit/build_scene.py m3a east m3-1 m3-2 --borrow
// Map `east` (z8). Map px: Fort Washington / Cincinnati 402,1011 (on the Ohio); St. Clair's field = Fort Recovery 352,700; Detroit 668,235 (baked name box
//   461-653 x 218-256; the flag pin goes SW of it on the west bank 545,305); the Maumee mouth / Fort Miamis 562,420 (pin 555,440); Pittsburgh 1221,693
//   (name box 916-1192 x 655-706); Philadelphia 2106,810 (name box 1940-2272 x 849-913).
// FACTS (FACT_NOTES move 3): 4 Nov 1791 St. Clair's army attacked at dawn by the Western Confederacy (Shawnee, Miami, Lenape and allies) under Blue
//   Jacket and Little Turtle; 600+ US soldiers killed, about a quarter of the US Army; the worst defeat at Native hands. The Confederacy held the Ohio
//   as the border, armed and supplied from British posts (Detroit, later Fort Miamis on the Maumee) kept on US soil; Washington appointed Wayne (1792).
// Beats (spoken words):
//   frame 0: title card MOVE 3 / THE FALLEN TIMBERS alone; "fourth of November": plaque 4 NOVEMBER 1791; "Ohio country": the carved river name;
//   "an American army": the blue column north of the Ohio, marching north up the Great Miami country; "Arthur St. Clair": his banner at its head;
//   "attacked at dawn": dawn light; "a confederacy of Native nations": six red boxes close round the column's head (no flag); "Shawnee": THE ARMIES;
//   "Blue Jacket" / "Little Turtle": name tags on two red boxes; "defending their lands": the red boxes pulse; "More than six hundred": card 600+
//   KILLED; "were killed": the head of the column wiped (BW.wipe), the tail breaks back south; "a quarter": the card's second part A QUARTER OF THE U.S.
//   ARMY; "It was the worst defeat": the camera pulls back.
//   m3-2: "The Confederacy's plan": wide overview; "the Ohio River": the river line glows red; "as the border": the red boxes spread along its north
//   bank; "from the British": a pulse on the forts' places; "who still kept forts": British flag pins at Detroit + the Maumee; "in the Northwest":
//   thin red supply arrows from the forts down to the red line; "In other words": a blue arrow west down the Ohio from Pittsburgh, "could not move
//   west": it stops at an ink cross; "Washington called Wayne back": Washington's banner at Philadelphia.
{
const P1 = "m3-1", P2 = "m3-2";
const T_NOV = at(P1, "fourth of November"), T_OHIO = at(P1, "Ohio country"), T_ARMY = at(P1, "an American army"), T_STC = at(P1, "Arthur St. Clair"),
  T_DAWN = at(P1, "attacked at dawn"), T_CONF = at(P1, "a confederacy of Native nations"), T_SHAW = at(P1, "Shawnee"), T_BJ = at(P1, "Blue Jacket"),
  T_LT = at(P1, "Little Turtle"), T_DEF = at(P1, "defending their lands"), T_600 = at(P1, "More than six hundred"), T_KILL = at(P1, "were killed"),
  T_QUART = at(P1, "a quarter"), T_WORST = at(P1, "It was the worst");
const T_PLAN = at(P2, "The Confederacy's plan"), T_OR = at(P2, "the Ohio River"), T_BORD = at(P2, "as the border"), T_ARMS = at(P2, "arms and supplies"),
  T_BRIT = at(P2, "from the British"), T_FORTS = at(P2, "who still kept forts"), T_NW = at(P2, "in the Northwest"), T_OW = at(P2, "In other words"),
  T_WEST = at(P2, "could not move west"), T_UNL = at(P2, "unless it beat"), T_WASH = at(P2, "Washington called Wayne back");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
// r1 (critic A #5): the close shot is framed WEST of the baked "Pittsburgh" name (box 916-1192), so nothing reads as western Pennsylvania: the frame
//   holds the Ohio at Fort Washington (Cincinnati) and the march north to St. Clair's field (Fort Recovery, 40.41 N -84.78 W, by the later Indiana
//   line); the pull-back on "It was the worst defeat" shows the field far west of Pittsburgh, south-west of the west end of Lake Erie and Detroit.
// polish r3 (critic B 2): open ~60 map px further south so the Ohio and its carved name sit inside the frame on "Ohio country"
camera([[0, 450, 910, 2.1], [T_ARMY + 0.6, 449, 900, 2.1], [T_CONF - 0.4, 446, 840, 2.12, "sine.inOut"], [T_CONF + 1.0, 440, 800, 2.15, "sine.inOut"], [T_KILL + 2.0, 440, 805, 2.15],
  [T_WORST + 1.5, 700, 700, 1.3, "sine.inOut"], [T_PLAN + 2.0, 1200, 700, 0.8, "power2.inOut"], [END, 1205, 705, 0.81]]);
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
// title card, plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE FALLEN TIMBERS</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_OHIO - 0.2 });
BW.dateNow("JULY 1781");
BW.date("4 NOVEMBER 1791", T_NOV + 0.1); SFX("tick", T_NOV + 0.2);
const ARMIES = [{ name: "United States", sub: "St. Clair's army", color: "#2c57b7" }, { name: "Western Confederacy", sub: "Shawnee · Miami · Lenape · allies", color: "#bc2528" }];
BW.legend(T_SHAW - 0.2, T_600 - 0.2, ARMIES);
BW.legend(T_WORST + 2.6, END + 1, ARMIES);   // steps out under the 600+ card
RIVER("ohio", "Ohio", T_OHIO + 0.05, { near: [520, 1050], side: "above", s: 1.4 });   // polish r3 (critic B 2): "below" was clipped at the bottom edge
// ---------------------------------------------------------------------------------------------------------------------------------
// "an American army under General Arthur St. Clair": a column marching north from the Ohio toward the upper Wabash (St. Clair's field)
// r1: the column starts on the north bank at Fort Washington (Cincinnati, 402,1011) and marches north up the Great Miami country to the field
const COLF = [[356, 712], [361, 752], [366, 792], [371, 832], [376, 872]], SH = [30, 112];
const COL = COLF.map((p, i) => { const id = "s" + i, p0 = [p[0] + SH[0], p[1] + SH[1]]; UNIT(id, "allies", p0, "infantry", { ech: "II", t: T_ARMY - 0.1 + i * 0.1 });
  march(id, [p0, [p[0] + SH[0] * 0.5, p[1] + SH[1] * 0.5], p], T_ARMY + 0.4, T_DAWN - T_ARMY - 0.3, { trail: false, dustSize: 12, dustOp: 0.35 }); return id; });
const STC = BANNER("stclair", "Arthur St. Clair", "us", "s0", T_STC + 0.05, { side: "up" });
// "attacked at dawn": dawn light; "a confederacy of Native nations": six red boxes close round the column's head (no flag)
LIGHT("morning", T_DAWN + 0.05, 1.6, 0.35);
const C = [364, 760], RING = [178, 212, 328, 2, 32, 148].map((a) => [C[0] + 112 * Math.cos(a * Math.PI / 180), C[1] + 92 * Math.sin(a * Math.PI / 180)]);
const NM = { w2: "BLUE JACKET", w4: "LITTLE TURTLE" }, NT = { w2: T_BJ + 0.05, w4: T_LT + 0.05 };
const W = RING.map((p, i) => { const id = "w" + i, f = [C[0] + (p[0] - C[0]) * 1.8, C[1] + (p[1] - C[1]) * 1.8];
  UNIT(id, "british", f, "infantry", { ech: "", t: T_CONF - 0.2 + i * 0.1, name: NM[id] || "", nameAt: NT[id] });
  march(id, [f, p], T_CONF + 0.2 + i * 0.1, 2.2, { trail: false, dustSize: 14, dustOp: 0.4 }); return id; });
["w2", "w4"].forEach((id) => tl.to(B.units[id].el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, NT[id] + 4.0));
W.forEach((id, i) => PULSE(BLK(id), T_DEF + 0.2 + i * 0.06, 1.15));
// "More than six hundred American soldiers were killed in one morning, about a quarter of the whole United States Army"
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:58px;letter-spacing:0.05em;color:#f7f3ea;white-space:nowrap">600+ KILLED<span class="q4" style="color:#c9b48a"> &#183; A QUARTER OF THE U.S. ARMY</span></div>`, "", 850, T_600 + 0.05, T_WORST + 2.2);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("hit", T_600 + 0.1);
  const q = GC.querySelector(".q4"); gsap.set(q, { autoAlpha: 0 }); tl.to(q, { autoAlpha: 1, duration: 0.35 }, T_QUART + 0.05); SFX("tick", T_QUART + 0.1); }
["s0", "s1", "s2"].forEach((id, i) => BW.wipe(id, T_KILL + 0.1 + i * 0.25, { from: RING[i % 3], at: COLF[i], marks: 0 }));
// polish r3 (critic A 3): BW.wipe fades the box + tag but not the echelon mark: the "II" ticks leave with their boxes
["s0", "s1", "s2"].forEach((id, i) => { const e = B.units[id].el.querySelector(".fxk-size"); if (e) tl.to(e, { autoAlpha: 0, duration: 0.8 }, T_KILL + 0.3 + i * 0.25); });
tl.to(STC, { autoAlpha: 0, duration: 1.2 }, T_KILL + 0.5);
["s3", "s4"].forEach((id, i) => { march(id, [COLF[3 + i], [COLF[3 + i][0] + 30, COLF[3 + i][1] + 18]], T_KILL + 0.6 + i * 0.2, 3.0,   // polish r3: a short break back south, above the 600+ card, inside the frame
    { trail: false, dustSize: 16, dustOp: 0.45 });
  BW.hit(id, T_KILL + 0.3 + i * 0.15, { from: C, at: COLF[3 + i], loss: 0.12, marks: 1, until: T_PLAN }); });
hideU(["s0", "s1", "s2"], T_WORST + 0.5); hideU(["s3", "s4"], T_PLAN + 0.6);
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-2 "hold the Ohio River as the border": the river line glows red, the red boxes spread along its north bank
const OH = GD.rivers.ohio;
{ const g = inkTrace(OH, T_OR + 0.05, T_OR + 3.4, 5.0); g.setAttribute("stroke", "#bc2528"); }
const BORDER = [[300, 985], [455, 1010], [610, 1040], [760, 1050], [880, 985], [990, 880]];
W.forEach((id, i) => march(id, [RING[i], BORDER[i]], T_PLAN + 0.4 + i * 0.1, T_BORD - T_PLAN + 1.4, { trail: false, dustSize: 18, dustOp: 0.4 }));
// "arms and supplies from the British, who still kept forts on American soil in the Northwest": flag pins at Detroit + the Maumee, supply arrows
const DET = [545, 305], MAU = [555, 440];
focus([600, 380], 150, T_BRIT + 0.05, T_FORTS + 2.4);
SIDEFLAG("gb", DET, T_FORTS + 0.05); SIDEFLAG("gb", MAU, T_FORTS + 0.35);
arw({ pts: [[560, 470], [520, 650], [470, 860], [455, 980]], side: "rome", t: T_NW + 0.05, dur: 1.0, width: AW(0.8, 7) });
arw({ pts: [[600, 470], [700, 680], [780, 900], [770, 1020]], side: "rome", t: T_NW + 0.35, dur: 1.0, width: AW(0.8, 7) });
W.forEach((id, i) => PULSE(BLK(id), T_ARMS + 0.1 + i * 0.05, 1.15));
// "In other words, the young United States could not move west at all": a blue arrow down the Ohio from Pittsburgh stops at an ink cross
const OHW = OH.filter((q) => q[0] < 1180 && q[0] > 860 && q[1] > 640);
arw({ pts: [[1180, 700], ...OHW.filter((q, i) => i % 2 === 0)], side: "carth", t: T_OW + 0.4, dur: 1.4, width: AW(0.8, 8) });
{ const X = OHW[OHW.length - 1] || [880, 1000];
  pinS(GG.pin(`<svg width="54" height="54" viewBox="-27 -27 54 54" style="display:block;overflow:visible"><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#1a1410" stroke-width="12" stroke-linecap="round"/>
  <path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#d3242b" stroke-width="7" stroke-linecap="round"/></svg>`, X[0] - 30, X[1] + 10, { t: T_WEST + 0.05, until: T_WASH - 0.2 })); SFX("hit", T_WEST + 0.1); }
W.forEach((id, i) => PULSE(BLK(id), T_UNL + 0.6 + i * 0.05, 1.15));
// "Washington called Wayne back": Washington's banner at Philadelphia (the capital)
BANNER("washington", "George Washington", "us", [2106, 800], T_WASH + 0.05, { side: [-230, 0] });   // stake west of Philadelphia: clear of the New York name
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 50, 55], { show: true });
}
