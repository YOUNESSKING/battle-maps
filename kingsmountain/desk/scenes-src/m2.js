/* m2 = end of chapter 7, m-5 (the losers) on the carolinas sheet; ends on the CHAPTER EIGHT card with the camera on the ridge. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1500,y:790,s:.33,tilt:23,rot:-1.6}, breathe:false});
const SRC=(it)=>{ const e=it.el.querySelector(".c")||it.el.querySelector(".a"); e.style.fontSize="40px"; return it; };   // the source line of a picture or a quote, readable on a phone
const nm={}; for(const k of ["cowpens","winnsboro","camden","ninety_six","blue_ridge","river_catawba","river_broad","river_watauga","hillsborough"]){ nm[k]=D.place(k).nm; nm[k].v0=0; }   // sparse names
D.date(0,"1783");
const tDp=P("m-5","Captain de"), tAl=P("m-5","Lieutenant Allaire"), tEn=P("m-5","ended their"), tNb=P("m-5","New Brunswick"), tTh=P("m-5","thousands of"), tAd=P("m-5","Allaire died"), t38=W("m-5","eighteen"), tDi=P("m-5","His diary"), tBu=P("m-5","But most"), tFa=W("m-5","farmers"), t83=W("m-5","seventeen"), tNC=P("m-5","North Carolina"), tAct=P("m-5","the Act"), tMa=P("m-5","Many of"), tHo=P("m-5","went home"), tBe=P("m-5","beside the"), tOne=P("m-5","one man"), tNe=P("m-5","never left"), tRi=W("m-5","ridge",2), wEnd=tRi+.55, END=D.DUR;

/* ---- into exile, off the north-east edge ---- */
D.cam(.1,2.6,{x:2010,y:520,s:.45,tilt:19,rot:-1},"sine.inOut"); D.drift(2.7,12,{push:.06});
const RT=[[1560,700],[1820,610],[2130,505],[2480,220],[2820,-60]];
const SR={right:110,size:46}; D.slip(tDp,tBu-.3,"CAPTAIN DE PEYSTER",{...SR,top:640}); D.slip(tAl,tBu-.3,"LIEUTENANT ALLAIRE",{...SR,top:744,rot:.4});
D.thread(RT,tEn-.1,3.6,{until:tBu+.2});
const two=D.column(["r","r"],RT,{t:tEn,stagger:.2,gap:118}); D.land("the-officers-go",tEn,"two red boxes go north-east"); two.march(tEn-.1,6.0,1,"sine.inOut"); two.hide(tEn+5.5,.5);
const ptr='<span style="display:inline-block;width:0;height:0;margin-left:18px;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:26px solid #8b1519;transform:rotate(48deg)"></span>';
D.slip(tNb,tBu-.3,"TO NEW BRUNSWICK"+ptr,{left:940,top:86,rot:-.6,size:52,id:"to-new-brunswick"});
const ex=D.column(["r","r","r","r","r"],RT,{t:tTh,stagger:.3,gap:118}); D.land("other-exiles",tTh,"more red boxes follow"); ex.march(tTh-.1,8.6,1,"sine.inOut"); ex.hide(tDi+1.6,.6);
D.slip(P("m-5","died on"),tBu-.3,"DIED ON HIS FARM",{...SR,top:848,ox:true}); D.date(t38,"1838");
SRC(D.picture(tDi,tBu-.3,{img:"doc_draper_p510.jpg",cap:"ALLAIRE’S DIARY",credit:"Printed in Draper, 1881",w:430,h:560,left:110,top:210,rot:-1.4,tone:false,focus:"50% 22%",kenburns:{from:[1.0,0,0],to:[1.06,0,-1]}}));

/* ---- back to the upcountry ---- */
D.cam(tBu-.3,2.8,{x:1170,y:860,s:.6,tilt:17,rot:-.8},"sine.inOut"); D.drift(tBu+2.5,11,{push:.06});
/* local: a box loses its colour (a grey veil over the box, same size) */
const grey=(u,t,d)=>{ const v=document.createElement("div"); v.style.cssText="position:absolute;inset:0;background:#8d8674;opacity:0"; u.b.appendChild(v); D.always(q=>{ v.style.opacity=(.62*Math.max(0,Math.min(1,(q-t)/d))).toFixed(3); }); };
const HOME=[[880,850],[1000,1040],[1140,1120],[1510,930],[1100,940],[820,960]], from=[[1131,905],[1131,955],[1211,955],[1291,905],[1291,955],[1211,905]];
const rd=HOME.map((p,i)=>D.unit("red",from[i],{t:P("m-5","surrendered")+.08*i,id:i?null:"the-men-who-surrendered"}));
D.pin(KM,"brass",{t:P("m-5","that ridge"),k:1.7,until:t83,id:"pin-that-ridge"});
rd.forEach((u,i)=>{ D.move(u,[HOME[i]],tFa-.2+.1*i,1.9,"sine.inOut"); }); D.land("farmers-again",tFa,"the red boxes spread over the upcountry");
D.slip(P("m-5","the same"),t83-.3,"THE SAME BACKCOUNTRY",{right:110,top:150,size:52});
D.date(t83,"1783");
D.line(tAct,tOne-.5,"THE ACT OF PARDON AND OBLIVION",{top:165,size:56,spacing:7,ox:true}); D.line(tAct+.02,tOne-.5,"NORTH CAROLINA, 1783",{top:277,size:36,spacing:7,id:"north-carolina-1783"});
D.slip(tNC,tAct-.25,"NORTH CAROLINA",{right:110,top:150,size:56});
rd.forEach((u,i)=>grey(u,tHo-.1+.08*i,1.4)); D.land("the-red-fades",tHo,"the red boxes lose their colour");
HOME.forEach((p,i)=>D.unit("blue",[p[0]+84,p[1]],{t:tBe+.12*i,id:i?null:"the-neighbours"}));

/* ---- one man ---- */
D.slip(tOne,wEnd-.2,"ONE MAN",{right:110,top:150,size:72});
D.to(KM,tOne-.3,3.2,1.5,{dx:0,dy:70,tilt:8,rot:0,ease:"sine.inOut"});
D.pin(KM,"red",{t:tNe,k:1.9,id:"pin-one-man"}); D.ring(KM,tRi,{w:260,h:170,id:"ring-the-ridge"});
D.cam(tNe+.9,END-tNe-.9,{at:KM,s:2.1,tilt:8,rot:0},"sine.in"); D.date(wEnd+.1,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER EIGHT",kickerT:wEnd+.15,title:"A STONE<br>FOR THE ENEMY",size:130,darkFrom:wEnd-.3,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
