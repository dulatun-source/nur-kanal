import json,subprocess,re
S=json.load(open('script.json'))['qq']
D=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/0{i}.mp3'])) for i in range(15)]
# начала фраз внутри строки (сек), по расшифровке слов
O=[[0,5.78],[0,4.42,10.34],[0,1.55],[0,2.88],[0,2.79,8.27],[0,3.16],[0,1.40],[0,1.75,5.4,8.36],[0,3.18],[0,8.21],[0,3.92,7.22],[0,3.14],[0,6.33],[0,4.09,7.61],[0,2.27,8.85]]
C=[]
for i,s in enumerate(S):
    p=re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҮЎҲ«])',s); assert len(p)==len(O[i]),(i,p); C.append(list(zip(O[i],p)))
t=.5;L=[]
for i,d in enumerate(D): L.append(dict(t=round(t,3),d=d,c=C[i])); t+=d+(.45 if i<14 else .3)
json.dump(dict(lines=L,end=round(t,3),total=round(t+6,2)),open('timeline.json','w'),ensure_ascii=False,indent=1); print([l['t'] for l in L],t,t+6)
