/* s8b = the summing-up and the sign-off, s-4..s-5 on the carolinas sheet. The last frame (raised lettering in the left third, candle, night) is held for the end screen. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain", BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1340,y:830,s:.5,tilt:18,rot:-1}, breathe:false});
const nm={}; for(const k of ["jonesborough","sycamore_shoals","yellow_mountain_gap","quaker_meadows","gilbert_town","cowpens","salisbury","bethabara","salem","hillsborough","winnsboro","camden","ninety_six","waxhaws_name","blue_ridge","river_catawba","river_yadkin","river_broad","charlotte"]){ nm[k]=D.place(k).nm; nm[k].v0=0; }
nm.charlotte.v0=1;                       // sparse: only Charlotte is named, the pins stand for the film's other places
const pins=[["sycamore_shoals","blue"],[KM,"brass"],[BIG,"red"],["bethabara","red"],["charlotte","red"]].map(([p,c])=>D.pin(p,c,{k:1.5}));
D.date(0,"1930");

/* ---- s-4 what happened after ---- */
const tSt=W("s-4","stone"), tHp=P("s-4","what happened"), tKm=P("s-4","Kings"), tVi=P("s-4","The victors"), tH=P("s-4","one hour"), tWk=P("s-4","one week"), tSn=W("s-4","stain"), tWe=P("s-4","went home"), tLe=P("s-4","their leaders"), tTw=P("s-4","two new"), tPr=W("s-4","prisoners"), tWa=P("s-4","walked away"), tNe=W("s-4","neighbours"), tBr=P("s-4","one Briton"), tLi=W("s-4","lies"), tCa=P("s-4","a cairn"), tVs=P("s-4","Visitors leave"), tTo=W("s-4","today"), t5=P("s-5","One question");
D.cam(0,17,{x:1440,y:800,s:.262,tilt:26,rot:-2.2},"sine.inOut");
D.date(tKm,"1780"); D.tag(KM,"KINGS MOUNTAIN",{t:tKm+1/30,dx:-290,dy:26,size:44,rot:-1,until:tVi-.3});
const vic=[[1130,800],[1300,800],[1130,905],[1300,905]].map((p,i)=>D.unit("blue",p,{t:tVi+.08*i,k:.8,id:i?null:"the-victors"}));
D.ring(KM,tH,{w:230,h:150,until:tWk-.2,id:"ring-one-hour"}); D.ring(BIG,tWk,{w:200,h:140,until:tWe-.1,id:"ring-one-week"});
const S={left:110,top:800}; D.slip(tH,tWk-.2,"ONE HOUR",{...S,size:84}); D.slip(tWk,tWe-.2,"ONE WEEK",{...S,size:84,ox:true});
[[560,470],[640,330],[700,620],[900,250]].forEach((p,i)=>D.move(vic[i],[p],tWe-.1+.1*i,2.6,"sine.inOut")); D.land("they-go-home",tWe,"the blue boxes go home over the mountains");
D.slip(tTw,tPr-.3,"TWO NEW STATES",{...S,size:72});
/* the prisoners come off their road and settle down, their red gone */
const grey=(u,t,d)=>{ const v=document.createElement("div"); v.style.cssText="position:absolute;inset:0;background:#8d8674;opacity:0"; u.b.appendChild(v); D.always(q=>{ v.style.opacity=(.62*Math.max(0,Math.min(1,(q-t)/d))).toFixed(3); }); };
const nb=[]; const road=[[1500,520],[1420,600],[1340,680],[1260,760]], home=[[1660,740],[1120,1010],[1480,1040],[800,940]], red=road.map((p,i)=>D.unit("red",p,{t:tPr+.08*i,k:.8,id:i?null:"the-prisoners"}));
red.forEach((u,i)=>{ D.move(u,[home[i]],tWa+.08*i,1.7,"sine.inOut"); grey(u,tNe-.3+.08*i,1.2); nb.push(D.unit("blue",[home[i][0]+150,home[i][1]],{t:tNe+.1*i,k:.8,id:i?null:"neighbours-again"})); }); D.hide(vic,tBr-.2,.5); D.land("they-walk-away",tWa,"the red boxes leave the road");
D.cam(tBr-.3,3.2,{x:1300,y:850,s:.62,tilt:16,rot:-.7},"sine.inOut"); D.drift(tBr+2.9,t5-tBr-3.2,{push:.05});
D.ring(KM,tLi,{w:220,h:150,until:t5-.2,id:"ring-the-one-briton"});
D.picture(tCa,t5-.25,{img:"pic_nps_ferguson_grave_cairn.jpg",cap:"FERGUSON’S GRAVE",credit:"National Park Service, modern photograph",w:660,h:560,right:80,top:200,focus:"40% 60%",kenburns:{from:[1.02,0,0],to:[1.10,1,-1]}});
D.slip(tVs,t5-.25,"VISITORS STILL LEAVE STONES",{left:90,top:850,size:46}); D.date(tTo,"TODAY");

/* ---- s-5 the question, the sign-off ---- */
const tBi=W("s-5","Biggerstaff's"), tSp=P("s-5","stopped it"), tN=W("s-5","nine"), tQ=P("s-5","Would you"), tTe=P("s-5","Tell me"), tAn=P("s-5","And for"), tCh=W("s-5","chain"), tFi=P("s-5","our film"), tDm=P("s-5","Daniel Morgan"), tCo=P("s-5","the Cowpens"), END=D.DUR;
D.night(t5-.3,true,2.2); for(const k in nm) if(nm[k].v0) nm[k].to(t5-.4,.4,0);
D.hide(pins.filter((_,i)=>i!==2),t5+.4,.6);
D.hide(red.concat(nb),t5-.3,.5);
D.to(BIG,t5-.2,3.0,.95,{dx:-330,dy:-130,tilt:10,rot:0,ease:"sine.inOut"}); D.drift(t5+2.8,tAn-t5-3.1,{push:.05});
D.date(tBi,"14 OCTOBER 1780"); D.torch(BIG,tBi,tAn,{scale:.9}); D.slip(tBi+1/30,tQ-.2,"BIGGERSTAFF’S",{left:690,top:180,rot:1,size:46}); D.land("torch-light",tBi,"the light at the farm");
const nine=D.slip(tN,tAn-.2,'<span style="display:inline-flex;gap:16px;padding:6px 8px">'+Array(9).fill('<i style="display:block;width:12px;height:96px;border-radius:2px;background:#8b1519"></i>').join("")+"</span>",{right:200,top:330,rot:.6,id:"nine-marks",name:"nine-marks",what:"the nine marks"});
[...nine.el.querySelectorAll("i")].forEach((e,i)=>{ if(i%3===2&&i<8) e.style.marginRight="24px"; });
D.big(tQ,tAn-.25,"WOULD YOU HAVE<br>STOPPED IT SOONER?",{sub:true,top:640,size:104,spacing:12,id:"would-you-have-stopped-it"});
D.ring(BIG,tTe,{w:230,h:150,until:tAn-.2,id:"ring-tell-me"});
/* the end card: everything in the left third, the desk by candle light behind it */
D.date(tAn-.1,null); D.hide(pins[2],tAn-.2,.4);
D.cam(tAn-.3,tCo+.9-tAn,{x:1560,y:760,s:.243,tilt:27,rot:-2.5},"sine.inOut"); D.drift(tCo+.7,END-tCo-.7,{push:.02,ease:"sine.inOut"}); D.nightT.to(tAn-.2,2,.72,"sine.inOut");
D.pin("cowpens","blue",{t:tCo,k:1.5,id:"pin-the-cowpens"});
const left=(t,text,size,top,sp)=>{ const q=D.big(t,null,text,{sub:true,top,size,spacing:sp,id:"end-"+top}); Object.assign(q.el.style,{left:"90px",width:"620px",textAlign:"left",lineHeight:"1.12",whiteSpace:"nowrap"}); return q; };
D.torch([3080,210],tCh-.4,null,{scale:.9,fade:2.6});   // the candle carries the end card
left(tCh,"KINGS<br>MOUNTAIN<br>1780",92,190,8);
const nx=D.slip(tFi,null,"NEXT",{left:90,top:590,size:46,rot:-.6,ox:true,id:"next"});
left(tDm,"DANIEL MORGAN",62,700,4); left(tCo,"AND THE COWPENS",56,785,4);

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
