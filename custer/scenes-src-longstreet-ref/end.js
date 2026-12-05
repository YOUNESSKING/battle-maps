// END (end-1, end-2), Longstreet #22: after the war, the method, the final question. Style W borrow look (LOCK v2 = r22), content only.
// Build (from longstreet/): python3 kit/build_scene.py end nva end-1 end-2 --borrow
// Map `nva` (z10), calm wide (no armies, no smoke). Map px: Wilderness ~1186,1385; Manassas ~1310,912; Washington 1685,838 (baked);
//   Fredericksburg 1376,1390 (baked); Culpeper 986,1232; Orange 901,1443.
// FACT_NOTES ending: after the war he stayed Grant's friend; many former comrades shunned him (one neutral line, no party); died 2 Jan 1904,
//   Gainesville, Georgia, aged 82 ("Georgia" is off this map: no label).
// Beats (spoken words):
//   end-1 frame 0: the calm wide map, Longstreet's banner, the plaque OCTOBER 1864 (as m3d ends). "Ulysses Grant": Grant's banner beside his
//   (the friendship pay-off); "never forgave him": Grant's banner steps away, Longstreet's stands alone; "nineteen oh four": plaque 1904, his
//   banner dips; "Wait for the mistake. Hit one point. Find the hidden road.": the method card THE LONGSTREET METHOD lights 1-2-3 on the words.
//   end-2: BW.O.engage.final (the three numbered cards on "One", "Two", "three"; "1, 2 OR 3?" on "Tell us in the comments"); the cards are gone by ~619 s
//   (scene ~29.9 s; "Tell us" is spoken at ~618.1 s): the last stretch keeps the map clean for the YouTube end screen (only the corner subscribe button, on "Subscribe").
{
const P1 = "end-1", P2 = "end-2";
const T_AFTER = at(P1, "After the war"), T_UG = at(P1, "Ulysses Grant"), T_COMR = at(P1, "many of his old comrades"), T_NEVER = at(P1, "never forgave him"),
  T_DIED = at(P1, "He died in Georgia"), T_1904 = at(P1, "nineteen oh four"), T_82 = at(P1, "at eighty-two"),
  T_S1 = at(P1, "Wait for the mistake"), T_S2 = at(P1, "Hit one point"), T_S3 = at(P1, "Find the hidden road");
const T_SO = at(P2, "So which was"), T_ONE = at(P2, "One, the wait"), T_TWO = at(P2, "Two, the column"), T_THREE = at(P2, "Or three"),
  T_TELL = at(P2, "Tell us in the comments"), T_WHICH = at(P2, "which commander we should cover next"), T_SUB = at(P2, "Subscribe");
const T_CLEAN = T_TELL + 1.2;   // the final cards leave ~1 s after "1, 2 OR 3?" (~619 s film time): clean map for the end screen
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.25 });
camera([[0, 1220, 1220, 1.5], [T_UG, 1226, 1214, 1.48], [T_DIED, 1250, 1180, 1.3, "power2.inOut"], [T_S1, 1280, 1150, 1.12, "power2.inOut"],
  [T_SO, 1300, 1120, 1.02, "power2.inOut"], [END, 1310, 1110, 0.98]]);
BW.dateNow("OCTOBER 1864"); BW.date("OCTOBER 1864", 0.01, undefined, false, { month: "1864", day: "October", note: "x" });   // the two-line plaque as m3d ends
// ---------------------------------------------------------------------------------------------------------------------------------
// "After the war, he stayed friends with Ulysses Grant": the two banners side by side on the quiet map (between the old battlefields)
const LSB = BANNER("longstreet", "James Longstreet", "sc", [1150, 1262], 0, { side: "up" });
const GRB = BANNER("grant", "Ulysses Grant", "gb", [1236, 1250], T_UG + 0.05, { side: "up", until: T_NEVER + 0.8 });
// "many of his old comrades never forgave him for it": Longstreet's banner stands alone (Grant's steps away); a faint pulse
tl.fromTo(LSB.firstElementChild, { scale: 1 }, { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, T_COMR + 0.1);
// "He died in Georgia in nineteen oh four, at eighty-two": the plaque, the banner dips (respect) and stays
BW.date("1904", T_1904 + 0.05); SFX("tick", T_1904 + 0.15);
BW.dip(LSB, T_82 + 0.1);
tl.to(LSB, { autoAlpha: 0, duration: 0.8 }, T_SO - 0.4);
// the three spoken method lines light the card 1-2-3
GG.METHOD = ["WAIT FOR THE MISTAKE", "HIT ONE POINT", "FIND THE HIDDEN ROAD"]; GG.METHOD_TITLE = "THE LONGSTREET METHOD";
{ const MC = GG.method(3, T_S1 - 0.2, T_SO - 0.2, [T_S1 - 0.05, T_S2 - 0.05, T_S3 - 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "210px"; }
// ---------------------------------------------------------------------------------------------------------------------------------
// end-2: the final question (the locked overlay's GM-styled BW.O.engage.final; silent, so the old card's kit SFX are added here): the numbered
// cards on the spoken numbers, "1, 2 OR 3?" + the comments line on "Tell us in the comments", the next-commander line on its words; the
// cards + dim leave at T_CLEAN (clean map for the end screen); the corner subscribe on "Subscribe" stays to the end
BW.O.engage.final({ moves: [["THE WAIT", "1862"], ["THE GAP", "1863"], ["THE HIDDEN ROAD", "1864"]], tShow: T_SO - 0.1, tNums: [T_ONE, T_TWO, T_THREE],
  q: "WHICH WAS HIS GREATEST MOVE?", ask: "1, 2 OR 3?", tAsk: T_TELL - 0.1, extra: "TELL US WHICH COMMANDER WE SHOULD COVER NEXT", tExtra: T_WHICH - 0.2,
  tSub: T_SUB - 0.3, subUntil: T_SUB + 2.2, until: T_CLEAN });   // critic B r1 fix 10: the subscribe clears within ~2 s (clean end-screen tail)
{ const EF = [...BW.O.root.querySelectorAll(".eng-fin")].pop(), hd = EF.querySelector(".sb");   // "TELL US IN THE COMMENTS" only on its words
  gsap.set(hd, { autoAlpha: 0 }); tl.fromTo(hd, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_TELL); }
[T_ONE, T_TWO, T_THREE].forEach((t) => SFX("hit", t)); SFX("hit", T_TELL - 0.1);
[1.28, 1.6, 1.85].forEach((d) => SFX("tick", T_SUB - 0.3 + d));
// BW.tilt([[0, 6, 1.05], [END, 6.3, 1.052]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
}
