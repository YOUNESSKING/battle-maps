// K3A (ch3-1), Battle 27 "After the Little Bighorn", CHAPTER 3 FIFTY-FOUR HOURS: Grant Marsh drives the steamer Far West from the mouth of the
// Bighorn down the Yellowstone and the Missouri to Bismarck (3-5 July 1876). Style W borrow look (LOCK v2 = r22), content only. No gunfire (no
// smoke preset; BW.gl not called). No unit boxes (the steamer only): no THE ARMIES.
// Build (from littlebighorn/): python3 kit/build_scene.py k3a plains ch3-1 ch3-1 --borrow
// Map `plains` (z7, 1.17 px/km). Route = kit/data/river_lines.json yellowstone_p (from the Bighorn mouth 46.16N 107.46W) + missouri_p (from the
//   Yellowstone mouth to Bismarck 46.81N 100.78W), projected with the plains bake: Bighorn mouth 1125,737 .. Yellowstone mouth 1442,494 .. Bismarck
//   1733,652 (painted unlabelled town).
// FACTS (FACT_NOTES 1 "The run"): left the Bighorn mouth 3 July 1876; ~710 miles ("more than seven hundred", as spoken) in 54 hours; tied up at
//   Bismarck 11 p.m. 5 July; Marsh 1906: "the quickest time ever made by any western steamboat for like distance" (the card shows only the spoken
//   words "the quickest time ever made by any western steamboat"). Grant Marsh = a captain, not a general: a name tag, no banner.
// Voice (scene s; pauses 1.62-2.00, 3.97-4.56, 10.35-10.76, 11.54-12.10, 14.36-14.72, 16.00-16.66, 18.55-19.01, 23.84-24.39, 28.29-29.08):
//   "Grant Marsh" ~1.1 | "mouth of the Bighorn" ~5.3 | "third of July" ~7.0 | "drove the Far West" ~8.1 | "the Yellowstone" ~9.8 | "the Missouri" ~11.1
//   | "day and night" ~11.7 | "seven hundred miles" ~13.3 | "Bismarck" ~14.7 | "fifty-four hours" ~17.6 | "the quickest time" ~20.2 | "tied up at
//   Bismarck" ~24.5 | "eleven o'clock" ~25.9 | "fifth of July" ~28.1.
// Beats: frame 0 the title card CHAPTER 3 / FIFTY-FOUR HOURS alone over the Bighorn mouth (to the pause at 1.6, held to 3.9 as nothing competes);
//   the steamer at the mouth from 2.0 with its tag GRANT MARSH · CAPTAIN; "Bighorn": carved river name; "third of July": plaque 3 JULY 1876;
//   "drove the Far West": it casts off (steady speed to Bismarck), a sepia ink wake trails it the whole way, tag FAR WEST; "Yellowstone" /
//   "Missouri": carved names on their words; "day and night": the light goes night / day / night / day as it runs; "seven hundred miles": the
//   camera has pulled out over the whole route, card MORE THAN 700 MILES; "Bismarck": the label on the painted town; "fifty-four hours": card
//   54 HOURS; "the quickest time": the parchment note (the spoken words); "tied up at Bismarck": the steamer arrives, the camera pushes in, the
//   light turns to night; "eleven o'clock": the watch 23:00; "fifth of July": 5 JULY 1876.
{
const P = "ch3-1";
const T_MARSH = at(P, "Grant Marsh"), T_MOUTH = at(P, "mouth of the Bighorn"), T_BH = at(P, "Bighorn"), T_3JUL = at(P, "third of July"),
  T_DROVE = at(P, "drove the Far West"), T_FW = at(P, "Far West"), T_YS = at(P, "the Yellowstone"), T_MO = at(P, "the Missouri, day"),
  T_DAY = at(P, "day and night"), T_700 = at(P, "seven hundred miles"), T_BIS = at(P, "Bismarck, in Dakota"), T_54 = at(P, "fifty-four hours"),
  T_SAID = at(P, "He said later"), T_QUICK = at(P, "the quickest time"), T_TIED = at(P, "He tied up"), T_11 = at(P, "eleven o'clock"),
  T_5JUL = at(P, "fifth of July");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const ROUTE = [[1125, 737], [1129, 729], [1139, 723], [1147, 717], [1157, 718], [1167, 718], [1179, 721], [1189, 724], [1204, 720], [1215, 722], [1228, 722],
  [1239, 720], [1249, 715], [1261, 713], [1271, 705], [1279, 695], [1290, 686], [1298, 676], [1306, 667], [1311, 655], [1325, 652], [1337, 646], [1350, 644],
  [1361, 637], [1369, 627], [1374, 613], [1381, 602], [1386, 592], [1395, 588], [1405, 578], [1411, 567], [1417, 556], [1423, 544], [1430, 533], [1438, 524],
  [1441, 517], [1444, 503], [1442, 494], [1448, 498], [1467, 477], [1487, 493], [1520, 474], [1555, 476], [1565, 506], [1590, 519], [1611, 547], [1645, 554],
  [1677, 559], [1690, 591], [1714, 599], [1720, 622], [1724, 634]];
const BIS = [1733, 652], T_GO = T_DROVE + 0.1, T_ARR = T_TIED + 0.15;
camera([[0, 1215, 712, 2.7], [T_3JUL, 1205, 712, 2.75, "sine.inOut"], [T_700 - 0.2, 1440, 612, 2.05, "power2.inOut"], [T_QUICK, 1470, 606, 2.0, "sine.inOut"],
  [T_ARR + 0.4, 1690, 628, 2.6, "power2.inOut"], [END, 1712, 636, 2.75, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// the chapter title card (alone from frame 0)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">FIFTY-FOUR HOURS</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: 3.9 });
BW.dateNow("1876");
BW.date("3 JULY 1876", T_3JUL + 0.1); SFX("tick", T_3JUL + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// the steamer: waits at the Bighorn mouth from 2.0, casts off on "drove the Far West", steady speed to Bismarck
const U0 = (T_GO - 2.0) / (T_ARR - 2.0);
const FW = ship("transport", ROUTE, 2.0, T_ARR - 2.0, null, { s: 34, n: 90, ease: (u) => Math.max(0, (u - U0) / (1 - U0)) });
gsap.set(FW.el, { autoAlpha: 0 }); tl.to(FW.el, { autoAlpha: 1, duration: 0.5 }, 2.0);
const TAG = (txt, t, until, top) => { const d = document.createElement("div");
  d.style.cssText = `position:absolute;left:50%;top:${top}px;transform:translate(-50%,0);white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.2em;color:#f7f3ea;background:rgba(27,25,20,.9);padding:2px 10px;border-left:4px solid #2c57b7`;
  d.textContent = txt; FW.sv.parentElement.style.position = "relative"; FW.sv.parentElement.appendChild(d); gsap.set(d, { autoAlpha: 0 });
  tl.to(d, { autoAlpha: 1, duration: 0.35 }, t); tl.to(d, { autoAlpha: 0, duration: 0.4 }, until); return d; };
TAG("GRANT MARSH · CAPTAIN", 2.05, T_DROVE - 0.3, 46);
TAG("FAR WEST", T_FW + 0.05, T_FW + 3.6, 46);
// the wake: a sepia ink line drawn behind the steamer, in step with it (stays for the whole run)
const WAKE = document.createElementNS(NSs, "path"); WAKE.setAttribute("d", "M" + ROUTE.map((q) => q.join(" ")).join(" L"));
Object.entries({ fill: "none", stroke: "#f3e7c2", "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.9 }).forEach(([k, v]) => WAKE.setAttribute(k, v)); WAKE.setAttribute("stroke-width", 1.6);
OVL.appendChild(WAKE); onCam((s) => WAKE.setAttribute("stroke-width", (3.2 / s).toFixed(3)));
{ const L = WAKE.getTotalLength(); gsap.set(WAKE, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(WAKE, { attr: { "stroke-dashoffset": 0 }, duration: T_ARR - T_GO, ease: "none" }, T_GO); }
SFX("whoosh", T_GO);
// the rivers, each on its word
RIVER("bighorn_p", "Bighorn", T_BH + 0.05, { near: [1112, 772], side: "left", size: 30 });
RIVER("yellowstone_p", "Yellowstone", T_YS + 0.1, { near: [1250, 700], side: "below", size: 30 });
RIVER("missouri_p", "Missouri", T_MO + 0.1, { near: [1560, 470], side: "above", size: 30 });
// "day and night": the light runs through the nights of the voyage, and it is night when she ties up
LIGHT("night", T_DAY + 0.1, 1.0); LIGHT("day", T_DAY + 2.3, 1.0); LIGHT("night", T_54 + 0.2, 1.0); LIGHT("day", T_54 + 2.4, 1.0); LIGHT("night", T_TIED + 0.6, 1.4);
// the numbers, one card at a time
{ const C1 = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:66px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">MORE THAN 700 MILES</div>`, "", 860, T_700 + 0.05, T_BIS + 1.6);
  C1.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
PLACE_LABEL("Bismarck", BIS, T_BIS + 0.05, { size: 28, dy: -44 });
{ const C2 = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:78px;letter-spacing:0.08em;color:#f7f3ea;white-space:nowrap">54 HOURS</div>`, "", 850, T_54 + 0.05, T_SAID + 0.2);
  C2.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("tick", T_54 + 0.1); }
// "the quickest time ever made by any western steamboat": the parchment note (the spoken words)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">GRANT MARSH &middot; LATER</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;the quickest time ever made by any western steamboat&rdquo;</div></div>`,
  "left:0;right:0;top:770px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_QUICK - 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_TIED - 0.2); SFX("tick", T_QUICK);
// "He tied up at Bismarck": the light ring on the landing; "eleven o'clock": the watch; "fifth of July": the day
focus(BIS, 70, T_ARR, END + 1);
BW.time(T_11 + 0.1, { hands: "23:00", header: "JULY 1876" }); SFX("tick", T_11 + 0.2);
BW.time(T_5JUL + 0.1, { hands: "23:00", header: "5 JULY 1876" });
if (GD.var.audit) LABEL_AUDIT([3, 7, 10, 13, 16, 19, 22, 25, 28], { show: true });
}
