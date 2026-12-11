// TEST (map agent, Wayne #24): the kit draws the stony basemap; one unit on PLACE("stony_point"), camera s 2.6. Not a film scene.
// Build (from wayne/): python3 kit/build_scene.py test-stony stony --dur 4 --src test-stony --borrow
LIVING({ clouds: 0.06, light: "day" });
{ const p = PLACE("stony_point"); camera([[0, p[0], p[1], 2.6], [END, p[0] + 6, p[1], 2.6]]);
  UNIT("t1", "allies", p, "infantry", { ech: "X", name: "TEST" }); }
