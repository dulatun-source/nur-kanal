# Подгонка каракалпакского ролика под голос: python3 shaiqas_lib/qqsync.py <битва> [...]
# карта и звуки идут по казахскому времени, warp = [[время ролика, казахское время],…] по началам фраз; vo — начала строк голоса
# src/vo/faza.json: d — длительности строк, o — начала фраз внутри строки
import json,re,sys,os
V=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for c in sys.argv[1:]:
    o=f'{V}/shaiqas_{c}_tolyq_qq/src/';K=json.load(open(f'{V}/shaiqas_{c}_tolyq/src/timeline.json'));F=json.load(open(o+'vo/faza.json'));Q=json.load(open(o+'script.json'))['qq']
    t=.5;W=[[0,0]];vo=[]
    for i,l in enumerate(K['lines']):
        p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҮЎҲ«])',Q[i]);assert len(p)==len(l['c'])==len(F['o'][i]),(c,i)
        W+=[[round(t+a,3),round(l['t']+q[0],3)] for a,q in zip(F['o'][i],l['c'])];vo.append(round(t,3));l['c']=[[q[0],x] for q,x in zip(l['c'],p)];t+=F['d'][i]+(.45 if i<14 else .3)
    W+=[[round(t,3),K['end']],[round(t+6,3),round(K['end']+6,3)]];assert all(a[0]<b[0] and a[1]<b[1] for a,b in zip(W,W[1:])),c
    r=[(round((b[1]-a[1])/(b[0]-a[0]),2),a[0]) for a,b in zip(W[1:],W[2:-1])]
    json.dump(dict(lines=K['lines'],end=K['end'],total=round(t+6,2),vo=vo,warp=W),open(o+'timeline.json','w'),ensure_ascii=False,indent=1)
    print(c,'длина %.1f с, темп карты %.2f–%.2f'%(t+6,min(r)[0],max(r)[0]),'крайние',sorted(r)[:2],sorted(r)[-2:])
