/* OVERLAY scene over the battle scene q2 (tools/overlay_km.py photographs it with a true alpha; the sheet and the desk are switched off).
   Shelby's own account, 1823: the marked words are the spoken ones. */
D.init({pages:[],places:[],breathe:false});
const P=(s,n)=>D.P("q-2",s,n), IMG="doc_draper_p566.jpg";
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="50px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
CAP(D.doc(P("never denied"),D.DUR-.5,{img:IMG,xh:27,pitch:75,lines:3,textR:2404,bottom:26,cap:"Isaac Shelby’s account, 1823 · Draper, King’s Mountain and Its Heroes (1881)",
 marks:[{rect:[1408,1648,995,66],t:P("It was some"),dur:2.4,id:"mark-some-time"},{rect:[403,1723,1445,66],t:P("cessation of"),dur:3.0,id:"mark-cessation"},
  {rect:[1622,2026,782,64],t:P("were willing"),dur:1.4,id:"mark-willing"},{rect:[404,2101,378,66],t:P("bad example"),dur:.8,id:"mark-bad-example"}]}));
