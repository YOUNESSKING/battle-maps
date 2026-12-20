// M2B (m2-2), Hancock #26, MOVE 2 THE FIVE MINUTES: late afternoon 1 July 1863, Hancock rides onto Cemetery Hill; junior to Howard, but
// Meade's written order puts him in charge; he rallies the broken corps, places arriving regiments and guns, sends troops to Culp's Hill.
// Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset; BW.gl not called).
// Build (from hancock/): python3 kit/build_scene.py m2b gettys m2-2 m2-2 --borrow
// Map `gettys` (z14). Map px: Cemetery Hill 1097,753; Culp's Hill 1194,783; the town 1077,616 (baked name ~916-1056 x 616-632: keep off);
//   the Taneytown road / Baltimore Pike come up from the south (~1100 / ~1260 x 960).
// FACTS (FACT_NOTES move 2): arrival ~3:00-4:30 pm ("late that afternoon"); junior to Howard; Meade's written order (1:10 pm) "assume command";
//   rallied the I and XI Corps men, placed arriving regiments and guns, troops to Culp's Hill (his report names Wadsworth: we say "troops", no tag).
//   No scene between Hancock and Howard is shown (Hancock denied one).
// Voice (voice.wav pauses, scene s): 2.63-3.22, 5.36-5.65, 6.66-7.11, 9.75-10.32, 12.39-12.76, 15.68-16.07, 18.13-18.36, 19.03-19.73 (end).
// Beats: frame 0 = m2a's last frame (1090,720 x2.4): the broken I / XI Corps boxes on the hill, the red boxes at the town's west edge, Lee's
//   banner. "Hancock rode onto the hill": a blue rider box up the Taneytown road onto the hill + Hancock's banner; "late that afternoon": the
//   plaque reads Late afternoon; (Lee's banner leaves); "the general already there": the XI Corps box pulses; "Oliver Howard": his banner;
//   "written order": parchment note MEADE'S ORDER / put Hancock in charge (the spoken words); "in charge": Hancock's banner pulses; "He stopped
//   running men": the scattered boxes form a line on the hill; "arriving regiments and guns": a blue box and two gun boxes come up from the
//   south and take their places; "sent troops to the hill on its right": a box marches to Culp's Hill; "Culp's Hill": the carved label (carried
//   into m2c frame 0). Last frame (1110,745 x2.35).
{
const P = "m2-2";
const T_RODE = at(P, "Hancock rode onto the hill"), T_LATE = at(P, "late that afternoon"), T_JUN = at(P, "He was junior"), T_ALREADY = at(P, "the general already there"),
  T_HOW = at(P, "Oliver Howard"), T_WRIT = at(P, "written order"), T_CHARGE = at(P, "in charge"), T_STOP = at(P, "He stopped running men"), T_PLACED = at(P, "placed arriving regiments"),
  T_GUNS = at(P, "and guns along the hill"), T_SENT = at(P, "and sent troops"), T_CULP = at(P, "Culp's Hill");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
camera([[0, 1090, 720, 2.4], [T_RODE + 2.2, 1085, 740, 2.45, "sine.inOut"], [T_WRIT, 1088, 742, 2.45], [T_STOP + 0.4, 1095, 755, 2.3, "sine.inOut"],
  [T_SENT + 0.2, 1105, 755, 2.3], [END, 1110, 745, 2.35, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// plaque (m2a's 1 JULY 1863), THE ARMIES (as m2a ends)
BW.dateNow("1 JULY 1863");
BW.time(T_LATE + 0.1, { header: "1 JULY 1863", label: "Late afternoon" }); SFX("tick", T_LATE + 0.2);
const ARMIES = [{ name: "Union", sub: "Hancock, Howard", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2a's end: the broken I / XI Corps boxes on the hill (shaken), the red boxes at the town's edges, Lee's banner (west)
const BL = { i1: [1036, 742], i2: [996, 792], i3: [1058, 806], x1: [1098, 734], x2: [1160, 748], x3: [1124, 806] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const RD = { h1: [866, 528], h2: [870, 668], h3: [912, 720], e1: [1000, 440], e2: [1110, 440], e3: [1222, 462] };
Object.entries(RD).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
BANNER("lee", "Robert E. Lee", "gb", "h2", 0, { side: "sw", until: T_LATE + 0.6 });
// "Hancock rode onto the hill late that afternoon": a rider up the Taneytown road onto the hill, his banner
UNIT("hq", "allies", [1104, 958], "cavalry", { ech: "" });
march("hq", [[1104, 958], [1098, 900], [1086, 840], [1080, 784]], T_RODE + 0.1, 2.4, { trail: true, dustSize: 14, dustOp: 0.45 });   // up onto the hill, among its boxes
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", T_RODE + 0.15, { side: "sw" });
// "He was junior to the general already there, Oliver Howard": the XI Corps box pulses, Howard's banner
PULSE(BLK("x2"), T_ALREADY + 0.4, 1.18);
const HOW = BANNER("howard", "Oliver O. Howard", "us", "x2", T_HOW + 0.05, { side: "ne" });
// the red boxes at the town's edge edge forward a little (still there, watching the hill)
const RD1 = { h2: [884, 682], h3: [930, 728] };
Object.entries(RD1).forEach(([id, p], i) => march(id, [RD[id], p], 3.0 + i * 0.2, 2.0, { trail: false, dustSize: 12, dustOp: 0.35 }));
// "but Meade's written order put Hancock in charge": parchment note (the spoken words), Hancock's banner pulses
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">MEADE'S WRITTEN ORDER &middot; 1 JULY 1863</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">Hancock in charge</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_WRIT + 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_STOP - 0.1); SFX("tick", T_WRIT + 0.1);
PULSE(HAN.firstElementChild, T_CHARGE + 0.1, 1.15);
// "He stopped running men with his voice": the scattered boxes form one line along the crest of the hill
const LN = { i2: [968, 782], i1: [1030, 748], x1: [1094, 742], x2: [1160, 754], i3: [1040, 814], x3: [1120, 816] };
Object.entries(LN).forEach(([id, p], i) => march(id, [BL[id], p], T_STOP + 0.15 + i * 0.1, 1.6, { trail: false, dustSize: 12, dustOp: 0.4 }));
Object.keys(LN).forEach((id, i) => PULSE(BLK(id), T_STOP + 2.0 + i * 0.06, 1.12));
// "placed arriving regiments and guns along the hill": a fresh box and two guns come up from the south to the flanks of the line
UNIT("n1", "allies", [1196, 956], "infantry", { ech: "XX", t: T_PLACED + 0.05 });
march("n1", [[1196, 956], [1180, 900], [1166, 872]], T_PLACED + 0.3, 1.8, { trail: true, dustSize: 14, dustOp: 0.45 });
UNIT("g1", "allies", [1280, 950], "artillery", { ech: "", t: T_GUNS - 0.1 });
UNIT("g2", "allies", [930, 950], "artillery", { ech: "", t: T_GUNS });
march("g1", [[1280, 950], [1262, 860], [1250, 780], [1216, 718]], T_GUNS + 0.2, 2.2, { trail: true, dustSize: 14, dustOp: 0.45 });
march("g2", [[930, 950], [922, 880], [912, 818]], T_GUNS + 0.3, 1.8, { trail: true, dustSize: 14, dustOp: 0.45 });
// "and sent troops to the hill on its right, Culp's Hill": a box marches to Culp's Hill; the carved label on its word
march("x3", [LN.x3, [1162, 820], [1200, 802]], T_SENT + 0.15, 2.3, { trail: true, dustSize: 14, dustOp: 0.45 });
PLACE_LABEL("Culp's Hill", [1200, 802], T_CULP + 0.05, { dx: 0, dy: 26, size: 26 });
if (GD.var.audit) LABEL_AUDIT([1, 4, 8, 11, 14, 17, 19.5], { show: true });
}
