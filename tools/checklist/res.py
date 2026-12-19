import json,os,hashlib,re
from PIL import Image
R='/home/user/forge/checklist/'
res={};shots=[];extras=[]
for s in 'ABCDE':
    d=json.load(open(R+'results-%s.json'%s,encoding='utf-8'))
    for l in d['lines']:
        sh=l.get('shot') or ''
        sh=os.path.basename(sh) if sh else ''
        res[hashlib.md5(l['line'].strip().encode()).hexdigest()[:6]]={'st':l['status'],'n':l.get('note',''),'sh':(s+'-'+sh) if sh and os.path.exists(R+'shots/%s/%s'%(s,sh)) else ''}
    for x in d.get('shots',[]):
        f=os.path.basename(x['file'])
        if os.path.exists(R+'shots/%s/%s'%(s,f)):shots.append({'s':s,'f':s+'-'+f,'sc':x.get('screen',''),'w':x.get('shows',''),'by':x.get('by',''),'fr':(s+'-'+os.path.basename(x['from'])) if x.get('from') else ''})
    for x in d.get('extras',[]):extras.append({'s':s,'sc':x.get('screen',''),'w':x.get('what',''),'sh':(s+'-'+os.path.basename(x['shot'])) if x.get('shot') else ''})
json.dump({'res':res,'shots':shots,'extras':extras},open('res.json','w'))
os.makedirs('flow/s',exist_ok=True);n=0
for s in 'ABCDE':
    for f in sorted(os.listdir(R+'shots/'+s)):
        o='flow/s/%s-%s'%(s,f)
        if not os.path.exists(o):
            im=Image.open(R+'shots/%s/%s'%(s,f)).convert('RGB');im=im.resize((390,round(im.height*390/im.width)),Image.LANCZOS);im.save(o,quality=62,optimize=True)
        n+=1
print(len(res),len(shots),len(extras),n)
