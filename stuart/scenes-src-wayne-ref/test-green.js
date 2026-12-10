// TEST (map agent, Wayne #24): the kit draws the green basemap; one unit on PLACE("green_spring"), camera s 2.0. Not a film scene.
// Build (from wayne/): python3 kit/build_scene.py test-green green --dur 4 --src test-green --borrow
LIVING({ clouds: 0.06, light: "day" });
{ const p = PLACE("green_spring"); camera([[0, p[0], p[1], 2.0], [END, p[0] + 6, p[1], 2.0]]);
  UNIT("t1", "allies", p, "infantry", { ech: "X", name: "TEST" }); }
