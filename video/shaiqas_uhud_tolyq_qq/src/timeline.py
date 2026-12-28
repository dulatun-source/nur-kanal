import json,subprocess,re
S=json.load(open('script.json'))['qq']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,2.18],[0,4.67,11.23],[0,3.6],[0,2.59],[0,1.63,5.09],[0,4.78],[0,1.61,4.99],[0,2.07,5.35],[0,2.69,5.97],[0,1.7,4.32,7.18],[0,2.23,5.23],[0,5.3],[0,3.08],[0,2.58],[0,2.27,4.75,9.87]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҮЎҲ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
