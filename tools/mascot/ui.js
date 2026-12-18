const $=q=>document.querySelector(q),A={cur:{b:6,e:4,m:1,a:1,s:0,c:0},favs:[],note:'',tab:0,lt:false};let adb=null,dirty=false,busy=false,again=false;const say=m=>{$('#st').textContent=m;};
const same=(x,y)=>FEAT.every(f=>x[f[0]]===y[f[0]]),fi=()=>A.favs.findIndex(x=>same(x,A.cur));
function hdr(){$('#pv').innerHTML=draw(A.cur);$('#pv').className='stage'+(A.lt?' lt':'');$('#lt').textContent=A.lt?'Dark':'Light';$('#lt').setAttribute('aria-pressed',A.lt);$('#kp').textContent=fi()<0?'Keep this one':'Remove from kept';
 $('#tabs').innerHTML=FEAT.map((f,j)=>'<button data-t="'+j+'" class="'+(j===A.tab?'on':'')+'" aria-pressed="'+(j===A.tab)+'">'+f[1]+'</button>').join('');}
function grid(){const k=FEAT[A.tab][0];let h='';for(let i=0;i<20;i++){const s=Object.assign({},A.cur);s[k]=i;h+='<button class="tile'+(A.cur[k]===i?' on':'')+'" data-o="'+i+'" aria-pressed="'+(A.cur[k]===i)+'" aria-label="'+FEAT[A.tab][1]+' '+(i+1)+'">'+draw(s,1)+'</button>';}$('#grid').innerHTML=h;}
function favs(){$('#fv').innerHTML=A.favs.length?A.favs.map((s,j)=>'<button class="tile'+(same(s,A.cur)?' on':'')+'" data-f="'+j+'" aria-label="Kept '+(j+1)+'">'+draw(s,1)+'</button>').join(''):'<p>Nothing kept yet. Tap Keep this one when you like what you see.</p>';}
function all(){hdr();grid();favs();}
async function keep(){if(!adb){say('Not saved yet. Still connecting.');return;}if(busy){again=true;return;}busy=true;say('Saving');try{await adb.doc('round3/builder').set({cur:A.cur,favs:A.favs,note:A.note,at:Date.now()});dirty=false;say('Saved. Say “done” in the chat when you have one you like.');}catch(e){say('That didn’t save. Tap it again.');}busy=false;if(again){again=false;keep();}}
const chg=()=>{dirty=true;all();keep();};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset;
 if(x.t!==undefined){A.tab=+x.t;hdr();grid();}else if(x.o!==undefined){A.cur[FEAT[A.tab][0]]=+x.o;chg();}else if(x.f!==undefined){A.cur=Object.assign({},A.favs[+x.f]);chg();}
 else if(b.id==='rnd'){FEAT.forEach(f=>{A.cur[f[0]]=Math.floor(Math.random()*20);});chg();}else if(b.id==='lt'){A.lt=!A.lt;hdr();}
 else if(b.id==='kp'){const i=fi();if(i<0){A.favs.push(Object.assign({},A.cur));if(A.favs.length>12)A.favs.shift();}else A.favs.splice(i,1);chg();}});
document.addEventListener('change',e=>{if(e.target.id==='nt'){const v=e.target.value.trim();if(v!==A.note){A.note=v;dirty=true;keep();}}});
all();(async()=>{try{adb=window.claude?await claude.use('db'):null;}catch(e){}if(!adb){say('Picks can’t be saved in this view.');return;}if(dirty){keep();return;}
 try{const d=await adb.doc('round3/builder').get(),x=d&&d.exists!==false&&d.data?d.data():null;if(x&&x.cur&&!dirty){FEAT.forEach(f=>{const v=x.cur[f[0]];if(v>=0&&v<20)A.cur[f[0]]=v;});A.favs=Array.isArray(x.favs)?x.favs.filter(s=>FEAT.every(f=>s[f[0]]>=0&&s[f[0]]<20)):[];A.note=x.note||'';$('#nt').value=A.note;all();}}catch(e){}})();
