# Ров, полная версия: грунт короткого ролика приглушён (tone.py), дома Медины нарисованы заново, на юге — крепости бану курайза и крепость женщин (упрощённо)
# region.jpg — та же карта Хиджаза (см. region.py), добавлен оазис Хайбар
import numpy as np,subprocess
from PIL import Image,ImageDraw
def pen(im,q):
    d=ImageDraw.Draw(im,'RGBA')
    def palms(x,y,n,sx,sy,k=1):
        for _ in range(n):
            a,b=q.normal(x,sx),q.normal(y,sy); d.ellipse([a-6*k,b-2*k,a+15*k,b+10*k],fill=(16,10,4,120)); c=q.uniform(.75,1.2)
            for t in np.linspace(0,6.28,10)[:-1]: d.line([(a,b),(a+np.cos(t)*13*k,b+np.sin(t)*11*k)],fill=(int(36*c),int(82*c),int(34*c),255),width=3 if k>.7 else 2)
    def house(a,b,w,l,z,c=1):
        C=lambda t:tuple(int(v*c) for v in t)+(255,)
        d.polygon([(a+w,b-l),(a+w+z,b-l+z*.8),(a+w+z,b+l+z),(a+w,b+l+z)],fill=(20,12,6,130)); d.rectangle([a-w,b+l-1,a+w,b+l+z],fill=C((122,94,66))); d.rectangle([a-w,b-l,a+w,b+l],fill=C((214,182,136)),outline=C((150,118,82))); d.rectangle([a-2,b+l+z*.35,a+2,b+l+z],fill=(44,30,20,255))
    def fort(x,y,w,l):   # крепость: стены с башнями по углам
        d.rectangle([x-w+12,y-l+12,x+w+16,y+l+24],fill=(20,12,6,130)); d.rectangle([x-w,y-l,x+w,y+l+13],fill=(112,84,58,255)); d.rectangle([x-w,y-l,x+w,y+l],fill=(196,162,116,255),outline=(140,108,74,255),width=3); d.rectangle([x-w+10,y-l+10,x+w-10,y+l-6],fill=(120,92,62,255))
        house(x-w*.25,y-l*.1,w*.26,l*.3,8); house(x+w*.36,y+l*.12,w*.2,l*.26,7,.92); d.rectangle([x-6,y+l-2,x+6,y+l+13],fill=(44,30,20,255))
        for a in(-1,1):
            for b in(-1,1): X,Y=x+a*w,y+b*l; d.rectangle([X-9,Y+7,X+9,Y+19],fill=(112,84,58,255)); d.rectangle([X-9,Y-9,X+9,Y+8],fill=(222,190,142,255),outline=(150,118,82,255),width=2)
    return palms,house,fort
for n in('terrain','terrain2'):
    subprocess.check_call(['python3','../../shaiqas_lib/tone.py',f'../../shaiqas_handaq/src/{n}.jpg',f'{n}.jpg','1.14']); im=Image.open(n+'.jpg'); q=np.random.default_rng(5); palms,house,fort=pen(im,q)
    palms(300,1330,40,86,38); palms(845,1330,40,76,40); palms(880,1640,26,60,60); palms(560,1660,26,60,40); palms(300,1560,18,50,40)
    P=[]
    while len(P)<46:
        a,b=q.normal(560,105),q.normal(1322,40)
        if abs(a-560)<56 and abs(b-1322)<36 or b<1262 or any(abs(a-u)<27 and abs(b-v)<23 for u,v in P): continue
        P.append((a,b))
    for a,b in sorted(P,key=lambda v:v[1]): house(a,b,q.uniform(9,14),q.uniform(7,10),q.uniform(9,13),q.uniform(.85,1.08))
    d=ImageDraw.Draw(im,'RGBA'); d.rectangle([516,1296,612,1364],fill=(20,12,6,120)); d.rectangle([508,1288,604,1352],fill=(150,116,80,255)); d.rectangle([515,1294,597,1346],fill=(206,172,122,255)); d.rectangle([515,1294,597,1311],fill=(92,104,52,255))   # мечеть
    fort(640,1490,42,30); fort(735,1690,48,34); fort(830,1735,40,30); fort(700,1785,40,28); im.save(n+'.jpg',quality=93)
subprocess.check_call(['git','show','HEAD:./../../shaiqas_uhud_tolyq/src/region.jpg'],stdout=open('region.jpg','wb')); im=Image.open('region.jpg'); q=np.random.default_rng(8); palms,house,fort=pen(im,q); palms(690,345,34,34,20,.5)
for _ in range(9): house(q.normal(690,22),q.normal(345,12),6,5,6)
im.save('region.jpg',quality=93)
