import re,json,hashlib,html,os
STAGES=[('1-main','Stage 1','First run, home and the workout screen'),('2-workout','Stage 2','Popups inside a day and a workout'),('3-builder','Stage 3','Building, saving and the calendar'),('4-finish','Stage 4','Finish, level up, history and settings')]
RJ=json.load(open('res.json'));RES=RJ['res']
data=[]
for f,tag,title in STAGES:
    p='inv/'+f+'.md'
    if not os.path.exists(p) or not os.path.getsize(p):continue
    scr=[];cur=None
    for l in open(p,encoding='utf-8'):
        l=l.strip()
        m=re.match(r'^##+\s+(.*)$',l)
        if m:
            name=m.group(1);mid=re.search(r'\(([^()]*)\)\s*$',name)
            name=re.sub(r'\s*\([^()]*\)\s*$','',name).strip() if mid and re.search(r'[a-z][A-Z]|Ovl|^#?[a-z]+$|id ',mid.group(1)) else name
            cur={'n':name,'how':'','it':[]};scr.append(cur);continue
        if cur is None:continue
        if l.lower().startswith('how to get there:'):cur['how']=l.split(':',1)[1].strip();continue
        if l.startswith('- '):
            t=l[2:].strip()
            if t.lower().startswith('(covered above'):continue
            cur['it'].append(t)
    scr=[s for s in scr if s['it']]
    for s in scr:
        s['k']=hashlib.md5((f+s['n']).encode()).hexdigest()[:8]
        s['it']=[[hashlib.md5(t.encode()).hexdigest()[:6],t]+(lambda r:[r.get('st',''),r.get('n',''),r.get('sh','')])(RES.get(hashlib.md5(t.encode()).hexdigest()[:6],{})) for t in s['it']]
        s['old']=all('may be retired' in t[1] for t in s['it'])
    data.append({'tag':tag,'t':title,'s':scr})
n=sum(len(s['it']) for d in data for s in d['s']);ns=sum(len(d['s']) for d in data)
print('stages',len(data),'screens',ns,'items',n)
page=open('checkshell.html',encoding='utf-8').read().replace('/*DATA*/',json.dumps(data,ensure_ascii=False).replace('</','<\\/')).replace('/*EXTRAS*/',json.dumps(RJ['extras'],ensure_ascii=False).replace('</','<\\/')).replace('NITEMS',str(n)).replace('NSCREENS',str(ns))
os.makedirs('check',exist_ok=True);open('check/index.html','w',encoding='utf-8').write(page)

os.makedirs('check/s',exist_ok=True);need=set(i[4] for d in data for s in d['s'] for i in s['it'] if i[4] and i[2]!='pass')|set(x['sh'] for x in RJ['extras'] if x['sh'])
import shutil
for f in os.listdir('check/s'):
    if f not in need:os.remove('check/s/'+f)
for f in need:
    if os.path.exists('flow/s/'+f):shutil.copy('flow/s/'+f,'check/s/'+f)
print('shots for checklist',len(os.listdir('check/s')))
