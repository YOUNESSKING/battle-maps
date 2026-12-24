/* v9_home = the V9 opening's home view (STYLE_LOCK 2i), film 7.20-10.33 s, on the CAROLINAS sheet: the kit's desk shot after it prints that sheet and the camera swing
   matches sheet to sheet, so d0 (kmwide) cannot be used here. Scene seconds = film seconds (k-1, --pre 1.0); render 0-11 s only.
   Under the dive from the globe (5.5-7.2 s) the sheet is bare: no slip, no name, no box before 7.35 s. One plate and one view all through. */
D.init({home:{x:1440,y:820,s:.30,tilt:25,rot:0}, start:{x:1440,y:820,s:.30,tilt:25,rot:0}, breathe:false});
const P=(s,n)=>D.P("k-1",s,n), W=(s,n)=>D.W("k-1",s,n), tAm=W("Americans");
for(const k of ["cowpens","gilbert_town","charlotte","cherokee_ford","alexanders_ford","camden","ninety_six","sycamore_shoals","hillsborough","bethabara","winnsboro","river_catawba","river_broad","river_watauga","blue_ridge"]) try{ const p=D.place(k); if(p&&p.nm) p.nm.v0=0; }catch(e){}
D.view(0,"whole_nokey");
D.cam(8.5,3.4,{x:1420,y:850,s:.335,tilt:24,rot:0},"sine.inOut");
D.date(7.35,"1780");
/* the Loyalists of the upcountry: five red boxes set down on "the plan rested on", the last one ON "Americans" (8.04 s) */
[[1010,1225],[1190,1010],[1350,1150],[1580,1110],[1780,900]].map((p,i)=>D.unit("red",p,{t:tAm-.16*(4-i),id:"loyalists-"+(i+1)}));
/* the lock: a card starts its fade ON its word, not before it (LOCK.md 7; gate G1) */
D.line(tAm+4/30,null,"AMERICANS WHO WOULD FIGHT FOR THE KING",{ox:true,top:236,size:44,spacing:6,left:1040});
