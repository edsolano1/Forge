const INK='#1a0b04',CR='#fff6e6',S1='#8fa3b8',S2='#6f8299',S0='#a9bacb',S3='#4f6078';
const P=(d,fill,st,w,x)=>'<path d="'+d+'" fill="'+(fill||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"':'')+' '+(x||'')+'/>';
const key=d=>P(d,0,CR,8),sh=(d,c,w)=>P(d,c,INK,w||3.2),ln=(d,w,c)=>P(d,0,c||INK,w||1.8);
const el=(x,y,a,b)=>'M'+(x-a)+' '+y+'A'+a+' '+b+' 0 1 0 '+(x+a)+' '+y+'A'+a+' '+b+' 0 1 0 '+(x-a)+' '+y+'Z';
const C=(x,y,r,f,st,w)=>P(el(x,y,r,r),f,st,w);
const mir=t=>'<g transform="translate(100 0) scale(-1 1)">'+t+'</g>',both=t=>t+mir(t),G=(c,t)=>'<g class="'+c+'">'+t+'</g>',T=(x,y,t)=>'<g transform="translate('+x+' '+y+')">'+t+'</g>';
const BOD=[[23,52,9,[[50,5]]],[23,52,9,[[57,5]]],[23,52,9,[[43,5]]],[23,52,10,[[42,14],[58,5]]],[23,52,10,[[42,5],[58,14]]],[24,53,9,[[36,20],[50,5],[64,20]]],[23,52,8,[[38,21],[50,4],[62,10]]],[25,54,7,[[34,26],[42,15],[50,6],[58,15],[66,26]]],[27,56,9,[[50,20]]],[19,54,9,[[50,2]]],
[24,54,16,[[35,10],[65,10]]],[23,53,8,[[40,24],[52,13],[63,4]]],[23,53,8,[[37,4],[48,13],[60,24]]],[25,56,9,[[50,26]]],[24,53,8,[[36,17],[45,6],[55,10],[64,19]]],[23,52,9,[[46,3],[61,17]]],[28,58,9,[[43,20],[58,13]]],[20,58,9,[[50,12]]],[25,54,6,[[33,30],[50,4],[67,30]]],[24,54,6,[[33,22],[40,10],[47,20],[54,6],[61,18],[67,26]]]];
const COL=[['#f0761c','#ffc94d'],['#e2452a','#ffb347'],['#d81f2a','#ff8a3c'],['#ff9a1f','#fff0a8'],['#f2b632','#fff3c4'],['#2f7fe0','#9fe0ff'],['#1fb5c9','#d2fbff'],['#5b5be6','#c3c8ff'],['#8a4be0','#e6c2ff'],['#d63c9a','#ffc4e4'],
['#ff6f91','#ffe0c2'],['#2fae5a','#d6ff9a'],['#8fd12a','#f6ffb0'],['#3a2a26','#ff8a1f'],['#5a1410','#ff5a2a'],['#22303f','#5fd0ff'],['#f4ead8','#ffc94d'],['#c9703a','#ffd9a0'],['#7d8ea3','#e8f1ff'],['#141014','#b46bff']];
function bodyPath(b,mode){const w=b[0],cy=b[1],d=b[2],t=b[3],L=50-w,R=50+w,B=cy+22;let p='M'+L+' '+cy+'C'+L+' '+(cy-16)+' '+(t[0][0]-7)+' '+(t[0][1]+14)+' '+t[0][0]+' '+t[0][1];
 for(let i=0;i<t.length-1;i++){const a=t[i],n=t[i+1],vx=(a[0]+n[0])/2+1,vy=Math.max(a[1],n[1])+d;p+='Q'+(a[0]+2)+' '+(vy-2)+' '+vx+' '+vy+'Q'+(n[0]-3)+' '+(vy-3)+' '+n[0]+' '+n[1];}
 const z=t[t.length-1];p+='C'+(z[0]+7)+' '+(z[1]+14)+' '+R+' '+(cy-16)+' '+R+' '+cy;
 if(mode==='tail')p+='C'+R+' '+(cy+13)+' 60 '+(B+4)+' 55 '+(B+10)+'C52 '+(B+15)+' 48 '+(B+18)+' 44 '+(B+21)+'C46 '+(B+14)+' 44 '+(B+8)+' 40 '+(B+4)+'C33 '+(B-1)+' '+L+' '+(cy+12)+' '+L+' '+cy+'Z';
 else if(mode==='point')p+='C'+R+' '+(cy+15)+' 57 '+(B+8)+' 50 '+(B+20)+'C43 '+(B+8)+' '+L+' '+(cy+15)+' '+L+' '+cy+'Z';
 else if(mode==='swirl')p+='C'+R+' '+(cy+13)+' 60 '+(B+4)+' 55 '+(B+9)+'C50 '+(B+16)+' 40 '+(B+20)+' 34 '+(B+14)+'C38 '+(B+15)+' 42 '+(B+11)+' 41 '+(B+5)+'C34 '+B+' '+L+' '+(cy+12)+' '+L+' '+cy+'Z';
 else p+='C'+R+' '+(cy+15)+' '+(50+w*.6)+' '+B+' 50 '+B+'C'+(50-w*.6)+' '+B+' '+L+' '+(cy+15)+' '+L+' '+cy+'Z';return p;}
const flip=b=>[b[0],b[1],b[2],b[3].map(t=>[100-t[0],t[1]]).reverse()];
const EYES=[['b',C(43,54,3,INK)+C(44,53,1,CR)],['b',C(43,54,4.2,INK)+C(44.4,52.6,1.4,CR)],['b',C(43,54.5,1.8,INK)],['b',P(el(43,54,2.4,4),INK)+C(43.6,52.4,.9,CR)],['b',P('M38.3 51L47 52V55.5C47 58 45 59.6 42.7 59.6C40.3 59.6 38.3 58 38.3 55.5Z',INK)+C(44.2,54.6,1.2,CR)],
['b',P('M37 49L47 52.5L46 57L38.5 55.5Z',INK)+C(43.6,54,1,CR)],['b',ln('M39 54Q43 57.5 47 54',2.2)],['b',ln('M39 56Q43 51 47 56',2.2)],['b',C(43,54,4.4,CR,INK,1.8)+C(43.8,54.4,2,INK)],['n',C(43,54,4.4,CR,INK,1.8)+C(45,54.4,2,INK)+C(57,54,4.4,CR,INK,1.8)+C(59,54.4,2,INK)],
['b',C(43,54.5,4.4,CR,INK,1.8)+C(43.8,55.6,2,INK)+P('M38.2 53.5C39 48.6 47 48.6 47.8 53.5Z',INK)],['b',P('M38 53.4L47 54.6L46.6 56.6L38.4 56.2Z',INK)],['b',P('M39.8 51H46.2V57.4H39.8Z',INK,INK,1.4)+C(44.6,52.8,.9,CR)],['b',C(43,54,4,INK)+C(44.5,52.4,1.3,CR)+C(41.6,55.8,.7,CR)],['n',ln('M39 55.5Q43 51.5 47 55.5',2.2)+C(57,54,3,INK)+C(58,53,1,CR)],
['b',C(43,55,2.6,INK)+ln('M38.5 49.5L47 51',2.2)],['b',C(43,55,2.6,INK)+ln('M38.5 51L46.5 48.8',2)],['b',P('M38.6 52.6H47.4V56H38.6Z',INK,INK,1.6)],['n',P('M34 50H66V56.5Q58 60 50 56.5Q42 60 34 56.5Z',INK,INK,1.6)+ln('M37.5 52.5H46',1.4,S0)],['n',C(50,54,6,CR,INK,2)+C(50.8,54.6,2.8,INK)+C(52,53.2,.9,CR)]];
const SM='M46 63.5Q50.5 66 54.5 63',SL='M45 62Q50 67 55 62';
const MOU=['',ln(SM),ln(SL),ln('M46 64H54'),ln('M46 65Q50 62.5 54 65'),P('M45 62H55Q55 68.5 50 68.5Q45 68.5 45 62Z',INK,INK,1.4),C(50,64,2,INK),P('M44 62H56Q55 67.5 50 67.5Q45 67.5 44 62Z',CR,INK,1.6)+ln('M45 64.3H55',1),P('M45 62H55V66.5H45Z',CR,INK,1.6)+ln('M48.3 62V66.5M51.7 62V66.5',1),ln('M47 64.5Q52 65.5 55 61.5'),
ln(SM)+P('M52 64.6L53.5 67.5L54.3 63.8Z',CR,INK,.8),ln(SL)+P('M48.5 65H52.5V67.5Q50.5 69.5 48.5 67.5Z','#e8607a',INK,1),ln('M45 64Q47.5 62 50 64T55 64'),ln('M48 64H52'),ln('M45 63Q47.5 66 50 63Q52.5 66 55 63'),P(el(50,64.5,2.6,3.6),INK),C(52.5,64,1.6,0,INK,1.5),ln('M45 63L47.5 65L50 63L52.5 65L55 63'),ln('M43 64H57'),ln('M46 62.5L50 66L54 62.5')];
const ARM='M35 50C30 49 26 50 23 52C22 49 20 46 17 44C18 48 17 51 15 54C12 53 10 51 7 49C8 53 6 57 5 62C4 68 8 73 13 73C18 73 22 70 23 65C27 63 31 61 35 58Z',AIN='M9 63C9 59 11 57 13 55C14 58 18 59 18 64C18 68 16 70 13 70C10 70 9 67 9 63Z',AD='M34 60Q24 61 20 70',HIP='M34 58Q19 61 29 70',
FIST='M12 44C14 49 21 52 22 60C23 67 18 72 12 72C6 72 1 67 2 60C3 55 6 54 7 49C9 51 11 48 12 44Z',FIN='M12 68C8 68 6 65 6 61C6 58 9 57 11 53C13 57 18 58 18 62C18 66 15 68 12 68Z',NUB='M36 52C30 50 26 52 23 47C24 54 22 58 26 61C30 63 34 60 36 58Z',WING='M36 50C28 48 22 44 16 38C18 46 14 48 10 46C12 54 16 58 22 58C20 62 24 66 30 64C33 63 35 60 36 58Z';
function piece(o,col){const t=o.t;
 if(t==='f')return{k:key(ARM),a:sh(ARM,col[0])+P(AIN,col[1])+(o.br?sh('M19.5 51.5L24.5 52L24 66.5L19 68Z',S1,2.4):''),sx:35,sy:54,dx:17,dy:3};
 if(t==='n'||t==='h'){const d=t==='n'?AD:HIP,fx=t==='n'?20:30;return{k:(o.ham?P('M20 84L20 54',0,CR,10)+key('M11 46H29V57H11Z'):'')+P(d,0,CR,12.6)+C(fx,71,5.6,CR,CR,7),
  a:(o.ham?P('M20 84L20 54',0,INK,5.4)+P('M20 84L20 54',0,'#9a6a3c',2.4)+sh('M11 46H29V57H11Z',S1,2.6):'')+P(d,0,INK,8.4)+P(d,0,o.st?S1:col[0],4.8)+C(fx,71,5.6,o.st?S0:col[1],INK,3)+ln('M'+(fx-3)+' 70.5Q'+fx+' 68.6 '+(fx+3)+' 70.5',1.5),sx:34,sy:60,dx:20,dy:-2};}
 if(t==='o')return{k:(o.db?P('M-2 61H26',0,CR,10)+key('M-8 52H-1V70H-8Z')+key('M25 52H32V70H25Z'):'')+key(FIST),a:(o.db?P('M-2 61H26',0,INK,5.6)+P('M-2 61H26',0,S0,2.4)+sh('M-8 52H-1V70H-8Z',S3,2.6)+sh('M25 52H32V70H25Z',S3,2.6):'')+sh(FIST,col[0])+P(FIN,col[1]),sx:12,sy:59,dx:24,dy:0};
 if(t==='u')return{k:key(NUB),a:sh(NUB,col[0]),sx:36,sy:55,dx:17,dy:2};
 return{k:key(WING),a:sh(WING,col[0])+P('M31 58C26 58 22 55 19 49C24 53 28 52 33 53Z',col[1]),sx:36,sy:54,dx:17,dy:2};}
function side(o,w,dy,col,cls){if(!o)return{k:'',a:''};const p=piece(o,col),tr='translate('+(p.dx-w)+' '+(dy+p.dy+(o.oy||0))+') rotate('+(o.r||0)+' '+p.sx+' '+p.sy+')'+(o.sc?' translate('+p.sx+' '+p.sy+') scale('+o.sc+') translate('+-p.sx+' '+-p.sy+')':''),W=x=>'<g transform="'+tr+'">'+G(cls,x)+'</g>';return{k:W(p.k),a:W(p.a)};}
const f={t:'f'},n={t:'n'},o={t:'o'};
const ARMS=[[null],[f],[{t:'f',r:35}],[{t:'f',r:62}],[f,{t:'f',r:62}],[{t:'f',br:1}],[{t:'f',sc:1.25}],[o],[{t:'o',oy:-24}],[{t:'o',sc:1.35}],
[o,{t:'o',oy:-26}],[o,{t:'o',db:1,oy:-6}],[n],[{t:'n',r:100}],[n,{t:'n',r:100}],[{t:'n',st:1}],[{t:'h'}],[n,{t:'n',r:75,ham:1}],[{t:'u'}],[{t:'w'}]];
// base: mode, back and front lists of [path, fill, stroke width]; drawn for a body whose bottom sits at y 74
const BRN='#8a5a32',COAL='#2a1a14',q=(x,y,w,h)=>'M'+x+' '+y+'H'+(x+w)+'V'+(y+h)+'H'+x+'Z';
const BASE=[{mode:'tail'},{mode:'tailR'},{mode:'point'},{mode:'swirl'},{mode:'round',raw:P(el(50,99,15,2.4),INK,0,0,'opacity=".28"')},{mode:'round',legs:[0,0]},{mode:'round',legs:[S3,S1]},
{mode:'round',front:[['M30 75H70L66 93H34Z',S2],['M26 70H74V77H26Z',S1]]},{mode:'round',back:[['M24 73H78C76 77 70 80 62 81C60 83 59 85 59 87H66L69 96H31L34 87H41C41 85 40 83 38 81C30 80 26 77 24 73Z',S2]]},
{mode:'round',front:[['M28 80L37 72L46 78L44 90H31Z',COAL],['M56 79L65 73L73 80L69 90H58Z',COAL],['M42 82L52 75L61 81L59 92H45Z',COAL]],raw2:ln('M34 81L38 85M62 82L66 86M50 83L53 87',1.6,'#ff8a1f')},
{mode:'round',front:[['M24 80L70 92L72 85L27 73Z',BRN],['M76 80L30 92L28 85L73 73Z','#a06c3e']]},{mode:'round',back:[[el(50,83,27,8),S3],[el(50,82,9,2.6),S0,2]]},
{mode:'round',front:[['M28 72H72Q70 85 50 85Q30 85 28 72Z',S2],[q(47,85,6,8),S3],[q(37,92,26,5),S1]]},{mode:'round',front:[['M35 71H65L60 81H40Z','#e0a03c'],['M44 81H56L53 102H47Z',BRN]]},{mode:'round',front:[['M36 72H64V101H36Z','#f1e3c4'],['M36 72H64V77Q58 80 55 76Q50 82 45 77Q40 80 36 77Z','#fffaf0',2]]},
{mode:'round',back:[['M20 82C20 76 36 73 50 73C64 73 80 76 80 82C80 89 64 91 50 91C36 91 20 89 20 82Z','#e2452a'],[el(40,84,7,2),'#ffb347',0],[el(62,81,5,1.6),'#ffb347',0]]},{mode:'round',front:[[q(31,77,38,20),'#7d7068'],[q(26,71,48,7),'#9a8d84']]},
{mode:'round',back:[['M24 85H76','',0,1],[q(17,75,10,20),S3],[q(73,75,10,20),S3]]},{mode:'point',raw:P('M40 99L42 103L40 107L38 103Z','#ffc94d',INK,1.2)+P('M58 97L60 101L58 105L56 101Z','#f0761c',INK,1.2)+P('M50 104L51.5 107L50 110L48.5 107Z','#ffc94d',INK,1.2)},{mode:'round',back:[[el(36,80,9,8),'#cfc6bd'],[el(64,80,9,8),'#cfc6bd'],[el(50,85,11,9),'#e4ddd5']]}];
function lst(a){let k='',art='';(a||[]).forEach(i=>{if(i[3]){k+=P(i[0],0,CR,12);art+=P(i[0],0,INK,7)+P(i[0],0,S0,3.2);}else{if(i[2]!==0)k+=key(i[0]);art+=i[2]===0?P(i[0],i[1]):sh(i[0],i[1],i[2]);}});return{k,a:art};}
function draw(S,still){const b=BOD[S.b],w=b[0],dy=b[1]-52,col=COL[S.c],bs=BASE[S.s],ar=ARMS[S.a],fl=bs.mode==='tailR',bb=fl?flip(b):b,bp=bodyPath(bb,fl?'tail':bs.mode),inn=bodyPath(bb,'round'),B=74+dy,wr=fl?mir:x=>x;
 const bk=lst(bs.back),fr=lst(bs.front);let lk='',la='';
 if(bs.legs){const c1=bs.legs[0]||col[0],c2=bs.legs[1]||col[0],d='M44 66L43 88',ft='M36 92Q36 85 43 85H46Q48 85 48 92Z';lk=both(P(d,0,CR,13)+P(ft,0,CR,7));la=both(P(d,0,INK,8.6)+P(d,0,c1,5)+sh(ft,c2,3));}
 const A=side(ar[0],w,dy,col,'aL'),R=side(ar.length>1?ar[1]:ar[0],w,dy,col,'aR'),e=EYES[S.e];
 return '<svg class="m'+(still?' still':'')+'" viewBox="-16 -8 132 124" aria-hidden="true"><g filter="url(#mSh)"><g class="all">'+T(0,dy,bk.k+fr.k+lk)+A.k+mir(R.k)+wr(G('fb',key(bp)))+T(0,dy,(bs.raw||'')+bk.a+la)
  +wr(G('fb',P(bp,col[0])+P(bp,0,INK,3.4)+'<g transform="translate(50 '+(B-3)+') scale(.72) translate(-50 '+-B+')">'+G('fl2',P(inn,col[1]))+'</g>'))+T(0,dy,G('ey',e[0]==='b'?both(e[1]):e[1])+MOU[S.m]+fr.a+(bs.raw2||''))+A.a+mir(R.a)+'</g></g></svg>';}
const FEAT=[['b','Shape'],['e','Eyes'],['m','Mouth'],['a','Arms'],['s','Base'],['c','Color']];
if(typeof module!=='undefined')module.exports={draw,FEAT};
