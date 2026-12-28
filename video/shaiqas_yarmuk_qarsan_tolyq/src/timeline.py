import json,subprocess,re
S=json.load(open('script.json'))['kz']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,5.3,7.3],[0,2.07,7.7],[0,4.03,6.67],[0,3.03,6.68],[0,4.45,7.25],[0,2.9,5.72],[0,2.05,8.41],[0,3.4,7.95],[0,3.28,6.7],[0,3.86,6.05],[0,1.9,6.35],[0,2.4,5.5],[0,3.5,7.18],[0,3.55,6.65],[0,3.62,9.35]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҰҮҺІ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
