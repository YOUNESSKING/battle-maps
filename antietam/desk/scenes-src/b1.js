/* b1 = chapter 4, b-1..b-4, on the valley sheet: quiet, small boxes and slips only. The dead are counted and buried, never shown.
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
const fromDark=()=>{ D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut"); };
const KEY=(t0,t1)=>D.key(t0,t1,[["blue","UNION"],["red","CONFEDERATE"]]);
const chapter=(t,kicker,title)=>D.chapter(t+.55,{kicker,kickerT:t,title,darkFrom:t-.7});       // after the last spoken word: the title is not narrated
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1380,y:700,s:.55,tilt:18,rot:-1}, breathe:false}); bare(...VALLEY); fromDark();
const a="b-1", b="b-2", c="b-3", d="b-4", SR=[1298,768];
/* b-2: audio/word_times.json collapsed (69 words on one time, 25 Dec 22:59). Until it is made again the words come from the times measured on voice.wav (whisper small.en, phrase by phrase; every phrase start = timing.json).
   Once the file is right, D.P is used by itself. */
const b0=P(b,"Where"), sane=P(b,"His name")<P(b,"Most of")-1, B=(phrase,s)=>sane?P(b,phrase):b0+s;
/* ---- b-1 ---- */
const tHe=P(a,"held"), tOw=P(a,"Its own"), tTh=P(a,"then the"), tDa=P(a,"for days"), tOne=P(a,"One Pennsylvania"), tHu=P(a,"Hundred"), tSu=P(a,"Sunken"), tOm=P(a,"One of"), tHo=P(a,"was honored"), tUn=P(a,"undertaker");
D.date(0,"19 SEPTEMBER 1862");
D.cam(0,5.2,{x:1420,y:720,s:.66,tilt:16,rot:-.7},"sine.inOut"); D.drift(5.2,5.6,{push:.05});
const u=[[1250,560],[1340,650],[1420,740],[1300,880]].map((p,i)=>D.unit("blue",p,{t:tHe+.12*i,id:i?null:"union-holds-the-field"})).map(still);
[[1290,585],[1375,680],[1390,800],[1340,900]].forEach((p,i)=>D.move(u[i],[p],tOw,8,"none"));
D.slip(P(a,"buried"),tDa-.2,"THE UNION ARMY BURIED THE DEAD",S(0,{size:42})); D.slip(tOw,tDa-.2,"ITS OWN MEN FIRST",S(1)); D.slip(tTh,tDa-.2,"THEN THE CONFEDERATES",S(2,{size:48}));
D.slip(tDa,tOne-.2,"FOR DAYS",S(0,{size:64}));
D.hide([u[0],u[1],u[3]],tOne-.1,.5); D.to(SR,tOne-.4,2.6,1.05,{dx:-250,dy:-60}); D.drift(tOne+2.2,10,{push:.05});
D.move(u[2],[[1345,745]],tOne,1.8); D.tag(u[2],"130TH PENNSYLVANIA",{t:tHu,dx:58,dy:-34,size:48,rot:0,until:b0-.3,id:"130th-pennsylvania"});
D.tag([1310,785],"THE SUNKEN ROAD",{t:tSu,dx:-560,dy:-40,size:48,rot:-.8,until:b0-.3}); 
D.slip(P(a,"later said"),b0-.3,"ONE OF ITS MEN, 1904",S(0));
/* the window ends under the marked line: the next lines describe the bodies. So "chief", printed at the start of the next line, is not in the window */
CAP(D.doc(tOm,b0-.3,{img:"doc_paantietam_p164.jpg",xh:33,pitch:84,pageW:3659,pageH:5584,textR:3060,w:1700,h:268,crop:[1440,2562],cap:"Pvt. Whistler, 130th Pennsylvania, 1904 · Pennsylvania at Antietam (1906)",scrollTo:[],
  marks:[{rect:[1452,2744,1190,64],t:tHo,dur:1.4,id:"mark-was-honored"},{rect:[2664,2744,364,64],t:tUn,dur:.45,id:"mark-undertaker"}]}));
/* ---- b-2 ---- */
const tFr=B("friend",.53), tMa=B("a man got",2.29), tGr=B("own grave",3.06), tBd=B("a board",4.10), tFa=B("A father",6.17), tSo=B("his son",7.80), tI=B("I found",10.06), tMi=B("A Minnesota",16.54), tCp=B("one of its corporals",17.99), tAp=B("apart",19.41), tNp=B("A newspaper",21.83), tGv=B("in a beautiful",23.50), tCo=B("Oscar",26.68), tMo=B("Most of",29.0), tTr=B("long trenches",31.01), tWi=B("without names",31.91), t3=P(c,"A Sharpsburg");
D.hide(u[2],b0-.3,.4); D.cam(b0-.3,3.2,{x:1420,y:690,s:.8,tilt:13,rot:-.5},"sine.inOut"); D.drift(b0+2.9,13,{push:.06});
/* graves with a board: single pale marks, apart from each other */
[[1230,560],[1345,590],[1290,660],[1400,700],[1235,720],[1360,800]].forEach((p,i)=>mark(p,tGr+.14*i,{k:.36,until:t3-.3})); D.land("single-graves",tGr,"single pale grave marks");
D.slip(tMa,tFa-.2,"HIS OWN GRAVE",S(0,{size:58})); D.slip(tBd,tFa-.2,"A BOARD WITH HIS NAME",S(1,{top:275,size:48}));
D.slip(tFa,tI-.25,"A FATHER",S(0,{size:58})); D.slip(tSo,tI-.25,"LOOKING FOR HIS SON’S GRAVE",S(1,{top:275,size:46}));
D.quote(tI,tMi-.3,{text:"“I found the burial <em>rude and imperfect</em>, like all soldiers’ graves upon the field.”",by:"L. STETSON, 27 SEPTEMBER 1862",size:62,top:330}); D.cam(B("he wrote",12.57),4.0,{x:1390,y:660,s:.92,tilt:11,rot:-.3},"sine.inOut");
D.cam(tMi-.4,3.6,{x:1500,y:620,s:.95,tilt:11,rot:-.2},"sine.inOut"); D.drift(tMi+3.2,8.6,{push:.05});
D.slip(tMi,tNp-.2,"A MINNESOTA COMPANY",S(0)); D.slip(tCp,tNp-.2,"ONE OF ITS CORPORALS",S(1,{size:48})); D.slip(tAp,tNp-.2,"APART FROM ALL THE OTHERS",S(2,{size:44,ox:true}));
D.slip(tNp,tMo-.3,"A NEWSPAPER BACK HOME",S(0,{size:46}));
D.quote(tGv,tCo-.3,{text:"“... in a beautiful grove.”",by:"STILLWATER MESSENGER, 30 SEPTEMBER 1862",size:72,top:330});
D.slip(tCo,tMo-.3,"CPL. OSCAR CORNMAN",{right:110,top:300,size:60,sub:"1st Minnesota"});
D.cam(tMo-.4,2.8,{x:1400,y:740,s:.85,tilt:12,rot:-.4},"sine.inOut");
D.slip(B("Confederate",29.63),t3-.3,"MOST OF THE CONFEDERATE DEAD",S(0,{size:44}));
[[1180,840],[1192,615]].forEach((o,j)=>{ for(let i=0;i<7;i++) mark([o[0]+i*24,o[1]+i*6],tTr+.05*i+.2*j,{k:.32,colour:"#d4472f",edge:"#f6eeda",until:t3+3}); }); D.land("the-trenches",tTr,"two long rows of small red marks");
D.slip(tTr,t3-.3,"LONG TRENCHES",S(1,{size:58})); D.slip(tWi,t3-.3,"WITHOUT NAMES",S(2,{top:390,size:58,ox:true}));
/* ---- b-3 ---- */
const tBi=P(c,"Augustin"), tNw=P(c,"newspaper"), tOu=P(c,"Our neighborhood"), tOf=P(c,"On one"), tRo=P(c,"Roulette"), t700=P(c,"more than"), tHs=P(c,"And the horses"), tHd=P(c,"hundreds"), tGa=P(c,"gathered"), tBu=P(c,"burned"), t4=P(d,"And here");
D.to("sharpsburg",t3-1.6,1.7,.9,{dx:-260,dy:-80}); D.drift(t3+2.3,8.2,{push:.05}); name("sharpsburg",P(c,"Sharpsburg"),tOu-.2);
D.slip(tBi,tOf-.3,"DR. AUGUSTIN BIGGS",S(0,{size:54})); D.date(tNw,"16 OCTOBER 1862");
D.quote(tOu,tOf-.3,{text:"“Our neighborhood is one <em>vast graveyard</em>.”",by:"DR. A. A. BIGGS, LETTER PRINTED 16 OCTOBER 1862",size:72,top:330});
D.date(tOf,"SEPTEMBER 1862"); D.to("roulette_farm",tOf-.3,2.6,1.05,{dx:-300,dy:20}); D.drift(tOf+2.3,8,{push:.05});
D.pin("roulette_farm","brass",{t:tRo,k:1.2,until:t4-.2,id:"pin-roulette"}); name("roulette_farm",tRo,t4-.2);
D.slip(P(c,"Park Service"),tHs-.2,"PARK SERVICE",S(3,{top:430,size:44})); D.num(t700,tHs-.2,{n:"700+",caption:"SOLDIERS BURIED",size:170,right:110,top:120,id:"700-buried"});
D.slip(P(c,"horses"),t4-.3,"THE HORSES",S(0,{size:58})); D.slip(tHd,t4-.3,"HUNDREDS OF THEM",S(1,{top:275})); D.slip(tBu,t4-.3,"BURNED",S(2,{top:390,size:58,ox:true}));
D.torch([1240,790],tBu-.15,t4+.3,{fade:.2,scale:.6}); D.torch([1200,650],tBu,t4+.3,{fade:.3,scale:.5});
/* ---- b-4 two counts that do not agree ---- */
const tNu=P(d,"the numbers"), tUs=P(d,"usual"), t15=P(d,"one thousand"), tMc=P(d,"McClellan"), t27=P(d,"twenty-seven"), tFp=P(d,"far apart"), tKe=P(d,"Keep that"), tAn=P(d,"And while"), tWa=P(d,"a wagon"), tCa=P(d,"camera");
D.cam(t4-.3,3.0,{x:1330,y:720,s:.6,tilt:17,rot:-.8},"sine.inOut"); D.drift(t4+2.7,17,{push:.08});
D.slip(tNu,t15-.2,"THE NUMBERS BEGIN TO SLIP",{right:110,top:150,size:46});
D.slip(P(d,"usual count"),tAn-.3,"THE USUAL COUNT",{left:200,top:330,size:50}); D.num(t15,tAn-.3,{n:"1,546",caption:"CONFEDERATE DEAD",size:170,left:200,top:440,rot:-1,ring:tFp,id:"1546-dead"});
D.slip(tMc,tAn-.3,"McCLELLAN’S REPORT",{right:200,top:330,size:50}); D.num(t27,tAn-.3,{n:'<span style="display:block;font-size:46px;letter-spacing:8px;line-height:1.1">ABOUT</span>2,700',caption:"COUNTED AND BURIED",size:170,right:140,top:440,rot:1,ring:tFp+.25,id:"2700-buried"});
D.line(tKe,tAn-.3,"KEEP THAT IN MIND",{top:830,size:44,spacing:8});
const wg=mark([1980,420],tAn,{k:.62,until:D.DUR-3.2}); D.move(wg,[[1765,534],[1700,618],[1600,770],[1467,857],[1385,890]],tAn,P(d,"arrived")-tAn+.6,"sine.inOut"); D.land("the-camera-wagon",tWa,"a wagon mark comes down the Boonsboro pike");
D.cam(tAn-.3,3.4,{x:1500,y:760,s:.72,tilt:15,rot:-.6},"sine.inOut"); D.slip(tCa,D.DUR-3.2,"A CAMERA",S(0,{size:64}));
chapter(D.DUR-2.4,"CHAPTER 5","THE DEAD OF ANTIETAM");
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
