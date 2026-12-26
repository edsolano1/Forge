// Every week the setup can build, and every day "Forge it for me" can build, held against what a week has to do.
//
// Open the app with ?demo=week in a browser on a computer, then paste this file in the console (or run it through
// a script). It returns {weeks, days, marks, list}. marks should be 0. It refuses to run on a page that is not a
// demo, because it empties the week over and over. Nothing is saved.
//
// weeksAudit({pace:1.12, kg:1}) runs it for somebody whose own workouts go faster or slower than the usual 1.2, or
// who lifts in kilograms. Slower than 1.3 there is less in a day, so marks about small muscles are expected there.
function weeksAudit(o){
  o=o||{};
  if(!/[?&]demo=/.test(location.search))throw new Error('Only on a demo page: add ?demo=week to the address.');
  var P={},n1=0,n2=0,pace=o.pace||1.2;
  ['renderHome','wkLand','saveDB','sfxIgnite','forgeFilm','ask','persistNow'].forEach(function(f){window[f]=function(){};});
  if(o.pace)window.estRatio=function(){return o.pace;};
  if(o.kg)DB.unit='kg';
  var blank=function(){DB.custom={};DB.extra=[];DB.logs=[];DB.active={};DB.calx={};delete DB.two;DB.days={sun:[],mon:[],tue:[],wed:[],thu:[],fri:[],sat:[]};};
  var LV={beg:[0,0,0],int:[1,1,1],adv:[2,2,2]},BACK=[2,2,0];   // somebody back after a break is a beginner who may pick four or five days
  var NEXT={sun:'mon',mon:'tue',tue:'wed',wed:'thu',thu:'fri',fri:'sat',sat:'sun'};
  var hit=function(k,x,why){(P[k]=P[k]||[]).push(x+(why?' = '+why:''));};
  var look=function(id){
    var w=W[id],work={},main={},rows=[];
    w.sections.forEach(function(s){s.rows.forEach(function(r){rows.push({id:r[0],sets:r[1].sets.split('\n').length,line:r[1].sets.split('\n')[0],g:grpOf(r[0])});});});
    rows.forEach(function(r){var m=FA_SEC[r.g];if(m){main[m]=(main[m]||0)+r.sets;faWork(work,r.id,m,r.sets);}});
    return {name:w.name,walk:w.kind==='cardio',rows:rows,min:estMins(estSecs(id,0,pace)),main:main,work:work};
  };
  var day=function(x,w){
    if(w.min>x.len)hit('over the time he gave',x.tag,w.name+' '+w.min);
    if(w.min<x.len*0.75)hit('well under the time he gave',x.tag,w.name+' '+w.min);
    if(w.rows.length<3)hit('under three lifts',x.tag,w.name);
    if(w.rows.length>9)hit('more than nine lifts',x.tag,w.name);
    if(w.rows.some(function(r,i){return w.rows.some(function(q,j){return j<i&&(EZ_SAME[q.id]||q.id)===(EZ_SAME[r.id]||r.id);});}))hit('same lift twice in a workout',x.tag,w.name);
    if(w.rows.some(function(r){return /^0x/.test(r.line)&&!EZ_BWR[r.id];}))hit('a lift with no weight',x.tag,w.name);
    Object.keys(w.main).forEach(function(m){if(w.main[m]>12)hit('over 12 sets for one muscle in a workout',x.tag,w.name+' '+m);});
  };
  var week=function(x,days,vault){
    var all=[];DAYS.forEach(function(d){(days[d.k]||[]).forEach(function(id){all.push([d.k,look(id)]);});});
    var lift=all.filter(function(a){return !a[1].walk;}),walks=all.length-lift.length,rows=[],main={},work={},on={},bare=x.kit==='none',N=lift.length;
    lift.forEach(function(a){day(x,a[1]);a[1].rows.forEach(function(r){rows.push(r);});
      Object.keys(a[1].main).forEach(function(m){main[m]=(main[m]||0)+a[1].main[m];});
      Object.keys(a[1].work).forEach(function(m){work[m]=(work[m]||0)+a[1].work[m];if(a[1].work[m]>=.75)(on[m]=on[m]||{})[a[0]]=1;});});
    var has=function(re){return rows.some(function(r){return re.test(r.g);});},n=function(re){return rows.reduce(function(t,r){return t+(re.test(r.g)?r.sets:0);},0);},
        two=function(m,k){return Object.keys(on[m]||{}).concat(Object.keys(on[k]||{})).filter(function(d,i,l){return l.indexOf(d)===i;}).length>1;};
    [['squat',/^quad$/],['hips',/^(hamstring|glute)$/],['push',/^(chest-press|delt-press)$/],['pull',/^back-/],['middle',/^core$/],['chest',/^chest/]].forEach(function(t){if(!has(t[1]))hit('no '+t[0]+' all week',x.tag);});
    // two heavy days, and two workouts that take turns, have the squat or the bench once: the other one stands in for it
    if(N>1)['chest','back','delt','quad'].forEach(function(m){if(!two(m)&&!(x.goal==='strong'&&(N===2||x.weeks===2)&&(m==='chest'||m==='quad'))&&!(bare&&m==='delt'))hit(m+' on one day only',x.tag);});
    if(N>1&&!two('hamstring','glute'))hit('hips on one day only',x.tag);
    var chest=n(/^chest/),back=n(/^back-/);
    if(chest>back*1.25)hit('more chest than back',x.tag,chest+' to '+back);
    if(n(/^(back-|delt-rear)/)>n(/^(chest|delt-press)/)*2)hit('far more pull than push',x.tag);
    var least=N<2?2:x.weeks===2&&x.goal==='strong'&&x.len===30?3:N===2&&x.len===30&&x.goal==='strong'?3:4;
    ['chest','back','quad'].forEach(function(m){if((work[m]||0)<least)hit(m+' under '+least+' sets a week',x.tag,(work[m]||0).toFixed(1));});
    if(Math.max(work.hamstring||0,work.glute||0,((work.hamstring||0)+(work.glute||0))/1.5)<least)hit('hips under '+least+' sets a week',x.tag);
    if(x.goal==='muscle'&&x.lv!=='beg'&&!bare&&((x.days>3&&x.len>30)||(x.days===3&&x.len===60)))['chest','back','quad'].forEach(function(m){if((work[m]||0)<8.5)hit('build muscle: '+m+' under 9 sets a week',x.tag,(work[m]||0).toFixed(1));});
    Object.keys(main).forEach(function(m){if(main[m]>22)hit(m+' over 22 sets a week',x.tag);});
    if(x.goal!=='strong'&&N>1&&x.len===60){(bare?['calf']:['calf','biceps','triceps']).forEach(function(m){if(!main[m])hit('an hour and no '+m,x.tag);});if(!bare&&!has(/^delt-rear$/))hit('an hour and no rear shoulder',x.tag);}
    if(x.goal==='muscle'&&N>2&&x.weeks<2&&x.len===45)(bare?['calf']:['biceps','triceps','calf']).forEach(function(m){if(!main[m])hit('build muscle, three days, no '+m,x.tag);});
    // nothing else works them, so they get a turn in any week longer than an hour, and in one day of an hour (v5.470)
    if(x.goal!=='health'&&(x.days*x.len>60||x.len===60)){if(!main.calf)hit('over an hour and no calf',x.tag);if((work.hamstring||0)<1)hit('over an hour and nothing for the hamstrings',x.tag);}
    if(x.len>30&&!bare&&!(x.goal==='strong'&&N===1&&x.len===60)&&!has(/^delt-(side|press)$/))hit('no shoulder lift all week',x.tag);
    // an hour or less in all (v5.472): two sets of every lift, a third only to fill the time, and so five lifts or more
    if(x.days*x.len<=60&&x.len<60)lift.forEach(function(a){
      if(a[1].rows.some(function(r){return r.sets<2||r.sets>3;}))hit('short week, not two or three sets',x.tag,a[1].name);
      if(a[1].rows.length<5)hit('short week, under five lifts',x.tag,a[1].name);
    });
    if(DB.extra.length)hit('something left in the Vault',x.tag);
    if((x.goal==='health')!==(walks>0))hit('walks where they do not belong, or none where they do',x.tag,String(walks));
    if(x.weeks<2){var sg=lift.map(function(a){return a[1].rows.map(function(r){return r.id;}).sort().join();});sg.forEach(function(s,i){if(sg.indexOf(s)<i)hit('two days with the same lifts',x.tag,lift[i][1].name);});}
    lift.forEach(function(a){lift.forEach(function(b){if(NEXT[a[0]]!==b[0])return;
      if(x.goal==='health')hit('Get healthier lifts two days in a row',x.tag);
      if(!/^Full/.test(a[1].name))['chest','back','quad','hamstring','delt'].forEach(function(m){if((a[1].main[m]||0)>4&&(b[1].main[m]||0)>4)hit('same muscle hard two days in a row',x.tag,m);});});});
    return JSON.stringify(lift.map(function(a){return a[1].rows.map(function(r){return r.id+r.sets+r.line;});}));
  };
  var by={};
  ['strong','muscle','health'].forEach(function(goal){['gym','home','dbb','dbo','none'].forEach(function(kit){['beg','int','adv'].forEach(function(lv){[1,2,3,4,5].forEach(function(days){
    [30,45,60].forEach(function(len){(lv==='beg'?[1]:[1,2]).forEach(function(weeks){
      blank();var q=lv==='beg'&&days>3?BACK:LV[lv];
      EZ={step:0,xp1:q[0],xp2:q[1],xp3:q[2],days:days,weeks:weeks,len:len,kit:kit,goal:goal,into:'days',done:false};ezForge();
      var x={goal:goal,kit:kit,len:len,lv:lv,days:days,weeks:weeks,tag:[goal,kit,len,lv,days+'d',weeks===2?'two weeks':''].join(' ')},g=week(x,DB.days);n1++;
      if(weeks===2&&DB.two)week(x,DB.two.other);
      if(weeks===1){var k=[goal,kit,lv,days].join();if(by[k]===g)hit('more time builds the same week',x.tag);by[k]=g;}
    });});});});});});
  var MY={push:/^(chest|delt|triceps)/,pull:/^(back|biceps|delt-rear)/,legs:/^(quad|hamstring|glute|calf)/,full:/./},
      NEED={push:['chest','delt','triceps'],pull:['back','biceps'],legs:['quad','hamstring','calf'],full:['chest','back','quad']};
  ['strong','muscle','health'].forEach(function(goal){['gym','db','none'].forEach(function(kit){[30,45,60].forEach(function(len){['beg','int','adv'].forEach(function(lv){Object.keys(MY).forEach(function(f){
    blank();DB.ez={level:lv,goal:goal,len:len,kit:'gym',at:1};forgeDay('mon',kit,f,true);n2++;
    var x={len:len,tag:['one day',f,goal,kit,len,lv].join(' ')},id=DB.days.mon[0];if(!id)return hit('nothing built',x.tag);
    var w=look(id);day(x,w);if(kit==='none')return;
    if(w.rows.some(function(r){return !MY[f].test(r.g)&&r.g!=='core';}))hit('a lift that is not of that day',x.tag);
    NEED[f].forEach(function(m){if(!w.main[m]&&!(m==='hamstring'&&w.main.glute))hit('no '+m+' on a '+f+' day',x.tag);});
  });});});});});
  EZ={};
  return {weeks:n1,days:n2,marks:Object.keys(P).reduce(function(t,k){return t+P[k].length;},0),list:Object.keys(P).map(function(k){return k+': '+P[k].length+', '+P[k][0];})};
}
weeksAudit();
