# Долина Хунайн: рельеф короткой версии, земля приглушена, валуны и шатры остаются светлыми.
import re
src=open('../../shaiqas_mekke_tolyq/src/terrain.py').read().split("build('../../shaiqas_mekke/")[0]; exec(src)
build('../../shaiqas_hunain/src/terrain.py','terrain.jpg',1.14)
# Обзорная карта: Мекка слева внизу, долина Хунайн, Автас вверху, Таиф справа (расстояния условные)
V2="""V=[(170,1170),(330,1090),(480,990),(590,850),(650,690),(740,520)]
rd=np.minimum(seg(V),seg([(740,520),(860,640),(900,820),(900,1120)])); rd=np.minimum(rd,seg([(740,520),(900,420),(1200,330)]))
hw=np.interp(Y,[430,640,800,1000,1200],[52,40,44,62,70])
"""
HOUSES="""for cx0,cy0,nn in((150,1185,46),(905,1125,34)):
    P=sorted([(cx0+bq.normal(0,44),cy0+bq.normal(0,30)) for _ in range(nn)],key=lambda p:p[1])
    for tx,ty in P:
        w=bq.uniform(8,12);c=bq.uniform(.85,1.1);x2,y2=tx*2,ty*2;C=lambda t:tuple(int(v*c) for v in t)+(255,)
        d1.rectangle([x2-w,y2,x2+w*2.6,y2+w*1.7],fill=150);d2.rectangle([x2-w*1.5,y2-w,x2+w*1.5,y2+w*.3],fill=C((226,186,128)));d2.rectangle([x2-w*1.5,y2+w*.3,x2+w*1.5,y2+w*1.4],fill=C((150,112,72)))
for _ in range(0):"""
t=open('../../shaiqas_hunain/src/terrain.py').read(); a=t.index('V=[(');b=t.index('camp=el('); t=t[:a]+V2+t[b:]
t=t.replace('camp=el(215,1245,250,112); aw=el(790,388,235,92)','camp=np.minimum(el(165,1180,165,105),el(905,1120,135,95)); aw=el(760,500,150,85)').replace('for _ in range(1500):','for _ in range(0):').replace('for _ in range(26):',HOUSES)
import tempfile; f=tempfile.NamedTemporaryFile('w',suffix='.py'); f.write(t); f.flush(); build(f.name,'region.jpg',1.14)
