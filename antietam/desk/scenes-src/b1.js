/* b1 = chapter 4, b-1..b-5, on the valley sheet: quiet, small boxes and slips only. The dead are counted and buried, never shown.
   Stetson, the Stillwater Messenger and Dr. Biggs: we have NO page scan of these, so they are attributed quote cards, not "pages". */
/* shared local helpers (the same block in the eight scenes v9_home .. p1) */
const P=(k,s,n)=>D.P(k,s,n), W=P, F1=1/30;
/* NAMES (owner 25 Dec): nothing is printed from frame 0; a name comes on its spoken word and leaves again */
const bare=(...ks)=>{ for(const k of ks){ const p=D.place(k); p.op.v0=0; p.nm.v0=0; } }, name=(k,t,h)=>D.place(k,{t,hide:h});
const VALLEY=["sharpsburg","keedysville","boonsboro","shepherdstown","smoketown","botelers_ford","pry_house","roulette_farm","mumma_farm","poffenberger_farm","miller_farm","piper_farm","dunker_church","burnside_bridge"], HOME7=["sharpsburg","harpers_ferry","frederick","hagerstown","washington","baltimore","harrisburg"];
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="46px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
const S=(i,o)=>Object.assign({right:110,top:150+i*112,size:52,rot:i%2?.4:-.5},o||{});                                  // the slip column on the right
/* banners carry NO pennant: the kit's two pennant files are the 1606 and the 13-star flags, wrong for 1862 */
const bn=(p,side,nm,img,t,until,o)=>D.banner(p,Object.assign({side,name:nm,portrait:img,pennant:(/McClellan|Lee|Jackson|Hooker|Burnside|Hill|Lincoln/.test(nm)?undefined:null),t,until,k:1.15},o||{}));
/* a small plain mark (wagon, grave): cream unless a colour is given; never a unit box */
const mark=(p,t,o)=>{ o=o||{}; const u=D.unit("blue",p,{hidden:true,k:o.k||.34,type:"plain",noglow:true}); u.b.style.background=o.colour||"#f3e9d2"; u.b.style.borderColor=o.edge||"#2a1c0d"; u.op.to(t-4*F1,4*F1,1); if(o.until!=null) D.hide(u,o.until); return u; };
/* a box in a close group fades in on its place: the kit's hit swings to 1.9x and would lie over its neighbour */
const still=(u)=>{ u.dt=null; return u; };
/* a wagon has its own small sign: a rounded cover on two wheels (the plain chip stays for farms, the wounded and the graves) */
const wagon=(p,t,o)=>{ const u=mark(p,t,Object.assign({k:.5},o||{})), b=u.b; b.style.borderRadius="16px 16px 2px 2px"; for(const x of [3,29]){ const w=document.createElement("div"); w.style.cssText=`position:absolute;left:${x}px;bottom:-11px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#2a1c0d;border:3px solid ${(o&&o.edge)||"#f3e9d2"}`; b.appendChild(w); } return u; };
const fromDark=()=>{ D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut"); };
const KEY=(t0,t1)=>D.key(t0,t1,[["blue","UNION"],["red","CONFEDERATE"]]);
const chapter=(t,kicker,title)=>D.chapter(t+.55,{kicker,kickerT:t,title,darkFrom:t-.7});       // after the last spoken word: the title is not narrated
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:820,s:.34,tilt:24,rot:-1.6}, breathe:false}); bare(...VALLEY); fromDark();
const a="b-1", b="b-2", c="b-3", d="b-4", SR=[1298,768];
const e="b-5", b0=P(b,"Where"), B=(s)=>P(b,s);
/* ---- b-1 ---- */
const tHe=P(a,"held"), tOw=P(a,"Its own"), tTh=P(a,"then the"), tDa=P(a,"for days"), tOne=P(a,"One Pennsylvania"), tHu=P(a,"Hundred"), tSu=P(a,"Sunken"), tOm=P(a,"One of"), tHo=P(a,"was honored"), tUn=P(a,"undertaker");
D.date(0,"19 SEPTEMBER 1862");
D.cam(.9,4.3,{x:1420,y:720,s:.66,tilt:16,rot:-.7},"sine.inOut"); D.drift(5.2,5.6,{push:.05});
const u=[[1250,560],[1340,650],[1420,740],[1300,880]].map((p,i)=>D.unit("blue",p,{t:tHe+.12*i,id:i?null:"union-holds-the-field"})).map(still);
[[1290,585],[1375,680],[1390,800],[1340,900]].forEach((p,i)=>D.move(u[i],[p],tOw,8,"none"));
D.slip(P(a,"buried"),tDa-.42,"THE UNION ARMY BURIED THE DEAD",S(0,{size:42})); 

/* burial parties: small squads go over the field, for days */
[[[1250,820],[1215,770],[1190,710],[1175,640]],[[1440,560],[1500,600],[1510,690],[1480,790]],[[1240,500],[1170,480],[1130,560],[1140,640]]].forEach((r,i)=>ARMY("blue",r,2,.8+.5*i,tOne-1.2-.5*i,tOne-.1,{noroad:1,k:.5,id:i?null:"burial-parties-go-out"})); D.hide([u[0],u[1],u[3]],tOne-.1,.5); D.to(SR,tOne-.4,2.6,1.05,{dx:-250,dy:-60}); D.drift(tOne+2.2,10,{push:.05}); GOON(tOm-.3,2.8,30,10,1.08);
D.move(u[2],[[1345,745]],tOne,1.8); D.tag(u[2],"130TH PENNSYLVANIA",{t:tHu,dx:58,dy:-34,size:46,rot:0,until:b0-.42,id:"130th-pennsylvania"});
D.tag([1300,775],"THE SUNKEN ROAD",{t:tSu,dx:-590,dy:62,size:48,rot:-.8,until:b0-.42}); 
D.slip(P(a,"later said"),b0-.42,"ONE OF ITS MEN, 1904",S(0));
/* two strips cut to whole lines: the page breaks the word, "undertaker-" / "chief." (page 164 reads "in the appointment as undertaker-chief"). The second strip stops at "hot,": what follows describes the bodies */
const strip=(t0,t1,o)=>{ const x=D.doc(t0,t1,o); const c=CAP(x).el.querySelector(".cap"); if(o.nocap) c.style.display="none"; return x; };
const PA={img:"doc_paantietam_p164.jpg",xh:33,pitch:84,pageW:3659,pageH:5584,textR:3060,cap:"Pvt. Whistler, 130th Pennsylvania, 1904 · Pennsylvania at Antietam (1906)",scrollTo:[],rot:-.4};
strip(tOm,b0-.42,Object.assign({},PA,{w:1640,h:100,crop:[1490,2733],left:140,top:712,nocap:1,marks:[{rect:[1516,2744,1130,64],t:tHo,dur:1.4,id:"mark-was-honored"},{rect:[2664,2744,364,64],t:tUn,dur:.4,id:"mark-undertaker"}]}));
strip(tOm,b0-.42,Object.assign({},PA,{w:1530,h:92,crop:[606,2819],left:140,top:850,marks:[{rect:[634,2829,176,64],t:tUn+.4,dur:.25,id:"mark-chief"}]}));
/* ---- b-2 ---- */
const tFr=B("friend"), tMa=B("a man got"), tGr=B("own grave"), tBd=B("a board"), tFa=B("A father"), tSo=B("his son"), tI=B("I found"), tMi=B("A Minnesota"), tCp=B("one of its corporals"), tAp=B("apart"), tNp=B("A newspaper"), tGv=B("in a beautiful"), tCo=B("Oscar"), tMo=B("Most of"), tTr=B("long trenches"), tWi=B("without names"), t3=P(c,"A Sharpsburg");
D.hide(u[2],b0-.3,.4); D.cam(b0-.3,3.2,{x:1420,y:690,s:.8,tilt:13,rot:-.5},"sine.inOut"); D.drift(b0+2.9,13,{push:.06});
/* graves with a board: single pale marks, apart from each other */
[[1230,560],[1345,590],[1290,660],[1400,700],[1235,720],[1360,800]].forEach((p,i)=>mark(p,tGr+.14*i,{k:.36,until:t3-.42})); D.land("single-graves",tGr,"single pale grave marks");
D.slip(tMa,tFa-.42,"HIS OWN GRAVE",S(0,{size:58})); D.slip(tBd,tFa-.42,"A BOARD WITH HIS NAME",S(1,{top:275,size:48}));

D.date(tI,"27 SEPTEMBER 1862"); D.date(tMi,"SEPTEMBER 1862"); D.date(tNp,"30 SEPTEMBER 1862"); D.date(tMo,"SEPTEMBER 1862");
D.quote(tI,tMi-.42,{text:"“I found the burial <em>rude and imperfect</em>, like all soldiers’ graves upon the field.”",by:"L. STETSON, 27 SEPTEMBER 1862",size:62,top:330}); D.cam(B("he wrote"),4.0,{x:1390,y:660,s:.92,tilt:11,rot:-.3},"sine.inOut");
D.cam(tMi-.4,3.6,{x:1500,y:620,s:.95,tilt:11,rot:-.2},"sine.inOut"); D.drift(tMi+3.2,8.6,{push:.05});


ARMY("blue",[[1400,560],[1450,590],[1500,625],[1550,650]],2,tMi-.3,tGv-tMi,tCo-.2,{noroad:1,k:.7,id:"the-minnesota-company"}); D.quote(tGv,tCo-.42,{text:"“... in a beautiful grove.”",by:"STILLWATER MESSENGER, 30 SEPTEMBER 1862",size:72,top:330});
D.slip(tCo,tMo-.42,"CPL. OSCAR CORNMAN",{right:110,top:300,size:60,sub:"1st Minnesota"});
D.cam(tMo-.4,2.8,{x:1400,y:740,s:.85,tilt:12,rot:-.4},"sine.inOut");
D.slip(B("Confederate"),t3-.42,"MOST OF THE CONFEDERATE DEAD",S(0,{size:44}));
[[1180,840],[1192,615]].forEach((o,j)=>{ for(let i=0;i<7;i++) mark([o[0]+i*24,o[1]+i*6],tTr+.05*i+.2*j,{k:.32,colour:"#d4472f",edge:"#f6eeda",until:t3+3}); }); D.land("the-trenches",tTr,"two long rows of small red marks");
D.slip(tTr,t3-.42,"LONG TRENCHES",S(1,{size:58})); 
/* ---- b-3 ---- */
const tBi=P(c,"Augustin"), tNw=P(c,"newspaper"), tOu=P(c,"Our neighborhood"), tOf=P(c,"On one"), tRo=P(c,"Roulette"), t700=P(c,"more than"), tHs=P(c,"And the horses"), tHd=P(c,"hundreds"), tGa=P(c,"gathered"), tBu=P(c,"burned"), t4=P(d,"And here");
D.to("sharpsburg",t3-1.6,1.7,.9,{dx:-260,dy:-80}); D.drift(t3+2.3,8.2,{push:.05}); GOON(tOu-.3,2.6,40,30,.9); name("sharpsburg",P(c,"Sharpsburg"),tOu-.2);
D.slip(tBi,tOf-.42,"DR. AUGUSTIN BIGGS",S(0,{size:54})); D.date(tNw,"16 OCTOBER 1862");
D.quote(tOu,tOf-.42,{text:"“Our neighborhood is one <em>vast graveyard</em>.”",by:"DR. A. A. BIGGS, LETTER PRINTED 16 OCTOBER 1862",size:72,top:330});
D.date(tOf,"SEPTEMBER 1862"); D.to("roulette_farm",tOf-.3,2.6,1.05,{dx:-300,dy:20}); D.drift(tOf+2.3,8,{push:.05});
D.pin("roulette_farm","brass",{t:tRo,k:1.2,until:t4-.42,id:"pin-roulette"}); name("roulette_farm",tRo,t4-.2);
D.slip(P(c,"Park Service"),tHs-.42,"PARK SERVICE",S(3,{top:430,size:44})); D.num(t700,tHs-.42,{n:"700+",caption:"SOLDIERS BURIED",size:170,right:110,top:120,id:"700-buried"});
D.slip(tBu,t4-.42,"BURNED",S(2,{top:390,size:58,ox:true}));
D.torch([1240,790],tBu-.15,t4+.3,{fade:.2,scale:.6}); D.torch([1200,650],tBu,t4+.3,{fade:.3,scale:.5});
/* ---- b-4 two counts that do not agree ---- */
const tNu=P(d,"the numbers"), tUs=P(d,"usual"), t15=P(d,"one thousand"), tMc=P(d,"McClellan"), t27=P(d,"twenty-seven"), tFp=P(d,"far apart"), tKe=P(d,"Keep that"), t5=P(e,"Then there");
D.cam(t4-.3,3.0,{x:1440,y:830,s:.38,tilt:22,rot:-1.4},"sine.inOut"); D.drift(t4+2.7,17,{push:.08});

D.slip(P(d,"usual count"),t5-.42,"THE USUAL COUNT",{left:200,top:330,size:50}); D.num(t15,t5-.42,{n:"1,546",caption:"CONFEDERATE DEAD",size:170,left:200,top:440,rot:-1,ring:tFp,id:"1546-dead"});
D.slip(tMc,t5-.42,"McCLELLAN’S REPORT",{right:200,top:330,size:50}); D.num(t27,t5-.42,{n:'<span style="display:block;font-size:46px;letter-spacing:8px;line-height:1.1">ABOUT</span>2,700',caption:"COUNTED AND BURIED",size:170,right:140,top:440,rot:1,ring:tFp+.25,id:"2700-buried"});
ARMY("blue",[[1467,857],[1410,800],[1320,770],[1255,700],[1215,600]],3,tMc-.4,tKe-tMc,t5-.3,{noroad:1,id:"the-burial-details"}); D.line(tKe,t5-.42,"KEEP THAT IN MIND",{top:830,size:44,spacing:8});
/* ---- b-5 the missing ---- */
const tMs=P(e,"the missing"), t71=P(e,"seventy-one"), tBh=P(e,"both armies"), tLs=P(e,"missing or"), tMd=P(e,"Missing did"), tDn=P(e,"did not mean"), tNa=P(e,"did not answer"), tNm=P(e,"his name"), tPr=P(e,"prisoner"), tWk=P(e,"walked away"), tWb=P(e,"wounded in"), tOr=P(e,"Or he"), tLt=P(e,"long trenches"), tNn=P(e,"without a"), tFm=P(e,"family"), tOw2=P(e,"one word"), tAy=P(e,"any of"), tYr=P(e,"Years"), tEd=P(e,"editors"), tAc=P(e,"officers'"), tLl=P(e,"Lee's lists"), tNs=P(e,"There was"), tN2=P(e,"not the slightest"), tMy=P(e,"many of"), tAn=P(e,"And while"), tBd2=P(e,"burial"), tSt=P(e,"still"), tWa=P(e,"a wagon"), tCa=P(e,"camera");
D.cam(t5-.3,3.2,{x:1400,y:760,s:.72,tilt:15,rot:-.6},"sine.inOut"); D.drift(t5+2.9,9,{push:.05});
D.slip(tMs,tMd-.42,"THE MISSING",S(0,{size:62,ox:true}));
D.num(t71,tMd-.42,{n:"1,771",caption:"MEN",size:170,right:110,top:292,id:"1771-missing"});       // lands whole on its last word: no counting, no false total
D.slip(tLs,tMd-.42,"MISSING OR CAPTURED",{right:110,top:697,size:48});
D.slip(tMd,tNa-.42,"MISSING",S(0,{size:62,ox:true})); 
/* a roll call: one short rank; on "did not answer" one place in it is empty */
D.cam(tMd-.2,3.4,{x:1440,y:700,s:.95,tilt:11,rot:-.2},"sine.inOut"); D.drift(tMd+3.2,4,{push:.04});
const tRk=P(e,"It meant"); [0,1,2,3,4,5,6,7,8].forEach(i=>mark([1300+i*26,700],tRk+.05*i,{k:.36,until:i===5?tNa:tPr-.42})); D.land("the-roll-call",tRk,"a rank of nine pale marks"); D.land("one-place-empty",tNa,"one mark of the rank is gone"); D.ring([1430,700],tNa,{w:84,h:74,until:tPr-.42,id:"ring-empty-place"});
D.slip(tNa,tPr-.42,"NO ANSWER",S(0,{size:62,ox:true})); 
/* what the word could mean: one quiet slip at a time, one mark on the sheet */
const one=mark([1430,700],tPr,{k:.5,until:tOr-.1}); D.move(one,[[1500,760],[1580,770]],tWk-.1,2.2,"sine.inOut");
D.move(one,[[1660,650],[1655,445]],tWb-1.0,2.0,"sine.inOut"); D.cam(tWk-.3,5.2,{x:1530,y:560,s:.88,tilt:12,rot:-.3},"sine.inOut");
D.slip(tPr,tWk-.42,"A PRISONER",S(0,{size:58})); D.slip(tWk,tWb-.42,"WALKED AWAY",S(0,{size:58})); D.slip(tWb,tLt-.42,"WOUNDED IN A BARN",S(0,{size:54}));
D.torch([1655,445],tWb+.9,tOr-.1,{fade:.5,scale:.18});
D.cam(tOr-.3,3.0,{x:1330,y:750,s:.92,tilt:11,rot:-.3},"sine.inOut"); D.drift(tOr+2.7,8,{push:.05});
[[1180,840],[1192,615]].forEach((o,j)=>{ for(let i=0;i<7;i++) mark([o[0]+i*24,o[1]+i*6],tLt+.05*i+.2*j,{k:.32,colour:"#d4472f",edge:"#f6eeda",until:tYr-.3}); }); D.land("the-trenches-again",tLt,"the two long rows of small red marks");
D.slip(tNn,tFm-.42,"WITHOUT A NAME",S(0,{size:58}));
/* a family at home: word of him goes out along the roads, north and south */
[[[1300,870],[1250,960],[1230,1060],[1260,1180]],[[1310,860],[1330,700],[1340,560],[1350,420]],[[1330,860],[1480,800],[1600,770],[1760,560]]].forEach((r,i)=>{ const m=mark(r[0],tFm+.35*i,{k:.5,until:tYr-.3}); D.move(m,r.slice(1),tFm+.1+.35*i,tYr-tFm-.9,"sine.inOut"); }); D.land("word-goes-home",tFm,"pale marks leave the town on three roads");

/* the reading: Battles and Leaders 2, page 603, the last line of its left column and the first of its right one, as two strips of whole lines */
D.date(tYr,"YEARS LATER"); D.cam(tYr-.3,3.4,{x:1400,y:640,s:.7,tilt:15,rot:-.6},"sine.inOut"); D.drift(tYr+3.1,14.5,{push:.07});

const BL={img:"doc_bl2_p603.jpg",xh:17,pitch:35.5,pageW:2161,pageH:3229,scrollTo:[],cap:"The editors · Battles and Leaders of the Civil War, vol. 2, p. 603",rot:-.4,left:50};
strip(tEd,tAn-.42,Object.assign({},BL,{w:1790,h:104,crop:[90,731],top:556,textR:985,nocap:1,marks:[{rect:[264,740,648,38],t:tN2,dur:2.0,id:"mark-not-the-slightest"}]}));
strip(P(e,"that many"),tAn-.42,Object.assign({},BL,{w:1790,h:156,crop:[1008,196],top:704,textR:1910,marks:[{rect:[1016,202,836,38],t:tMy,dur:2.2,id:"mark-many-were-killed"}]}));
/* "while the burial details were still at work": the small squads again */
[[[1250,820],[1215,770],[1190,710],[1175,640]],[[1440,560],[1500,600],[1510,690],[1480,790]],[[1290,470],[1340,520],[1390,600],[1400,690]]].forEach((r,i)=>ARMY("blue",r,2,tAn+.1+.35*i,D.DUR-tAn-3.2-.35*i,D.DUR-2.6,{noroad:1,k:.5,id:i?null:"burial-details-still-at-work"}));
/* the camera wagon */
D.date(tAn,"19 SEPTEMBER 1862");
const wg=wagon([1980,420],tAn,{k:.72,until:D.DUR-3.0}); D.move(wg,[[1765,534],[1700,618],[1600,770],[1467,857],[1385,890]],tAn,P(e,"arrived")-tAn+.6,"sine.inOut"); D.land("the-camera-wagon",tWa,"a wagon comes down the Boonsboro pike");
D.cam(tAn-.3,3.4,{x:1500,y:760,s:.72,tilt:15,rot:-.6},"sine.inOut"); D.slip(tCa,D.DUR-3.0,"A CAMERA",S(0,{size:64}));
D.date(D.DUR-3.2,null); D.cam(tCa-.1,2.4,{x:1440,y:820,s:.40,tilt:22,rot:-1.4},"sine.inOut"); chapter(D.DUR-2.4,"CHAPTER 5","THE DEAD OF ANTIETAM");
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
