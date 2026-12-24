/* s8a = chapter 8 "A Stone for the Enemy", s-1..s-3 on kmwide: the grave, the marker of 1815, 7 October 1930, the stone. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, G="ferguson_cairn";
const at=(dx,dy,s)=>({x:1791-dx/(2*s),y:1037-dy/(2*s),s,rot:0});                        // the grave dx, dy px from the frame's centre
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{...at(-260,60,.8),tilt:12}, breathe:false});
const CAP=(d,t0)=>{ const c=d.el.querySelector(".cap"); c.style.lineHeight="1.1"; D.always(t=>{ const v=t<t0+1.3?"34px":"50px"; if(c.__v!==v){ c.__v=v; c.style.fontSize=v; } }); return d; };   // the source line at phone size (small only while the whole page is shown)
const SRC=(it)=>{ const e=it.el.querySelector(".c")||it.el.querySelector(".a"); e.style.fontSize="40px"; return it; };   // the source line of a picture or a quote, readable on a phone
for(const k of ["gilbert_town","charlotte"]) D.place(k).nm.v0=0;   // no town name belongs to this story
D.darkT.v0=.86; D.darkT.to(0,.7,0,"sine.inOut"); D.date(0,"OCTOBER 1780");

/* ---- s-1 the grave, the first marker, the cairn ---- */
const tGr=P("s-1","shallow grave"), tCr=W("s-1","crest"), t15=P("s-1","eighteen"), tDo=P("s-1","doctor who"), tFi=P("s-1","first marker"), tO1=P("s-1","One face"), t4=P("s-1","four Patriots"), tO2=P("s-1","The other"), tHis=P("s-1","His Britannic"), tOv=P("s-1","over the grave"), tPi=P("s-1","pile of"), tCa=P("s-1","A cairn"), tSc=P("s-1","the Scottish"), tNo=P("s-1","Nobody recorded"), t2=P("s-2","On the");
D.cam(0,3.6,{...at(-260,60,1.5),tilt:8},"sine.inOut"); D.drift(3.6,5.4,{push:.06});
D.pin(G,"red",{t:tGr,k:1.9,until:P("s-3","To the")-.3,id:"pin-the-grave"}); D.tag(G,"FERGUSON’S GRAVE",{t:tGr+2/30,dx:46,dy:-130,size:60,rot:-1,until:tO1-.3,id:"fergusons-grave"});
D.date(t15,"1815");
D.slip(tFi,tO1-.3,"THE FIRST MARKER",{sub:"Paid for by a doctor who had served in the war",right:110,top:770,size:56});
D.cam(tDo,3.6,{...at(-420,60,1.6),tilt:8},"sine.inOut");
const face=(t0,t1,text,size,o)=>SRC(D.quote(t0,t1,{text:`<span class="mk" style="font:700 ${size}px/1.3 Cinzel,serif;letter-spacing:4px">${text}</span>`,by:"THE MARKER OF 1815<br>KINGS MOUNTAIN",left:640,width:1010,...o}));
face(tO1,tO2-.4,"SACRED TO THE MEMORY OF<br><em>MAJOR WILLIAM CHRONICLE<br>CAPTAIN JOHN MATTOCKS<br>WILLIAM RABB<br>AND JOHN BOYD,</em><br>WHO WERE KILLED AT THIS PLACE<br>ON THE 7th OF OCTOBER 1780<br>FIGHTING IN DEFENSE OF AMERICA.",46,{top:160,id:"marker-face-one"});
face(tO2,tOv-.25,"<em>COLONEL FERGUSON,</em><br><em>AN OFFICER OF<br>HIS BRITANNIC MAJESTY</em><br>WAS DEFEATED AND KILLED<br>AT THIS PLACE<br>ON THE 7th OF OCTOBER 1780.",50,{top:210,rot:.5,id:"marker-face-two"});
document.querySelectorAll(".mk em").forEach((e,i)=>{ e.style.fontStyle="normal"; const t=[t4,W("s-1","Colonel"),P("s-1","an officer")][i]; D.always(q=>{ e.style.color=q<t?"#1c140e":"#8b1519"; }); D.land(["red-the-four","red-the-enemy","red-his-rank"][i],t,"the names turn red"); });
D.drift(tO1,2.8,{push:.04}); D.drift(tO2,2.6,{push:.04,dx:20}); D.drift(tHis,3,{push:.03});
D.cam(tOv-.3,2.4,{...at(-430,90,2.0),tilt:7},"sine.inOut"); D.drift(tOv+2.1,6.6,{push:.05});
SRC(D.picture(tPi,t2-.3,{img:"pic_nps_ferguson_grave_cairn.jpg",cap:"FERGUSON’S GRAVE TODAY",credit:"National Park Service photograph",w:600,h:690,right:120,top:110,focus:"3% 50%",kenburns:{from:[1.12,4,-3],to:[1.24,8,-6]}}));   // cropped to the cairn: the stone beside it is kept back for s-3
D.date(tPi,"TODAY"); D.slip(tCa,t2-.3,"A CAIRN",{sub:"In the Scottish way",left:110,top:680,size:72}); D.slip(tNo,t2-.3,"NO RECORD OF WHO BEGAN IT",{left:110,top:900,size:46,rot:.4});

/* ---- s-2 7 October 1930 ---- */
const t30=W("s-2","nineteen"), t150=P("s-2","a hundred"), tPr=P("s-2","President Herbert"), tKm=P("s-2","Kings"), tTe=P("s-2","Tens of"), tRa=W("s-2","radio"), tIt=P("s-2","It was"), tPo=W("s-2","portent"), t3=P("s-3","And that");
D.date(t30,"7 OCTOBER 1930"); D.cam(t2-.3,3.4,{...at(-300,40,1.0),tilt:11},"sine.inOut"); D.drift(t2+3.1,8,{push:.06});
D.slip(t150,tPr-.2,"150 YEARS TO THE DAY",{right:110,top:640,size:60});
D.slip(tPr,tTe-.7,"PRESIDENT HOOVER",{left:110,top:700,size:58});
SRC(D.picture(tKm,tTe-.7,{img:"pic_nps_us_monument_1909_autumn.jpg",cap:"THE MONUMENT OF 1909",credit:"National Park Service photograph",w:560,h:720,right:150,top:90,focus:"50% 40%"}));
const tRead=tIt-1.45;
SRC(D.picture(tTe,tRead-.1,{img:"pic_nyt_1930-10-12_crowd_kings_mountain.jpg",cap:"THE NEW YORK TIMES, 12 OCTOBER 1930",credit:"The crowd at Kings Mountain",w:900,h:566,right:110,top:120,rot:1,tone:false,kenburns:{from:[1.0,0,0],to:[1.05,0,0]}}));
D.slip(tTe,tRead-.1,"TENS OF<br>THOUSANDS",{left:110,top:640,size:84,id:"tens-of-thousands"}); D.slip(tRa,tRead-.1,"HEARD BY RADIO",{left:110,top:880,size:48,rot:.4});
CAP(D.doc(tRead,t3-.2,{img:"doc_hoover_public_papers_1930.jpg",pageW:2102,pageH:3319,full:true,hold:.75,w:1740,xh:33,pitch:71,lines:5,crop:[347,1886],textR:2000,cap:"President Hoover, Kings Mountain, 7 October 1930 · Public Papers of the Presidents",
  marks:[{rect:[597,2027,1399,66],t:tIt,dur:3.7,id:"mark-little-army"},{rect:[371,2098,176,66],t:tPo,dur:.4,id:"mark-portent"}]}),tRead);
for(const im of document.querySelectorAll('.doc img[src*="hoover"]')) im.style.filter="sepia(.42) saturate(1.1) brightness(1.03)";   // as warm as the other pages
D.cam(tIt-.2,4.4,{...at(-60,-250,1.15),tilt:10},"sine.inOut");

/* ---- s-3 the second ceremony ---- */
const tSt=P("s-3","few steps"), tSe=P("s-3","second ceremony"), tA=W("s-3","stone"), tPa=P("s-3","paid for"), tUn=W("s-3","unveiled"), tDi=P("s-3","a British",2), tTo=P("s-3","To the"), END=D.DUR, OFF=W("s-4","stone")+.5;   // the build runs 1.95 s into s-4 (--post): the stone stands through "So that is the stone", then fades, then the assembly swing (cut at s-4 +1.9)
D.cam(t3-.2,3.2,{...at(-420,90,1.7),tilt:8},"sine.inOut"); D.drift(t3+3.0,9.2,{push:.10});
D.ring(G,tSt,{w:250,h:160,until:tA-.2,id:"ring-steps-from-the-grave"});
D.slip(tSe,tA-.3,"A SECOND CEREMONY",{right:110,top:300,size:56});
D.num(tA,tTo-.3,{n:"A STONE",size:120,caption:"",ring:tPa,right:170,top:300,rot:-1,id:"a-stone"});             // the cold open's object, same card, same place
const S3={right:170,top:590,size:48}; D.slip(tPa,tUn-.2,"PAID FOR BY AN AMERICAN",S3); D.slip(tUn,tDi-.2,"UNVEILED UNDER A BRITISH FLAG",{...S3,rot:.4}); D.slip(tDi,tTo-.3,"ACCEPTED BY A BRITISH DIPLOMAT",S3);
SRC(D.picture(tTo,OFF,{img:"pic_nps_ferguson_grave_cairn.jpg",cap:"THE FERGUSON STONE",credit:"National Park Service, today",w:540,h:720,left:70,top:170,rot:-1.2,focus:"94% 50%",kenburns:{from:[1.04,0,0],to:[1.16,0,2]}}));
/* the inscription, each cut line on its spoken word; "· · ·" = the lines the narrator leaves out */
const L=[["TO THE MEMORY OF",tTo],["COL. PATRICK FERGUSON",W("s-3","Colonel"),1.22],["· · ·",W("s-3","soldier")-.12,.8],["A SOLDIER OF MILITARY",P("s-3","A soldier")],["DISTINCTION AND OF HONOR",W("s-3","distinction")],["THIS MEMORIAL",P("s-3","This memorial")],["IS FROM THE CITIZENS OF",P("s-3","is from")],["THE UNITED STATES OF AMERICA",P("s-3","the United")],["IN TOKEN OF THEIR APPRECIATION",P("s-3","in token")],["OF THE BONDS OF FRIENDSHIP AND",P("s-3","of the bonds")],["PEACE BETWEEN THEM AND THE",W("s-3","peace")],["CITIZENS OF THE BRITISH EMPIRE",W("s-3","citizens",2)]];
const q=D.quote(tTo,OFF,{text:L.map(l=>`<span class="ln" style="display:block;font:700 ${Math.round(45*(l[2]||1))}px/1.31 Cinzel,serif;letter-spacing:2.5px;white-space:nowrap">${l[0]}</span>`).join(""),by:"THE FERGUSON STONE<br>UNVEILED 7 OCTOBER 1930",left:725,top:70,width:1000,rot:.6,id:"inscription"});
q.el.style.padding="40px 55px 30px";
SRC(q);
const ln=[...q.el.querySelectorAll(".ln")]; const LH=ln.map((e,i)=>Math.round(45*(L[i][2]||1))*1.31); D.always(t=>ln.forEach((e,i)=>{ const u=Math.max(0,Math.min(1,(t-L[i][1]+4/30)*7.5)), g=Math.max(0,Math.min(1,(t-L[i][1]+9/30)*4)); e.style.opacity=u.toFixed(3); e.style.height=(LH[i]*g*g*(3-2*g)).toFixed(1)+"px"; e.style.overflow="hidden"; }));   /* the card grows with the words */  L.forEach((l,i)=>{ if(i&&i!==2){ D.land("line-"+(i+1),l[1],"the line "+l[0]); window.PAPER.push(l[1]); } });
D.date(OFF,null);   // no slip rides along on the swing
D.cam(tTo+.2,END-tTo-.2,{...at(-300,90,2.3),tilt:7},"none");

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
