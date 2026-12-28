import json,subprocess,re
S=json.load(open('script.json'))['kz']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,4.5,7.43],[0,3.94,6.6],[0,2.49,8.65],[0,4.16,7.5],[0,3.0,5.25],[0,2.72,7.35],[0,3.54,5.5],[0,3.08,4.95],[0,2.73,7.53],[0,3.94,7.3],[0,4.4,6.87],[0,3.72,6.86],[0,3.02,5.9],[0,3.74,6.72],[0,3.61,6.7]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҰҮҺІ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
