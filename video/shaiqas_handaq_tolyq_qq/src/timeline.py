import json,subprocess,re
S=json.load(open('script.json'))['qq']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,2.32,6.58],[0,2.12,5.0],[0,5.6,7.88],[0,4.35,8.85],[0,2.4,5.69],[0,3.54,7.0],[0,5.14],[0,5.65],[0,4.45,8.41],[0,2.03,6.83],[0,2.28],[0,4.1,7.45],[0,2.53,5.12],[0,2.27,4.59],[0,2.32,9.1]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҮЎҲ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
