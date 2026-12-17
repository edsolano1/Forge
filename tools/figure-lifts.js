// ======== group 1 ========
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var GO=FIG.col.GO, GREY='#6a6159';
var QX=Math.sin(38*R), QZ=Math.cos(38*R);

// ---- helpers ----
// the true depth of a point in every view, plus an offset: used to tie a handle to the hand that holds it
function dp(q,off){off=off||0;return {side:-q[0]+off,front:q[2]+off,back:-q[2]+off,quarter:-QX*q[0]+QZ*q[2]+off,rear:-QX*q[0]-QZ*q[2]+off,top:q[1]+off};}
function mir(q){return [-q[0],q[1],q[2]];}
function nrm(a){return FIG.norm(a);}
// swing a direction from a to b at one steady speed (the hand of a fly rides a ball round the shoulder)
function slerp(a,b,t){
  a=nrm(a);b=nrm(b);var c=Math.max(-1,Math.min(1,FIG.dot(a,b))), w=Math.acos(c), s=Math.sin(w);
  if(s<1e-4)return a;
  return FIG.add(FIG.mul(a,Math.sin((1-t)*w)/s),FIG.mul(b,Math.sin(t*w)/s));
}
// a weight plate on a horn that sticks out sideways
FIG.gear.g1_plate=function(x,V,g){
  var h=FIG.hull(FIG.ringPts(V,g.c,[1,0,0],-4,g.r).concat(FIG.ringPts(V,g.c,[1,0,0],4,g.r)));
  x.fillStyle=g.dim?"#8a5a2c":GO;FIG.poly(x,h);x.fill();x.strokeStyle="#15120f";x.lineWidth=1.6;x.lineJoin='round';x.stroke();
  if(V.k==='side'){var c=V.p(g.c);x.fillStyle="#15171b";x.beginPath();x.arc(c[0],c[1],4,0,7);x.fill();}
};
// a pulley wheel or a pivot: a small ring
FIG.gear.g1_wheel=function(x,V,g){
  var c=V.p(g.c);x.fillStyle="#211e1b";x.strokeStyle=g.col||FIG.col.LINE;x.lineWidth=4;
  x.beginPath();x.arc(c[0],c[1],g.r||7,0,7);x.fill();x.stroke();
};
// a pad that leans: a slab from a to b (both on the body's centre plane), half width hw, thickness th along n
function slab(a,b,hw,th,n){
  var o=[];[-hw,hw].forEach(function(px){[a,b].forEach(function(e){[-th/2,th/2].forEach(function(t){o.push([px,e[1]+n[1]*t,e[2]+n[2]*t]);});});});
  return o;
}
// the flat bench of the core bench press, the same numbers
function flatBench(){
  return [{t:'box',a:[-30,74,-140],b:[30,88,54],d:{side:-100,back:-40}},
          {t:'line',a:[0,70,-116],b:[0,4,-116],w:7,d:{side:-101,back:-41}},
          {t:'line',a:[0,70,36],b:[0,4,36],w:7,d:{side:-101,back:-300}}];
}
// a machine seat with a back pad, for a lifter sitting at hip [0,104,0] leaning back 8 degrees.
// The seat top is 18 under the hip centre, the pad face 18 behind the trunk's centre line.
var SEAT={hip:[0,104,0],lean:-8,ank:[-24,B.ankH,96],kneePole:[-.05,1,.3],footDir:[-.15,0,1]};
function seatGear(views){
  var L=SEAT.lean*R, u=[0,Math.cos(L),Math.sin(L)], n=[0,-Math.sin(L),Math.cos(L)], H=SEAT.hip;
  var a=[0,H[1]-n[1]*24-u[1]*12,H[2]-n[2]*24-u[2]*12], b=[0,H[1]-n[1]*24+u[1]*158,H[2]-n[2]*24+u[2]*158];
  var o=views.filter(function(v){return v!=='side';});
  // the body sits ON the seat and AGAINST the pad: both are drawn behind it in every view
  return [{t:'box',a:[-26,73,-30],b:[26,86,58],d:{side:-100,front:-400,quarter:-400,back:-400,rear:-400}},
          {t:'line',a:[0,72,10],b:[0,4,10],w:8,d:{side:-101,front:-401,quarter:-401,back:-401,rear:-401}},
          {t:'line',a:a,b:b,w:12,v:['side'],d:{side:-100}},
          {t:'box',a:a,b:b,pts:slab(a,b,25,12,n),v:o,d:{front:-420,quarter:-420,back:900,rear:900}}];
}

Object.assign(LIFTS,{
// ---------------- lying presses ----------------
dbbench:{name:'Dumbbell Bench Press',views:['side','back'],labels:['Side','From the head end'],cx:[236,240],ground:[60,420],up:1,
  lit:{chest:2,triceps:2,delt:1},
  says:'The chest and the back of the arms push. The shoulders help and keep each hand steady.',
  pose:function(k){
    var hip=[0,108,44], lean=-90, S=S_of(hip,lean);
    // down: the handles level with the top of the chest, wide, a little toward the feet so the elbows sit
    // about half way out from the sides. Up: over the shoulders and closer, not touching.
    var lo=[-88,131,S[2]+24], hi=[-47,S[1]+ARM-1.5,S[2]+3];
    var hand=[lerp(lo[0],hi[0],Math.pow(k,2)),lerp(lo[1],hi[1],k),lerp(lo[2],hi[2],k)];
    return {p:{hip:hip,lean:lean,neck:0,ank:[-36,B.ankH,124],kneePole:[-.1,1,.5],footDir:[-.2,0,1],
               hand:hand,elbPole:under([-B.shoW,S[1],S[2]],hand,[-.35,-1,.5])},
            gear:flatBench().concat(dbs(hand,[1,0,0]))};
  }},
smbench:{name:'Smith Machine Bench Press',views:['side','back'],labels:['Side','From the head end'],cx:[236,240],ground:[60,420],up:1,
  lit:{chest:2,triceps:2,delt:1},
  says:'The chest and the back of the arms push. The shoulders help. The rails keep the bar on its path.',
  pose:function(k){
    var hip=[0,108,44], lean=-90, S=S_of(hip,lean), bz=S[2]+22, hx=76, RX=93, rz=bz+14;
    // the bar can only go straight up and down. Down: on the chest. Up: as far as straight arms reach from there.
    var top=S[1]+Math.sqrt(ARM*ARM-(hx-B.shoW)*(hx-B.shoW)-22*22)-2;
    var bar=[0,lerp(135.5,top,k),bz], hand=[-hx,bar[1],bz];
    var g=flatBench();
    // the frame: a rail each side just inside the plates, standing a hand's width toward the feet from the bar,
    // which rides them on a short carriage. From the side the near rail is nearer the camera than the lifter (true
    // depth, x=-93); from the head end the bar is nearer than the rails.
    [-1,1].forEach(function(s){
      g.push({t:'line',a:[s*RX,4,rz],b:[s*RX,338,rz],w:6},
             {t:'line',a:[s*RX,5,rz-52],b:[s*RX,5,rz+40],w:7},
             {t:'line',a:[s*RX,bar[1],bz],b:[s*RX,bar[1],rz],w:9,col:GREY});
    });
    g.push({t:'line',a:[-RX,338,rz],b:[RX,338,rz],w:6});
    // the frame post behind each rail, joined to it across the top: from the side a lone rail read as a stand, not a machine
    [-1,1].forEach(function(s){g.push({t:"line",a:[s*RX,4,rz-46],b:[s*RX,338,rz-46],w:8,v:["side"]},{t:"line",a:[s*RX,338,rz-46],b:[s*RX,338,rz],w:8,v:["side"]});});
    g.push({t:'bar',c:bar,half:112,r:PL,d:{back:500}});
    return {p:{hip:hip,lean:lean,neck:0,ank:[-36,B.ankH,124],kneePole:[-.1,1,.5],footDir:[-.2,0,1],
               hand:hand,elbPole:under([-B.shoW,S[1],S[2]],hand,[-.35,-1,.5])},gear:g};
  }},
incbb:{name:'Incline Barbell Press',views:['side','back'],labels:['Side','From the head end'],cx:[262,240],ground:[60,420],up:1,
  lit:{chest:2,delt:2,triceps:1},
  says:'The upper chest and shoulders push. The back of the arms helps.',
  pose:function(k){
    var hip=[0,103,40], lean=-60, S=S_of(hip,lean), u=[0,Math.cos(lean*R),Math.sin(lean*R)], n=[0,-Math.sin(lean*R),Math.cos(lean*R)];
    // down: on the upper chest, just under the collarbones. Up: straight arms, the bar over the shoulders.
    var lo=[0,hip[1]+u[1]*86+n[1]*26,hip[2]+u[2]*86+n[2]*26], hx=76;
    var hi=[0,S[1]+Math.sqrt(ARM*ARM-(hx-B.shoW)*(hx-B.shoW)-9)-2,S[2]+3];
    var bar=[0,lerp(lo[1],hi[1],k),lerp(lo[2],hi[2],k)], hand=[-hx,bar[1],bar[2]];
    var a=[0,hip[1]-n[1]*24-u[1]*14,hip[2]-n[2]*24-u[2]*14], b=[0,hip[1]-n[1]*24+u[1]*162,hip[2]-n[2]*24+u[2]*162];
    return {p:{hip:hip,lean:lean,neck:0,ank:[-34,B.ankH,120],kneePole:[-.1,1,.6],footDir:[-.2,0,1],
               hand:hand,elbPole:under([-B.shoW,S[1],S[2]],hand,[-.35,-1,.35])},
            gear:[{t:'line',a:a,b:b,w:12,v:['side'],d:{side:-100}},
                  {t:'box',a:[-28,a[1],a[2]],b:[28,b[1],b[2]],v:['back'],d:{back:20}},
                  {t:'box',a:[-26,70,18],b:[26,82,76],v:['side'],d:{side:-100}},
                  {t:'line',a:[0,70,-10],b:[0,4,-10],w:7,d:{side:-101,back:-401}},{t:'line',a:[0,70,60],b:[0,4,60],w:7,v:['side'],d:{side:-101}},
                  // from the head end the head is nearer the camera than the bar, and the bar is nearer than the chest:
                  // it sits just behind the hands and arms that hold it
                  {t:'bar',c:bar,half:112,r:PL,d:{back:-bar[2]-12}}]};
  }},
dbfly:{name:'Dumbbell Fly',views:['side','back'],labels:['Side','From the head end'],cx:[236,240],ground:[60,420],up:1,
  lit:{chest:2,delt:1},
  says:'The chest does the work, stretched wide at the bottom. The front of the shoulders helps.',
  pose:function(k){
    var hip=[0,108,44], lean=-90, S=S_of(hip,lean);
    // the hand rides a wide arc round the shoulder, the elbow bend never changing
    var a=lerp(80,5,k)*R, L=119, hand=[-B.shoW-L*Math.sin(a),S[1]+L*Math.cos(a),S[2]+12];
    return {p:{hip:hip,lean:lean,neck:0,ank:[-36,B.ankH,124],kneePole:[-.1,1,.5],footDir:[-.2,0,1],
               hand:hand,elbPole:[-.6,-1,.1]},
            gear:flatBench().concat(dbs(hand,[0,0,1]))};
  }},
pushup:{name:'Push Up',views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[232,236],ground:[40,440],up:1,
  lit:{chest:2,triceps:2,delt:1,abs:1},
  says:'The chest and the back of the arms push the floor away. The shoulders help and the stomach keeps the body straight.',
  pose:function(k){
    // one straight line from ankle to shoulder, turning about the feet. The hands never leave the floor.
    var A=[-15,29,-150], LEG=177, top=8+Math.sqrt(ARM*ARM-17*17-100)-1, Sy=lerp(45,top,k);
    var r=Math.asin((Sy-A[1])/(LEG+B.trunk)), u=[0,Math.sin(r),Math.cos(r)];
    var hip=[0,A[1]+LEG*u[1],A[2]+LEG*u[2]], lean=90-r/R;
    var r1=Math.asin((top-A[1])/(LEG+B.trunk)), hz=A[2]+(LEG+B.trunk)*Math.cos(r1)-10;
    return {p:{hip:hip,lean:lean,neck:-24,ank:A,kneePole:[0,-1,.1],footDir:[0,-.8,.6],
               hand:[-56,8,hz],elbPole:[-.55,.5,-1],
               // from the front and off to the right, the far upper arm lies along the far side of the chest: the chest is nearer
               layer:{quarter:{uarmL:'back'}}},gear:[]};
  }},
// ---------------- seated machines ----------------
mbench:{name:'Machine Bench Press',views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[226,214],ground:[60,420],up:1,
  lit:{chest:2,triceps:2,delt:1},
  says:'The chest and the back of the arms push. The shoulders help.',
  pose:function(k){
    var me=this, S=S_of(SEAT.hip,SEAT.lean), HX=60, LX=100, P=[0,298,10], h0=[-HX,176,S[2]+44];
    // each handle hangs on a lever from a pivot over the head, so it travels forward and a little up, and the
    // levers stay clear of the body in both views. The rep ends where the arm is straight.
    var Lr=Math.sqrt((h0[1]-P[1])*(h0[1]-P[1])+(h0[2]-P[2])*(h0[2]-P[2])), t0=Math.atan2(h0[2]-P[2],P[1]-h0[1]);
    function at(t){return [-HX,P[1]-Lr*Math.cos(t),P[2]+Lr*Math.sin(t)];}
    if(me.t1==null){var lo=t0,hi=t0+1.2,i,m,q;for(i=0;i<40;i++){m=(lo+hi)/2;q=at(m);
      if(FIG.len(FIG.sub(q,[-B.shoW,S[1],S[2]]))<ARM-2.5)lo=m;else hi=m;}me.t1=lo;}
    var hand=at(lerp(t0,me.t1,k));
    var g=seatGear(me.views);
    // the weight stack behind the pad, a post up from it and a beam forward over the head to the pivots
    g.push({t:'box',a:[-30,6,-116],b:[30,196,-84],d:{side:-110,quarter:-600}},
           {t:'line',a:[0,5,-84],b:[0,5,24],w:8,d:{side:-105,quarter:-590}},
           {t:'line',a:[0,196,-100],b:[0,P[1],-100],w:8,d:{side:-109,quarter:-599}},
           {t:'line',a:[0,P[1],-100],b:[0,P[1],P[2]],w:8,d:{side:-108,quarter:-598}},
           {t:'line',a:[-LX,P[1],P[2]],b:[LX,P[1],P[2]],w:9,col:GREY});
    [-1,1].forEach(function(s){
      var hh=[s*HX,hand[1],hand[2]];
      // the lever stands OUTSIDE the hand and the legs (x 100 against 60), so from the front quarter it runs
      // clear of the head and the belly. From the side it is drawn just behind the hand that holds its handle.
      g.push({t:'line',a:[s*LX,P[1],P[2]],b:[s*LX,hand[1],hand[2]],w:6,col:GREY,d:{side:s<0?52:-82}},
             {t:'line',a:[s*LX,hand[1],hand[2]],b:[s*(HX-17),hand[1],hand[2]],w:8,col:GO,d:dp(hh,-3)});
    });
    return {p:{hip:SEAT.hip,lean:SEAT.lean,neck:0,ank:SEAT.ank,kneePole:SEAT.kneePole,footDir:SEAT.footDir,
               hand:hand,elbPole:[-.75,-.7,-.1]},gear:g};
  }},
lvchest:{name:'Leverage Chest Press',views:['side','front'],cx:[206,240],ground:[60,420],up:1,
  lit:{chest:2,triceps:2,delt:1},
  says:'The chest and the back of the arms push. The shoulders help.',
  pose:function(k){
    var me=this, S=S_of(SEAT.hip,SEAT.lean), HX=60, LX=44, P=[0,298,10], h0=[-HX,178,S[2]+44];
    // each handle hangs on a lever from a pivot above the head and a little in front of it, so it travels forward and up.
    // The plate rides a horn on the same lever, out in front. The rep ends where the arm is straight.
    var Lr=Math.sqrt((h0[1]-P[1])*(h0[1]-P[1])+(h0[2]-P[2])*(h0[2]-P[2])), t0=Math.atan2(h0[2]-P[2],P[1]-h0[1]);
    function at(t,rr){return [-HX,P[1]-rr*Math.cos(t),P[2]+rr*Math.sin(t)];}
    if(me.t1==null){var lo=t0,hi=t0+1.2,i,m,q;for(i=0;i<40;i++){m=(lo+hi)/2;q=at(m,Lr);
      if(FIG.len(FIG.sub(q,[-B.shoW,S[1],S[2]]))<ARM-2.5)lo=m;else hi=m;}me.t1=lo;}
    var t=lerp(t0,me.t1,k), hand=at(t,Lr), pl=at(t+.36,Lr+34);
    var g=seatGear(me.views);
    // the frame: a post behind the pad up to the pivots, on a foot along the floor
    g.push({t:'line',a:[0,5,-70],b:[0,P[1],-70],w:8,d:{side:-110,front:-600}},
           {t:'line',a:[0,5,-100],b:[0,5,24],w:8,d:{side:-105,front:-590}},
           {t:'line',a:[0,P[1],-70],b:[0,P[1],P[2]],w:8,d:{side:-109,front:-599}},
           {t:'line',a:[-LX,P[1],P[2]],b:[LX,P[1],P[2]],w:9,col:GREY});
    [-1,1].forEach(function(s){
      var hh=[s*HX,hand[1],hand[2]], pc=[s*(HX+30),pl[1],pl[2]];
      g.push({t:'line',a:[s*LX,P[1],P[2]],b:[s*LX,hand[1],hand[2]],w:6,col:GREY},
             {t:'line',a:[s*LX,hand[1],hand[2]],b:[s*LX,pl[1],pl[2]],w:6,col:GREY},
             {t:'line',a:[s*LX,pl[1],pl[2]],b:[s*(HX+36),pl[1],pl[2]],w:6,col:GREY},
             {t:'g1_plate',c:pc,r:25},
             {t:'line',a:[s*LX,hand[1],hand[2]],b:[s*(HX+17),hand[1],hand[2]],w:8,col:GO,d:dp(hh,-3)});
    });
    return {p:{hip:SEAT.hip,lean:SEAT.lean,neck:0,ank:SEAT.ank,kneePole:SEAT.kneePole,footDir:SEAT.footDir,
               // the hands are out in front of the chest the whole rep, so from the front the arms are nearer than the trunk
               hand:hand,elbPole:[-.75,-.7,-.1],layer:{front:{arms:'front'}}},gear:g};
  }},
mfly:{name:'Machine Fly',views:['side','front'],cx:[226,240],ground:[60,420],up:1,
  lit:{chest:2,delt:1},
  says:'The chest does the work, squeezing the arms together. The front of the shoulders helps.',
  pose:function(k){
    var me=this, S=S_of(SEAT.hip,SEAT.lean), C=[-48,300,S[2]+28], Rm=98, hy=S[1]-8;
    // each handle hangs from a swing arm that turns on a pivot over the shoulder: the hand goes round in a
    // level circle, from out wide to nearly touching the other in front of the chest
    var f1=Math.acos((-16-C[0])/-Rm), f=lerp(6*R,f1,k);
    var hand=[C[0]-Rm*Math.cos(f),hy,C[2]+Rm*Math.sin(f)];
    var g=seatGear(me.views);
    // the tower behind the lifter, the beam over the head and the two pivots
    g.push({t:'box',a:[-30,6,-112],b:[30,200,-82],d:{side:-110,front:-600}},
           {t:'line',a:[0,200,-96],b:[0,C[1],-96],w:8,d:{side:-109,front:-599}},
           {t:'line',a:[0,C[1],-96],b:[0,C[1],C[2]],w:8,d:{side:-108,front:-598}},
           {t:'line',a:[C[0],C[1],C[2]],b:[-C[0],C[1],C[2]],w:8},
           {t:'line',a:[0,5,-84],b:[0,5,30],w:8,d:{side:-105,front:-590}});
    [-1,1].forEach(function(s){
      var hh=[s<0?hand[0]:-hand[0],hand[1],hand[2]];
      var top=[hh[0],hh[1]+19,hh[2]];
      g.push({t:'g1_wheel',c:[s<0?C[0]:-C[0],C[1],C[2]],r:6},
             {t:'line',a:[s<0?C[0]:-C[0],C[1],C[2]],b:top,w:5,col:GREY},
             {t:'line',a:[hh[0],hh[1]-19,hh[2]],b:top,w:7,col:GO,d:dp(hh,-3)});
    });
    return {p:{hip:SEAT.hip,lean:SEAT.lean,neck:0,ank:SEAT.ank,kneePole:SEAT.kneePole,footDir:SEAT.footDir,
               hand:hand,elbPole:[-.6,-.18,-.7],layer:{front:{arms:'front'}}},gear:g};
  }},
// ---------------- standing cable flies ----------------
xover:{name:'Cable Crossover',views:['side','front'],cx:[236,240],ground:[40,440],up:1,
  lit:{chest:2,delt:1},
  says:'The chest pulls the arms down and together. The front of the shoulders helps.',
  pose:function(k){
    var hip=[0,182,0], lean=14, S=S_of(hip,lean), sho=[-B.shoW,S[1],S[2]], L=114, TZ=-78, TX=186, PY=336;
    // the hand rides a ball round the shoulder with the elbow bend fixed: from out wide, just under shoulder
    // height, down and in to meet the other in front of the hips
    var d=slerp([-.9,.13,-.3],[.22,-.83,.44],k), hand=FIG.add(sho,FIG.mul(d,L));
    var g=[];
    [-1,1].forEach(function(s){
      var hh=[s<0?hand[0]:-hand[0],hand[1],hand[2]], pu=[s*TX,PY,TZ];
      // the towers stand a step behind the lifter. The cable runs from the pulley, high and behind, to the hand:
      // from the front it is drawn just behind the hand it ends in
      g.push({t:'line',a:[s*TX,4,TZ],b:[s*TX,352,TZ],w:7},
             {t:'line',a:[s*TX,5,TZ-26],b:[s*TX,5,TZ+26],w:7},
             {t:'g1_wheel',c:pu,r:7},
             {t:'line',a:pu,b:hh,w:3.5,d:{front:hh[2]-14,side:-400}},     // from the side both cables pass behind the lifter: over the arm, a cable reads as cutting through it
             {t:'line',a:[hh[0],hh[1],hh[2]-13],b:[hh[0],hh[1],hh[2]+13],w:7,col:GO,d:dp(hh,-3)});
    });
    g.push({t:'line',a:[-TX,352,TZ],b:[TX,352,TZ],w:7});
    return {p:{squeeze:Math.max(0,(k-.7)/.3),hip:hip,lean:lean,neck:-8,ankR:[-20,B.ankH,-36],ankL:[20,B.ankH,42],kneePoleR:[-.1,0,1],kneePoleL:[.1,0,1],
               footDirR:[-.2,0,1],footDirL:[.15,0,1],hand:hand,elbPole:[-.3,-.35,-1],layer:{front:{arms:'front'}}},gear:g};
  }},
lowchest:{name:'Cable Lower Chest Raise',views:['side','front'],cx:[236,240],ground:[40,440],up:1,
  lit:{chest:2,delt:1},
  says:'The chest sweeps the arms up and together. The front of the shoulders helps.',
  pose:function(k){
    var hip=[0,182,0], lean=5, S=S_of(hip,lean), sho=[-B.shoW,S[1],S[2]], L=121, TZ=-78, TX=186, PY=18;
    // from beside the hips, up and in to shoulder height, the arm nearly straight the whole way
    var d=slerp([-.28,-.94,-.2],[.25,-.1,.96],k), hand=FIG.add(sho,FIG.mul(d,L));
    var g=[];
    [-1,1].forEach(function(s){
      var hh=[s<0?hand[0]:-hand[0],hand[1],hand[2]], pu=[s*TX,PY,TZ];
      g.push({t:'line',a:[s*TX,4,TZ],b:[s*TX,150,TZ],w:7},
             {t:'line',a:[s*TX,5,TZ-26],b:[s*TX,5,TZ+26],w:7},
             {t:'g1_wheel',c:pu,r:7},
             {t:'line',a:pu,b:hh,w:3.5,d:{front:hh[2]-14,side:-hh[0]-12}},
             {t:'line',a:[hh[0]-11,hh[1],hh[2]],b:[hh[0]+11,hh[1],hh[2]],w:7,col:GO,d:dp(hh,-3)});
    });
    return {p:{squeeze:Math.max(0,(k-.7)/.3),hip:hip,lean:lean,neck:-3,ankR:[-20,B.ankH,-36],ankL:[20,B.ankH,42],kneePoleR:[-.1,0,1],kneePoleL:[.1,0,1],
               footDirR:[-.2,0,1],footDirL:[.15,0,1],hand:hand,elbPole:[-.4,-.6,-.7],layer:{front:{arms:'front'}}},gear:g};
  }}
});
})();

// ======== group 2 ========
// Builder 2: shoulders and upper back. Ten lifts, keyed by the app's exercise ids.
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var add=FIG.add, sub=FIG.sub, mul=FIG.mul, norm=FIG.norm, mix=FIG.mix;
var GREY='#6a6159', GO=FIG.col.GO, ROPE='#c9a877', RIM='#3a332c';

// the trunk's own directions for a lean: u runs up the spine, n out of the chest
function UN(lean){return {u:[0,Math.cos(lean*R),Math.sin(lean*R)],n:[0,-Math.sin(lean*R),Math.cos(lean*R)]};}
// a pad that leans: from a to b along its middle, hw half wide, th thick
function slab(a,b,hw,th,more){
  var d=norm(sub(b,a)), nn=[0,-d[2],d[1]], pts=[];
  [-hw,hw].forEach(function(sx){[a,b].forEach(function(e){[-th/2,th/2].forEach(function(o){pts.push([sx,e[1]+nn[1]*o,e[2]+nn[2]*o]);});});});
  var g={t:'box',a:a,b:b,pts:pts};for(var key in more)g[key]=more[key];return g;
}
function line(a,b,w,col,d,v){var g={t:'line',a:a,b:b,w:w};if(col)g.col=col;if(d)g.d=d;if(v)g.v=v;return g;}
// the pole that puts the elbow at E
function poleTo(sho,hand,E){return [E[0]-(sho[0]+hand[0])/2,E[1]-(sho[1]+hand[1])/2,E[2]-(sho[2]+hand[2])/2];}
// a pulley wheel, turning on an axle that runs across (x)
FIG.gear.g2_wheel=function(x,V,g){
  var pts=FIG.ringPts(V,g.c,g.ax||[1,0,0],0,g.r||9);
  x.fillStyle=FIG.col.PAD;x.strokeStyle=GREY;x.lineWidth=3.5;x.lineJoin='round';FIG.poly(x,pts);x.fill();x.stroke();
};

// a seat with a tall back rest, used by the two seated presses
function pressSeat(hip,lean,top){
  var f=UN(lean), a=add(hip,add(mul(f.n,-26),mul(f.u,-16))), b=add(hip,add(mul(f.n,-26),mul(f.u,top)));
  return [{t:'box',a:[-26,hip[1]-31,-28],b:[26,hip[1]-19,46],d:{side:-100,front:-400}},
          slab(a,b,24,8,{d:{side:-100,front:-450}}),
          line([0,hip[1]-33,-14],[0,4,-14],7,null,{side:-101,front:-401}),
          line([0,hip[1]-33,34],[0,4,34],7,null,{side:-101,front:-401},['side']),
          line([0,(a[1]+b[1])/2,(a[2]+b[2])/2-4],[0,4,b[2]-22],7,null,{side:-102},['side'])];
}

Object.assign(LIFTS,{
// ---------------- Dumbbell Shoulder Press ----------------
dbohp:{name:'Dumbbell Shoulder Press',views:['side','front'],cx:[205,240],ground:[60,420],up:1,
  lit:{delt:2,triceps:2,traps:1,chest:1},
  says:'The shoulders and the back of the arms push. The upper back and upper chest help.',
  pose:function(k){
    var hip=[0,112,0], lean=-8, S=S_of(hip,lean), sh=5*k;
    // bottom: hands level with the ears, out wide, the elbow straight under each hand. top: arms long, hands nearly together
    var lo=[-88,S[1]+24,S[2]+21], hi=[-47,S[1]+ARM+1.5,S[2]+4];
    var hand=[lerp(lo[0],hi[0],k*k),lerp(lo[1],hi[1],k),lerp(lo[2],hi[2],k)];
    return {p:{hip:hip,lean:lean,neck:6,ank:[-26,B.ankH,86],kneePole:[-.1,1,.5],footDir:[-.15,0,1],shrug:[sh,0],
               hand:hand,elbPole:under([-B.shoW,S[1]+sh,S[2]],hand,[-.5,-1,.3]),layer:{front:{arms:'front'}}},
            gear:pressSeat(hip,lean,112).concat(dbs(hand,[1,0,0]))};
  }},
// ---------------- Machine Shoulder Press ----------------
mohp:{name:'Machine Shoulder Press',views:['side','front'],cx:[250,240],ground:[50,430],up:1,
  lit:{delt:2,triceps:2,traps:1,chest:1},
  says:'The shoulders and the back of the arms push. The machine keeps the path steady.',
  pose:function(k){
    var hip=[0,112,0], lean=-8, S=S_of(hip,lean), sh=5*k;
    // each handle is the end of a horn: a lever that turns on an axle behind the head and comes forward round
    // the shoulder to the grip, so the handles start AT the shoulders and the hands travel up and a little back.
    // (It used to run high over the head with a drop link down to the grip, which is not the machine people know.)
    var h0=[S[1]+12,S[2]+27], h1=[S[1]+121,S[2]+6], cy=h1[0]-h0[0], cz=h1[1]-h0[1], cl=Math.sqrt(cy*cy+cz*cz);
    var Py=(h0[0]+h1[0])/2+92*cz/cl, Pz=(h0[1]+h1[1])/2-92*cy/cl, RR=Math.sqrt((h0[0]-Py)*(h0[0]-Py)+(h0[1]-Pz)*(h0[1]-Pz));
    var a0=Math.atan2(h0[0]-Py,h0[1]-Pz), a=lerp(a0,Math.atan2(h1[0]-Py,h1[1]-Pz),k), da=a-a0;
    var Hy=Py+RR*Math.sin(a), Hz=Pz+RR*Math.cos(a), Qy=Hy+78*Math.cos(da), Qz=Hz-78*Math.sin(da);
    var hand=[-72,Hy,Hz], gear=pressSeat(hip,lean,112);
    gear.push(line([0,4,Pz],[0,Py,Pz],9,null,{side:-120,front:-500}),                 // the tower
              line([0,6,Pz-30],[0,6,56],8,null,{side:-121},['side']),                // its foot
              {t:'box',a:[-30,8,Pz-40],b:[30,170,Pz-10],v:['side'],d:{side:-125}},   // the weight stack
              line([-80,Py,Pz],[80,Py,Pz],9,null,{side:-119,front:-499}));           // the axle
    [-1,1].forEach(function(s){
      var X=s*72, ds=s<0?300:-300;
      gear.push(line([X,Py,Pz],[X,Hy,Hz],7,GO,{side:ds,front:-480}),
                line([X-15,Hy,Hz],[X+15,Hy,Hz],8,GO,{side:s<0?40:-340,front:Hz-2}));  // the grip: the fist closes over it
    });
    return {p:{hip:hip,lean:lean,neck:6,ank:[-26,B.ankH,86],kneePole:[-.1,1,.5],footDir:[-.15,0,1],shrug:[sh,0],
               hand:hand,elbPole:under([-B.shoW,S[1]+sh,S[2]],hand,[-.4,-1,.3]),layer:{front:{arms:'front'}}},
            gear:gear};
  }},
// ---------------- Machine Lateral Raise ----------------
machlat:{name:'Machine Lateral Raise',views:['side','front'],cx:[215,240],ground:[60,420],up:1,
  lit:{delt:2,traps:1},
  says:'The shoulders lift the pads. The upper back helps a little.',
  pose:function(k){
    var hip=[0,112,0], lean=-4, S=S_of(hip,lean), a=lerp(13,84,k)*R, sa=Math.sin(a), ca=Math.cos(a);
    // everything that turns with the arm is written as (along the arm, out from the arm, forward) from the shoulder
    function at(s,r,o,z){return [s*(B.shoW+r*sa+o*ca),S[1]-r*ca+o*sa,z];}
    var E=at(-1,B.uarm,0,S[2]), hand=at(-1,72,-2,S[2]+63.4), zb=S[2]-42;
    var gear=pressSeat(hip,lean,104);
    gear.push(line([0,4,zb],[0,S[1],zb],9,null,{side:-120,front:-500}),
              line([0,6,zb-40],[0,6,50],8,null,{side:-121},['side']),
              {t:'box',a:[-30,8,zb-50],b:[30,150,zb-20],v:['side'],d:{side:-125}},
              line([-B.shoW,S[1],zb],[B.shoW,S[1],zb],9,null,{side:-119,front:-499}));
    [-1,1].forEach(function(s){
      var ds=s<0?300:-300;
      gear.push(line(at(s,0,0,zb),at(s,54,19,zb),6,GREY,{side:ds,front:-480}),              // the lever, behind the arm
                line(at(s,54,19,zb),at(s,54,19,S[2]+63.4),6,GREY,{side:ds,front:-20}),      // its bar running forward outside the arm
                line(at(s,54,13.5,S[2]-13),at(s,54,13.5,S[2]+13),12,GO,{side:ds+2,front:-10}),   // the pad on the outside of the arm
                line(at(s,54,19,S[2]+63.4),at(s,72,-10,S[2]+63.4),6,GO,{side:s<0?40:-340,front:S[2]+50}));   // the grip
    });
    return {p:{hip:hip,lean:lean,neck:3,ank:[-26,B.ankH,86],kneePole:[-.1,1,.5],footDir:[-.15,0,1],
               hand:hand,elbPole:poleTo([-B.shoW,S[1],S[2]],hand,E)},
            gear:gear};
  }},
// ---------------- Cable Lateral Raise ----------------
clat:{name:'Cable Lateral Raise',views:['quarter','front'],labels:['From the front, off to one side','Front'],cx:[246,246],ground:[90,400],up:1,
  lit:{deltR:2,trapsR:1},
  says:'The shoulder lifts the arm out to the side. The upper back helps a little.',
  pose:function(k){
    var hip=[0,188.3,0], lean=2, S=S_of(hip,lean), a=lerp(-5,86,k)*R, L=122;
    var z=lerp(30,52,k), Lx=Math.sqrt(L*L-(z-S[2])*(z-S[2]));
    var hand=[-B.shoW-Lx*Math.sin(a),S[1]-Lx*Math.cos(a),z];
    // the pulley is at the floor on the OTHER side, so the cable crosses in front of the legs
    var pul=[112,15,40], dir=norm(sub(pul,hand)), apex=add(hand,mul(dir,17));
    return {p:{hip:hip,lean:lean,neck:-2,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.2,0,1],
               handR:hand,elbPoleR:[0,.25,-1],handL:[43,hip[1]+8,12],elbPoleL:[1,-.1,-.7],
               layer:{front:{arms:'front'}}},
            gear:[line([124,4,44],[124,62,44],8,null,{side:-400,front:-300}),
                  line([124,5,14],[124,5,74],8,null,{side:-401},['side']),
                  line([100,5,44],[150,5,44],8,null,{front:-301},['front']),
                  {t:'g2_wheel',c:[114,15,40],r:9,d:{side:-399,front:-299}},
                  line(pul,apex,3.5,null,{side:-200,front:960}),
                  line(apex,add(hand,[0,0,10]),3.5,GO,{side:-199,front:961}),line(apex,add(hand,[0,0,-10]),3.5,GO,{side:-199,front:961}),
                  line(add(hand,[0,0,-11]),add(hand,[0,0,11]),7,GO,{side:20,front:965})]};
  }},
// ---------------- Machine Reverse Fly ----------------
revfly:{name:'Machine Reverse Fly',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[170,214],ground:[50,430],up:1,
  lit:{delt:2,traps:1},
  says:'The back of the shoulders does the work. The upper back helps.',
  pose:function(k){
    var hip=[0,112,0], lean=3, S=S_of(hip,lean), ph=lerp(80,-13,k)*R, Rr=116, py=S[1]+86, tz=150;
    var hand=[-46-Rr*Math.cos(ph),S[1]-5,S[2]+Rr*Math.sin(ph)];
    var gear=[{t:'box',a:[-26,81,-28],b:[26,93,30],d:{side:-100,rear:-200}},
              line([0,79,0],[0,4,0],7,null,{side:-101,rear:-201}),
              {t:'box',a:[-15,150,27],b:[15,202,43],d:{side:-90,rear:-300}},          // the chest pad
              line([0,160,43],[0,160,tz],7,null,{side:-103,rear:-310}),
              line([0,4,tz],[0,py,tz],9,null,{side:-120,rear:-400}),                   // the tower
              line([0,6,-30],[0,6,tz+40],8,null,{side:-121,rear:-401}),
              {t:'box',a:[-30,8,tz+8],b:[30,170,tz+38],d:{side:-125,rear:-410}},
              line([0,py,tz],[0,py,S[2]],8,null,{side:-119,rear:120}),                 // the beam overhead
              line([-46,py,S[2]],[46,py,S[2]],8,null,{side:-118,rear:121})];
    [-1,1].forEach(function(s){
      var H=[s*-hand[0],hand[1],hand[2]], ds=s<0?300:-300;
      gear.push(line([s*46,py,S[2]],[H[0],py,H[2]],5,GREY,{side:ds,rear:130}),
                line([H[0],py,H[2]],[H[0],H[1]+14,H[2]],4,GREY,{side:ds,rear:s<0?140:-140}),
                line([H[0],H[1]-15,H[2]],[H[0],H[1]+15,H[2]],8,GO,{side:s<0?60:-340,rear:s<0?139:-141}));
    });
    return {p:{hip:hip,lean:lean,neck:-2,ank:[-30,B.ankH,72],kneePole:[-.25,1,.5],footDir:[-.2,0,1],
               hand:hand,elbPole:[-Math.sin(ph),.2,-Math.cos(ph)],shrug:[0,lerp(4,-5,k)]},
            gear:gear};
  }},
// ---------------- Dumbbell Rear Delt Fly ----------------
dbrfly:{name:'Dumbbell Rear Delt Fly',views:['side','back'],cx:[226,240],up:1,
  lit:{delt:2,traps:1},
  says:'The back of the shoulders lifts the weights out wide. The upper back helps.',
  pose:function(k){
    var hip=[0,180,-50], lean=52, S=S_of(hip,lean), a=lerp(5,93,k)*R, L=121;
    var hand=[-B.shoW-L*Math.sin(a),S[1]-L*Math.cos(a),S[2]+lerp(3,-3,k)];
    return {p:{hip:hip,lean:lean,neck:-16,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.15,0,1],
               hand:hand,elbPole:[lerp(-.4,0,k),lerp(0,.8,k),lerp(-1,-.6,k)]},
            gear:dbs(hand,[0,.15,1])};
  }},
// ---------------- Cable Rope Face Pull ----------------
facepull:{name:'Cable Rope Face Pull',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[150,214],ground:[50,430],up:1,
  lit:{delt:2,traps:1,biceps:1},
  says:'The back of the shoulders pulls the rope to the face. The upper back and arms help.',
  pose:function(k){
    var hip=[0,186,-4], lean=-6, S=S_of(hip,lean);
    var h0=[-9,S[1]+14,S[2]+116], h1=[-54,S[1]+40,S[2]+18], hand=mix(h0,h1,k);
    var pul=[0,S[1]+34,226], mid=[0,hand[1],hand[2]], dir=norm(sub(pul,mid)), RL=58;
    var knot=add(mid,mul(dir,Math.sqrt(RL*RL-hand[0]*hand[0])));
    return {p:{hip:hip,lean:lean,neck:5,ank:[-24,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.2,0,1],
               hand:hand,elbPole:[-1,.1,-.3],shrug:[0,lerp(4,-5,k)]},
            gear:[line([0,4,238],[0,pul[1]+16,238],9,null,{side:-120,rear:-400}),
                  line([0,6,200],[0,6,276],8,null,{side:-121,rear:-401}),
                  {t:'box',a:[-30,8,246],b:[30,170,274],d:{side:-125,rear:-410}},
                  {t:'g2_wheel',c:[0,pul[1],232],r:9,d:{side:-110,rear:-390}},
                  line(pul,knot,4,null,{side:-5,rear:-380}),
                  line(knot,hand,5,ROPE,{side:300,rear:-370}),
                  line(knot,[-hand[0],hand[1],hand[2]],5,ROPE,{side:-300,rear:-370})].map(function(g){if(g.col===ROPE)g.rim=RIM;return g;})};
  }},
// ---------------- Barbell Shrug ----------------
shrug:{name:'Barbell Shrug',views:['side','back'],cx:[236,240],stand:1,tall:1,up:1,
  lit:{uptrap:2,traps:1,forearm:1},
  says:'The muscles between the neck and shoulders lift. The grip just holds on.',
  pose:function(k){
    var hip=[0,189.4,0], lean=1, S=S_of(hip,lean), sh=lerp(-4,11,k), bz=23, dz=bz-S[2];
    var by=S[1]+sh-Math.sqrt(ARM*ARM-dz*dz-81);
    return {p:{hip:hip,lean:lean,neck:0,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.2,0,1],shrug:[sh,0],rise:sh,squeeze:Math.max(0,(k-.6)/.4),
               hand:[-48,by,bz],elbPole:[-.2,0,-1],layer:{back:{arms:'back',legs:'front'}}},
            gear:[{t:'bar',c:[0,by,bz],half:112,r:PL,d:{back:-1100}}]};
  }},
// ---------------- V-Bar Cable Pushdown ----------------
vbar:{name:'V-Bar Cable Pushdown',views:['side','front'],cx:[206,240],up:1,
  lit:{triceps:2},
  says:'The back of the arm does all of it. The elbows stay by your sides.',
  pose:function(k){
    var hip=[0,185,-4], lean=16, S=S_of(hip,lean);
    var E=[-41,S[1]-63.5,S[2]+4], th=lerp(100,8,k)*R, dx=25, fl=Math.sqrt(B.farm*B.farm-dx*dx);
    var hand=[E[0]+dx,E[1]-fl*Math.cos(th),E[2]+fl*Math.sin(th)];
    var apex=[0,hand[1]+11,hand[2]], top=[0,apex[1]+9,apex[2]];
    return {p:{hip:hip,lean:lean,neck:-8,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.2,0,1],
               hand:hand,elbPole:poleTo([-B.shoW,S[1],S[2]],hand,E),unlit:['front'],layer:{front:{arms:'front'}}},
            gear:[line([0,4,112],[0,384,112],9,null,{side:-120,front:-500}),
                  line([0,6,70],[0,6,150],8,null,{side:-121},['side']),
                  {t:'box',a:[-30,8,120],b:[30,170,148],d:{side:-125,front:-520}},
                  line([0,384,112],[0,384,80],8,null,{side:-119,front:-499}),
                  {t:'g2_wheel',c:[0,374,80],r:9,d:{side:-110,front:-490}},
                  line([0,368,74],top,4,null,{side:-5,front:400}),
                  line(top,apex,5,GREY,{side:4,front:985}),
                  line(apex,[-38,hand[1]-15.1,hand[2]],8,GO,{side:5,front:990}),
                  line(apex,[38,hand[1]-15.1,hand[2]],8,GO,{side:5,front:990})]};
  }},
// ---------------- Cable Rope Overhead Extension ----------------
ohext:{name:'Cable Rope Overhead Extension',views:['side','front'],cx:[306,240],ground:[60,420],up:1,
  lit:{triceps:2},
  says:'The back of the arm straightens the elbow overhead. The elbows stay up beside the head.',
  pose:function(k){
    var hip=[0,180,-10], lean=20, S=S_of(hip,lean), sho=[-B.shoW,S[1],S[2]];
    // the upper arm stays up beside the head and the forearm swings from behind the head to straight overhead
    var ud=norm(mix([.16,.86,.47],[.22,.96,.13],k)), E=add(sho,mul(ud,B.uarm));
    var be=lerp(-112,8,k)*R, hx=lerp(-12,-36,k*k), fl=Math.sqrt(B.farm*B.farm-(hx-E[0])*(hx-E[0]));
    var hand=[hx,E[1]+fl*Math.cos(be),E[2]+fl*Math.sin(be)];
    var pul=[0,18,-196], mid=[0,hand[1],hand[2]], dir=norm(sub(pul,mid)), knot=add(mid,mul(dir,34));
    return {p:{hip:hip,lean:lean,neck:-10,ankR:[-18,B.ankH,30],ankL:[18,B.ankH,-46],kneePole:[-.1,0,1],footDir:[-.15,0,1],
               // the elbow points forward the whole way. Reading it off the arm itself went wild as the arm straightened: a straight arm has no elbow direction, so the muscles spun at the top
               hand:hand,elbPole:[0,lerp(.9,-.1,k),1],layer:{front:{farmR:'back',farmL:'back',handR:'back',handL:'back'}}},
            gear:[line([0,4,-206],[0,50,-206],8,null,{side:-120,front:-500}),
                  line([0,5,-236],[0,5,-176],8,null,{side:-121},['side']),
                  {t:'box',a:[-28,8,-250],b:[28,120,-222],d:{side:-125,front:-520}},
                  {t:'g2_wheel',c:[0,18,-202],r:9,d:{side:-110,front:-490}},
                  line(pul,knot,4,null,{side:-5,front:-400}),
                  {t:'line',a:knot,b:hand,w:5,col:ROPE,rim:RIM,d:{side:300,front:-390}},
                  {t:'line',a:knot,b:[-hand[0],hand[1],hand[2]],w:5,col:ROPE,rim:RIM,d:{side:-300,front:-390}}]};
  }}
});
})();

// ======== group 3 ========
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var GREY='#6a6159', GO=FIG.col.GO;
function U(lean){return [0,Math.cos(lean*R),Math.sin(lean*R)];}
function Nn(lean){return [0,-Math.sin(lean*R),Math.cos(lean*R)];}
// the right shoulder joint, as the solver will place it
function sho(hip,lean,shrug){
  var S=S_of(hip,lean), u=U(lean), n=Nn(lean), a=shrug?shrug[0]:0, b=shrug?shrug[1]:0;
  return [-B.shoW,S[1]+u[1]*a+n[1]*b,S[2]+u[2]*a+n[2]*b];
}
// the pole that puts the elbow exactly at E (E must be one upper arm from the shoulder and one forearm from the hand)
function pin(sh,E,hand){return [E[0]-(sh[0]+hand[0])/2,E[1]-(sh[1]+hand[1])/2,E[2]-(sh[2]+hand[2])/2];}
// a point one bone length from a, with a fixed x, swung in the side plane: ang is measured from straight down, forward positive
function swing(a,x,L,ang){var dx=x-a[0], l=Math.sqrt(L*L-dx*dx);return [x,a[1]-l*Math.cos(ang),a[2]+l*Math.sin(ang)];}

// a dumbbell with no fist painted on it, so the real hands show. part: 0 all of it, 1 / -1 one head, 2 the handle.
// inn is half the handle, r the head.
FIG.gear.g3_dumb=function(x,V,g){
  var ax=FIG.norm(g.ax), HR=g.r||11.5, IN=g.inn||8.5, OUT=IN+10.5, tw=FIG.dot(ax,V.v), near=tw>=0?1:-1, a, b, pt=g.part||0;
  var col=g.dim&&V.k==='side'?"#8a5a2c":GO;
  function head(sg){
    var h=FIG.hull(FIG.ringPts(V,g.c,ax,sg*IN,HR).concat(FIG.ringPts(V,g.c,ax,sg*OUT,HR)));
    FIG.poly(x,h);x.fillStyle=col;x.fill();x.strokeStyle="#15120f";x.lineWidth=1.6;x.lineJoin='round';x.stroke();
    if(tw*sg>.5){var c=V.p(FIG.add(g.c,FIG.mul(ax,sg*OUT)));x.fillStyle="#15171b";x.beginPath();x.arc(c[0],c[1],3,0,7);x.fill();}
  }
  function bar(){
    a=V.p(FIG.add(g.c,FIG.mul(ax,-IN)));b=V.p(FIG.add(g.c,FIG.mul(ax,IN)));
    x.strokeStyle=col;x.lineWidth=4.5;x.lineCap='butt';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();
  }
  if(pt===2){bar();return;}
  if(pt){head(pt);return;}
  head(-near);bar();head(near);
};
// a weight plate on a horn that sticks out sideways: c is the middle of the plate, th half its thickness
FIG.gear.g3_plate=function(x,V,g){
  var h=FIG.hull(FIG.ringPts(V,g.c,[1,0,0],-g.th,g.r).concat(FIG.ringPts(V,g.c,[1,0,0],g.th,g.r))), c=V.p(g.c);
  FIG.poly(x,h);x.fillStyle=GO;x.fill();x.strokeStyle="#15120f";x.lineWidth=1.6;x.lineJoin='round';x.stroke();
  if(V.k==='side'){
    x.strokeStyle="rgba(21,18,15,.55)";x.lineWidth=2;x.beginPath();x.arc(c[0],c[1],g.r-6,0,7);x.stroke();
    x.fillStyle=GREY;x.beginPath();x.arc(c[0],c[1],4,0,7);x.fill();
  }
};
// a flat seat on a post, the lifter's hips over z=0
function seat(z0,z1,top){
  return [{t:'box',a:[-26,top-12,z0],b:[26,top,z1],d:{side:-100,front:-400,back:-200,quarter:-400,rear:-200}},
          {t:'line',a:[0,top-14,(z0+z1)/2],b:[0,4,(z0+z1)/2],w:7,d:{side:-101,front:-401,back:-201,quarter:-401,rear:-201}}];
}

// the wrist curls: the forearm lies along the thigh with the wrist just past the knee, and only the hand moves.
// This body has no wrist joint, so the grip rides a short arc about where the wrist is: the bone follows part of
// the way (a few degrees of forearm) and the dumbbell, fist drawn on it, rolls the whole arc.
function wristPose(k,lo,hi,rev){
  var hip=[0,112,0], lean=38, sh=sho(hip,lean);
  var E=[-33,127.8,59.5], W=[-31,113.5,109.5];

  var e=FIG.norm(FIG.sub(W,E)), up=FIG.norm([0,e[2],-e[1]]), al=lerp(lo,hi,k)*R, hl=B.farm*(1-B.wrist);
  function at(a){return FIG.add(W,FIG.add(FIG.mul(e,hl*Math.cos(a)),FIG.mul(up,hl*Math.sin(a))));}
  // the forearm lies still on the thigh: the hand TARGET never moves, only the wrist direction swings through the curl
  var hand=at(0), wdir=FIG.add(FIG.mul(e,Math.cos(al)),FIG.mul(up,Math.sin(al))), c=at(al), sg=rev?-1:1;
  // the palm turns with the hand: square to it, facing up for the curl and down for the reverse
  var palm=FIG.mul(FIG.add(FIG.mul(e,-Math.sin(al)),FIG.mul(up,Math.cos(al))),sg);
  c=FIG.add(c,FIG.mul(palm,4.5));      // the handle lies IN the palm: a little to the palm side of the middle of the hand
  // seen from above, a palm up hand has the handle lying across it (handle drawn over the hand);
  // a palm down hand is over the handle (handle drawn under it)
  function db(x){return {t:'g3_dumb',c:[x,c[1],c[2]],ax:[1,0,0],inn:10.5,r:10,dim:x>0,d:{side:-x+12,top:c[1]+sg*8,quarter:-x*.616+c[2]*.788+sg*6}};}
  return {p:{hip:hip,lean:lean,neck:-24,ank:[-32,B.ankH,66],kneePole:[-.22,1,.6],footDir:[-.15,0,1],
             hand:hand,wrist:wdir,elbPole:pin(sh,E,hand),palm:palm,thumb:[-sg,0,0],layer:{quarter:{uarmL:'back'}}},      // palms up the thumbs are outside, palms down inside
          gear:seat(-28,46,92).concat([db(c[0]),db(-c[0])])};
}

Object.assign(LIFTS,{
hammer:{name:'Hammer Curl',views:['side','front'],cx:[228,240],up:1,
  lit:{biceps:2,forearm:2},
  says:'The front of the arm and the top of the forearm share the work. The thumbs stay up the whole way.',
  pose:function(k){
    var hip=[0,188.3,0], lean=1, sh=sho(hip,lean);
    var E=[-45,sh[1]-63.6,sh[2]+4], th=lerp(8,126,k)*R;       // the elbow stays put; the hand swings round it
    var hand=swing(E,-49,B.farm,th);
    return {p:{hip:hip,lean:lean,neck:0,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.2,0,1],
               hand:hand,elbPole:pin(sh,E,hand),layer:{front:{arms:'front'}}},
            // thumbs up: the handle stays square across the forearm, so it turns with it
            gear:dbs(hand,[0,Math.sin(th),Math.cos(th)])};
  }},
sdbcurl:{name:'Seated Dumbbell Curl',views:['side','front'],cx:[214,240],ground:[80,400],up:1,
  lit:{biceps:2,forearm:1},
  says:'The front of the arm does the work. Sitting against the pad stops the body from helping.',
  pose:function(k){
    var hip=[0,112,0], lean=-5, sh=sho(hip,lean), u=U(lean), n=Nn(lean);
    // The lit front of the arm faces opposite the way the elbow points. With the hand straight under the elbow the
    // elbow pointed a hair toward the camera, so the muscle faced a hair away from it and sat right on the edge of
    // being drawn. The hand now rides a little wider than the elbow, in step with the bend, so the muscle faces
    // the side camera by the same small amount from the bottom to the top. Ten degrees of bend is kept at the bottom.
    var E=[-45,sh[1]-63.4,sh[2]+3], th=lerp(10,134,k)*R;
    var hand=swing(E,2*(E[0]-.1*B.farm*Math.sin(th/2))-sh[0],B.farm,th);
    var a=[0,hip[1]-n[1]*27-u[1]*18,hip[2]-n[2]*27-u[2]*18], b=[0,hip[1]-n[1]*27+u[1]*128,hip[2]-n[2]*27+u[2]*128];
    return {p:{hip:hip,lean:lean,neck:5,ank:[-22,B.ankH,92],kneePole:[-.05,1,.6],footDir:[-.1,0,1],
               hand:hand,elbPole:pin(sh,E,hand),layer:{front:{arms:'front'}}},
            gear:seat(-30,44,92).concat([
                  {t:'line',a:a,b:b,w:12,v:['side'],d:{side:-100}},              // the back pad, behind the trunk
                  {t:'box',a:[-27,a[1],a[2]-6],b:[27,b[1],b[2]],v:['front'],d:{front:-500}}
                 ]).concat(dbs(hand,[1,0,0]))};
  }},
inccurl:{name:'Incline Dumbbell Curl',views:['side','quarter'],cx:[250,240],ground:[60,420],up:1,
  lit:{biceps:2,forearm:1},
  says:'The front of the arm, worked from a long stretch. The arms hang straight down behind the body.',
  pose:function(k){
    var hip=[0,103,40], lean=-38, sh=sho(hip,lean), u=U(lean), n=Nn(lean);
    var E=[-48,sh[1]-63.3,sh[2]], th=lerp(3,128,k)*R;         // the elbow hangs plumb under the shoulder and stays there
    var hand=swing(E,-70,B.farm,th);          // wide enough that the dumbbells pass outside the thighs
    var a=[0,hip[1]-n[1]*24-u[1]*14,hip[2]-n[2]*24-u[2]*14], b=[0,hip[1]-n[1]*24+u[1]*158,hip[2]-n[2]*24+u[2]*158];
    return {p:{hip:hip,lean:lean,neck:14,ank:[-30,B.ankH,120],kneePole:[-.1,1,.6],footDir:[-.2,0,1],
               hand:hand,elbPole:pin(sh,E,hand)},
            gear:[{t:'line',a:a,b:b,w:12,v:['side'],d:{side:-100}},
                  {t:'box',a:[-28,a[1],a[2]],b:[28,b[1],b[2]],v:['quarter'],d:{quarter:-500}},
                  {t:'box',a:[-26,70,18],b:[26,82,76],d:{side:-100,quarter:-400}},
                  {t:'line',a:[0,70,-10],b:[0,4,-10],w:7,v:['side'],d:{side:-101}},
                  {t:'line',a:[0,70,60],b:[0,4,60],w:7,d:{side:-101,quarter:-401}}
                 ].concat(dbs(hand,[1,0,0]))};
  }},
cbcurl:{name:'Cable Bicep Curl',views:['side','front'],cx:[196,240],ground:[80,400],up:1,
  lit:{biceps:2,forearm:1},
  says:'The front of the arm does the work, and the cable keeps pulling all the way down.',
  pose:function(k){
    var hip=[0,188.3,0], lean=1, sh=sho(hip,lean);
    // elbows at the sides, hands a touch wider on the bar: the elbow then points a little IN, never out toward the
    // side camera, so the lit front of the arm faces that camera the whole way (see sdbcurl)
    // The elbow tucks in a touch as the arm bends, by just enough that the muscle faces the camera the same all the way.
    var th=lerp(15,138,k)*R, E=[(sh[0]-50)/2+.11*B.farm*Math.sin(th/2),sh[1]-63.6,sh[2]+6];
    var hand=swing(E,-50,B.farm,th), bar=[0,hand[1],hand[2]], PU=[0,17,112];
    return {p:{hip:hip,lean:lean,neck:0,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.2,0,1],
               hand:hand,elbPole:pin(sh,E,hand),layer:{front:{arms:'front'}}},
            // the low pulley tower stands in front of the lifter: it is shown from the side only (from the front
            // it would stand between the camera and the lifter), where just the pulley block and the cable show
            gear:[{t:'line',a:[0,4,136],b:[0,250,136],w:10,v:['side'],d:{side:-110}},
                  {t:'box',a:[-20,8,142],b:[20,150,168],v:['side'],d:{side:-111}},
                  {t:'line',a:[0,5,96],b:[0,5,170],w:8,v:['side'],d:{side:-112}},
                  {t:'box',a:[-9,8,104],b:[9,26,122],d:{side:-108,front:380}},
                  {t:'line',a:PU,b:bar,w:4,d:{side:-5,front:400}},        // the cable: mid line, behind the near arm, in front of the legs from the front
                  {t:'bar',c:bar,half:60,r:5,d:{front:500}}]};
  }},
preacher:{name:'Preacher Curl Machine',views:['side','front'],cx:[190,240],ground:[70,410],up:1,
  lit:{biceps:2,forearm:1},
  says:'The front of the arm does all of it. The pad holds the upper arms still.',
  pose:function(k){
    var hip=[0,112,0], lean=16, shr=[0,8], sh=sho(hip,lean,shr), P=54*R;

    var d=[0,-Math.sin(P),Math.cos(P)], nU=[0,Math.cos(P),Math.sin(P)];       // down the pad, and square up off it
    var E=swing(sh,-36,B.uarm,90*R-P);
    var a=lerp(22,114,k)*R-P, hand=[-30,0,0], fl=Math.sqrt(B.farm*B.farm-36);
    hand[1]=E[1]+fl*Math.sin(a);hand[2]=E[2]+fl*Math.cos(a);
    var f=[0,Math.sin(a),Math.cos(a)], out=[0,-Math.cos(a),Math.sin(a)];
    function onPad(t,o){return [0,sh[1]+d[1]*t+nU[1]*o,sh[2]+d[2]*t+nU[2]*o];}
    var T0=30,T1=80, pts=[];
    [-44,44].forEach(function(px){[T0,T1].forEach(function(t){[-10,-30].forEach(function(o){var q=onPad(t,o);pts.push([px,q[1],q[2]]);});});});
    // a plate loaded machine. The lever turns on the same line as the elbows, one beam each side outside the arms.
    // Each beam runs out past the hands, a little under the forearm, to a horn that sticks out sideways with a
    // plate on it; a short riser brings the handle up off the beam to the hands.
    var pm=onPad(58,-30), hc=[0,hand[1],hand[2]], bb=a-20*R, wd=[0,Math.sin(bb),Math.cos(bb)];
    var Q=[0,E[1]+wd[1]*59.9,E[2]+wd[2]*59.9], Wc=[0,E[1]+wd[1]*90,E[2]+wd[2]*90], g=[];
    function X(q,x){return [x,q[1],q[2]];}
    [-1,1].forEach(function(sx){
      var x=54*sx, v=sx<0?['side','front']:['front'];      // from the side only the near lever shows: the far one is exactly behind it
      // the near lever is outside the near arm, so it is in front of it from the side; from the front the whole lever is nearer than the lifter
      g.push({t:'line',a:X(E,x),b:X(Wc,x),w:6,col:GREY,v:v,d:{side:60,front:1040}},
             {t:'line',a:X(Q,x),b:X(hc,x),w:6,col:GREY,v:v,d:{side:60,front:1040}},
             {t:'line',a:X(E,x),b:X(E,x),w:13,col:GREY,v:['side'],d:{side:61}},
             {t:'line',a:X(Wc,x),b:X(Wc,x+30*sx),w:5,col:GREY,v:v,d:{side:72,front:1045}},
             {t:'g3_plate',c:X(Wc,x+14*sx),th:5,r:24,v:v,d:{side:70,front:1050}});
    });
    return {p:{hip:hip,lean:lean,neck:-10,shrug:shr,ank:[-27,B.ankH,84],kneePole:[-.3,1,.5],footDir:[-.2,0,1],
               hand:hand,elbPole:pin(sh,E,hand),layer:{front:{arms:'front'}}},
            gear:seat(-32,26,92).concat([
                  // the pad: wider than the body, so from the side it is in front of the trunk and behind the near arm, which lies on top of it
                  {t:'line',a:onPad(T0,-20),b:onPad(T1,-20),w:20,v:['side'],d:{side:25}},
                  {t:'box',a:pts[0],b:pts[7],pts:pts,v:['front'],d:{front:300}},
                  {t:'line',a:pm,b:[0,4,pm[2]],w:8,d:{side:-101,front:-402}},
                  {t:'line',a:[0,5,-20],b:[0,5,pm[2]+26],w:8,v:['side'],d:{side:-105}},
                  // the handle the hands hold: in front of the pad, behind the fists that grip it
                  {t:'bar',c:hc,half:54,r:5,d:{front:500}}]).concat(g)};
  }},
skull:{name:'Dumbbell Skull Crusher',views:['side','rear'],labels:['Side','From the head end, off to one side'],cx:[250,216],ground:[60,420],up:1,
  lit:{triceps:2},
  says:'The back of the arm does all of it. Only the elbows bend.',
  pose:function(k){
    var hip=[0,108,44], lean=-90, sh=sho(hip,lean);
    var E=swing(sh,-30,B.uarm,-168*R);                       // the upper arm stands a little past upright toward the head, and stays
    var ph=lerp(124,12,k)*R, hand=swing(E,-8,B.farm,-(180*R-ph));
    // one dumbbell in both hands: the two fists side by side on the handle, a head clear either side of them
    var c=[0,hand[1],hand[2]], f=38*R, vr=[-Math.sin(f),0,-Math.cos(f)];
    function rd(x,o){return x*vr[0]+c[2]*vr[2]+o;}
    return {p:{hip:hip,lean:lean,neck:0,ank:[-36,B.ankH,124],kneePole:[-.1,1,.5],footDir:[-.2,0,1],
               hand:hand,elbPole:pin(sh,E,hand)},
            gear:[{t:'box',a:[-30,74,-140],b:[30,88,54],d:{side:-100,rear:-200}},        // the bench is under the whole body in both views
                  {t:'line',a:[0,70,-116],b:[0,4,-116],w:7,d:{side:-101,rear:-201}},{t:'line',a:[0,70,36],b:[0,4,36],w:7,d:{side:-101,rear:-201}},
                  // far head, then the far hand, the handle, the near hand, the near head: each at its own true depth
                  {t:'g3_dumb',c:c,ax:[1,0,0],inn:16,r:13,part:1,d:{side:-40,rear:rd(22,0)}},
                  {t:'g3_dumb',c:c,ax:[1,0,0],inn:16,r:13,part:2,d:{side:0,rear:rd(0,0)}},
                  {t:'g3_dumb',c:c,ax:[1,0,0],inn:16,r:13,part:-1,d:{side:40,rear:rd(-22,6)}}]};
  }},
dip:{name:'Assisted Dip',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[226,214],ground:[70,410],up:1,
  lit:{triceps:2,chest:1,delt:1},
  says:'The back of the arms pushes you up. The chest and shoulders help.',
  pose:function(k){
    var RY=208, lean=lerp(18,4,k), u=U(lean);
    var S=[0,lerp(RY+56,RY+125.5,k),lerp(52,5,k)], hip=[0,S[1]-u[1]*B.trunk,S[2]-u[2]*B.trunk];
    var ank=[-20,hip[1]-84,hip[2]-74], py=hip[1]-104, z0=hip[2]-64, z1=hip[2]+18;
    return {p:{hip:hip,lean:lean,neck:-lean*.5,ank:ank,kneePole:[-.1,-.3,1],footDir:[0,-.25,-1],
               hand:[-46,RY,0],elbPole:[-.12,.2,-1],layer:{rear:{uarmR:'front'}}},
            gear:[{t:'line',a:[0,4,108],b:[0,330,108],w:12,v:['side'],d:{side:-110}},          // the tower, in front of the lifter
                  {t:'box',a:[-22,8,118],b:[22,170,148],v:['side'],d:{side:-111}},
                  {t:'line',a:[0,5,-50],b:[0,5,150],w:8,v:['side'],d:{side:-112}},
                  {t:'box',a:[-22,6,100],b:[22,330,116],v:['rear'],d:{rear:-600}},
                  {t:'box',a:[-22,8,118],b:[22,170,148],v:['rear'],d:{rear:-610}},
                  {t:'line',a:[-46,RY-1,104],b:[46,RY-1,104],w:7,v:['rear'],d:{rear:-590}},
                  // the rail under the near hand: outside the trunk, inside the arm that holds it
                  {t:'line',a:[-46,RY-1,104],b:[-46,RY-1,-24],w:7,v:['side'],d:{side:30}},
                  // from behind and to the right: the right rail is nearer than the trunk and under its own arm, the left rail is beyond the trunk
                  {t:'line',a:[-46,RY-1,104],b:[-46,RY-1,-24],w:7,v:['rear'],d:{rear:18}},
                  {t:'line',a:[46,RY-1,104],b:[46,RY-1,-24],w:7,v:['rear'],d:{rear:-60}},
                  // the knee pad rides up and down with the lifter on its arm
                  {t:'line',a:[0,34,104],b:[0,py,z1],w:6,col:GREY,d:{side:-90,rear:-400}},
                  {t:'line',a:[0,py,z0],b:[0,py,z1],w:13,col:GO,v:['side'],d:{side:-20}},
                  {t:'line',a:[-34,py,z1],b:[34,py,z0],w:13,col:GO,v:['rear'],d:{rear:5}}]};
  }},
bdip:{name:'Bench Dip',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[180,225],ground:[50,430],up:1,
  lit:{triceps:2,delt:1,chest:1},
  says:'The back of the arms pushes you up. The shoulders and chest help.',
  pose:function(k){
    // the hips go straight down and up, close to the bench; the heels stay put and the legs barely change
    // straight legs turning on the heels; the hips drop almost to the floor, close to the bench, until body and legs make a right angle
    var lean=lerp(-6,-18,k), u=U(lean), hy=lerp(48,119.5,k), L=B.thigh+B.shin-2, AZ=10+Math.sqrt(L*L-34*34);
    var hip=[0,hy,AZ-Math.sqrt(L*L-(hy-14)*(hy-14))];
    return {p:{hip:hip,lean:lean,neck:4,ank:[-18,14,AZ],kneePole:[-.05,1,.2],footDir:[-.1,.9,.42],
               hand:[-44,94.5,-20],elbPole:[-.1,.15,-1],layer:{rear:{uarmL:'back'}}},
            gear:[{t:'box',a:[-110,74,-62],b:[110,88,-12],d:{side:-100,rear:20}},   // from behind the bench is nearer than the trunk and legs, and under the near arm
                  {t:'line',a:[-96,72,-37],b:[-96,4,-37],w:7,d:{side:-101,rear:19}},
                  {t:'line',a:[96,72,-37],b:[96,4,-37],w:7,v:['rear'],d:{rear:-300}}]};
  }},
wcurl:{zoom:{s:1.45,on:'hands',views:['top']},name:'Wrist Curl',views:['quarter','top'],labels:['From the front, off to one side','From above'],cx:[236,190],ground:[80,400],up:1,
  lit:{forearm:2},
  says:'The forearm does all of it. Only the hand moves, palms up.',
  pose:function(k){return wristPose(k,-55,52,0);}},
rwcurl:{zoom:{s:1.45,on:'hands',views:['top']},name:'Reverse Wrist Curl',views:['quarter','top'],labels:['From the front, off to one side','From above'],cx:[236,190],ground:[80,400],up:1,
  lit:{forearm:2},
  says:'The top of the forearm does all of it. Only the hand moves, palms down and knuckles up.',
  pose:function(k){return wristPose(k,-50,40,1);}}
});
})();

// ======== group 4 ========
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var GREY='#6a6159', GO=FIG.col.GO;
// how near the camera a point is in the two views from off to one side (bigger is nearer)
function RD(p){return -0.6157*p[0]-0.788*p[2];}      // rear: from behind, off to the lifter's right
function QD(p){return -0.6157*p[0]+0.788*p[2];}      // quarter: from in front, off to the right
function unit(a,b){var d=FIG.sub(b,a);return FIG.norm(d);}
// a wheel on an axle that runs across the room (a cable pulley)
FIG.gear.g4_wheel=function(x,V,g){
  var pts=FIG.ringPts(V,g.c,[1,0,0],0,g.r);
  x.strokeStyle=g.col||FIG.col.LINE;x.lineWidth=g.w||5;x.lineJoin='round';FIG.poly(x,pts);x.stroke();
};
// a machine lever with an upright handle on its end, one for each hand. The hand closes round the handle, so the
// handle is drawn just behind the hand that holds it in every view, and the lever behind that.
//   piv: the right side pivot, hand: the right hand (the left is the mirror), sd: [right,left] depth in the side view
function levers(piv,hand,sd,other){
  var out=[];
  [-1,1].forEach(function(s){
    var P=[piv[0]*-s,piv[1],piv[2]], H=[hand[0]*-s,hand[1],hand[2]], u=unit(P,H);
    var a=FIG.sub(H,FIG.mul(u,13)), b=FIG.add(H,FIG.mul(u,13)), d={side:s<0?sd[0]:sd[1]}, dh={side:s<0?sd[0]+.5:sd[1]+.5};
    d[other]=(other==='rear'?RD(H):QD(H))-3; dh[other]=d[other]+1;
    out.push({t:'line',a:P,b:a,w:6,col:GREY,d:d});
    out.push({t:'line',a:a,b:b,w:7,col:GO,d:dh});
  });
  return out;
}
// bisection: the k in [lo,hi] where f crosses zero
function root(f,lo,hi){for(var i=0;i<40;i++){var m=(lo+hi)/2;if(f(lo)*f(m)<=0)hi=m;else lo=m;}return (lo+hi)/2;}

// ---- numbers ----
// MACHINE ROW: lever pivots low under the knees, the handles swing through chest height
var MR_P=[-50,40,150], MR_R=134;     // the row machine's one arm turns low on the frame in front and rises to the handles at the chest
// MACHINE PULLDOWN: levers pivot on the tower in front, the handles swing down an arc from overhead
var MP_P=[-52,277.5,160], MP_R=141, MP_A0=22.74, MP_A1=-20.55;
// INVERTED ROW: the body is a plank turning on the heels; the bar is where the chest arrives
var IV_A=[0,13.4,150], IV_LEG=177.3, IV_T1=31, IV_TT=33, IV_GX=66;
// DOORWAY ROW
var DW_F=70, DW_AZ=56, DW_HY=252, DW_HX=84, DW_A1=6.5;

function plank(A,th,legLen){               // lying face up, head toward -z, raised th degrees off the floor about the ankles
  var u=[0,Math.sin(th*R),-Math.cos(th*R)], n=[0,Math.cos(th*R),Math.sin(th*R)];
  var hip=[0,A[1]+u[1]*legLen,A[2]+u[2]*legLen];
  return {u:u,n:n,hip:hip,S:[0,hip[1]+u[1]*B.trunk,hip[2]+u[2]*B.trunk],lean:-(90-th)};
}
var IV_BAR=(function(){var q=plank(IV_A,IV_TT,IV_LEG);     // the bar: just clear of the chest at the very top
  return [0,q.hip[1]+q.u[1]*90+q.n[1]*25,q.hip[2]+q.u[2]*90+q.n[2]*25];})();
var IV_T0=root(function(t){var q=plank(IV_A,t,IV_LEG);     // the bottom: where the arms are just short of straight
  var dx=IV_GX-B.shoW, dy=IV_BAR[1]-q.S[1], dz=IV_BAR[2]-q.S[2];return Math.sqrt(dx*dx+dy*dy+dz*dz)-(ARM-1.2);},2,25);
function doorS(a){return [0,B.ankH+(IV_LEG+B.trunk)*Math.cos(a*R),DW_AZ-(IV_LEG+B.trunk)*Math.sin(a*R)];}
var DW_A0=root(function(a){var S=doorS(a), dx=DW_HX-B.shoW, dy=DW_HY-S[1], dz=DW_F-2-S[2];
  return Math.sqrt(dx*dx+dy*dy+dz*dz)-(ARM-1.2);},5,40);

Object.assign(LIFTS,{
// ------------------------------------------------------------------ MACHINE SEATED ROW
machrow:{name:'Machine Seated Row',okFlip:1,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[160,196],ground:[50,430],up:1,
  lit:{lats:2,traps:2,biceps:1,delt:1,forearm:1},
  says:'The big muscles of the back pull. The arms help, and the pad takes the lower back out of it.',
  pose:function(k){
    var hip=[0,112,0], lean=4, a=lerp(10,38,k)*R;
    var hand=[MR_P[0],MR_P[1]+MR_R*Math.cos(a),MR_P[2]-MR_R*Math.sin(a)];
    return {p:{hip:hip,lean:lean,neck:2,ank:[-22,B.ankH,106],kneePole:[-.05,1,.3],footDir:[-.1,0,1],
               hand:hand,elbPole:[-.25,-.3,-1],shrug:[0,lerp(5,-5,k)],layer:{rear:{uarmR:'front'}}},
            // side: the seat, tower and rail sit behind everything, as in the other seated lifts. The chest pad is on
            // the body's centre line: behind the near arm, in front of the far one. The near lever is outside the near
            // knee (in front of the legs) and the near arm closes over its handle; the far lever is behind the lot.
            // rear: everything is at its true depth; the pad and tower are beyond the trunk.
            gear:[{t:'box',a:[-26,80,-30],b:[26,92,46],d:{side:-100,rear:-200}},
                  {t:'line',a:[0,78,8],b:[0,6,8],w:7,d:{side:-101,rear:-201}},
                  {t:'line',a:[0,6,-22],b:[0,6,160],w:8,d:{side:-105,rear:-202}},
                  {t:'box',a:[-22,158,29.5],b:[22,200,40],d:{side:-20,rear:-27}},
                  {t:'line',a:[0,160,35],b:[0,6,35],w:8,d:{side:-21,rear:-29}},
                  {t:'box',a:[-26,8,196],b:[26,250,222],d:{side:-110,rear:-165}},
                  {t:'line',a:[0,6,MR_P[2]],b:[0,MR_P[1]+4,MR_P[2]],w:9,d:{side:-106,rear:-203}},
                  // one arm in the middle: it turns low on the frame in front, rises between the feet, and carries a handle out to each side
                  {t:'line',a:[0,MR_P[1],MR_P[2]],b:[0,hand[1]-12,hand[2]],w:8,col:GREY,d:{side:-22,rear:RD([0,0,hand[2]])-4}},
                  {t:'line',a:[MR_P[0],hand[1]-12,hand[2]],b:[-MR_P[0],hand[1]-12,hand[2]],w:6,col:GREY,d:{side:-22.5,rear:RD([0,0,hand[2]])-3.5}},
                  {t:'line',a:[MR_P[0],hand[1]-13,hand[2]],b:[MR_P[0],hand[1]+13,hand[2]],w:7,col:GO,d:{side:32.5,rear:RD(hand)-2}},
                  {t:'line',a:[-MR_P[0],hand[1]-13,hand[2]],b:[-MR_P[0],hand[1]+13,hand[2]],w:7,col:GO,d:{side:-60,rear:RD([-hand[0],0,hand[2]])-2}}
                 ]};
  }},
// ------------------------------------------------------------------ ONE ARM DUMBBELL ROW
dbrow:{name:'One-Arm Dumbbell Row',okFlip:1,views:['side','quarter'],labels:['Side','From in front, off to one side'],cx:[232,232],ground:[50,430],up:1,
  lit:{latsR:2,traps:2,bicepsR:1,deltR:1,forearmR:1},
  says:'The big muscles of the back pull, one side at a time. The arm helps.',
  pose:function(k){
    // left knee and left hand on the bench, right foot on the floor, the right arm rows
    var hip=[0,180,-30], lean=80, S=S_of(hip,lean);
    var lo=[-41,S[1]-125.6,S[2]+2], hi=[-46,160,S[2]-52];          // from a dead hang up to the hip, the elbow past the back
    var hand=[lerp(lo[0],hi[0],k),lerp(lo[1],hi[1],k),lerp(lo[2],hi[2],k)];
    return {p:{hip:hip,lean:lean,neck:-14,
               ankR:[-42,B.ankH,-52],kneePoleR:[-.1,0,1],footDirR:[-.25,0,1],
               ankL:[24,96,-82],kneePoleL:[0,-.2,1],footDirL:[0,-.3,-1],
               handR:hand,elbPoleR:[-.25,.5,-1],
               handL:[30,95.6,S[2]+55],elbPoleL:[.4,0,-1]},
            // the bench is on the lifter's left: beyond the standing leg, the rowing arm and the dumbbell in both views
            gear:[{t:'box',a:[0,74,-106],b:[52,88,150],d:{side:-100,quarter:-300}},
                  {t:'line',a:[26,72,-86],b:[26,4,-86],w:7,d:{side:-101,quarter:-301}},{t:'line',a:[26,72,130],b:[26,4,130],w:7,d:{side:-101,quarter:-301}},
                  {t:'db',c:hand,ax:[0,0,1]}]};
  }},
// ------------------------------------------------------------------ DUMBBELL BENT OVER ROW
dbrow2:{name:'Dumbbell Bent-Over Row',okFlip:1,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[232,240],up:1,
  lit:{lats:2,traps:2,biceps:1,delt:1,lowback:1,forearm:1},
  says:'The big muscles of the back pull. The arms help and the lower back holds the lean.',
  pose:function(k){
    var hip=[0,172,-40], lean=50, S=S_of(hip,lean);
    var lo=[-46,S[1]-125.4,S[2]+2], hi=[-52,184,2];                // hanging under the shoulders, then up to the lower ribs
    var hand=[lerp(lo[0],hi[0],k),lerp(lo[1],hi[1],k),lerp(lo[2],hi[2],k)];
    return {p:{hip:hip,lean:lean,neck:-18,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.15,0,1],
               hand:hand,elbPole:[-.3,.25,-1]},
            gear:dbs(hand,[0,0,1])};
  }},
// ------------------------------------------------------------------ INVERTED ROW
invrow:{name:'Inverted Row',views:['side','quarter'],labels:['Side','From the feet, off to one side'],cx:[222,236],ground:[40,440],up:1,
  lit:{lats:2,traps:2,biceps:1,delt:1,forearm:1,abs:1},
  says:'The big muscles of the back pull you up to the bar. The arms help and the stomach keeps the body in one line.',
  pose:function(k){
    var q=plank(IV_A,lerp(IV_T0,IV_T1,k),IV_LEG), bar=IV_BAR;
    return {p:{hip:q.hip,lean:q.lean,neck:6,ank:[-14,IV_A[1],IV_A[2]],kneePole:[0,1,.3],footDir:[-.12,.95,.3],
               hand:[-IV_GX,bar[1],bar[2]],elbPole:[-.55,-1,.25],layer:{quarter:{handL:'front',farmL:'front'}}},
            // the rack: two uprights with the bar across them. From the side only the far upright is drawn, behind the
            // lifter, so the near one does not stand across the arms. From the feet the bar is nearer than the head and
            // further than the near hand and forearm. The far hand is beyond the bar's middle but closes round it, so that hand
            // and forearm are drawn over it (they overlap nothing else). The uprights are at their true depth.
            gear:[{t:'line',a:[0,4,bar[2]-30],b:[0,236,bar[2]-30],w:8,v:['side'],d:{side:-300}},     // the upright stands back from the bar, which sits out on a hook: the arm never hangs along the post
                  {t:'line',a:[0,bar[1]-5,bar[2]-30],b:[0,bar[1]-5,bar[2]+2],w:5,v:['side'],d:{side:-300}},
                  {t:'line',a:[0,5,bar[2]-52],b:[0,5,bar[2]+44],w:8,v:['side'],d:{side:-301}},
                  {t:'line',a:[-90,4,bar[2]-9],b:[-90,236,bar[2]-9],w:8,v:['quarter']},
                  {t:'line',a:[90,4,bar[2]-9],b:[90,236,bar[2]-9],w:8,v:['quarter']},
                  {t:'bar',c:bar,half:96,r:5,d:{quarter:-60}}]};
  }},
// ------------------------------------------------------------------ DOORWAY ROW
doorrow:{name:'Doorway Row',okFlip:1,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[236,214],ground:[60,420],up:1,
  lit:{lats:2,traps:2,biceps:1,delt:1,forearm:1,abs:1},
  says:'The big muscles of the back pull you in to the frame. The arms help and the stomach keeps the body in one line.',
  pose:function(k){
    var a=lerp(DW_A0,DW_A1,k), S=doorS(a), hip=[0,S[1]-B.trunk*Math.cos(a*R),S[2]+B.trunk*Math.sin(a*R)];
    var hand=[-DW_HX,DW_HY,DW_F-2];
    return {p:{hip:hip,lean:-a,neck:a*.35,ank:[-17,B.ankH,DW_AZ],kneePole:[0,0,1],footDir:[-.06,0,1],
               hand:hand,elbPole:[-1,-.9,-.35],layer:{rear:{uarmR:'front'}}},     // the near upper arm stays over its own forearm, or the forearm's muscle pops out late in the pull
            // the door frame: a post each side and the top. Each hand closes round its post, so the post is drawn just
            // behind the hand. The top and the far post are at their true depth.
            gear:[{t:'line',a:[-90,2,DW_F],b:[-90,404,DW_F],w:9,d:{side:46,rear:RD(hand)-1}},
                  {t:'line',a:[90,2,DW_F],b:[90,404,DW_F],w:9,d:{side:-120,rear:RD([DW_HX,0,DW_F])-1}},
                  {t:'line',a:[-90,404,DW_F],b:[90,404,DW_F],w:9,d:{side:-121,rear:RD([0,0,DW_F])}}]};
  }},
// ------------------------------------------------------------------ MACHINE LAT PULLDOWN (NEUTRAL GRIP)
machpd:{name:'Machine Lat Pulldown',okFlip:1,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[166,190],ground:[50,430],up:1,
  lit:{lats:2,biceps:1,forearm:1,traps:1,delt:1},
  says:'The wide muscles down the sides of the back pull the handles down. The arms and shoulders help.',
  pose:function(k){
    var hip=[0,112,0], lean=-9, a=lerp(MP_A0,MP_A1,k)*R;
    var hand=[MP_P[0],MP_P[1]+MP_R*Math.sin(a),MP_P[2]-MP_R*Math.cos(a)];
    return {p:{hip:hip,lean:lean,neck:9,ank:[-22,B.ankH,92],kneePole:[-.05,1,.6],footDir:[-.1,0,1],
               hand:hand,elbPole:[-.55,-1,-.2],shrug:[lerp(7,-2,k),0]},
            // side: seat, tower and stack behind everything. The near lever is outside the near shoulder but the arm
            // closes over its handle, so it is drawn just under the near arm; the far lever is behind the lot.
            // rear: true depths; the tower is the far side of the lifter.
            gear:[{t:'box',a:[-26,80,-26],b:[26,92,44],d:{side:-100,rear:-200}},
                  {t:'line',a:[0,78,8],b:[0,4,8],w:7,d:{side:-101,rear:-201}},
                  {t:'box',a:[-30,122,40],b:[30,135,80],d:{side:100,rear:-30}},
                  {t:'line',a:[0,128,80],b:[0,128,166],w:7,d:{side:-102,rear:-97}},
                  {t:'line',a:[0,4,168],b:[0,300,168],w:10,d:{side:-110,rear:-132}},
                  {t:'line',a:[0,300,168],b:[0,MP_P[1],MP_P[2]],w:8,d:{side:-110,rear:-130}},
                  {t:'box',a:[-24,8,178],b:[24,176,204],d:{side:-111,rear:-150}},
                  {t:'line',a:[0,6,-20],b:[0,6,200],w:8,d:{side:-112,rear:-202}},
                  {t:'line',a:[MP_P[0],MP_P[1],MP_P[2]],b:[-MP_P[0],MP_P[1],MP_P[2]],w:9,col:GREY,d:{side:33,rear:-126}}
                 ].concat(levers(MP_P,hand,[32,-60],'rear'))};
  }},
// ------------------------------------------------------------------ STRAIGHT ARM PULLDOWN
sapd:{name:'Straight Arm Pulldown',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[150,170],ground:[50,430],up:1,
  lit:{lats:2,triceps:1,delt:1,abs:1},
  says:'The wide muscles down the sides of the back sweep the bar down. The arms stay long and only carry it.',
  pose:function(k){
    // leaning 30 degrees from the hips. The arm keeps one small bend and swings from the shoulder: from a little
    // above level, where the hands are still well below the pulley, down to the front of the thighs.
    var hip=[0,180,-30], lean=30, S=S_of(hip,lean), al=lerp(22,-94,k)*R, L=123.5;
    var hand=[-40,S[1]+L*Math.sin(al),S[2]+L*Math.cos(al)], bar=[0,hand[1],hand[2]];
    var top=[0,384,214];
    return {p:{hip:hip,lean:lean,neck:-13,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.15,0,1],
               hand:hand,elbPole:[-1,-.15,-.25],layer:{rear:{uarmR:'front'}}},
            // the bar is always further forward than the body, so from behind it is beyond everything but the far hand
            gear:[{t:'line',a:[0,4,226],b:[0,402,226],w:9,d:{side:-110,rear:-178}},
                  {t:'line',a:[0,400,226],b:[0,400,206],w:8,d:{side:-110,rear:-170}},
                  {t:'box',a:[-22,8,208],b:[22,150,224],d:{side:-111,rear:-171}},
                  {t:'g4_wheel',c:top,r:9,w:5,d:{side:-109,rear:-169}},
                  {t:'line',a:[0,top[1]-6,top[2]-7],b:bar,w:4,d:{side:-5,rear:RD(bar)-2}},
                  {t:'bar',c:bar,half:60,r:5}]};
  }},
// ------------------------------------------------------------------ DUMBBELL PULLOVER
pullover:{name:'Dumbbell Pullover',views:['side','rear'],labels:['Side','From the head end, off to one side'],cx:[262,246],ground:[40,440],up:0,
  lit:{lats:2,chest:1,triceps:1},
  says:'The wide muscles of the back pull the weight back over. The chest and the back of the arms help.',
  pose:function(k){
    var hip=[0,108,44], lean=-90, S=S_of(hip,lean), a=lerp(-3,76,k)*R, L=120.3;
    // one arc about the shoulder, the bend in the elbows never changing. Both hands hold the one dumbbell, which
    // hangs upright under them and tips back a little as the arms go over.
    var hand=[-9,S[1]+L*Math.cos(a),S[2]-L*Math.sin(a)], t=a*.4;
    return {p:{hip:hip,lean:lean,neck:0,ank:[-36,B.ankH,124],kneePole:[-.1,1,.5],footDir:[-.2,0,1],
               hand:hand,elbPole:[-.8,.55*Math.sin(a),.55*Math.cos(a)]},
            gear:[{t:'box',a:[-30,74,-120],b:[30,88,58],d:{side:-100,rear:-300}},
                  {t:'line',a:[0,70,-98],b:[0,4,-98],w:7,d:{side:-101,rear:-301}},{t:'line',a:[0,70,38],b:[0,4,38],w:7,d:{side:-101,rear:-301}},
                  {t:'db',c:[-.5,hand[1]-11*Math.cos(t),hand[2]+11*Math.sin(t)],ax:[0,Math.cos(t),-Math.sin(t)]}]};
  }},
// ------------------------------------------------------------------ DEAD HANG
hang:{name:'Dead Hang',hold:1,views:['side','back'],cx:[262,240],ground:[110,370],up:1,
  lit:{forearm:2,lats:1,delt:1},
  says:'The grip and the forearms hold you. The back and shoulders get a long stretch.',
  pose:function(k){
    // the same bar as the pull up. The shoulders are let go up toward the ears and the whole body sways a touch.
    var BY=404, ph=lerp(-1.1,1.1,smooth(k)), dn=BY-Math.sqrt((ARM-.6)*(ARM-.6)-49)-9;
    var S=[0,dn,-2+136*Math.sin(ph*R)], lean=-ph, hip=[0,S[1]-B.trunk*Math.cos(lean*R),S[2]-B.trunk*Math.sin(lean*R)];
    return {p:{hip:hip,lean:lean,neck:3,ank:[-12,20,hip[2]-58],kneePole:[-.1,0,1],footDir:[-.05,-.75,-.66],
               hand:[-46,BY,0],shrug:[9,0],elbPole:PU_POLE,layer:{back:{arms:'front',thighR:'back',thighL:'back'}}},
            gear:[{t:'bar',c:[0,BY,0],half:96,r:5,d:{back:-500}}]};
  }}
});
})();

// ======== group 5 ========
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var GREY='#6a6159', GO=FIG.col.GO;
function uv(lean){return [0,Math.cos(lean*R),Math.sin(lean*R)];}       // up the trunk
function nv(lean){return [0,-Math.sin(lean*R),Math.cos(lean*R)];}      // out of the chest
function at(o,u,a,n,b,x){return [(x||0)+o[0],o[1]+u[1]*a+n[1]*b,o[2]+u[2]*a+n[2]*b];}
function clamp(v){return Math.max(0,Math.min(1,v));}
// a slab that leans: centre line from a to b (both at x=0), half width w, thickness t along the normal nn
function slab(a,b,w,nn,t){var o=[];[-w,w].forEach(function(x){[a,b].forEach(function(e){[0,t].forEach(function(s){o.push([x,e[1]+nn[1]*s,e[2]+nn[2]*s]);});});});return o;}

// a weight plate on a horn that runs across the body (along x)
FIG.gear.g5_plate=function(x,V,g){
  var c=V.p(g.c);
  if(V.k==='side'){
    x.fillStyle="rgba(18,16,14,.62)";x.beginPath();x.arc(c[0],c[1],g.r,0,7);x.fill();
    x.strokeStyle=GO;x.lineWidth=6;x.beginPath();x.arc(c[0],c[1],g.r-3,0,7);x.stroke();
    x.fillStyle=GO;x.beginPath();x.arc(c[0],c[1],4.5,0,7);x.fill();
  }else{
    x.fillStyle=GO;FIG.poly(x,FIG.hull(FIG.ringPts(V,g.c,[1,0,0],-5,g.r).concat(FIG.ringPts(V,g.c,[1,0,0],5,g.r))));x.fill();
    x.strokeStyle="#15120f";x.lineWidth=1.6;x.stroke();
  }
};
// one dumbbell held by its top end in both hands: the same dumbbell the core draws, without the fist on the handle
FIG.gear.g5_db=function(x,V,g){
  var ax=FIG.norm(g.ax), e1=FIG.norm(FIG.cross(ax,Math.abs(ax[1])>.9?[1,0,0]:[0,1,0])), e2=FIG.cross(ax,e1), HR=g.hr||11.5, IN=g.inn||8.5, OUT=g.out||19;
  var tw=FIG.dot(ax,V.v), near=tw>=0?1:-1, a, b;
  function ring(off){var o=[],i,t;for(i=0;i<18;i++){t=i/18*6.2832;
    o.push(V.p(FIG.add(FIG.add(g.c,FIG.mul(ax,off)),FIG.add(FIG.mul(e1,HR*Math.cos(t)),FIG.mul(e2,HR*Math.sin(t))))));}return o;}
  function head(sg){
    var pts=ring(sg*IN).concat(ring(sg*OUT));
    if(g.bev){HR-=g.bev;pts=pts.concat(ring(sg*(IN-g.bev)),ring(sg*(OUT+g.bev)));HR+=g.bev;}   // a big bell has rounded edges
    FIG.poly(x,FIG.hull(pts));
    x.fillStyle=GO;x.fill();x.strokeStyle="#15120f";x.lineWidth=1.6;x.lineJoin='round';x.stroke();
  }
  head(-near);
  a=V.p(FIG.add(g.c,FIG.mul(ax,-IN)));b=V.p(FIG.add(g.c,FIG.mul(ax,IN)));
  x.strokeStyle=GO;x.lineWidth=g.hw||4.5;x.lineCap='butt';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();
  head(near);
};

// ---- the walking lunge: one stride, written in the room and then seen by a camera that follows the hips ----
var LU={L:190,H0:[188,2],H1:[116,106]};
function lungeWorld(k){
  var hy,hz,rA,lA,rF=[-.12,0,1],lF,lean,ph,f,dn,t,pl;
  function heelUp(ballZ,deg){var a=deg*R;f=[0,-Math.sin(a),Math.cos(a)];dn=[0,-Math.cos(a),-Math.sin(a)];
    return [ballZ-f[2]*23-dn[2]*6.3,6.3-f[1]*23-dn[1]*6.3];}
  if(k<.46){                                  // step out and sink: the right foot goes ahead, the left stays where it is
    t=smooth(k/.46);
    hy=lerp(LU.H0[0],LU.H1[0],t);hz=lerp(LU.H0[1],LU.H1[1],t);
    var s=clamp(t/.78), ss=1-Math.pow(1-s,1.35);
    rA=[-19,B.ankH+15*Math.sin(Math.PI*s)*(1-.3*s),LU.L*ss];
    rF=[-.12,.22*Math.sin(Math.PI*s)*(s<.5?.4:1),1];
    ph=60*smooth((t-.15)/.85);var q=heelUp(23,ph);
    lA=[19,q[1],q[0]];lF=[.12*f[2],f[1],f[2]];
    lean=lerp(2,7,t);pl=lerp(0,-1.1,smooth((t-.2)/.8));
  }else{                                     // stand up on the right leg: the left foot comes through to meet it
    t=smooth((k-.46)/.54);
    hy=lerp(LU.H1[0],LU.H0[0],t);hz=lerp(LU.H1[1],LU.L+LU.H0[1],t);
    rA=[-19,B.ankH,LU.L];
    var q0=heelUp(23,60), g=1-Math.pow(1-clamp(t),1.3), lift=Math.sin(Math.PI*clamp(t/.92));
    ph=60*(1-smooth(clamp(t/.8)));heelUp(23,ph);
    lA=[19,lerp(q0[1],B.ankH,g)+26*lift,lerp(q0[0],LU.L,g)];lF=[.12*f[2],f[1],f[2]];
    lean=lerp(7,2,t);pl=lerp(-1.1,0,smooth(t/.6));
  }
  return {hy:hy,hz:hz,rA:rA,lA:lA,rF:rF,lF:lF,lean:lean,pl:pl};
}

Object.assign(LIFTS,{
bwsquat:{name:'Bodyweight Squat',views:['side','front'],cx:[236,240],tall:0,up:0,
  lit:{quad:2,glute:2,ham:1,lowback:1,abs:1},
  says:'Thighs and backside do the work. The back and stomach hold you steady.',
  pose:function(k){
    var lean=lerp(4,34,k), hip=[0,lerp(188.6,86,k),lerp(4,-50,Math.pow(k,.85))], S=S_of(hip,lean);
    // arms straight out in front at shoulder height, as a counterweight
    var hand=[-34,S[1]+lerp(-6,4,k),S[2]+ARM-3];
    return {p:{hip:hip,lean:lean,neck:-lean*.55,ank:[-30,B.ankH,0],kneePole:[-.4,0,1],footDir:[-.36,0,1],
               hand:hand,elbPole:[-.6,-1,0],layer:{front:{arms:'front',legs:'front'}}},gear:[]};
  }},
goblet:{name:'Goblet Squat',views:['side','front'],cx:[236,240],tall:0,up:0,
  lit:{quad:2,glute:2,ham:1,abs:1,lowback:1},
  says:'Thighs and backside do the work. The stomach and back keep the chest tall under the weight.',
  pose:function(k){
    var lean=lerp(2,20,k), hip=[0,lerp(188.6,84,k),lerp(0,-42,Math.pow(k,.85))], u=uv(lean), n=nv(lean);
    // the dumbbell stands on end against the chest: its middle 36 out from the trunk line (chest 24, head of the bell 12)
    var c=at(hip,u,70,n,36), hand=at(c,u,5,n,0,-10);
    return {p:{hip:hip,lean:lean,neck:-lean*.5,ank:[-30,B.ankH,0],kneePole:[-.42,0,1],footDir:[-.38,0,1],
               hand:hand,elbPole:[-.14,-1,.12],layer:{front:{arms:'front',legs:'front'}}},
            // side: the bell is on the centre line, between the two hands. front: on the chest, behind the hands that hold it
            gear:[{t:'g5_db',c:c,ax:u,d:{side:4,front:950}}]};
  }},
frontsq:{name:'Front Squat',views:['side','front'],cx:[236,240],stand:1,tall:0,up:0,
  lit:{quad:2,glute:2,ham:1,abs:1,lowback:1,traps:1},
  says:'Thighs and backside do the work. The stomach and upper back hold the chest up under the bar.',
  pose:function(k){
    var lean=lerp(2,17,k), u=uv(lean), n=nv(lean);
    // the bar lies on the front of the shoulders against the throat and stays over the middle of the foot:
    // the hips go wherever that puts them
    var hy=lerp(188.3,84,k), bz=lerp(12.5,10,k);
    var hip=[0,hy,bz-u[2]*112-n[2]*13], S=S_of(hip,lean), bar=at(S,u,12,n,13);
    var hand=at(bar,u,-3,n,-1,-72);
    return {p:{hip:hip,lean:lean,neck:-lean*.6-4,ank:[-34,B.ankH,0],kneePole:[-.45,0,1],footDir:[-.42,0,1],
               hand:hand,elbPole:[-.05,-.3,1],layer:{front:{arms:'front',legs:'front'}}},
            // front: the bar lies on the shoulders in front of the neck; the forearms and elbows are nearer still
            gear:[{t:'bar',c:bar,half:112,r:PL,d:{front:500}}]};
  }},
smsquat:{name:'Smith Machine Squat',views:['side','front'],cx:[250,240],ground:[70,410],tall:0,up:0,
  lit:{quad:2,glute:2,ham:1,lowback:1,abs:1},
  says:'Thighs and backside do the work. The rails steady the bar, so the back has less to do.',
  pose:function(k){
    // the bar runs straight up and down its rails, 26 behind the ankles: the feet are a half step ahead of it
    var BZ=-26, lean=lerp(3,20,k), u=uv(lean), n=nv(lean), u0=uv(3), n0=nv(3);
    var hz0=BZ-u0[2]*105+n0[2]*15, by0=B.ankH+Math.sqrt(177.3*177.3-225-hz0*hz0)+u0[1]*105-n0[1]*15, by=lerp(by0,196,k);
    var S=[0,by-u[1]*5+n[1]*15,BZ-u[2]*5+n[2]*15], hip=[0,S[1]-u[1]*B.trunk,S[2]-u[2]*B.trunk], bar=[0,by,BZ];
    return {p:{hip:hip,lean:lean,neck:-lean*.5,ank:[-32,B.ankH,0],kneePole:[-.4,0,1],footDir:[-.36,0,1],
               hand:[-84,by,BZ],elbPole:[-.25,-1,-.35],layer:{front:{arms:'back',legs:'front'}}},
            gear:[// the frame: a rail each side that the bar rides, a post behind, joined at the top and along the floor
                  {t:'line',a:[0,5,BZ],b:[0,398,BZ],w:6,v:['side'],d:{side:-300}},
                  {t:'line',a:[0,5,-104],b:[0,398,-104],w:8,v:['side'],d:{side:-310}},
                  {t:'line',a:[0,398,-108],b:[0,398,BZ+4],w:8,v:['side'],d:{side:-310}},
                  {t:'line',a:[0,5,-112],b:[0,5,60],w:8,v:['side'],d:{side:-310}},
                  {t:'line',a:[-104,5,BZ],b:[-104,398,BZ],w:6,v:['front'],d:{front:-1300}},
                  {t:'line',a:[104,5,BZ],b:[104,398,BZ],w:6,v:['front'],d:{front:-1300}},
                  {t:'line',a:[-108,398,BZ],b:[108,398,BZ],w:8,v:['front'],d:{front:-1300}},
                  {t:'line',a:[-122,5,BZ],b:[-86,5,BZ],w:8,v:['front'],d:{front:-1300}},
                  {t:'line',a:[86,5,BZ],b:[122,5,BZ],w:8,v:['front'],d:{front:-1300}},
                  // the sliders that carry the bar on the rails
                  {t:'line',a:[-104,by-9,BZ],b:[-104,by+9,BZ],w:11,col:GREY,v:['front'],d:{front:-1200}},
                  {t:'line',a:[104,by-9,BZ],b:[104,by+9,BZ],w:11,col:GREY,v:['front'],d:{front:-1200}},
                  {t:'line',a:[0,by-10,BZ],b:[0,by+10,BZ],w:11,col:GREY,v:['side'],d:{side:-290}},
                  {t:'bar',c:bar,half:130,r:PL,d:{front:-1100}}]};
  }},
sumo:{name:'Dumbbell Sumo Squat',views:['front','quarter'],labels:['Front','From the front, off to one side'],cx:[240,236],ground:[80,400],tall:0,up:0,
  lit:{quad:2,glute:2,ham:1,abs:1,lowback:1},
  says:'Thighs and backside do the work, the inner thighs most of all. The stomach and back keep you tall.',
  pose:function(k){
    // feet wide and turned out; the knees go out over the toes, so the hips only need to go a little way back
    var lean=lerp(3,22,k), hip=[0,lerp(180.4,104,k),lerp(2,-38,k)], S=S_of(hip,lean);
    // standing, the bell hangs in front of the thighs; at the bottom the thighs have gone out sideways and it hangs under the shoulders
    var hz=lerp(hip[2]+30,S[2]+6,smooth(k/.8)), dz=hz-S[2];
    // a heavy bell: heads 40 across (the lifter's head is 34 to 40), 26 deep, an 18 handle showing between them. The hands
    // cup the UNDERSIDE of the top head, fingers under its lower rim on either side, so the whole top head
    // shows above the hands and the handle and the bottom head hang below. Lowest point of the bell: hand - 40.
    var hand=[-23,S[1]-Math.sqrt(124*124-16*16-dz*dz),hz], c=[0,hand[1]-5,hand[2]];
    return {p:{hip:hip,lean:lean,neck:-lean*.55,ank:[-72,B.ankH,0],kneePole:[-1,0,.62],footDir:[-.7,0,.7],
               hand:hand,elbPole:[-1,-.1,-.5],layer:{front:{arms:'front',legs:'back'},quarter:{farmL:'front',handL:'front',farmR:'front',handR:'front',uarmR:'front'}}},
            // the bell hangs on the centre line between the two hands that cup its top end
            gear:[{t:'g5_db',c:c,ax:[0,1,0],hr:20,inn:10,out:32,bev:3,hw:9,d:{front:hand[2]-9,quarter:.788*hand[2]-1}}]};
  }},
hack:{name:'Hack Squat',views:['side','front'],cx:[282,240],ground:[60,420],up:1,
  lit:{quad:2,glute:1},
  says:'The front of the thighs does nearly all of it. The backside helps.',
  pose:function(k){
    // everything leans back 52 degrees, a long low sled with its plates up by the shoulders: the rails, the back pad that slides on them, and the lifter on the pad.
    // The foot plate is square to the rails, so the feet stand flat on it with the toes pointing up the slope.
    var lean=-52, u=uv(lean), n=nv(lean), A=[0,52,96];                 // A: the ankle line, middle of the plate
    var t=lerp(92,171,k), hip=at(A,u,t,n,-36), S=at(hip,u,100,n,0);
    var hand=at(S,u,2,n,44,-54);
    var padA=at(hip,u,-16,n,-21), padB=at(hip,u,128,n,-21), rn=[0,-n[1],-n[2]];
    var plA=at(A,u,-12,n,-24), plB=at(A,u,-12,n,48);
    var r0=at(A,u,-12,n,-70), r1=at(A,u,300,n,-70), hornC=at(hip,u,104,n,-56);
    if(r0[1]<5)r0=at(r0,u,(5-r0[1])/u[1],n,0);          // the rails stop at the floor
    return {p:{hip:hip,lean:lean,neck:2,ank:at(A,u,0,n,0,-25),kneePole:[-.42,n[1],n[2]],footDir:[-.22,n[1],n[2]],
               hand:hand,elbPole:[-.5,-1,.3],layer:{front:{legs:'front'}}},
            gear:[// fixed: the rails, a post holding their top end, the base, the foot plate and its strut
                  {t:'line',a:r0,b:r1,w:7,v:['side'],d:{side:-320}},
                  {t:'line',a:r1,b:[0,5,r1[2]+26],w:7,v:['side'],d:{side:-320}},
                  {t:'line',a:[0,5,r1[2]+20],b:[0,5,plB[2]+6],w:8,v:['side'],d:{side:-320}},
                  {t:'line',a:[0,plB[1]-4,plB[2]],b:[0,5,plB[2]],w:7,v:['side'],d:{side:-320}},
                  {t:'box',pts:slab(plA,plB,62,[0,-u[1],-u[2]],7),d:{side:-300,front:1200}},
                  {t:'line',a:[-78,5,r0[2]],b:[-56,r1[1],r1[2]],w:6,v:['front'],d:{front:-1300}},
                  {t:'line',a:[78,5,r0[2]],b:[56,r1[1],r1[2]],w:6,v:['front'],d:{front:-1300}},
                  {t:'line',a:[-56,r1[1],r1[2]],b:[56,r1[1],r1[2]],w:6,v:['front'],d:{front:-1300}},
                  // the sled: back pad, shoulder pads, handles, and a plate on a horn each side
                  {t:'box',pts:slab(padA,padB,27,rn,9),d:{side:-200,front:-1000}},
                  {t:'line',a:[-74,hornC[1],hornC[2]],b:[74,hornC[1],hornC[2]],w:6,col:GREY,v:['front'],d:{front:-1100}},
                  {t:'g5_plate',c:[-70,hornC[1],hornC[2]],r:34,d:{side:-250,front:-1090}},
                  {t:'g5_plate',c:[70,hornC[1],hornC[2]],r:34,v:['front'],d:{front:-1090}},
                  {t:'line',a:at(S,u,15,n,-24,-40),b:at(S,u,15,n,16,-40),w:10,col:GO,d:{side:60}},
                  {t:'line',a:at(S,u,15,n,-24,40),b:at(S,u,15,n,16,40),w:10,col:GO,d:{side:-60}},
                  {t:'line',a:at(S,u,15,n,14,-54),b:at(S,u,-2,n,44,-54),w:5,col:GREY,d:{side:58}},
                  {t:'line',a:at(S,u,15,n,14,54),b:at(S,u,-2,n,44,54),w:5,col:GREY,d:{side:-58}}]};
  }},
lpress:{name:'Machine Leg Press',views:['side','top'],labels:['Side','From above'],cx:[144,144],ground:[50,424],up:1,
  lit:{quad:2,glute:1},
  says:'The front of the thighs pushes the plate away. The backside helps.',
  pose:function(k){
    var lean=-22, hip=[0,78,0], u=uv(lean), n=nv(lean), S=S_of(hip,lean);
    var az=lerp(110,163,k), PZ=az+12;                       // the sole is 12 past the ankle, flat on the plate
    var padA=at(hip,u,-8,n,-21), padB=at(hip,u,132,n,-21), rn=[0,-n[1],-n[2]];
    return {p:{hip:hip,lean:lean,neck:4,ank:[-22,94,az],kneePole:[-.42,1,.15],footDir:[-.12,1,0],
               hand:[-39,70,14],elbPole:[-.6,.1,-1]},
            gear:[// seat, back rest and frame
                  {t:'box',a:[-28,48,-24],b:[28,61,58],d:{side:-100,top:30}},
                  {t:'box',pts:slab(padA,padB,27,rn,9),d:{side:-100,top:40}},
                  {t:'line',a:[0,46,12],b:[0,6,12],w:8,v:['side'],d:{side:-110}},
                  {t:'line',a:[0,6,-66],b:[0,6,268],w:8,v:['side'],d:{side:-110}},
                  {t:'line',a:padB,b:[0,6,-62],w:7,v:['side'],d:{side:-120}},
                  // the handles beside the seat
                  {t:'line',a:[-39,50,14],b:[-39,70,14],w:5,col:GREY,d:{side:20,top:20}},
                  {t:'line',a:[39,50,14],b:[39,70,14],w:5,col:GREY,d:{side:-140,top:20}},
                  // the rail the plate rides, and the weight stack at the far end
                  {t:'line',a:[0,30,56],b:[0,30,232],w:7,v:['side'],d:{side:-110}},
                  {t:'line',a:[-66,30,56],b:[-66,30,232],w:6,v:['top'],d:{top:-20}},
                  {t:'line',a:[66,30,56],b:[66,30,232],w:6,v:['top'],d:{top:-20}},
                  {t:'box',a:[-30,8,232],b:[30,168,264],d:{side:-110,top:-10}},
                  // the moving part: the foot plate on its carriage
                  {t:'line',a:[0,30,PZ-10],b:[0,30,PZ+40],w:11,col:GREY,v:['side'],d:{side:-105}},
                  {t:'line',a:[0,34,PZ+36],b:[0,120,PZ+6],w:6,col:GREY,v:['side'],d:{side:-105}},
                  {t:'line',a:[0,34,PZ+4],b:[0,152,PZ+4],w:9,col:GO,v:['side'],d:{side:-104}},
                  {t:'line',a:[-66,30,PZ+16],b:[66,30,PZ+16],w:7,col:GREY,v:['top'],d:{top:-15}},
                  {t:'line',a:[-58,150,PZ+4],b:[58,150,PZ+4],w:9,col:GO,v:['top'],d:{top:150}}]};
  }},
lunge:{name:'Walking Lunge',cycle:1,period:6800,views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[236,232],ground:[50,430],
  lit:{quad:2,glute:2,ham:1,calf:1},
  says:'Thighs and backside do the work, mostly on the front leg. The back leg and calves steady you.',
  pose:function(k){
    // one loop is two strides: the right leg steps and lunges, then the same stride mirrored for the left leg
    k=k-Math.floor(k);k*=2;var m=k>=1;if(m)k-=1;
    var w=lungeWorld(k), hip=[0,w.hy,0], S=S_of(hip,w.lean), z0=w.hz;
    var hand=[-53,S[1]-124.5,S[2]+1];
    var lead=[w.rA[0],w.rA[1],w.rA[2]-z0], trail=[w.lA[0],w.lA[1],w.lA[2]-z0], q;
    function fx(v){return [-v[0],v[1],v[2]];}
    if(!m)q={ankR:lead,ankL:trail,kneePoleR:[-.08,0,1],kneePoleL:[.08,w.pl,1],footDirR:w.rF,footDirL:w.lF};
    else q={ankL:fx(lead),ankR:fx(trail),kneePoleL:[.08,0,1],kneePoleR:[-.08,w.pl,1],footDirL:fx(w.rF),footDirR:fx(w.lF)};
    q.hip=hip;q.lean=w.lean;q.neck=-w.lean*.5;q.hand=hand;q.elbPole=[0,0,-1];
    // seen from off to the right, the left thigh is the far one in both strides: it stays behind the trunk and the right thigh
    // The right thigh is the near one: it stays over the trunk even when it trails, or the trunk's outline is cut across
    // it for a moment at the bottom of the left stride and a line flashes over the pelvis. Its hand hangs beside it, nearer still.
    q.layer={quarter:{thighL:'back',thighR:'front',handR:'front',farmR:'front'}};
    return {p:q,gear:dbs(hand,[0,0,1])};
  }},
stepup:{name:'Dumbbell Step-Up',views:['side','front'],cx:[206,240],ground:[60,420],tall:1,up:1,
  lit:{gluteR:2,quadR:2,hamR:1,calfR:1},
  says:'The backside and thigh of the leg on the box lift you. The other leg only comes along.',
  pose:function(k){
    var BH=54, top=BH+B.ankH, f, dn;
    // the right foot is planted on the box the whole time. The weight goes forward over it first, then the leg straightens.
    var lean=lerp(13,2,smooth(k)), hip=[0,lerp(183,BH+189.3,k),lerp(4,52,1-Math.pow(1-k,1.6))], S=S_of(hip,lean);
    // the left foot: flat on the floor, then the heel peels up as the body rises, then it trails up and lands beside the right
    var a=smooth((k-.02)/.22), ph=52*a, t=smooth((k-.22)/.78), lA, lF;
    function pose(deg){var r=deg*R;f=[0,-Math.sin(r),Math.cos(r)];dn=[0,-Math.cos(r),-Math.sin(r)];}
    pose(52);var P0=[19,6.3-f[1]*23-dn[1]*6.3,-1-f[2]*23-dn[2]*6.3];
    pose(ph);var Pa=[19,6.3-f[1]*23-dn[1]*6.3,-1-f[2]*23-dn[2]*6.3];
    if(t<=0){lA=Pa;}
    else{
      var P1=[19,112,-34], P2=[19,top,50], q=1-t;
      lA=[19,q*q*P0[1]+2*q*t*P1[1]+t*t*P2[1],q*q*P0[2]+2*q*t*P1[2]+t*t*P2[2]];
      pose(52*(1-smooth(t*1.7)));
    }
    lF=[.1*f[2],f[1],f[2]];
    var hand=[-53,S[1]-124.5,S[2]+1];
    return {p:{hip:hip,lean:lean,neck:-lean*.5,ankR:[-19,top,50],ankL:lA,
               kneePoleR:[-.08,0,1],kneePoleL:[.08,-.25,1],footDirR:[-.1,0,1],footDirL:lF,
               hand:hand,elbPole:[0,0,-1],layer:{front:{arms:'front',legs:'front'}}},
            // from the front the box is the nearest thing: the foot still on the floor is behind it
            gear:[{t:'box',a:[-58,0,22],b:[58,BH,112],d:{side:-100,front:1200}}].concat(dbs(hand,[0,0,1]))};
  }},
hthrust:{name:'Machine Hip Thrust',views:['side','front'],labels:['Side','From the feet'],cx:[218,240],ground:[50,430],up:1,
  lit:{glute:2,ham:1,quad:1},
  says:'The backside does the work. The thighs help.',
  pose:function(k){
    // the upper back rests on the pad edge and the body turns about it. The load is under the lower back: a lever each
    // side that turns low at the head end and carries its plates beneath the hips, tied to them by a belt across the lap.
    // The feet are on a plate tilted 45 degrees.
    var lean=lerp(-58,-90,k), u=uv(lean), n=nv(lean);
    var P=[0,101,-78], hip=at(P,u,-80,n,0), belt=at(hip,u,6,n,24);
    var Q=[0,26,-128], E=[0,hip[1]-36,hip[2]+16], W=[0,lerp(Q[1],E[1],.72),lerp(Q[2],E[2],.72)];
    function sx(q,x){return [x,q[1],q[2]];}
    return {p:{hip:hip,lean:lean,neck:lerp(38,22,k),ank:[-25,45,101],kneePole:[-.15,1,.3],footDir:[-.15,.7,.7],
               hand:[-60,80,-34],elbPole:[-.8,-.4,-.3],layer:{front:{legs:'front'}}},
            gear:[{t:'box',a:[-42,72,-134],b:[42,86,-74],d:{side:-100,front:-400}},
                  {t:'line',a:[0,70,-126],b:[0,5,-126],w:7,d:{side:-101,front:-401}},{t:'line',a:[0,70,-84],b:[0,5,-84],w:7,v:['side'],d:{side:-101}},
                  {t:'line',a:[0,5,-130],b:[0,5,150],w:8,v:['side'],d:{side:-102}},
                  // the foot plate, tilted 45 degrees, and its strut
                  {t:'line',a:[0,22,94],b:[0,66,138],w:9,v:['side'],d:{side:-103}},
                  {t:'line',a:[0,52,126],b:[0,5,140],w:7,v:['side'],d:{side:-104}},
                  {t:'box',a:[-52,22,116],b:[52,66,118],v:['front'],d:{front:-300}},
                  // the levers under the body, a plate on each beneath the lower back, and the handles by the hips
                  {t:'line',a:sx(Q,-58),b:sx(E,-58),w:6,col:GREY,d:{side:44,front:-350}},
                  {t:'line',a:sx(Q,58),b:sx(E,58),w:6,col:GREY,d:{side:-160,front:-350}},
                  {t:'g5_plate',c:sx(W,-66),r:22,d:{side:46,front:-340}},
                  {t:'g5_plate',c:sx(W,66),r:22,v:['front'],d:{front:-340}},
                  {t:'line',a:[-60,5,-34],b:[-60,82,-34],w:5,col:GREY,v:['side'],d:{side:-99}},
                  // the belt: a strap up from each lever and the pad across the lap
                  {t:'line',a:sx(E,-58),b:sx(belt,-40),w:4,col:GO,d:{side:47,front:-330}},
                  {t:'line',a:sx(E,58),b:sx(belt,40),w:4,col:GO,v:['front'],d:{front:-330}},
                  {t:'line',a:[-40,belt[1],belt[2]],b:[40,belt[1],belt[2]],w:11,col:GO,v:['front'],d:{front:belt[2]}},
                  {t:'line',a:at(belt,u,-13,n,0),b:at(belt,u,13,n,0),w:9,col:GO,v:['side'],d:{side:48}}]};
  }}
});
})();

// ======== group 6 ========
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var GREY='#6a6159', GO=FIG.col.GO;

// a pad or block in a colour of its own (the moving pad of a machine is orange)
FIG.gear.g6_box=function(x,V,g){
  var cs=[],i;
  if(g.pts)cs=g.pts.map(function(q){return V.p(q);});
  else for(i=0;i<8;i++)cs.push(V.p([i&1?g.a[0]:g.b[0],i&2?g.a[1]:g.b[1],i&4?g.a[2]:g.b[2]]));
  cs=FIG.hull(cs);x.fillStyle=g.col||GO;x.strokeStyle=g.rim||'#15120f';x.lineWidth=1.6;x.lineJoin='round';
  FIG.poly(x,cs);x.fill();x.stroke();
};
// a slab that leans: from point o, e1 from a0 to a1, e2 from b0 to b1, half width hx across the body (centred on x0)
function slab(o,e1,a0,a1,e2,b0,b1,hx,x0){
  var out=[];x0=x0||0;
  [x0-hx,x0+hx].forEach(function(px){[a0,a1].forEach(function(a){[b0,b1].forEach(function(b){
    out.push([px,o[1]+e1[1]*a+e2[1]*b,o[2]+e1[2]*a+e2[2]*b]);});});});
  return out;
}
// a calf raise: the ball of the foot stays where it is and the heel turns round it.
// ph is how far the foot points down (below zero, the heel hangs under the ball).
function cfoot(ball,ph){
  var a=ph*R, f=[0,-Math.sin(a),Math.cos(a)], dn=[0,-Math.cos(a),-Math.sin(a)];
  return {f:f,ank:[ball[0],ball[1]-f[1]*23-dn[1]*6.3,ball[2]-f[2]*23-dn[2]*6.3]};
}
// the same on a block or a machine's plate. The rig only bends the toes on the floor, so here the foot turns about a
// point on the sole between the ball and the toes: neither sinks into the block by more than a hair.
function bfoot(pv,ph){
  var a=ph*R, f=[0,-Math.sin(a),Math.cos(a)], dn=[0,-Math.cos(a),-Math.sin(a)];
  return {f:f,ank:[pv[0],pv[1]-f[1]*30-dn[1]*12,pv[2]-f[2]*30-dn[2]*12]};
}

Object.assign(LIFTS,{

// ---------------- the back of the thigh ----------------
slegcurl:{name:'Machine Seated Leg Curl',views:['side','front'],cx:[196,240],ground:[60,420],up:1,
  lit:{ham:2,calf:1},
  says:'The back of the thigh does the work. The calf helps bend the knee.',
  pose:function(k){
    var hip=[0,130,0], lean=-14, a=lerp(80,-28,k)*R;
    var K=[-17,132,92], L=[0,-Math.cos(a),Math.sin(a)], F=[0,Math.sin(a),Math.cos(a)];   // L down the shin, F out of its front
    var ank=[-17,K[1]+L[1]*B.shin,K[2]+L[2]*B.shin];
    var pad=[0,ank[1]-F[1]*15-L[1]*10,ank[2]-F[2]*15-L[2]*10];      // the roller sits on the BACK of the leg, just above the heel
    return {p:{hip:hip,lean:lean,neck:8,ank:ank,kneePole:[0,1,.25],footDir:[0,Math.sin(a)*.96+.1,Math.cos(a)],
               hand:[-37,116,6],elbPole:[-.3,0,-1],layer:{front:{legs:'front',footR:'front',footL:'front'}}},
            // seat (its front edge short of the knee so the calf can swing under), back rest, weight stack behind,
            // a pad clamped down on the thighs, and a lever on the knee line carrying the roller
            gear:[{t:'box',a:[-27,100,-28],b:[27,113,64],d:{side:-100,front:-400}},
                  {t:'line',a:[0,112,-24],b:[0,236,-54],w:12,v:['side'],d:{side:-100}},
                  {t:'box',a:[-30,8,-128],b:[30,176,-92],v:['side'],d:{side:-110}},
                  {t:'line',a:[0,6,-92],b:[0,6,112],w:8,v:['side'],d:{side:-105}},
                  {t:'line',a:[0,98,-12],b:[0,8,-12],w:8,v:['side'],d:{side:-101}},
                  {t:'line',a:[0,98,26],b:[0,8,26],w:8,d:{side:-101,front:-401}},
                  {t:'line',a:[0,104,40],b:[0,K[1],K[2]],w:8,v:['side'],d:{side:-102}},
                  // the thigh pad: across both thighs just behind the knees. From the side it is nearer than the
                  // thigh (it reaches out past it); from the front the knees are nearer than it, the trunk further
                  {t:'box',a:[-31,146.5,50],b:[31,158,86],d:{side:295,front:70}},
                  {t:'line',a:[-34,152,82],b:[-34,K[1],K[2]],w:5,col:GREY,v:['side'],d:{side:285}},
                  {t:'line',a:[0,K[1],K[2]],b:pad,w:6,col:GREY,v:['side'],d:{side:280}},
                  {t:'line',a:[-34,K[1],K[2]],b:[34,K[1],K[2]],w:11,col:GREY,v:['side'],d:{side:290}},
                  {t:'line',a:[-34,K[1],K[2]],b:[-34,pad[1],pad[2]],w:6,col:GREY,v:['front'],d:{front:840}},
                  // the roller is behind the legs: from the front the shins and feet are over it
                  {t:'line',a:[-34,pad[1],pad[2]],b:[30,pad[1],pad[2]],w:15,col:GO,d:{side:300,front:850}}]};
  }},

plegcurl:{name:'Prone Leg Curl',views:['side','rear'],labels:['Side','From the feet, off to one side'],cx:[267,262],ground:[40,440],up:1,
  lit:{ham:2,calf:1},
  says:'The back of the thigh does the work. The calf helps bend the knee.',
  pose:function(k){
    // face down on the pad, head to the right. The knee hangs just past the pad's end, on the lever's own hinge line
    var T=92, hip=[0,T+16,0], lean=85, b=lerp(10,114,k)*R;
    var K=[-17,T+11,-91.86], Ls=[0,Math.sin(b),-Math.cos(b)], Bn=[0,Math.cos(b),Math.sin(b)];   // Ls down the shin, Bn out of the calf
    var ank=[-17,K[1]+Ls[1]*B.shin,K[2]+Ls[2]*B.shin];
    var pad=[0,ank[1]+Bn[1]*15-Ls[1]*10,ank[2]+Bn[2]*15-Ls[2]*10];
    return {p:{hip:hip,lean:lean,neck:-24,ank:ank,kneePole:[0,-1,-.3],footDir:[0,-Bn[1],-Bn[2]],
               hand:[-44,60,118],elbPole:[-1,-.3,-.5],
               // from the feet end the shins and feet are the nearest things
               layer:{rear:{shinR:'front',shinL:'front',footR:'front',footL:'front'}}},
            gear:[{t:'box',a:[-28,78,-78],b:[28,T,126],d:{side:-100,rear:-300}},
                  {t:'line',a:[0,76,-50],b:[0,6,-50],w:8,d:{side:-101,rear:-301}},
                  {t:'line',a:[0,76,100],b:[0,6,100],w:8,d:{side:-101,rear:-302}},
                  {t:'line',a:[0,6,-66],b:[0,6,150],w:8,d:{side:-105,rear:-303}},
                  {t:'box',a:[-30,8,-20],b:[30,72,60],v:['side'],d:{side:-110}},            // the weight stack, under the pad
                  {t:'line',a:[-44,74,118],b:[-44,48,118],w:5,col:GREY,d:{side:20,rear:60}}, // the grips under the pad
                  {t:'line',a:[44,74,118],b:[44,48,118],w:5,col:GREY,v:['rear'],d:{rear:-290}},
                  {t:'line',a:[0,76,-74],b:[0,K[1],K[2]],w:8,v:['side'],d:{side:-102}},
                  {t:'line',a:[-34,K[1],K[2]],b:[-34,pad[1],pad[2]],w:6,col:GREY,d:{side:280}},
                  {t:'line',a:[-34,K[1],K[2]],b:[34,K[1],K[2]],w:11,col:GREY,v:['side'],d:{side:290}},
                  {t:'line',a:[-34,pad[1],pad[2]],b:[30,pad[1],pad[2]],w:15,col:GO,d:{side:300}}]};
  }},

rdl:{name:'Romanian Deadlift',views:['side','back'],cx:[236,240],stand:1,tall:0,up:0,
  lit:{ham:2,glute:2,lowback:1,forearm:1},
  says:'The back of the thighs and the backside do the work. The lower back holds flat and the grip holds on.',
  pose:function(k){
    // the bar travels at one steady speed, read back from how far it has gone
    var me=this, N=96, i;
    if(!me.T){me.T=[0];var pc=me.poseS(0).gear[0].c,c2;for(i=1;i<=N;i++){c2=me.poseS(i/N).gear[0].c;me.T.push(me.T[i-1]+Math.sqrt((c2[1]-pc[1])*(c2[1]-pc[1])+(c2[2]-pc[2])*(c2[2]-pc[2])));pc=c2;}}
    var y=lerp(me.T[0],me.T[N],k);i=0;while(i<N-1&&me.T[i+1]<y)i++;
    var f=(y-me.T[i])/((me.T[i+1]-me.T[i])||1);
    return me.poseS((i+Math.max(0,Math.min(1,f)))/N);
  },
  poseS:function(k){
    // the hips go straight back, the back tips over them, and the knees keep a soft bend that hardly changes.
    // The arms hang and the bar rides down the front of the leg.
    var lean=lerp(1.5,72,k), hz=lerp(-3,-68,k), bend=lerp(10,30,k)*R;
    var D=Math.sqrt(B.thigh*B.thigh+B.shin*B.shin+2*B.thigh*B.shin*Math.cos(bend));
    var hip=[0,B.ankH+Math.sqrt(D*D-hz*hz-25),hz], S=S_of(hip,lean), bz=14, by=0, p, it;
    function mk(){return {hip:hip,lean:lean,neck:-lean*.35,ank:[-22,B.ankH,0],kneePole:[-.1,0,1],footDir:[-.15,0,1],
                          hand:[-41,by,bz],elbPole:[-.2,0,-1],layer:{back:{arms:'back',legs:'back'}}};}
    for(it=0;it<10;it++){
      by=S[1]-Math.sqrt(Math.max(0,ARM*ARM-(S[2]-bz)*(S[2]-bz)-4));
      p=mk();
      var q=FIG.solve(p).side[-1], lo=by<=q.knee[1], a=lo?q.ank:q.knee, b=lo?q.knee:q.hipJ;
      var t=Math.max(0,Math.min(1,(by-a[1])/((b[1]-a[1])||1))), rr=lo?lerp(6.5,11,t):lerp(11,16,t);
      bz=bz*.4+Math.max(-1.5,a[2]+(b[2]-a[2])*t+rr+5.5)*.6;
    }
    by=S[1]-Math.sqrt(Math.max(0,ARM*ARM-(S[2]-bz)*(S[2]-bz)-4));p=mk();
    // from behind the bar and the arms are on the far side of the legs
    return {p:p,gear:[{t:'bar',c:[0,by,bz],half:112,r:PL,d:{back:-1100}}]};
  }},

sldl:{name:'Single-Leg Romanian Deadlift',views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[285,262],ground:[50,430],tall:0,up:0,
  lit:{hamR:2,gluteR:2,lowback:1},
  says:'The back of the thigh and the backside of the standing leg do the work. The lower back holds flat.',
  pose:function(k){
    // stands on the right leg; the left leg rises behind in line with the back; the dumbbell hangs from the left hand
    var lean=lerp(2,78,k), hz=lerp(-2,-36,k), D=lerp(177.2,174.6,k);
    var hip=[0,B.ankH+Math.sqrt(D*D-hz*hz-49),hz], S=S_of(hip,lean);
    var ps=lerp(5,80,k)*R, LL=177.2;
    var hl=[43+4*k,S[1]-125.5,S[2]+2];
    return {p:{hip:hip,lean:lean,neck:-lean*.3,
               ankR:[-10,B.ankH,0],kneePoleR:[-.1,0,1],footDirR:[-.12,0,1],
               ankL:[17,hip[1]-LL*Math.cos(ps),hz-LL*Math.sin(ps)],kneePoleL:[0,-Math.sin(ps),Math.cos(ps)],footDirL:[0,-Math.sin(ps),Math.cos(ps)],
               handL:hl,elbPoleL:[.2,0,-1],
               handR:[-36,hip[1]+8,hz+5],elbPoleR:[-1,.1,-.7],
               // from in front and to the right: the right arm and thigh are the near ones, the left arm hangs on the far side
               layer:{quarter:{thighR:'front',uarmR:'front',farmR:'front',handR:'front',uarmL:'back',farmL:'back'}}},
            gear:[{t:'db',c:hl,ax:[0,0,1],front:9}]};
  }},

nordic:{name:'Nordic Hamstring Curl',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[180,205],ground:[40,440],up:0,
  lit:{ham:2,glute:1,calf:1},
  says:'The back of the thighs lowers you and holds you. The backside and calves help keep the body in one line.',
  pose:function(k){
    // kneeling, heels pinned. Knees to head stay one straight line and the whole line tips over the knees
    var th=lerp(4,78,k), c=Math.cos(th*R), s=Math.sin(th*R), K=[-17,16,0];
    var hip=[0,K[1]+B.thigh*c,B.thigh*s], S=S_of(hip,th);
    var hand=[-44,S[1]-10*c-46.5*s,S[2]-10*s+46.5*c];           // held ready in front of the chest; they meet the floor at the bottom
    return {p:{hip:hip,lean:th,neck:-lerp(0,16,k),ank:[-17,9,-85.7],kneePole:[0,-1,.4],footDir:[0,-.15,-1],
               hand:hand,elbPole:[-.5,lerp(-1,.6,k),lerp(-.4,-1,k)],
               layer:{rear:{legs:'front'}}},     // from behind the legs are nearer than the trunk that tips away
            gear:[{t:'box',a:[-36,0,-16],b:[36,5.5,18],d:{side:-100,rear:-950}},            // something soft under the knees
                  {t:'line',a:[-46,23,-74],b:[46,23,-74],w:9,col:GREY,d:{side:250,rear:960}},            // whatever pins the heels: from in front it is behind the knees
                  {t:'line',a:[-46,23,-74],b:[-46,3,-74],w:7,d:{side:251,rear:961}},
                  {t:'line',a:[46,23,-74],b:[46,3,-74],w:7,d:{side:-251,rear:961}}]};
  }},

glutebr:{name:'Glute Bridge',views:['side','quarter'],labels:['Side','From the feet, off to one side'],cx:[262,250],ground:[60,420],up:1,
  lit:{glute:2,ham:1},
  says:'The backside lifts the hips. The back of the thighs helps.',
  pose:function(k){
    // the shoulders stay on the floor and the body turns round them
    var al=lerp(0,27,k), lean=-90-al, u=[0,Math.cos(lean*R),Math.sin(lean*R)];
    var S0=[0,23,-100], hip=[0,S0[1]-u[1]*B.trunk,S0[2]-u[2]*B.trunk];
    return {p:{hip:hip,lean:lean,neck:al,ank:[-20,B.ankH,82],kneePole:[-.15,1,.3],footDir:[-.2,0,1],
               hand:[-52,8,24],elbPole:[-1,.3,0],
               layer:{quarter:{uarmL:'back',farmL:'back',handL:'back'}}},   // the far arm lies on the floor beyond the body
            gear:[]};
  }},

// ---------------- calves ----------------
dcalfr:{name:'Diagonal/Slanted Calf Raise',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[200,200],ground:[60,420],up:1,
  lit:{calf:2},
  says:'The calf does all of it. The legs stay straight and only the ankles move.',
  pose:function(k){
    // legs down a 45 degree slope onto a small fixed plate; the seat rides up its rails as the heels rise
    var s=Math.SQRT1_2, d=[0,-s,s], pu=[0,s,s], a=lerp(-14,36,k)*R, ca=Math.cos(a), sa=Math.sin(a);
    var Bc=[-20,46,150];                                             // where the sole turns, on the plate's face
    var fd=[0,ca*pu[1]+sa*d[1],ca*pu[2]+sa*d[2]], dn=[0,ca*d[1]-sa*pu[1],ca*d[2]-sa*pu[2]];
    var ank=[Bc[0],Bc[1]-fd[1]*30-dn[1]*12,Bc[2]-fd[2]*30-dn[2]*12];
    var pa=-30*ca+12*sa, la=-30*sa-12*ca, c=-20, t=Math.sqrt(176.6*176.6-(c-pa)*(c-pa))-la;
    var hip=[0,Bc[1]+pu[1]*c-d[1]*t,Bc[2]+pu[2]*c-d[2]*t], lean=-12;
    var u=[0,Math.cos(lean*R),Math.sin(lean*R)], n=[0,-Math.sin(lean*R),Math.cos(lean*R)], nb=[0,-n[1],-n[2]];
    function at(al,pp){return [0,hip[1]+d[1]*al+pu[1]*pp,hip[2]+d[2]*al+pu[2]*pp];}
    var hand=[-41,at(12,-6)[1],at(12,-6)[2]], plates=at(-34,-52);
    var r0=[0,Bc[1]+pu[1]*(c-36)+d[1]*4,Bc[2]+pu[2]*(c-36)+d[2]*4], r1=[0,r0[1]-d[1]*300,r0[2]-d[2]*300];
    function rx(q,x){return [x,q[1],q[2]];}
    return {p:{hip:hip,lean:lean,neck:6,ank:ank,kneePole:[0,1,1],footDir:fd,hand:hand,elbPole:[-.3,0,-1]},
            gear:[{t:'line',a:rx(r0,-32),b:rx(r1,-32),w:7,d:{side:-105,rear:-610}},{t:'line',a:rx(r0,32),b:rx(r1,32),w:7,d:{side:-106,rear:-611}},
                  {t:'line',a:rx(r1,-32),b:[-32,4,r1[2]],w:7,d:{side:-105}},{t:'line',a:rx(r1,32),b:[32,4,r1[2]],w:7,d:{side:-106}},
                  {t:'line',a:[0,5,r1[2]],b:[0,5,Bc[2]+34],w:8,d:{side:-107}},
                  // the foot plate, square to the slope, the toes on it and the heels hanging off its lower edge.
                  // It is wider than the feet: from the side its near edge is in front of them
                  {t:'box',a:[0,0,0],b:[0,0,0],pts:slab(Bc,d,0,8,pu,-13,30,46),d:{side:300,rear:-600}},
                  {t:'line',a:[0,Bc[1]+d[1]*8+pu[1]*8,Bc[2]+d[2]*8+pu[2]*8],b:[0,5,Bc[2]+30],w:8,d:{side:-104,rear:-601}},
                  // the seat under the thighs and the rest behind the back, both riding with the hips
                  {t:'g6_box',col:FIG.col.PAD,rim:FIG.col.LINE,pts:slab(hip,d,-24,62,pu,-30,-20,27),d:{side:-100,rear:-590}},     // from behind the seat is drawn under the legs, not across them
                  {t:'g6_box',col:FIG.col.PAD,rim:FIG.col.LINE,pts:slab(hip,u,-10,84,nb,21,31,27),d:{side:-100,rear:400}},
                  {t:'line',a:at(-30,-30),b:at(-30,-36),w:8,v:['side'],d:{side:-103}},{t:'line',a:at(50,-30),b:at(50,-36),w:8,v:['side'],d:{side:-103}},
                  {t:'line',a:rx(at(4,-12),-41),b:rx(at(22,-12),-41),w:5,col:GREY,v:['side'],d:{side:20}},
                  {t:'bar',c:plates,half:58,r:24,v:['side']}]};
  }},

scalfr:{name:'Machine Seated Calf Raise',views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[140,170],ground:[60,420],up:1,
  lit:{calf:2},
  says:'The calf does all of it. With the knees bent, the deep part of the calf takes most of the load.',
  pose:function(k){
    var BH=14, c=bfoot([-18,BH,117],lerp(-14,34,k));
    var hip=[0,110,0], lean=4;
    var p={hip:hip,lean:lean,neck:4,ank:c.ank,kneePole:[0,1,.6],footDir:c.f,hand:[-24,0,0],elbPole:[-.6,-.6,-.6]};
    var q=FIG.solve(p).side[-1], t=FIG.norm(FIG.sub(q.knee,q.hipJ)), up=[0,t[2],-t[1]], Kc=[0,q.knee[1],q.knee[2]];
    var top=[0,Kc[1]-t[1]*15+up[1]*25,Kc[2]-t[2]*15+up[2]*25], P=[0,116,216], horn=FIG.mix(top,P,.55);
    p.hand=[-24,top[1]+7,top[2]];
    return {p:p,
            gear:[{t:'box',a:[-27,82,-30],b:[27,94,46],d:{side:-100}},
                  {t:'line',a:[0,80,-14],b:[0,6,-14],w:8,d:{side:-101}},{t:'line',a:[0,80,30],b:[0,6,30],w:8,d:{side:-101}},
                  {t:'line',a:[0,5,-30],b:[0,5,P[2]],w:8,d:{side:-105}},
                  {t:'box',a:[-46,0,104],b:[46,BH,150],d:{side:300}},                         // the foot platform: toes on, heels off the back edge
                  {t:'line',a:P,b:[0,5,P[2]],w:9,d:{side:-104}},
                  {t:'line',a:top,b:P,w:7,col:GREY,d:{side:-20}},                              // the lever, between the knees
                  // the pad across both thighs just behind the knees: it rides up and down with them
                  {t:'g6_box',pts:slab(Kc,t,-32,2,up,12.5,25,34),d:{side:260,rear:-20}},
                  {t:'bar',c:horn,half:44,r:22}]};
  }},

bbcalf:{name:'Barbell Calf Raise',views:['side','back'],cx:[236,240],stand:1,up:1,
  lit:{calf:2},
  says:'The calf does all of it. The knees stay straight and the heels sink below the block, then rise.',
  pose:function(k){
    var BH=14, c=bfoot([-20,BH,30],lerp(-14,36,k));
    var dz=22-c.ank[2], hip=[0,c.ank[1]+Math.sqrt(176.6*176.6-dz*dz),22], lean=2, S=S_of(hip,lean);
    var n=[0,-Math.sin(lean*R),Math.cos(lean*R)], u=[0,Math.cos(lean*R),Math.sin(lean*R)];
    var bar=[0,S[1]+u[1]*5-n[1]*15,S[2]+u[2]*5-n[2]*15];
    return {p:{hip:hip,lean:lean,neck:0,ank:c.ank,kneePole:[-.1,0,1],footDir:c.f,
               hand:[-84,bar[1],bar[2]],elbPole:[-.25,-1,-.35],
               // from behind: the heels are the nearest thing, and the arms and hands are behind the back, over the bar
               layer:{back:{arms:'front',footR:'front',footL:'front',thighR:'back',thighL:'back'}}},
            gear:[{t:'box',a:[-50,0,17],b:[50,BH,68],d:{side:300,back:-300}},
                  {t:'bar',c:bar,half:112,r:30,d:{back:500}}]};
  }},

bwcalf:{name:'Standing Calf Raise',views:['side','back'],cx:[196,240],ground:[70,390],up:1,
  lit:{calf:2},
  says:'The calf does all of it. Rise onto the balls of your feet. The fingertips on the wall are only for balance.',
  pose:function(k){
    var c=cfoot([-20,6.3,23],lerp(0,40,k)), WZ=120;
    var dz=lerp(CF_D0,CF_D1,k), hip=[0,c.ank[1]+Math.sqrt(176.2*176.2-dz*dz),c.ank[2]+dz], lean=1, S=S_of(hip,lean);
    return {p:{hip:hip,lean:lean,neck:0,ank:c.ank,kneePole:[-.1,0,1],footDir:c.f,
               handR:[-36,272,WZ-8],elbPoleR:[-.4,-1,-.2],
               handL:[52,S[1]-125,S[2]+3],elbPoleL:[0,0,-1],
               layer:{back:{footR:'front',footL:'front'}}},
            gear:[{t:'line',a:[0,3,WZ+3],b:[0,400,WZ+3],w:7,v:['side'],d:{side:-100}},
                  {t:'box',a:[-300,0,WZ],b:[300,520,WZ+6],v:['back'],d:{back:-2000}}]};
  }},

stcalf:{name:'Standing Calf Raise Machine',views:['side','back'],cx:[190,240],ground:[70,400],up:1,
  lit:{calf:2},
  says:'The calf does all of it. The pads press down on the shoulders and the heels do the travelling.',
  pose:function(k){
    var BH=16, c=bfoot([-20,BH,30],lerp(-14,36,k)), TZ=122, PY=296;
    var dz=22-c.ank[2], hip=[0,c.ank[1]+Math.sqrt(176.6*176.6-dz*dz),22], lean=2, S=S_of(hip,lean);
    var py=S[1]+9.5, hand=[-38,0,S[2]+52], f=(hand[2]-(S[2]+18))/(TZ-(S[2]+18));
    hand[1]=lerp(py+6,PY,f)+1;
    function arm(sx){return {t:'line',a:[sx*38,py+6,S[2]+18],b:[sx*38,PY,TZ],w:7,col:GREY,d:{side:sx<0?30:-30,back:-300}};}
    function pad(sx){return {t:'g6_box',a:[sx*19,py,S[2]-17],b:[sx*58,py+12,S[2]+19],d:{side:sx<0?250:-250,back:150}};}
    return {p:{hip:hip,lean:lean,neck:0,ank:c.ank,kneePole:[-.1,0,1],footDir:c.f,
               hand:hand,elbPole:[-.3,-1,.1],layer:{back:{footR:'front',footL:'front',thighR:'back',thighL:'back'}}},
            // faces the machine: a tower with the weights, two arms reaching back from it over the shoulders,
            // a pad on each shoulder, a block for the toes
            gear:[{t:'box',a:[-34,6,TZ],b:[34,352,TZ+36],d:{side:-120,back:-2000}},
                  {t:'line',a:[0,5,-20],b:[0,5,TZ+36],w:8,d:{side:-121,back:-2001}},
                  {t:'box',a:[-50,0,17],b:[50,BH,68],d:{side:300,back:-300}},
                  arm(-1),arm(1),pad(-1),pad(1)]};
  }}

});
})();

// ======== group 7 ========
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var add=FIG.add, sub=FIG.sub, mul=FIG.mul, norm=FIG.norm;
var LEG=B.thigh+B.shin-.8;          // a straight leg, a hair short of the clamp
// THE FLOOR. A body lying on its back rests on its backside and shoulder blades: the back of the trunk is 20 to 22
// behind its centre line at the hips and 19 at the shoulders, and the back of the head 20.5, so the hip sits 21 up.
var LIE=22;
// the body's own directions for a pose that has no limbs yet (trunk frame, shoulders, head)
function frame(hip,lean,o){
  o=o||{};
  return FIG.solve({hip:hip,lean:lean,spin:o.spin,twist:o.twist,neck:o.neck,ank:[-10,0,0],hand:[-10,0,0]});
}
// fingertips at the ears: the hands sit beside the head, a little behind it, elbows out wide
function ears(J,p,wide,wideL){
  [-1,1].forEach(function(s){
    var h=add(add(J.head,mul(J.Xs,s*22)),mul(J.nn,-3));
    p[s<0?'handR':'handL']=h;
    p[s<0?'elbPoleR':'elbPoleL']=add(add(mul(J.Xs,s),mul(J.ns,s>0&&wideL!=null?wideL:(wide==null?.3:wide))),mul(J.u,-.25));
  });
}
// a slab of any colour, given by its corners (the core box is always dark; the pad that moves is orange)
FIG.gear.g7_slab=function(x,V,g){
  var h=FIG.hull(g.pts.map(function(q){return V.p(q);}));
  FIG.poly(x,h);x.fillStyle=g.col||FIG.col.PAD;x.fill();
  x.strokeStyle=g.rim||'#15120f';x.lineWidth=g.lw||2;x.lineJoin='round';x.stroke();
};
var STEEL='#6a6159';

Object.assign(LIFTS,{

// ---- CRUNCH. The trunk is one rigid piece, so the curl is shown as the trunk tipping up about the hips with the
// head and neck leading. The backside stays where it is on the floor.
crunch:{name:'Crunch',views:['side','rear'],labels:['Side','From the head end, off to one side'],cx:[236,260],ground:[50,430],up:1,
  lit:{abs:2,obl:1},
  says:'The stomach does the work. The muscles down its sides help.',
  pose:function(k){
    var hip=[0,LIE,4], lean=lerp(-90,-66,k), neck=lerp(0,24,smooth(k*1.3));
    var p={hip:hip,lean:lean,neck:neck,ank:[-16,B.ankH,122],kneePole:[-.12,1,.2],footDir:[-.12,0,1]};
    ears(frame(hip,lean,{neck:neck}),p,.35);
    return {p:p,gear:[]};
  }},

// ---- BICYCLE CRUNCH, the ordinary one: lying on the back, the weight on the backside and the back, only the
// shoulder blades lifted. The trunk is rigid, so the lift is a very small tip (2 to 5 degrees, so the lower back reads as ON the floor) with the head and neck
// leading, and the hip height is worked out from the trunk's own thickness so its back rests ON the floor.
// One full loop is both sides. Right knee in while the shoulders turn to the right, so the left elbow comes across.
bike:{name:'Bicycle Crunch',views:['side','top'],labels:['Side','From above'],cx:[196,196],ground:[50,430],up:1,cycle:1,period:2600,
  lit:{abs:2,obl:2},
  says:'The stomach and the muscles down its sides, which do the turning.',
  pose:function(k){
    var s=Math.sin(k*2*Math.PI);                 // +1: right knee in, shoulders turned to the right
    var lean=-88+3*s*s, twist=30*s, neck=32+6*s*s, a=(90+lean)*R, hy=0;
    FIG.TOR.forEach(function(t){if(t[0]>=0&&t[0]<.6)hy=Math.max(hy,t[3]*Math.cos(a)-t[0]*B.trunk*Math.sin(a));});   // the lowest point of the back touches the floor
    var hip=[0,hy,10];
    // from above a leg is over the trunk wherever the two meet (the knee comes in above the belly)
    var p={hip:hip,lean:lean,twist:twist,neck:neck,layer:{top:{legs:'front'}}};
    function leg(t,sx){                          // t 0 = stretched out long and off the floor, 1 = knee drawn in
      var hj=[sx*B.hipW,hy,hip[2]];
      var out=[sx*13,hj[1]+LEG*Math.sin(7*R),hj[2]+LEG*Math.cos(7*R)];   // long and low, the heel a hand's width off the floor
      var a=98*R, kn=[sx*15,hj[1]+B.thigh*Math.sin(a),hj[2]+B.thigh*Math.cos(a)];
      var inn=[sx*15,kn[1]+8,kn[2]+85];          // shin level with the floor
      return [lerp(out[0],inn[0],t),lerp(out[1],inn[1],t),lerp(out[2],inn[2],t)];
    }
    var tr=(1+s)/2, tl=(1-s)/2;
    p.ankR=leg(tr,-1);p.ankL=leg(tl,1);
    p.kneePoleR=[-.08,1,-.25];p.kneePoleL=[.08,1,-.25];
    p.footDirR=[0,lerp(.35,.8,tr),lerp(.94,.6,tr)];p.footDirL=[0,lerp(.35,.8,tl),lerp(.94,.6,tl)];
    ears(frame(hip,lean,{twist:twist,neck:neck}),p,.3+1.1*tl*tl,.3+1.1*tr*tr);   // the elbow that comes across points at the knee it is meeting
    return {p:p,gear:[]};
  }},

// ---- HOLLOW BODY HOLD. Shoulders and legs a little off the floor, the lower back and backside on it.
hollow:{name:'Hollow Body Hold',views:['side','top'],labels:['Side','From above'],cx:[249,249],ground:[16,464],up:1,hold:1,
  lit:{abs:2,obl:1,quad:1},
  says:'The whole stomach holds the shape. The front of the thighs keeps the legs up.',
  pose:function(k){
    var b=k*1.5, hip=[0,LIE,0], lean=-80-b*.5, J=frame(hip,lean,{neck:8});
    var la=(15-b)*R, aa=(14-b)*R;
    var p={hip:hip,lean:lean,neck:8,
           ank:[-9,LIE+LEG*Math.sin(la),LEG*Math.cos(la)],kneePole:[-.05,Math.cos(la),-Math.sin(la)],
           footDir:[0,Math.sin(la)*.8+Math.cos(la)*.45,Math.cos(la)*.8-Math.sin(la)*.45],
           hand:[-27,J.S[1]+122*Math.sin(aa),J.S[2]-122*Math.cos(aa)],elbPole:[-.25,1,0]};
    return {p:p,gear:[]};
  }},

// ---- LEG RAISE, lying. Hands flat on the floor at the sides, legs straight, from just off the floor to upright.
legraise:{name:'Leg Raise',views:['side','quarter'],labels:['Side','From the feet, off to one side'],cx:[214,220],ground:[40,440],up:1,
  lit:{abs:2,quad:1,obl:1},
  says:'The lower stomach lifts the legs. The front of the thighs helps.',
  pose:function(k){
    var hip=[0,LIE,10], th=lerp(6,88,k)*R, d=[0,Math.sin(th),Math.cos(th)], f=[0,Math.cos(th),-Math.sin(th)];
    return {p:{hip:hip,lean:-90,neck:0,
               ank:[-10,LIE+LEG*d[1],hip[2]+LEG*d[2]],kneePole:[-.05,f[1],f[2]],
               footDir:[0,f[1]*.9+d[1]*.4,f[2]*.9+d[2]*.4],
               hand:[-50,8,hip[2]+22],elbPole:[-1,.5,0],
               layer:{quarter:{handR:'front',farmR:'front'}}},     // the right hand lies outside the right leg, on the camera's side of it
            gear:[]};
  }},

// ---- PARALLEL BAR HIP RAISE, on the captain's chair. Forearms on the arm pads, back on the back pad, legs hanging.
// Heights worked from the body: the elbow rests on the pad (pad top 245, elbow 8.5 thick), the upper arm stands
// upright above it, so the shoulder is at 317.5 and the hips hang at 217.5, feet clear of the floor.
hipraise:{name:'Parallel Bar Hip Raise',views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[204,217],ground:[90,350],up:1,
  lit:{abs:2,quad:1,obl:1},
  says:'The lower stomach lifts the knees. The front of the thighs helps.',
  pose:function(k){
    var S=[0,317.5,0], lean=lerp(0,-9,smooth(k)), u=[0,Math.cos(lean*R),Math.sin(lean*R)];
    var hip=[0,S[1]-u[1]*B.trunk,S[2]-u[2]*B.trunk];           // the shoulders stay put; the hips roll forward at the top
    var be=lerp(-84,26,k)*R, ga=lerp(4,22,k)*R;                // the thigh swings up, the shin hangs under the knee
    var kn=[-17,hip[1]+B.thigh*Math.sin(be),hip[2]+B.thigh*Math.cos(be)];
    var ank=[-15,kn[1]-(B.shin-.4)*Math.cos(ga),kn[2]+(B.shin-.4)*Math.sin(ga)];
    var PX=44;
    // depths. Side view: the near pad and handle are at the right arm's own distance (44) and the forearm lies ON
    // the pad, so the pad goes just behind the arm (30); the far ones behind the trunk and the far arm.
    // The tower and back pad are behind the whole body (the trunk's back is at z -19, the pad face at -21).
    var gear=[{t:'line',a:[0,6,-48],b:[0,392,-48],w:10,d:{side:-140}},
              {t:'line',a:[0,5,-48],b:[0,5,74],w:8,d:{side:-141}},
              {t:'line',a:[-44,5,74],b:[44,5,74],w:8,d:{side:-141}},
              {t:'line',a:[-PX,240,-48],b:[PX,240,-48],w:8,d:{side:-139}},
              {t:'box',a:[-21,232,-34],b:[21,336,-22],d:{side:-130}}];
    [-1,1].forEach(function(s){
      gear.push({t:'line',a:[s*PX,240,-48],b:[s*PX,240,-22],w:8,d:{side:s<0?28:-62}});
      gear.push({t:'box',a:[s*(PX-10),236,-24],b:[s*(PX+10),245,48],d:{side:s<0?30:-60,quarter:s<0?950:null}});     // the near pad and handle are outside the near knee, so over the legs
      gear.push({t:'line',a:[s*PX,243,63],b:[s*PX,270,63],w:6,col:STEEL,d:{side:s<0?31:-59,quarter:s<0?951:null}});
    });
    return {p:{hip:hip,lean:lean,neck:lerp(0,6,k),ank:ank,kneePole:[-.02,.3,1],footDir:[0,-.45,.9],
               hand:[-PX,257,63],elbPole:[0,-1,-.2],layer:{quarter:{legs:'front',farmR:'front',handR:'front'}}},     // seen from the front the legs are in front of or below the trunk all the way
            gear:gear};
  }},

// ---- PLANK. Forearms on the floor, elbows under the shoulders, one straight line from the ankles to the head.
// Shoulder height = elbow on the floor (8.5 thick) + the upper arm standing upright = 73. Ankle height on the
// balls of the feet = 30. The line between them sets the lean.
plank:{name:'Plank',views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[244,234],ground:[40,440],up:1,hold:1,
  lit:{abs:2,obl:1,delt:1,glute:1},
  says:'The stomach holds the body in one straight line. The shoulders and backside help.',
  pose:function(k){
    var SH=73, AY=30, L0=Math.acos((SH-AY)/(B.trunk+LEG-.4))/R, S=[0,SH,104];
    var u0=[0,Math.cos(L0*R),Math.sin(L0*R)], h0=[0,S[1]-u0[1]*B.trunk,S[2]-u0[2]*B.trunk];
    var ank=[-12,h0[1]-u0[1]*(LEG-.4),h0[2]-u0[2]*(LEG-.4)];
    var lean=L0+k*.9, u=[0,Math.cos(lean*R),Math.sin(lean*R)], hip=[0,S[1]-u[1]*B.trunk,S[2]-u[2]*B.trunk];   // a breath: the hips rise a hair
    return {p:{hip:hip,lean:lean,neck:-8,ank:ank,kneePole:[-.05,-1,.1],footDir:[0,-.95,.3],
               hand:[-33,8,S[2]+63],elbPole:[-.1,-1,-.2]},
            gear:[]};
  }},

// ---- HANGING KNEE RAISE, from the pull up bar. The hang is the pull up's: the bar is as high as the frame allows,
// which is not high enough for straight legs, so the shins fold back at the bottom as they do there.
kneeraise:{name:'Hanging Knee Raise',views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[206,218],ground:[110,370],up:1,
  lit:{abs:2,quad:1,obl:1,forearm:1},
  says:'The lower stomach lifts the knees. The front of the thighs helps and the grip holds on.',
  pose:function(k){
    var BY=396, S=[0,BY-124.6,-2], lean=lerp(1,-11,smooth(k)), u=[0,Math.cos(lean*R),Math.sin(lean*R)];
    var hip=[0,S[1]-u[1]*B.trunk,S[2]-u[2]*B.trunk];
    var be=lerp(-80,22,k)*R, ga=lerp(-72,8,Math.pow(k,1.25))*R;
    var kn=[-15,hip[1]+B.thigh*Math.sin(be),hip[2]+B.thigh*Math.cos(be)];
    var sd=[0,-Math.cos(ga),Math.sin(ga)], fp=[0,Math.sin(ga),Math.cos(ga)];      // down the shin, and square to it toward the toes
    var ank=[-13,kn[1]+(B.shin-.4)*sd[1],kn[2]+(B.shin-.4)*sd[2]];
    return {p:{hip:hip,lean:lean,neck:lerp(2,8,k),ank:ank,kneePole:[-.02,.3,1],footDir:[0,fp[1]*.92+sd[1]*.38,fp[2]*.92+sd[2]*.38],
               hand:[-62,BY,0],elbPole:[-.3,-1,.6],layer:{quarter:{legs:'front'}}},
            gear:[{t:'line',a:[0,6,-110],b:[0,BY,-110],w:10,d:{side:-140,quarter:-600}},{t:'line',a:[0,BY,-110],b:[0,BY,0],w:8,d:{side:-141,quarter:-601}},{t:'line',a:[0,5,-110],b:[0,5,40],w:8,d:{side:-141,quarter:-601}},{t:'bar',c:[0,BY,0],half:96,r:5,d:{quarter:-500}}]};     // the hands close over the bar
  }},

// ---- AB CRUNCH MACHINE. Raised seat, feet hanging, a cushion across the thighs holding them down, a pad on the
// upper back and handles behind the head. The pad and handles ride on two arms that turn about the same line the
// body folds about (the hips), so the pad stays on the back for the whole rep.
abmach:{name:'Ab Crunch Machine',views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[236,226],ground:[60,420],up:1,
  lit:{abs:2,obl:1},
  says:'The stomach folds you forward against the weight. The muscles down its sides help.',
  pose:function(k){
    var hip=[0,138,0], lean=lerp(-8,36,k), u=[0,Math.cos(lean*R),Math.sin(lean*R)], n=[0,-Math.sin(lean*R),Math.cos(lean*R)];
    function at(x,a,b){return [x,hip[1]+u[1]*a+n[1]*b,hip[2]+u[2]*a+n[2]*b];}
    var AX=34, T=at(0,134,-16);
    var pad=[];[-22,22].forEach(function(px){[58,102].forEach(function(a){[-31,-21.5].forEach(function(b){pad.push(at(px,a,b));});});});
    var p={hip:hip,lean:lean,neck:lerp(2,14,k),ank:[-17,53,lerp(96,92,k)],kneePole:[0,1,.3],footDir:[0,-.5,.87],
           hand:[-27,T[1],T[2]],elbPole:[-.55*1,n[1]+u[1]*.1,n[2]+u[2]*.1],
           layer:{quarter:{legs:'front',uarmL:'front'}}};        // the far upper arm reaches forward of its shoulder; seen from the front the knees are nearer than the trunk folding over them
    // depths, side view: the body's right side is at about 17 (thigh) to 45 (upper arm) toward the camera.
    // The near arm of the machine is outside the hip (x -34) but inside the hand that grips its handle (27 is the
    // hand's own depth), so 24; the far one is behind everything. Seat, stack and frame are behind the body.
    var gear=[{t:'box',a:[-30,8,-132],b:[30,186,-96],d:{side:-140}},
              {t:'line',a:[0,6,-132],b:[0,6,146],w:8,d:{side:-135}},
              {t:'box',a:[-27,108,-28],b:[27,121,68],d:{side:-100,quarter:-200}},
              {t:'line',a:[0,106,14],b:[0,8,14],w:8,d:{side:-101,quarter:-201}},
              {t:'line',a:[0,138,-4],b:[0,138,-96],w:8,d:{side:-102}},
              // the thigh cushion and the post that carries it, off the far side so it does not cross the legs
              {t:'line',a:[0,160,62],b:[0,152,144],w:7,v:['side'],d:{side:-103}},
              {t:'line',a:[0,152,144],b:[0,8,144],w:8,v:['side'],d:{side:-103}},
              {t:'line',a:[40,160,62],b:[40,8,62],w:8,v:['quarter']},
              {t:'box',a:[-32,153,50],b:[40,167,76],d:{side:300,quarter:950}},
              {t:'g7_slab',a:at(0,58,-26),b:at(0,102,-26),pts:pad,col:FIG.col.GO,d:{side:-20,quarter:-120}},
              {t:'line',a:at(-AX,62,-27),b:at(AX,62,-27),w:6,col:STEEL,d:{side:-21,quarter:-121}}];
    [-1,1].forEach(function(s){
      var dS=s<0?24:-60;
      gear.push({t:'line',a:[s*AX,hip[1],hip[2]],b:at(s*AX,62,-27),w:6,col:STEEL,d:{side:dS}});
      gear.push({t:'line',a:at(s*AX,62,-27),b:at(s*AX,134,-16),w:6,col:STEEL,d:{side:dS}});
      gear.push({t:'line',a:at(s*AX,134,-16),b:at(s*18,134,-16),w:6,col:FIG.col.GO,d:{side:dS}});
      gear.push({t:'line',a:[s*(AX+3),hip[1],hip[2]],b:[s*(AX-3),hip[1],hip[2]],w:14,col:STEEL,d:{side:dS+1}});
    });
    return {p:p,gear:gear};
  }},

// ---- RUSSIAN TWIST. Sitting on the floor leaned back, knees bent and feet just off the floor, one dumbbell in
// both hands. One loop is both sides: the shoulders turn and the weight comes down beside one hip, then the other.
rtwist:{name:'Russian Twist',views:['side','top'],labels:['Side','From above'],cx:[232,236],ground:[80,400],up:1,cycle:1,period:2600,okFlip:1,
  lit:{obl:2,abs:1},
  says:'The muscles down the sides of the stomach turn you. The stomach holds the lean.',
  pose:function(k){
    var s=Math.sin(k*2*Math.PI), ph=s*90*R;           // +1: turned to the lifter's right, the weight down by the right hip
    var hip=[0,18,-20], lean=-45, twist=50*Math.sin(ph);
    var J=frame(hip,lean,{twist:twist,neck:6});
    var W=[-48*Math.sin(ph),44+48*Math.cos(ph),hip[2]+24-14*Math.cos(ph)];     // the weight swings round in front of the stomach, never through it
    var ax=J.Xs;                                      // the handle stays square to the chest
    var p={hip:hip,lean:lean,twist:twist,neck:6,
           ank:[-13,44,hip[2]+142],kneePole:[-.05,1,.1],footDir:[0,.35,.94],
           handR:add(W,mul(ax,-7)),handL:add(W,mul(ax,7)),
           elbPoleR:add(mul(J.Xs,-1),[0,-.7,-.2]),elbPoleL:add(mul(J.Xs,1),[0,-.7,-.2])};
    return {p:p,gear:[{t:'db',c:[W[0]-(Math.abs(W[0])<.01?.01:0),W[1],W[2]],ax:ax}]};
  }},

// ---- SIDE PLANK. On the right forearm, chest to the camera, feet stacked. The bottom shoulder stands on its upper
// arm (73 up, as the plank) and the bottom ankle rests on the floor (9 up); that sets the lean.
sideplank:{name:'Side Plank',views:['side','top'],labels:['From the front','From above'],cx:[213,213],ground:[40,440],up:1,hold:1,
  lit:{oblR:2,oblL:1,abs:1,deltR:1,glute:1},
  says:'The side of the stomach nearest the floor holds the hips up. The shoulder and backside help.',
  pose:function(k){
    var me=this, L0, lo=-89, hi=-45, i, c, s;
    if(me.L0==null){
      for(i=0;i<40;i++){L0=(lo+hi)/2;c=Math.cos(L0*R);s=-Math.sin(L0*R);
        if((B.trunk+LEG-.4)*c-(B.shoW-B.hipW)*s>64)hi=L0;else lo=L0;}
      me.L0=L0;
    }
    L0=me.L0;
    function fr(L){var u=[0,Math.cos(L*R),Math.sin(L*R)], X=[0,-Math.sin(L*R),Math.cos(L*R)];return {u:u,X:X};}   // spun 90: the body's left side points up
    var SR=[0,73,-92], f0=fr(L0);
    var H0=sub(add(SR,mul(f0.X,B.shoW)),mul(f0.u,B.trunk));
    var aR=sub(sub(H0,mul(f0.X,B.hipW)),mul(f0.u,LEG-.4)), aL=add(add(aR,mul(f0.X,19)),add(mul(f0.u,1.6),[-7,0,0]));   // the top foot a touch toward the camera, so the top leg is always the nearer one
    var L=L0-k*.9, f=fr(L), hip=sub(add(SR,mul(f.X,B.shoW)),mul(f.u,B.trunk));     // a breath: the hips rise a hair
    var hl=add(add(hip,mul(f.X,33)),add(mul(f.u,16),[-10,0,0]));
    // from above: the top arm lies over the body, the bottom upper arm stands under its shoulder
    return {p:{hip:hip,lean:L,spin:88,neck:0,layer:{top:{uarmL:'front',farmL:'front',handL:'front',uarmR:'back'}},
               ankR:aR,ankL:aL,kneePoleR:[-1,0,0],kneePoleL:[-1,0,0],footDirR:[-1,.28,0],footDirL:[-1,.28,0],
               handR:[-63,8,SR[2]],elbPoleR:[0,-1,0],
               handL:hl,elbPoleL:[.7,.8,-.3]},
            gear:[]};
  }}
});
})();

// ======== group 8 ========
// ---------------- builder 8: cardio. Every one is a loop: pose(0) and pose(1) are the same pose. ----------------
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
var TAU=Math.PI*2, GO=FIG.col.GO, LINE=FIG.col.LINE, PAD=FIG.col.PAD, STEEL='#6a6159';
var add=FIG.add, sub=FIG.sub, mul=FIG.mul, mix=FIG.mix, norm=FIG.norm;
function ln(a,b,w,col,d,v){var g={t:'line',a:a,b:b,w:w||6};if(col)g.col=col;if(d)g.d=d;if(v)g.v=v;return g;}
function bx(a,b,d,v){var g={t:'box',a:a,b:b};if(d)g.d=d;if(v)g.v=v;return g;}
// seen from off to the lifter's right (quarter or rear) the right side is the near side: where two parts overlap, the
// order from far to near is left arm, left leg, trunk, right leg, right arm, all the way round a stride
var QO={arms:'back',legs:'back',thighR:'front',shinR:'front',footR:'front',uarmR:'front',farmR:'front',handR:'front'};
var QL={quarter:QO,rear:QO}, BL={quarter:{thighL:'back',shinL:'back',footL:'back'}};
function mid3(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];}

// ---- gear of my own ----
// a flat plate of any colour, by its corners (a pedal, a foot board)
FIG.gear.g8_slab=function(x,V,g){
  var h=FIG.hull(g.pts.map(function(q){return V.p(q);}));
  FIG.poly(x,h);x.fillStyle=g.col||PAD;x.fill();x.strokeStyle=g.rim||'#15120f';x.lineWidth=g.w||1.6;x.lineJoin='round';x.stroke();
};
// a wheel standing in the plane the lifter faces along (its axle runs across the body), with spokes if asked
FIG.gear.g8_ring=function(x,V,g){
  var i,t,pts=[],N=40,c=g.c;
  for(i=0;i<N;i++){t=i/N*TAU;pts.push(V.p([c[0],c[1]+g.r*Math.cos(t),c[2]+g.r*Math.sin(t)]));}
  FIG.poly(x,pts);if(g.fill){x.fillStyle=g.fill;x.fill();}
  x.lineCap='round';x.lineJoin='round';
  if(g.spokes){x.strokeStyle=g.scol||STEEL;x.lineWidth=g.sw||3;
    for(i=0;i<g.spokes;i++){t=(g.ph||0)+i/g.spokes*TAU;var a=V.p(c),b=V.p([c[0],c[1]+(g.r-3)*Math.cos(t),c[2]+(g.r-3)*Math.sin(t)]);
      x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();}}
  FIG.poly(x,pts);x.strokeStyle=g.col||LINE;x.lineWidth=g.w||5;x.stroke();
  if(g.hub){var o=V.p(c);x.fillStyle=g.col||LINE;x.beginPath();x.arc(o[0],o[1],g.hub,0,7);x.fill();}
};
// a line through many points (the rope, a lane line)
FIG.gear.g8_path=function(x,V,g){
  x.save();if(g.alpha)x.globalAlpha=g.alpha;if(g.dash)x.setLineDash(g.dash);
  x.strokeStyle=g.col||LINE;x.lineWidth=g.w||4;x.lineCap='round';x.lineJoin='round';
  x.beginPath();g.pts.forEach(function(q,i){var s=V.p(q);if(i)x.lineTo(s[0],s[1]);else x.moveTo(s[0],s[1]);});x.stroke();x.restore();
};
// the water, seen from the side: everything under the surface is dimmed a little
FIG.gear.g8_water=function(x,V,g){
  var y=V.p([0,g.y,0])[1];
  x.fillStyle='rgba(29,25,21,.42)';x.fillRect(0,y,480,480-y);
};

// one step of a moving staircase: a solid wedge with a dark riser facing the climber and a lighter tread on top.
// prof is its outline in the plane the climber faces along, as [z,y] corners; tr the tread's; hw half its width.
FIG.gear.g8_step=function(x,V,g){
  function face(pf,col,rim,w){
    var pts=[];pf.forEach(function(q){pts.push(V.p([-g.hw,q[1],q[0]]));pts.push(V.p([g.hw,q[1],q[0]]));});
    FIG.poly(x,FIG.hull(pts));x.fillStyle=col;x.fill();x.strokeStyle=rim;x.lineWidth=w;x.lineJoin='round';x.stroke();
  }
  face(g.prof,'#332e29',LINE,3);
  if(g.riser&&V.v[2]<-.1){       // the riser faces back at the climber: seen only from behind
    var r=g.riser,q=[[-g.hw,r[1],r[0]],[g.hw,r[1],r[0]],[g.hw,r[2],r[0]],[-g.hw,r[2],r[0]]].map(function(a){return V.p(a);});
    FIG.poly(x,q);x.fillStyle='#211e1b';x.fill();x.strokeStyle=LINE;x.lineWidth=2;x.stroke();
    x.strokeStyle='#3a342f';x.lineWidth=1.5;                 // the ribs moulded into it
    [.33,.66].forEach(function(f){var yy=r[1]+(r[2]-r[1])*f,a=V.p([-g.hw+4,yy,r[0]]),b=V.p([g.hw-4,yy,r[0]]);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();});
  }
  if(g.tr)face(g.tr,'#6a6159','#15120f',1.4);
};

// ---- a foot on a surface ----
// (cy,cz) is the point of the surface under the ball of the foot, raised by any lift. a is how far the toes point
// down against the surface, in degrees: under zero the foot stands on its heel, over zero it has rolled up onto
// its toes. slope is how steeply the surface climbs ahead. On the bare floor the rig bends the toes itself.
function footAt(x,cy,cz,a,slope,toe,floor){
  var s=slope*R, ar=a*R, ty=Math.sin(s), tz=Math.cos(s), ny=Math.cos(s), nz=-Math.sin(s);
  var fy=ty*Math.cos(ar)-ny*Math.sin(ar), fz=tz*Math.cos(ar)-nz*Math.sin(ar);
  var dy=-ny*Math.cos(ar)-ty*Math.sin(ar), dz=-nz*Math.cos(ar)-tz*Math.sin(ar), ay, az;
  if(a<0){ay=cy-28*ty+5*fy-12*dy;az=cz-28*tz+5*fz-12*dz;}
  else if(floor){ay=cy-23*fy-12*dy;az=cz-23*fz-12*dz;}
  else{ay=cy+13*ty+4.7*ny-36*fy-7.4*dy;az=cz+13*tz+4.7*nz-36*fz-7.4*dz;}
  return {ank:[x,ay,az],fd:[toe,fy,fz]};
}

// ---- the stride ----
// Each foot goes round a real loop. For the stance it is planted and carried back under the body at ONE steady
// speed (the belt, or the ground going by), landing on the heel, rolling flat and leaving off the toes. Then it
// swings through the air and lands already moving back at the speed of the ground, so nothing slides.
function legPhase(G,ph){
  ph=ph-Math.floor(ph);
  var st=G.st,b,lift=0,a;
  if(ph<st){
    var u=ph/st;b=lerp(G.fr,G.bk,u);
    a=u<G.roll?G.strike*(1-smooth(u/G.roll)):(u>1-G.push?G.pd*smooth((u-1+G.push)/G.push):0);
  }else{
    var w=(ph-st)/(1-st), m=(G.bk-G.fr)/st*(1-st)*(G.carry==null?1:G.carry), w2=w*w, w3=w2*w;
    b=(2*w3-3*w2+1)*G.bk+(w3-2*w2+w)*m+(-2*w3+3*w2)*G.fr+(w3-w2)*m;
    var sn=Math.sin(Math.PI*Math.pow(w,G.skew||1));
    lift=G.lp?G.lift*Math.pow(sn*sn,G.lp):G.lift*sn*sn;
    a=lerp(G.pd,G.strike,smooth(w))+G.kick*Math.sin(Math.PI*w);
  }
  return {b:b,lift:lift,a:a};
}
function gaitPose(G,k){
  var c=Math.cos(TAU*k), sl=(G.slope||0)*R, deck=G.deck||0;
  var hip=[0,deck+G.hipY+G.bob*Math.cos(2*TAU*(k-G.bobPh)),0];
  var p={hip:hip,lean:G.lean,neck:-G.lean*.6,twist:G.twist*c,spin:-(G.spin||0)*c};
  [-1,1].forEach(function(s){
    var L=legPhase(G,k+(s<0?0:.5)), nm=s<0?'R':'L';
    var F=footAt(s*G.fx,deck+L.b*Math.sin(sl)+L.lift,L.b*Math.cos(sl),L.a,G.slope||0,s*.13,!deck&&!G.slope);
    p['ank'+nm]=F.ank;p['footDir'+nm]=F.fd;p['kneePole'+nm]=[s*.06,0,1];
  });
  p.hand=[-44,hip[1],10];
  var J=FIG.solve(p);
  [-1,1].forEach(function(s){
    // the right arm is back as the right foot lands ahead: opposite arm with opposite leg
    var nm=s<0?'R':'L', sh=J.side[s].shoJ, sw=(s<0?-1:1)*c;
    var al=(G.armBase+G.armA*sw)*R, be=al+(G.armBend+G.armFlex*sw)*R;
    var e=add(sh,mul(norm([s*G.elbOut,-Math.cos(al),Math.sin(al)]),B.uarm));
    var h=add(e,mul(norm([-s*G.handIn*(.5+.5*sw),-Math.cos(be),Math.sin(be)]),B.farm-.3));
    p['hand'+nm]=h;p['elbPole'+nm]=sub(e,mid3(sh,h));
  });
  delete p.hand;p.layer=QL;
  return p;
}
var WALK={st:.6,fr:60,bk:-24,strike:-14,roll:.2,pd:32,push:.35,lift:12,kick:6,hipY:184,bob:4,bobPh:.3,lean:5,
          armBase:0,armA:22,armBend:26,armFlex:10,elbOut:.1,handIn:.02,twist:5,spin:3,fx:13};
var TWALK={st:.6,fr:60,bk:-30,strike:-10,roll:.2,pd:30,push:.35,lift:14,kick:6,hipY:178,bob:3,bobPh:.3,lean:9,
          armBase:4,armA:24,armBend:28,armFlex:10,elbOut:.1,handIn:.02,twist:5,spin:3,fx:13,slope:9,deck:32};
// ---- the run ----
// The legs go round the same loop as the walk, with a real flight between the steps. What makes it a run and not a
// march is everything above the hips: the trunk tips forward, the hips turn with the leading leg while the shoulders
// turn the other way, and each arm swings from the SHOULDER with the elbow near a right angle: hand up by the chest
// in front, back by the hip behind, and low past the side in between so the forearm never lies across the belly.
var TRUN={st:.36,fr:46,bk:-50,strike:-3,roll:.12,pd:44,push:.45,lift:72,lp:.8,skew:.72,kick:30,hipY:181,bob:-6,bobPh:.18,lean:9,
          twist:17,spin:6,fx:9,deck:16};
var ORUN={st:.36,fr:46,bk:-52,strike:-3,roll:.12,pd:44,push:.45,lift:74,lp:.8,skew:.72,kick:32,hipY:181,bob:-6,bobPh:.18,lean:11,
          twist:17,spin:6,fx:9};
function runPose(G,k){
  var c=Math.cos(TAU*(k+.06)), b2=Math.cos(2*TAU*(k-G.bobPh)), deck=G.deck||0;
  var lean=G.lean+1.2*b2, hip=[0,deck+G.hipY+G.bob*b2,0];
  var p={hip:hip,lean:lean,neck:-lean*.55,twist:G.twist*c,spin:-G.spin*c};
  [-1,1].forEach(function(s){
    var L=legPhase(G,k+(s<0?0:.5)), nm=s<0?'R':'L';
    var F=footAt(s*G.fx,deck+L.lift,L.b,L.a,0,s*.1,!deck);
    p['ank'+nm]=F.ank;p['footDir'+nm]=F.fd;p['kneePole'+nm]=[s*.05,0,1];
  });
  p.hand=[-44,hip[1],10];
  var J=FIG.solve(p);
  [-1,1].forEach(function(s){
    // the right arm is back as the right foot lands ahead: opposite arm with opposite leg
    var nm=s<0?'R':'L', sh=J.side[s].shoJ, sw=(s<0?-1:1)*c, up=Math.max(0,sw);
    var al=(-12+30*sw)*R, be=al+(92+14*sw-16*(1-sw*sw))*R;
    var e=add(sh,mul(norm([s*.15,-Math.cos(al),Math.sin(al)]),B.uarm));
    var h=add(e,mul(norm([-s*(.04+.34*up*up),-Math.cos(be),Math.sin(be)]),B.farm-.3));
    p['hand'+nm]=h;p['elbPole'+nm]=sub(e,mid3(sh,h));
  });
  delete p.hand;p.layer=QL;
  return p;
}

// ---- the treadmill: a deck with the belt on top, the motor hood at the front, two posts, a console, two short rails ----
function treadmill(deck,slope){
  var tn=Math.tan(slope*R), zb=-104, zf=120, g=[], pts=[];
  function top(z){return deck+z*tn;}
  [-40,40].forEach(function(x){[zb,zf].forEach(function(z){[0,-11].forEach(function(o){pts.push([x,top(z)+o,z]);});});});
  var ft=top(zf), D={side:-100,rear:-800,quarter:-800};
  g.push({t:'box',pts:pts,d:D});                                              // the deck: the feet stand on it, so it is behind them
  g.push(bx([-42,2,zf-2],[42,ft+13,zf+36],{side:-101,rear:-801,quarter:-801}));   // the motor hood
  g.push(ln([0,top(zb)-9,zb+10],[0,3,zb+10],7,null,{side:-102,rear:-802,quarter:-802}));
  if(slope)g.push(ln([0,top(0)-10,0],[0,3,40],6,null,{side:-103,rear:-803,quarter:-803}));   // the strut that holds the deck up at an incline
  [-1,1].forEach(function(s){
    // the lifter's right is the near side from the side view; nothing of the body reaches this far forward
    var dd={side:s<0?300:-300};
    g.push(ln([s*44,ft+10,zf+16],[s*44,ft+236,zf+40],6,null,dd));
    g.push(ln([s*44,ft+178,zf+34],[s*44,ft+177,zf+4],6,STEEL,dd));
  });
  g.push(bx([-44,ft+220,zf+30],[44,ft+248,zf+46],{side:-290}));
  return g;
}

// ---- a rider on a saddle: the two cranks half a turn apart, the ball of each foot on its pedal ----
function rider(th,o){
  var hub=o.hub, hip=[0,hub[0]+o.L*Math.sin(72*R),hub[1]-o.L*Math.cos(72*R)], g=[];
  var p={hip:hip,lean:o.lean,neck:-o.lean*.7};
  [-1,1].forEach(function(s){
    var t=th+(s<0?0:Math.PI), a=(17-8*Math.sin(t))*R, nm=s<0?'R':'L';
    var ped=[s*22,hub[0]+34*Math.cos(t),hub[1]+34*Math.sin(t)];
    var f=[0,-Math.sin(a),Math.cos(a)], dn=[0,-Math.cos(a),-Math.sin(a)];
    p['ank'+nm]=[s*20,ped[1]+3-23*f[1]-12*dn[1],ped[2]-23*f[2]-12*dn[2]];
    p['footDir'+nm]=[s*.06,f[1],f[2]];p['kneePole'+nm]=[s*.05,.45,1];
    // from the side the right crank is this side of the frame and behind the right leg; the left one is beyond everything
    g.push(ln([s*12,hub[0],hub[1]],[s*12,ped[1],ped[2]],6,STEEL,{side:s<0?8:-28}));
    var pts=[];[12,32].forEach(function(px){[-12,12].forEach(function(al){[0,3.4].forEach(function(dp){
      pts.push([s*px,ped[1]+3+f[1]*al+dn[1]*dp,ped[2]+f[2]*al+dn[2]*dp]);});});});
    g.push({t:'g8_slab',pts:pts,col:GO,c:ped,d:{side:s<0?19.5:-30}});
  });
  g.push(ln([-12,hub[0],hub[1]],[12,hub[0],hub[1]],9,STEEL,{side:-1}));
  // the saddle, between the thighs and under the trunk
  g.push(bx([-11,hip[1]-27,hip[2]-24],[11,hip[1]-18.5,hip[2]+26],{side:-1}));
  g.push(ln([0,hip[1]-27,hip[2]-2],[0,hub[0],hub[1]],8,null,{side:-2}));
  return {p:p,gear:g,hip:hip};
}

// ---- the elliptical's linkage, one side: a crank at the back, a long foot bar, a swinging pole at the front ----
var ST_HY=192, ST_BOB=4, ST_PH=.4, ST_HZ=8, ST_LEAN=10;
var JR_LAG=26, JR_VIEWS=['front','side'];
var EL={C:[58,-118],R:40,Lb:210,P:[232,92],Lp:178,Lh:84,K:5};
function ellSide(th){
  var C=EL.C, Bp=[C[0]-EL.R*Math.sin(th),C[1]+EL.R*Math.cos(th)], P=EL.P;
  var dy=P[0]-Bp[0], dz=P[1]-Bp[1], d=Math.sqrt(dy*dy+dz*dz), a=(EL.Lb*EL.Lb-EL.Lp*EL.Lp+d*d)/(2*d), h=Math.sqrt(Math.max(0,EL.Lb*EL.Lb-a*a));
  var my=Bp[0]+dy*a/d, mz=Bp[1]+dz*a/d, F1=[my+dz*h/d,mz-dy*h/d], F2=[my-dz*h/d,mz+dy*h/d], F=F1[0]<F2[0]?F1:F2;
  var t=[(F[0]-Bp[0])/EL.Lb,(F[1]-Bp[1])/EL.Lb], e=[(P[0]-F[0])/EL.Lp,(P[1]-F[1])/EL.Lp], kk=EL.K*R;
  var H=[P[0]+EL.Lh*(e[0]*Math.cos(kk)+e[1]*Math.sin(kk)),P[1]+EL.Lh*(e[1]*Math.cos(kk)-e[0]*Math.sin(kk))];
  return {B:Bp,F:F,t:t,H:H};
}

Object.assign(LIFTS,{
walk:{name:'Power Walk',cycle:1,period:780,views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[226,226],up:1,
  lit:{glute:2,calf:2,quad:1,ham:1},
  says:'The backside and the calves push you along. The thighs carry each step.',
  pose:function(k){
    return {p:gaitPose(WALK,k),gear:[]};
  }},
treadwalk:{name:'Incline Treadmill Walk',cycle:1,period:1500,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[206,212],ground:[60,420],up:1,
  lit:{glute:2,calf:2,ham:2,quad:1},
  says:'The backside, the back of the thighs and the calves carry you up the hill. The front of the thighs helps.',
  pose:function(k){
    return {p:gaitPose(TWALK,k),gear:treadmill(TWALK.deck,TWALK.slope)};
  }},
treadrun:{name:'Treadmill Run',cycle:1,period:900,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[206,212],ground:[60,420],up:1,
  lit:{quad:2,ham:2,glute:2,calf:2},
  says:'The whole leg works: thighs, backside and calves. The heart and lungs do the rest.',
  pose:function(k){
    return {p:runPose(TRUN,k),gear:treadmill(TRUN.deck,0)};
  }},
outrun:{name:'Outdoor Run',cycle:1,period:900,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[232,226],up:1,
  lit:{quad:2,ham:2,glute:2,calf:2},
  says:'The whole leg works: thighs, backside and calves. The heart and lungs do the rest.',
  pose:function(k){
    return {p:runPose(ORUN,k),gear:[]};
  }},
stairs:{name:'Stairmaster',cycle:1,period:1600,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[190,196],ground:[50,430],up:1,
  lit:{quad:2,glute:2,calf:1,ham:1},
  says:'The front of the thighs and the backside lift you up each step. The calves and the back of the thighs help.',
  pose:function(k){
    // the staircase really turns: the steps roll down and back one step every half stride. Each foot lands flat on
    // the step ahead, rides it down as that leg straightens and lifts the body, then peels off and climbs over the
    // edge of the next one. The hands rest on the two side rails, so the trunk tips a little toward them.
    var SR=50, SH=36, Y0=50, Z0=-30, o=(2*k)%1, g=[], j;
    var ZT=Z0+3.2*SR, YP=15, YT=Y0+SH*3.2+8;                  // where the steps come out of the tower; the top of the base; the top of the tower
    var c=Math.cos(TAU*k), sn=Math.sin(TAU*k);
    // the hips rise as the standing leg straightens and sink as the weight passes to the other foot: twice a stride.
    // They also shift a little over the standing foot.
    var hip=[-4*sn,Y0+ST_HY+ST_BOB*Math.cos(2*TAU*(k-ST_PH)),ST_HZ], lean=ST_LEAN+1.5*Math.cos(2*TAU*(k-ST_PH-.25));
    var p={hip:hip,lean:lean,neck:-lean*.5,twist:4*c,spin:-3*c};
    [-1,1].forEach(function(s){
      var ph=k+(s<0?0:.5), nm=s<0?'R':'L', by, bz, a; ph-=Math.floor(ph);
      if(ph<.5){var u=ph/.5;bz=Z0+25+SR*(1-u);by=Y0+SH*(1-u);a=20*smooth((u-.7)/.3);}
      else{
        // worked out ON the staircase and then carried back with it: the foot peels off its step, rises over the edge of
        // the next one, and only then travels forward over the edge of the one it lands on
        var w=(ph-.5)/.5, sw=Math.sin(Math.PI*w), pk=Math.sin(Math.PI*Math.min(1,w/.4));
        by=Y0+2*SH*smooth(w/.62)+11*sw*sw-SH*w;bz=Z0+25+2*SR*smooth((w-.3)/.7)-SR*w;a=20*(1-smooth((w-.2)/.5))+10*pk*pk;}
      var F=footAt(s*15,by,bz,a,0,s*.1,false);
      p['ank'+nm]=F.ank;p['footDir'+nm]=F.fd;p['kneePole'+nm]=[s*.06,0,1];
    });
    // the rails: one each side, running back from the tower and falling a little. The hands lie on top of them.
    var RZ0=38, RZ1=ZT+14, RY0=Y0+218, RY1=Y0+234, RX=46, HZ=66;
    function railY(z){return lerp(RY0,RY1,(z-RZ0)/(RZ1-RZ0));}
    p.hand=[-RX,railY(HZ)+5,HZ];p.elbPole=[-.12,-.45,-1];
    p.layer=QL;
    // ---- the machine ----
    function clip(P,f){            // keep the part of an outline where f is not negative
      var out=[],i,a,b,fa,fb;
      for(i=0;i<P.length;i++){a=P[i];b=P[(i+1)%P.length];fa=f(a);fb=f(b);
        if(fa>=0)out.push(a);
        if((fa<0)!==(fb<0)){var t=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}}
      return out;
    }
    function trim(P){return clip(clip(P,function(q){return ZT-q[0];}),function(q){return q[1]-YP;});}
    // the base, with the bed the steps ride on rising out of it to the tower. From the side these are behind the
    // steps and the feet; from behind, the tower is the far end and the base the near one.
    g.push(bx([-40,0,Z0-SR-8],[40,YP,ZT+58],{side:-95,rear:-495}));
    var bed=[];[-39,39].forEach(function(px){[[Z0+SR*(YP-Y0+SH)/SH,YP],[ZT,YP],[ZT,Y0+SH*2.2]].forEach(function(q){bed.push([px,q[1],q[0]]);});});
    g.push({t:'g8_slab',pts:bed,col:PAD,rim:LINE,w:4,d:{side:-140,rear:-560}});
    g.push(bx([-40,0,ZT],[40,YT,ZT+58],{side:-130,rear:-580}));                 // the tower the steps come out of
    for(j=4;j>=-1;j--){
      var z0=Z0+SR*(j-o), y1=Y0+SH*(j-o);
      if(z0>=ZT-1||y1<=YP+1)continue;
      var prof=trim([[z0,y1-SH],[z0,y1],[z0+SR,y1]]), tr=trim([[z0-3,y1-5],[z0-3,y1],[z0+SR,y1],[z0+SR,y1-5]]);
      if(prof.length<3)continue;
      // each lower step is this side of the one above it, from the side and from behind alike
      g.push({t:'g8_step',prof:prof,tr:tr.length>2?tr:null,riser:[z0,Math.max(y1-SH,YP),y1-5],hw:36,d:{side:-100-j,rear:-500-j}});
    }
    g.push(ln([0,YT-4,ZT+38],[0,Y0+296,ZT+30],9,null,{side:-129,rear:-579}));       // the mast
    var con=[];[-29,29].forEach(function(px){[-22,22].forEach(function(al){[0,9].forEach(function(dp){
      con.push([px,Y0+304+al*.92-dp*.38,ZT+19+al*.38+dp*.92]);});});});
    g.push({t:'box',pts:con,d:{side:-128,rear:-578}});                           // the console, tipped back to face the climber
    [-1,1].forEach(function(s){
      // from the side the right rail is this side of the trunk and under the right arm; the left one is beyond the
      // whole body. From behind and to the right, the right rail is under the right hand and the left one is beyond
      // the trunk, under the left hand.
      var n=s<0, D={side:n?30:-300,rear:n?900:-1001}, D2={side:n?29:-301,rear:n?-470:-575};
      g.push(ln([s*42,YT-3,ZT+26],[s*RX,RY1-2,RZ1-4],6,null,D2));                 // the post that holds it
      g.push(ln([s*RX,RY1,RZ1],[0,RY1+14,ZT+32],6,null,D2));                      // and its tie to the mast
      g.push(ln([s*RX,RY1,RZ1],[s*RX,RY0,RZ0],7,STEEL,D));
    });
    return {p:p,gear:g};
  }},
cbike:{name:'Stationary Bike',cycle:1,period:1385,views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[232,226],ground:[70,410],up:1,
  lit:{quad:2,glute:1,ham:1,calf:1},
  says:'The front of the thighs pushes the pedals round. The backside, the back of the thighs and the calves help.',
  pose:function(k){
    var th=TAU*k, hub=[58,0], r=rider(th,{hub:hub,L:161,lean:30}), p=r.p, g=r.gear;
    p.hand=[-30,246,80];p.elbPole=[-.5,-1,-.3];p.layer=BL;
    var F={side:-2};      // the frame runs down the middle of the bike, between the legs
    g.push(ln([0,4,-92],[0,4,128],8,null,{side:-4}));
    g.push(ln([-34,4,-92],[34,4,-92],8,null,{side:-4}));g.push(ln([-34,4,128],[34,4,128],8,null,{side:-4}));
    g.push(ln([0,hub[0],hub[1]],[0,6,-88],7,null,F));
    g.push(ln([0,hub[0],hub[1]],[0,62,84],8,null,F));
    g.push({t:'g8_ring',c:[0,62,84],r:46,w:6,fill:'#211e1b',spokes:5,ph:-th*2.2,hub:6,d:{side:-3}});
    g.push(ln([0,62,84],[0,8,112],7,null,F));
    g.push(ln([0,112,86],[0,240,80],8,null,F));
    g.push(ln([0,hub[0]+92,hub[1]-30],[0,150,84],7,null,F));
    g.push(ln([-32,242,80],[32,242,80],7,STEEL));
    return {p:p,gear:g};
  }},
assault:{name:'Air Bike',cycle:1,period:1385,views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[226,222],ground:[60,420],up:1,
  lit:{quad:2,glute:1,ham:1,calf:1,chest:1,lats:1,delt:1,triceps:1,biceps:1},
  says:'The thighs drive the pedals while the chest, back and arms push and pull the handles. Everything works at once.',
  pose:function(k){
    var th=TAU*k, hub=[58,0], r=rider(th,{hub:hub,L:161,lean:15}), p=r.p, g=r.gear, sn=Math.sin(th);
    var fan=[0,76,104], F={side:-2};p.layer=BL;
    g.push(ln([0,4,-92],[0,4,176],8,null,{side:-4}));
    g.push(ln([-34,4,-92],[34,4,-92],8,null,{side:-4}));g.push(ln([-34,4,176],[34,4,176],8,null,{side:-4}));
    g.push(ln([0,hub[0],hub[1]],[0,6,-88],7,null,F));
    g.push(ln([0,hub[0],hub[1]],fan,8,null,F));
    g.push(ln(fan,[0,8,150],7,null,F));
    g.push({t:'g8_ring',c:fan,r:64,w:5,spokes:8,ph:-th*2.5,sw:5,hub:8,d:{side:-3}});
    g.push({t:'g8_ring',c:fan,r:44,w:3,col:STEEL,d:{side:-3}});
    // the two handles: long levers that turn low on the frame and swing opposite ways. Each one comes back as the
    // pedal on its own side goes forward, so the right hand pulls while the right foot pushes.
    [-1,1].forEach(function(s){
      var nm=s<0?'R':'L', ph=(4-8.2*sn*(s<0?1:-1))*R, P=[s*30,82,46];
      var top=[s*34,P[1]+184*Math.cos(ph),P[2]+184*Math.sin(ph)], bot=[s*26,P[1]-22*Math.cos(ph),P[2]-22*Math.sin(ph)];
      var hd=[s*35,top[1]+1,top[2]-13];
      p['hand'+nm]=hd;p['elbPole'+nm]=[s*.55,-1,-.3];
      // from the side the right lever is outside the right leg, so nearer; the left is beyond the whole rider
      g.push(ln(bot,top,6,STEEL,{side:s<0?60:-60}));
      g.push(ln(top,[top[0],top[1],top[2]-24],7,GO,{side:s<0?61:-61}));
    });
    g.push(ln([-30,82,46],[30,82,46],8,null,F));
    g.push(ln([0,hub[0],hub[1]],[0,82,46],7,null,F));
    return {p:p,gear:g};
  }},
ellip:{name:'Elliptical',cycle:1,period:1636,views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[258,236],ground:[50,430],up:1,
  lit:{quad:2,glute:2,ham:1,calf:1,chest:1,lats:1,biceps:1,triceps:1},
  says:'The thighs and backside drive the pedals. The chest, back and arms push and pull the handles.',
  pose:function(k){
    var th=TAU*k, hip=[0,224+2*Math.cos(2*th),-22], lean=6, g=[], p={hip:hip,lean:lean,neck:-4,twist:-5*Math.sin(th),layer:QL};
    [-1,1].forEach(function(s){
      var nm=s<0?'R':'L', q=ellSide(th+(s<0?0:Math.PI)), t=q.t, nb=[t[1],-t[0]];
      // the foot stands flat on its board, which is fixed to the bar: heel down the whole way round
      var fc=[q.B[0]+t[0]*105+nb[0]*7,q.B[1]+t[1]*105+nb[1]*7], sl=Math.atan2(t[0],t[1])/R;
      var F=footAt(s*18,fc[0]+t[0]*10,fc[1]+t[1]*10,0,sl,s*.05,false);
      p['ank'+nm]=F.ank;p['footDir'+nm]=F.fd;p['kneePole'+nm]=[s*.05,0,1];
      var H=[s*37,q.H[0],q.H[1]];
      p['hand'+nm]=H;p['elbPole'+nm]=[s*.5,-1,-.5];
      var Bp=[s*20,q.B[0],q.B[1]], Fp=[s*22,q.F[0],q.F[1]], Pp=[s*31,EL.P[0],EL.P[1]];
      // from the side: the right bar is under the right foot and this side of the left leg; the right pole is outside
      // the right arm. The left set is beyond the whole body.
      var n=s<0;
      g.push(ln([s*20,EL.C[0],EL.C[1]],Bp,6,STEEL,{side:n?4:-40}));
      g.push(ln(Bp,Fp,7,STEEL,{side:n?5:-41}));
      var pts=[];[-10,10].forEach(function(px){[-26,26].forEach(function(al){[0,-5].forEach(function(dp){
        pts.push([s*18+px,fc[0]+t[0]*al+nb[0]*dp,fc[1]+t[1]*al+nb[1]*dp]);});});});
      g.push({t:'g8_slab',pts:pts,col:GO,c:[s*18,fc[0],fc[1]],d:{side:n?6:-42}});
      g.push(ln(Fp,Pp,6,STEEL,{side:n?200:-200}));
      g.push(ln(Pp,[s*36,q.H[0],q.H[1]],6,STEEL,{side:n?200:-200}));
      g.push(ln([s*36,q.H[0]-12,q.H[1]+3],[s*36,q.H[0]+12,q.H[1]-3],8,GO,{side:n?201:-201}));
    });
    var M={side:-3};
    g.push(ln([0,4,-170],[0,4,132],8,null,M));
    g.push(ln([-34,4,-170],[34,4,-170],8,null,M));g.push(ln([-34,4,132],[34,4,132],8,null,M));
    g.push({t:'g8_ring',c:[0,EL.C[0],EL.C[1]],r:48,w:6,fill:'#211e1b',spokes:4,ph:th,hub:6,d:{side:-3}});
    g.push(ln([0,EL.C[0],EL.C[1]],[0,6,EL.C[1]],7,null,M));
    g.push(ln([-20,EL.C[0],EL.C[1]],[20,EL.C[0],EL.C[1]],8,STEEL,M));
    g.push(ln([0,4,118],[0,306,106],8,null,M));
    g.push(ln([-31,EL.P[0],EL.P[1]],[31,EL.P[0],EL.P[1]],7,null,M));
    g.push(ln([0,EL.P[0],EL.P[1]],[0,EL.P[0],110],7,null,M));
    g.push(bx([-18,300,98],[18,326,114],M));
    return {p:p,gear:g};
  }},
rower:{name:'Rowing Machine',cycle:1,period:2800,okFlip:1,views:['side','rear'],labels:['Side','From behind, off to one side'],cx:[202,186],ground:[40,440],up:1,
  lit:{quad:2,glute:2,lats:2,ham:1,traps:1,biceps:1,lowback:1,forearm:1},
  says:'The legs push first, then the back swings and the arms pull. Thighs, backside and the big muscles of the back do the work.',
  pose:function(k){
    // a stroke is not a ping pong: the drive is quick, the slide forward slow, with a breath at each end. And the
    // parts go in order: legs, then the back, then the arms, and the reverse coming forward.
    var u=k-Math.floor(k), d=u<.30?.5-.5*Math.cos(Math.PI*u/.30):(u<.36?1:(u<.94?.5+.5*Math.cos(Math.PI*(u-.36)/.58):0));
    function e(v){v=Math.max(0,Math.min(1,v));return .5-.5*Math.cos(Math.PI*v);}
    var kl=smooth(d/.68), kt=smooth((d-.28)/.5), ka=smooth((d-.34)/.66);
    var hip=[0,72,lerp(1,-72,kl)], lean=lerp(4,-17,kt), S=S_of(hip,lean);
    var fd=[0,.72,.69], A=[-17,48,96];
    var hand=[-27,lerp(151,134,ka*.6+kt*.4),S[2]+lerp(115,46,ka)];
    var g=[], D={side:-100,rear:-200};
    g.push(ln([0,38,-150],[0,38,120],8,null,{side:-102,rear:-202}));                 // the rail
    g.push(ln([0,36,-142],[0,3,-142],7,null,{side:-103,rear:-203}));
    g.push(bx([-17,43,hip[2]-18],[17,52.5,hip[2]+16],D));                            // the seat, under the hips
    // the foot board leans back toward the rower: the soles are flat against it
    var bp=[];[-30,30].forEach(function(px){[-16,44].forEach(function(al){[12.5,18].forEach(function(dp){
      bp.push([px,A[1]+fd[1]*al-fd[2]*dp,A[2]+fd[2]*al+fd[1]*dp]);});});});
    g.push({t:'box',pts:bp,d:{side:-101,rear:-300}});
    g.push({t:'g8_ring',c:[0,100,186],r:46,w:6,fill:'#211e1b',spokes:6,ph:k*TAU*3,hub:7,d:{side:-104,rear:-400}});   // the fan in its cage
    g.push(ln([0,100,186],[0,3,200],8,null,{side:-105,rear:-401}));
    g.push(ln([0,38,118],[0,100,186],8,null,{side:-105,rear:-401}));
    g.push(ln([-30,3,200],[30,3,200],8,null,{side:-105,rear:-401}));
    g.push(ln([0,146,150],[0,hand[1],hand[2]+5],3,null,{side:-5,rear:-90}));         // the chain, out of the top of the cage
    g.push(ln([-34,hand[1],hand[2]],[34,hand[1],hand[2]],8,GO,{side:250,rear:-89}));  // the handle: between the hands from the side, beyond the trunk from behind
    return {p:{hip:hip,lean:lean,neck:-lean*.5,ank:A,kneePole:[-.05,1,.1],footDir:fd,
               hand:hand,elbPole:[-.8,-.45,-1],shrug:[0,lerp(5,-5,ka)],layer:{rear:{uarmR:'front'}}},gear:g};
  }},
jumprope:{name:'Jump Rope',cycle:1,period:900,views:JR_VIEWS,labels:['Front','Side'],cx:[240,236],ground:[30,450],up:1,
  lit:{calf:2,quad:1,delt:1,forearm:1},
  says:'The calves do the bouncing. The thighs soften each landing and the shoulders and forearms turn the rope.',
  pose:function(k){
    // one small hop a turn, up on the balls of the feet the whole time. The rope passes under at the top of the hop.
    var ph=TAU*k, air=Math.max(0,Math.sin(ph-Math.PI/2)), hop=11*air, gr=Math.max(0,-Math.sin(ph-Math.PI/2)), dip=5*gr*gr;
    var a=lerp(24,40,smooth(air*1.4))-6*gr*gr;
    var F=footAt(-12,hop,10,a,0,-.14,true);
    var hip=[0,F.ank[1]+Math.sqrt(Math.pow(174.5-dip*1.6,2)-196),F.ank[2]+14], lean=2;
    // the wrists turn the rope: each hand goes round a very small circle, a little AHEAD of the rope. A rope is not a
    // hoop: the hands lead and the middle of it trails behind, so it bows, and that bow is what shows it turning.
    // The hands are held well out to the sides at hip height, elbows in by the ribs, and the rope leaves the OUTER end
    // of each fist (RX, just outside the hand), so it never has to cross a forearm to get anywhere.
    var LAG=JR_LAG*R, hc=[-78,hip[1]+2,18], RX=83, hy=hc[1]+4*Math.cos(ph+LAG), hz=hc[2]+4*Math.sin(ph+LAG), hand=[hc[0],hy,hz];
    // over the head it stands tall and narrow, under the feet it is short and wide and brushes the floor
    var rho=lerp(hc[1]-3.5,198,.5+.5*Math.cos(ph)), bul=.26-.14*Math.cos(ph), N=18, i, t, pts=[], gear=[];
    for(i=0;i<=N;i++){t=(1-i/N)*Math.PI/2;                    // from the hand in to the middle of the rope
      var f=Math.pow(Math.cos(t),.8), an=ph+LAG*(1-f);
      pts.push([RX*Math.sin(t)*(1+bul*Math.cos(t)),hy+rho*f*Math.cos(an),hz+rho*f*Math.sin(an)]);}
    // drawn in short lengths, because part of a bowed rope can be in front of the body while the rest is still behind
    // it. Each length is in front while it is forward of the hands and behind while it is back of them; it changes
    // over only above the head or under the feet. From the side the near half is this side of the body, the far half beyond.
    // A length forward of the hands is nearer the camera than the arms too (which are forced to the front of the trunk),
    // so it is drawn over them, never cut off behind them; a length back of the hands is beyond everything.
    for(i=0;i<N;i+=3){
      var seg=pts.slice(i,i+4), zm=(seg[0][2]+seg[3][2])/2-hc[2], fr=zm>=0?1100:-1100;
      [-1,1].forEach(function(s){
        gear.push({t:'g8_path',pts:seg.map(function(q){return [s*q[0],q[1],q[2]];}),col:GO,w:3.5,v:['front','quarter','rear','back'],
                   d:{front:fr,quarter:fr,rear:-fr,back:-fr}});
        gear.push({t:'g8_path',pts:seg.map(function(q){return [s*q[0],q[1],q[2]];}),col:s<0?GO:'#8a5a2c',w:3.5,v:['side'],d:{side:s<0?600:-600}});
      });
    }
    return {p:{hip:hip,lean:lean,neck:0,ank:F.ank,footDir:F.fd,kneePole:[-.12,0,1],hand:hand,elbPole:[-.25,-.3,-1],
               layer:{quarter:{arms:'front'},front:{arms:'front'},rear:{arms:'front'}}},gear:gear};
  }},
swim:{name:'Swim',okFlip:1,cycle:1,period:2700,views:['side','top'],labels:['Side','From above'],cx:[285,285],ground:[-60,-50],up:1,
  lit:{lats:2,chest:2,delt:1,triceps:1,abs:1,glute:1,quad:1},
  says:'The big muscles of the back and the chest pull you through the water. The shoulders, arms and a steady kick help.',
  pose:function(k){
    // front crawl. One arm reaches and glides while the other finishes its pull; the body rolls toward the arm that
    // is pulling, which lifts the other shoulder clear so its arm can come over the top. Six kicks to a stroke.
    var YB=206, YW=YB+13, th=TAU*k, roll=-Math.sin(th);
    var p={hip:[0,YB,-52],lean:90,neck:-16,spin:9*roll,twist:17*roll};
    p.hand=[-40,YB,60];p.ank=[-12,YB,-220];
    var J=FIG.solve(p);
    [-1,1].forEach(function(s){
      var nm=s<0?'R':'L', kk=k+(s<0?0:.5), a=TAU*kk-.12*Math.sin(TAU*kk), sn=Math.sin(a), cs=Math.cos(a), rec=Math.max(0,-sn), sh=J.side[s].shoJ;
      // under the water the hand goes down and straight back under the shoulder, elbow high; over it the elbow leads and the
      // hand comes forward low, out to the side at arm's bend. Each half eases in and out of the other: a path with a corner in it
      // at the entry or the exit is what jerks the elbow.
      var pu=sn>0?sn*sn*(3-2*sn):0, ov=sn<0?sn*sn*(3+2*sn):0;
      var rel=[s*(68*ov-10*pu),2-80*pu+14*ov,3+112*cs];
      p['hand'+nm]=[sh[0]+rel[0],YB+(sh[1]-YB)*.6+rel[1],sh[2]+rel[2]];
      p['elbPole'+nm]=[s*(.9+.5*ov),.3+1.1*ov-.2*pu,-.15];
      var kp=TAU*3*k+(s<0?0:Math.PI);
      p['ank'+nm]=[s*12,YB+3+10*Math.sin(kp),-52-175.5];
      p['footDir'+nm]=[s*.05,-.12-.2*Math.cos(kp),-1];p['kneePole'+nm]=[0,-1,.2];
    });
    delete p.hand;delete p.ank;
    var surf=[], i;for(i=0;i<=24;i++)surf.push([0,YW+2.2*Math.sin(i*1.9+th),-330+i*26]);
    return {p:p,gear:[{t:'g8_path',pts:surf,col:'#4a443e',w:4,v:['side'],d:{side:-3000}},
                      {t:'g8_water',y:YW,v:['side'],d:{side:3000}},
                      {t:'g8_path',pts:[[-140,YW,-300],[-140,YW,220]],col:'#3a3632',w:5,dash:[2,13],v:['top'],d:{top:-3000}},
                      {t:'g8_path',pts:[[140,YW,-300],[140,YW,220]],col:'#3a3632',w:5,dash:[2,13],v:['top'],d:{top:-3000}}]};
  }}
});
})();

// ======== group 9 ========
(function(){
"use strict";
var B=LK.B, lerp=LK.lerp, R=LK.R, ARM=LK.ARM, PL=LK.PL, S_of=LK.S_of, smooth=LK.smooth, under=LK.under, dbs=LK.dbs;
// Four stretches. Each is a HELD position: k drifts slowly 0..1..0 and is used only for the slow sink of the stretch.
// Nothing here has equipment except the doorway. Every body rests ON the floor: the heights below are the
// radius of the part that touches (knee 10.5, ankle 6.5, the thigh at the hip 16.5, the hand 7.6).
var DOOR_X=109, DOOR_TOP=384, ARM_Z=-13;     // the doorway: posts at x = +-109, so the inner half of each forearm shows past its post, the opening 384 high; the forearms lie on the lifter's side of it
Object.assign(LIFTS,{
hipflex:{name:'Hip Flexor Stretch (kneeling)',hold:1,views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[266,253],ground:[70,410],up:1,
  lit:{quadR:2},
  says:'The front of the hip and thigh on the kneeling side is being stretched.',
  pose:function(k){
    // the right knee stays on the floor and the thigh tips forward round it: that is the sink, and it is the stretch.
    // The front foot never moves, so its knee travels forward over the foot as the hips come down.
    var a=lerp(7,27,k)*R, KZ=-34, K=[-17,10.5,KZ];
    var hip=[0,K[1]+B.thigh*Math.cos(a),KZ+B.thigh*Math.sin(a)], lean=lerp(3,-3,k);
    return {p:{hip:hip,lean:lean,neck:lerp(0,3,k),
               ankR:[-17,8,KZ-Math.sqrt(B.shin*B.shin-2.5*2.5)],kneePoleR:[0,-1,.6],footDirR:[0,-.2,-1],     // the shin and the top of the foot laid flat back
               ankL:[21,B.ankH,KZ+B.thigh*Math.sin(7*R)+91.5],kneePoleL:[.05,.5,1],footDirL:[.12,0,1],       // planted, the shin upright to start
               handR:[-37,hip[1]+12,hip[2]+3],handL:[37,hip[1]+12,hip[2]+3],                                // hands on the hips
               elbPoleR:[-.75,-.1,-.65],elbPoleL:[.75,-.1,-.65],
               // from the front quarter the right hip is the near one: its thigh, and the hand resting on that hip, are over the trunk
               layer:{quarter:{thighR:'front',handR:'front'}}},
            gear:[]};
  }},
chestdr:{name:'Chest Doorway Stretch',hold:1,views:['front','quarter'],labels:['Front','From the front, off to one side'],cx:[240,236],ground:[70,410],up:1,
  lit:{chest:2,delt:1},
  says:'The chest is being stretched. The front of the shoulders opens up with it.',
  pose:function(k){
    // the forearms stay on the frame; the body leans through the doorway from the ankles, so the shoulders
    // travel forward past the elbows. The elbow is level with the shoulder and the forearm stands straight up the post.
    var lean=lerp(2,9,k), hip=[0,182,lerp(-4.5,.4,k)], S=S_of(hip,lean), back=lerp(0,-5,k);   // the shoulders are drawn back as the chest goes through
    var sj=[-B.shoW,S[1]+Math.sin(lean*R)*back,S[2]+Math.cos(lean*R)*back], dz=sj[2]-ARM_Z;
    var E=[sj[0]-Math.sqrt(B.uarm*B.uarm-dz*dz),sj[1],ARM_Z], hand=[E[0],E[1]+B.farm,ARM_Z];
    var pole=[E[0]-(sj[0]+hand[0])/2,E[1]-(sj[1]+hand[1])/2,E[2]-(sj[2]+hand[2])/2];
    return {p:{hip:hip,lean:lean,neck:lerp(-2,-6,k),shrug:[0,back],
               ankR:[-17,B.ankH,-34],kneePoleR:[-.1,0,1],footDirR:[-.15,0,1],        // the back foot
               ankL:[17,B.ankH,26],kneePoleL:[.1,0,1],footDirL:[.15,0,1],            // one foot through the door
               hand:hand,elbPole:pole,
               layer:{front:{thighL:'front',thighR:'front'},quarter:{thighL:'front',thighR:'front'}}},     // both thighs sit over the hips the whole hold, as on any standing lift: one over and one under reads as a leg growing out of the groin
            // the posts stand in the door plane (z=0), the forearms 13 behind it on the lifter's side. From the front and
            // from the front quarter the camera is on the far side of the door, so each post is nearer than the
            // forearm that rests on it, and nothing else of the body crosses a post on the screen.
            gear:[{t:'line',a:[-DOOR_X,3,0],b:[-DOOR_X,DOOR_TOP,0],w:10,d:{front:300,quarter:300}},
                  {t:'line',a:[DOOR_X,3,0],b:[DOOR_X,DOOR_TOP,0],w:10,d:{front:300,quarter:300}},
                  {t:'line',a:[-DOOR_X,DOOR_TOP,0],b:[DOOR_X,DOOR_TOP,0],w:10,d:{front:300,quarter:300}}]};
  }},
pigeon:{name:'Pigeon Pose',hold:1,views:['side','top'],labels:['Side','From above'],cx:[282,282],ground:[40,440],up:1,
  lit:{gluteR:2},
  says:'The backside and outer hip of the front leg are being stretched.',
  pose:function(k){
    // hips on the floor: the front (right) thigh lies on its side, the back (left) thigh on its front, so the hip
    // joints sit one thigh thickness up. The hands stay planted and the chest comes down over the front shin.
    var hip=[0,18,0], lean=lerp(26,56,k);
    return {p:{hip:hip,lean:lean,neck:lerp(-22,-6,k),
               ankR:[7,9,66],kneePoleR:[-1,-.035,.35],footDirR:[1,-.06,0],          // the front shin laid across, knee out to the right
               ankL:[17,15,-177.6],kneePoleL:[0,-1,0],footDirL:[0,-.42,-.9],       // the back leg long behind, toes straight back
               handR:[-52,8,108],handL:[52,8,108],
               elbPoleR:[-1,.2,-.5],elbPoleL:[1,.2,-.5]},
            gear:[]};
  }},
hamstr:{name:'Hamstring Floor Stretch',hold:1,views:['side','quarter'],labels:['Side','From the front, off to one side'],cx:[160,240],ground:[60,420],up:1,
  lit:{hamR:2,calfR:1},
  says:'The back of the thigh on the long leg is being stretched. The calf feels it too.',
  pose:function(k){
    // seated: the hip joints one thigh thickness off the floor. The back stays flat and the fold is at the hips;
    // the hands only slide down the long leg as far as the fold takes them.
    var hip=[0,17,0], lean=lerp(10,37,k);
    var hz=lerp(88,150,k), hy=lerp(33,28,k);              // on top of the leg: just past the knee, then down the shin
    return {p:{hip:hip,lean:lean,neck:lerp(-4,-12,k),
               ankR:[-17,B.ankH,177.6],kneePoleR:[0,1,0],footDirR:[0,1,.08],          // the long leg, toes up
               ankL:[5,B.ankH,68],kneePoleL:[1,.3,.2],footDirL:[-.25,0,1],          // the other folded in, the foot by the long thigh, its knee resting a little off the floor
               handR:[-27,hy,hz],handL:[-4,hy+1,hz+3],
               elbPoleR:[-.9,.3,-.3],elbPoleL:[.9,.4,-.3],
               // the hands lie on top of the long leg. From the right the right hand is on the near side of it.
               // From above nothing needs saying: height is depth, and the hands are the highest thing on the leg.
               layer:{side:{handR:'front',farmR:'front'},quarter:{handR:'front',handL:'front',farmR:'front',farmL:'front',uarmL:'front',legs:'front',thighR:'front',shinR:'front',footR:'front'}}},
            gear:[]};
  }}
});
})();

// ======== kettlebells ========
// A kettlebell is its own lift, not a switch on the dumbbell one (owner, 23 Nov): the weights come in different steps and
// the app learns each lift's steps from its own history. Each is the dumbbell lift with the same body and a different thing
// in the hands: c is the middle of the handle where the hand closes, up points from the ball to the handle, ax runs along
// the handle's top bar.
(function(){
"use strict";
var GO=FIG.col.GO, EDGE="#15120f";
FIG.gear.g9_kb=function(x,V,g){
  var up=FIG.norm(g.up), ax=FIG.norm(g.ax||[1,0,0]), r=g.r||20, hw=g.hw||11, drop=g.drop||13, LW=6.6;
  var b=FIG.add(g.c,FIG.mul(up,-(r+drop)));                                  // the middle of the ball
  // the handle is one thick arch standing on the ball, as on the real thing (owner's photos, 23 Nov): it springs from the
  // ball's shoulders, curves in and over, and the hand closes on the top of it. It is drawn where it really is, so from the
  // side you look through its window, from a slant the arch narrows and the window with it, and end on it is one post.
  var foot=r*.72, rise=r+drop-foot, arch=[], i, t;
  for(i=0;i<=16;i++){t=i/16*Math.PI;
    arch.push(V.p(FIG.add(FIG.add(b,FIG.mul(up,foot+rise*Math.sin(t))),FIG.mul(ax,-hw*Math.cos(t)*(1+.22*(1-Math.sin(t)))))));}
  // the far side of the arch is drawn thinner than the near side (owner, 23 Nov, owed until 8 Dec): a round bar going
  // away from you looks narrower, and it is what tells near from far when the arch is seen from a slant. Width follows
  // each point's true depth (V.p's third value, bigger is nearer), down to half at the far end; square on, where both
  // sides are as near as each other, nothing changes.
  var dmin=Infinity,dmax=-Infinity;arch.forEach(function(q){dmin=Math.min(dmin,q[2]);dmax=Math.max(dmax,q[2]);});
  var span=dmax-dmin, wAt=function(j){return span<1?1:.5+.5*((arch[j][2]+arch[j-1][2])/2-dmin)/span;};
  var pass=function(col,add){x.strokeStyle=col;
    for(var j=1;j<arch.length;j++){x.beginPath();x.moveTo(arch[j-1][0],arch[j-1][1]);x.lineTo(arch[j][0],arch[j][1]);x.lineWidth=LW*wAt(j)+add;x.stroke();}};
  x.lineJoin='round';x.lineCap='round';
  pass(EDGE,2.6);pass(GO,0);
  // the ball, with a flat foot to stand on
  var pts=FIG.blobPts(V,b,[[r,0,0],[0,r,0],[0,0,r]],28), base=FIG.add(b,FIG.mul(up,-r*.9));
  pts=pts.concat(FIG.blobPts(V,base,[FIG.mul(ax,r*.5),FIG.mul(FIG.cross(up,ax),r*.5),FIG.mul(up,.5)],10));
  FIG.poly(x,FIG.hull(pts));
  x.fillStyle=GO;x.fill();x.strokeStyle=EDGE;x.lineWidth=1.6;x.stroke();
  // one hand on the bar: the fist closes over the top of the handle, so the grip is seen and not guessed
  if(g.hand){var c=V.p(g.c), far=V.k==='side'&&g.c[0]>0;
    x.fillStyle=far?FIG.col.FAR:FIG.col.INK;x.beginPath();x.arc(c[0],c[1],7.4,0,7);x.fill();
    x.strokeStyle=EDGE;x.lineWidth=1.2;x.stroke();}
};
function twin(base,name,says,fn){
  var L=LIFTS[base], o={}, k;for(k in L)o[k]=L[k];
  o.name=name;if(says)o.says=says;
  o.pose=function(t){var r=L.pose(t);fn(r);return r;};
  return o;
}
// goblet: held by the sides of the handle at the chest, the ball hanging below the hands
LIFTS.kbgoblet=twin('goblet','Kettlebell Goblet Squat',null,function(r){
  var g=r.gear[0], u=FIG.norm(g.ax), G=FIG.add(g.c,FIG.mul(u,12));
  r.p.hand=[-13,G[1],G[2]];
  r.gear=[{t:'g9_kb',c:[0,G[1],G[2]],up:u,r:20,hw:12,drop:12,d:g.d}];
});
// sumo: both hands on the handle, the bell hanging straight down between the legs
LIFTS.kbsumo=twin('sumo','Kettlebell Sumo Squat',null,function(r){
  var g=r.gear[0], h=r.p.hand, y=h[1]+5;
  r.p.hand=[-11,y,h[2]];
  r.gear=[{t:'g9_kb',c:[0,y,h[2]],up:[0,1,0],r:23,hw:13,drop:14,d:g.d}];
});
// the lifts where a dumbbell just hangs from the hand: the kettlebell hangs the same way, ball under the fist.
// out: how far from the centre line the hands must be for the wider bell to clear the legs. dy, dz: a little up and
// forward, where a bell hanging dead under the shoulder would sit square over the back knee from the side.
function hang(base,name,out,dy,dz){
  dy=dy||0;dz=dz||0;
  return twin(base,name,null,function(r){
    if(out)['hand','handR','handL'].forEach(function(k){var h=r.p[k];
      if(h&&Math.abs(h[0])<out&&r.gear.some(function(g){return g.t==='db'&&Math.abs(Math.abs(g.c[0])-Math.abs(h[0]))<.01;}))r.p[k]=[h[0]<0?-out:out,h[1]+dy,h[2]+dz];});
    r.gear=(r.gear||[]).map(function(g){
      if(g.t!=='db')return g;
      var cx=out&&Math.abs(g.c[0])<out?(g.c[0]<0?-out:out):g.c[0];
      return {t:'g9_kb',c:[cx,g.c[1]+(out?dy:0),g.c[2]+(out?dz:0)],up:[0,1,0],ax:g.ax,r:19,hw:11,drop:13,hand:1};
    });
  });
}
LIFTS.kblunge=hang('lunge','Kettlebell Walking Lunge',70,8,30);
// From the usual slant the far bell lands exactly on the leading shin: behind it reads as going through the knee, and drawn
// over it reads as hanging between the legs (owner, 23 Nov, both). So this lift is seen from less far round, where the bell
// stays outside the leg with a gap, and the bells are carried a little wider.
(function(){var base=LIFTS.kblunge.pose;LIFTS.kblunge.pose=function(t){var r=base(t);r.p.slant=20;return r;};})();
LIFTS.kbstepup=hang('stepup','Kettlebell Step-Up',62);
LIFTS.kbsldl=hang('sldl','Kettlebell Single-Leg Romanian Deadlift',0);
LIFTS.kbrow=hang('dbrow','One-Arm Kettlebell Row',0);
})();

