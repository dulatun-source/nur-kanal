import json,subprocess,re
S=json.load(open('script.json'))['qq']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,3.7,6.8],[0,5.3,9.4],[0,4.98,7.5],[0,4.7,11.6],[0,6.57],[0,5.0],[0,2.15,4.85,7.35],[0,5.63],[0,4.42,7.05],[0,3.3,6.7],[0,2.5,7.05],[0,3.5],[0,4.0,7.15],[0,3.75,6.03],[0]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҮЎҲ])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
