import json,subprocess,re
S=json.load(open('script.json'))['kz']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,3.26,6.8],[0,2.16,4.45],[0,5.37,7.49],[0,2.44,4.86],[0,2.77,7.93],[0,4.1,11.14],[0,5.12,8.98],[0,3.3,6.39],[0,3.25,8.2],[0,3.2,6.05],[0,3.44,6.16],[0,3.45,7.26],[0,3.84,6.74],[0,2.13,5.17],[0,3.86,7.2]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҰҮҺІ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
