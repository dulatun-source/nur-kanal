import json,subprocess,re
S=json.load(open('script.json'))['kz']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,4.7,6.6],[0,4.12,6.74],[0,2.98,8.36],[0,2.55,5.37],[0,4.55,7.22],[0,4.3,6.17],[0,3.24,7.64],[0,3.98,6.5],[0,3.15,7.38],[0,2.3,6.05],[0,2.58,6.77],[0,2.68,5.53],[0,3.94,8.02],[0,3.62,7.23],[0,5.72,8.02]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҰҮҺІ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
