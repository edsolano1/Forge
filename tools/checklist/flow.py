import json,os,html,shutil
from PIL import Image
RJ=json.load(open('res.json'));shots=RJ['shots']
NAMES={'A':'1. First run, home, week and month','B':'2. The workout screen, rest timer and tips','C':'3. Popups inside a day and a workout','D':'4. Building, saving and the calendar','E':'5. Finish, level up, history and settings'}
groups=[]
for x in shots:
    if groups and groups[-1]['s']==x['s'] and groups[-1]['sc']==x['sc']:groups[-1]['it'].append(x)
    else:groups.append({'s':x['s'],'sc':x['sc'],'it':[x]})
# split very long runs so strips stay a sane size
out=[]
for g in groups:
    for i in range(0,len(g['it']),12):out.append({'s':g['s'],'sc':g['sc']+(' (continued)' if i else ''),'it':g['it'][i:i+12]})
groups=out
shutil.rmtree('flowp',ignore_errors=True);os.makedirs('flowp/g')
W,H=260,533
for n,g in enumerate(groups):
    im=Image.new('RGB',(W*len(g['it']),H),(18,12,8))
    for i,x in enumerate(g['it']):
        t=Image.open('flow/s/'+x['f']);r=min(W/t.width,H/t.height);t=t.resize((round(t.width*r),round(t.height*r)),Image.LANCZOS);im.paste(t,(i*W+(W-t.width)//2,0))
    g['f']='g/%03d.jpg'%n;im.save('flowp/'+g['f'],quality=68,optimize=True)
e=html.escape
h='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Forge flow map</title><style>
:root{--bg:#120c08;--card:#1c130d;--edge:#4a3120;--ink:#f6ead8;--dim:#b89c80;--gold:#ff9a2e}*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,sans-serif}main{padding:18px 14px 60px}h1{font-size:26px;margin:6px 0}h2{font-size:21px;margin:34px 0 4px;color:var(--gold)}h3{font-size:16px;margin:22px 0 6px}p{color:var(--dim);margin:6px 0;max-width:70ch}
nav{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}nav a{color:var(--ink);background:var(--card);border:1px solid var(--edge);border-radius:999px;padding:9px 14px;text-decoration:none;font-size:14px}nav a:focus-visible,.strip:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.strip{overflow-x:auto;border:1px solid var(--edge);border-radius:14px;background:var(--card);padding:10px}.in{display:block}.in img{display:block;height:533px;max-width:none}
.cap{display:grid;grid-auto-flow:column;grid-auto-columns:260px}.cap div{padding:8px 8px 2px;font-size:13px;color:var(--dim);border-left:1px solid #2c1d13}.cap b{display:block;color:var(--gold);font-weight:600;font-size:12px;margin-bottom:3px}.cap i{font-style:normal;color:var(--ink)}
</style></head><body><main><h1>Forge flow map</h1>
<p>Every screen and every response the five checking agents reached on v5.413, in the order a person meets them. %d pictures in %d strips. Read each strip left to right: the orange line says what was tapped to get there, the white line says what the picture shows. Scroll a strip sideways to follow it.</p>
<nav aria-label="Chapters">%s</nav>
'''%(len(shots),len(groups),''.join('<a href="#c%s">%s</a>'%(k,e(v)) for k,v in NAMES.items()))
cur=None
for g in groups:
    if g['s']!=cur:cur=g['s'];h+='<h2 id="c%s">%s</h2>\n'%(cur,e(NAMES[cur]))
    h+='<h3>%s</h3><div class="strip" tabindex="0" role="group" aria-label="%s"><div class="in"><img loading="lazy" src="%s" width="%d" height="%d" alt="%s"><div class="cap">%s</div></div></div>\n'%(e(g['sc']),e(g['sc']),g['f'],W*len(g['it']),H,e('Screens in order: '+'; '.join(x['w'] for x in g['it'])),''.join('<div>%s<i>%s</i></div>'%(('<b>'+e(x['by'])+'</b>') if x['by'] else '',e(x['w'])) for x in g['it']))
h+='</main></body></html>'
open('flowp/index.html','w',encoding='utf-8').write(h)
fl=[{'as':'index.html','path':os.path.abspath('flowp/index.html')}]+[{'as':g['f'],'path':os.path.abspath('flowp/'+g['f'])} for g in groups]
json.dump(fl,open('flowfiles.json','w'))
cl=[{'as':'index.html','path':os.path.abspath('check/index.html')}]+[{'as':'s/'+f,'path':os.path.abspath('check/s/'+f)} for f in sorted(os.listdir('check/s'))]
json.dump(cl,open('checkfiles.json','w'))
print(len(groups),len(fl),len(cl))
