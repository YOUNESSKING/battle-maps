/* OVERLAY over the battle scene s2 (paragraph h-2): two readings from the real pages, one after the other, in the strip under the lines (every unit of s2 stays above y 800).
   Each page shows its whole printed lines at once (no pan), so the marked words are complete: x-height about 25 and 27 px on the 1920 frame. */
D.init({pages:[],places:[],breathe:false});
const P=(s,n)=>D.P("h-2",s,n);
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="46px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
const tH=P("Hooker wrote"), tD=P("A Wisconsin major");
/* 1. Hooker's report */
const d1=CAP(D.doc(tH,tD-.3,{img:"doc_or19_p218.jpg",pageW:2509,pageH:4230,xh:31,pitch:68,scale:.8,w:1810,h:163,crop:[190,3743],bottom:22,rot:-.3,
 cap:"Maj. Gen. Joseph Hooker’s report · Official Records, vol. 19, part 1 (1887)",
 marks:[{rect:[2224,3744,208,62],t:P("cut as"),dur:.45,id:"mark-cut-as"},{rect:[211,3813,1412,62],t:P("closely"),dur:1.2,id:"mark-closely-knife"},
  {rect:[1790,3813,642,62],t:P("slain"),dur:1.9,id:"mark-slain-in-rows"},{rect:[211,3881,1352,62],t:P("precisely"),dur:1.8,id:"mark-precisely-ranks"}]}));
d1.el.querySelector(".pg img").style.filter="sepia(.45) brightness(1.08)";   // the scan is greenish: warmed so that it stands off the green map
/* 2. Dawes */
CAP(D.doc(tD,D.DUR-.4,{img:"doc_dawes_p90.jpg",pageW:2366,pageH:3860,xh:31,pitch:84,scale:.87,w:1810,h:147,crop:[200,2387],bottom:16,rot:.3,
 cap:"Maj. Rufus R. Dawes · Service with the Sixth Wisconsin Volunteers (1890)",
 marks:[{rect:[1660,2398,582,72],t:P("Men, I"),dur:1.5,id:"mark-men-i-can-not-say"},{rect:[234,2482,126,72],t:P("fell"),dur:.4,id:"mark-fell"},
  {rect:[402,2482,1552,72],t:P("They were"),dur:2.3,id:"mark-knocked-out"}]}));
