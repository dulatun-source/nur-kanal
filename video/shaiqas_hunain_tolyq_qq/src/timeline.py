import json,subprocess,re
S=json.load(open('script.json'))['qq']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,5.05],[0,4.8,9.41],[0,2.75,5.97],[0,4.4],[0],[0,4.5],[0,3.12,6.8],[0,3.5],[0,4.5],[0,5.4,7.85],[0,3.25,6.55],[0,4.65],[0,4.66],[0,4.67,8.25],[0,4.5,7.7]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҮЎҲ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
