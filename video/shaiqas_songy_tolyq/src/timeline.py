import json,subprocess,re
S=json.load(open('script.json'))['kz']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,3.64,5.86],[0,2.17,4.69],[0,2.43,4.65],[0,5.06,7.72],[0,2.85,5.45],[0,2.93,5.21],[0,2.14,6.24],[0,2.77,5.5],[0,2.35,8.2],[0,2.3,5.62],[0,4.56,7.0],[0,2.05,4.73],[0,2.54,8.5],[0,3.41,7.93],[0,3.87,8.11]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҰҮҺІ«0-9])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
