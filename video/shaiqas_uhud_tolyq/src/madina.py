# Медина и Ухуд: север сверху. Гора вверху, город внизу, по бокам лавовые поля, посередине холмы Шайхайн (упрощённо)
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw
W,H=1080,1920; r=np.random.default_rng(3)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4'); wx=(noise(90)-.5)*90+(noise(28)-.5)*34; wy=(noise(90)-.5)*60+(noise(28)-.5)*28; x,y=X+wx,Y+wy
edge=475-70*((x-560)/420)**2-70*np.exp(-((x-420)/40)**2); M=np.clip((edge-y)/12,0,1)*np.clip((x-120)/20,0,1)*np.clip((1010-x)/20,0,1)
hl=lambda a,b,p,q:1-np.clip(((x-a)/p)**2+((y-b)/q)**2,0,1)
sh2=np.maximum(hl(690,872,44,28),hl(752,908,36,24)); ay=hl(625,520,34,17); hill=np.maximum(sh2,ay)**.6
B=np.clip((150+50*np.sin(Y/210)-x)/14,0,1)+np.clip((x-930-40*np.sin(Y/170+1))/14,0,1); B=np.clip(B,0,1)*(1-M)   # харра
h=70*np.clip((edge-y)/170,0,1)**.8*M*(.7+.6*noise(50))+26*hill*(.85+.3*noise(18))+7*B+fbm([(200,14),(80,8),(32,5),(13,2.2),(6,1.2),(3,.6)])*(.4+1.4*np.maximum(M,.75*B))+M*fbm([(60,20),(26,9),(11,4)])+B*fbm([(16,5),(8,3)])
gy,gx=np.gradient(h); L=np.array([-.6,-.55,.58]); s=np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx**2+gy**2+1),.16,1.25)/.58
m=fbm([(240,.35),(70,.3),(18,.35)])[...,None]; m3,b3=M[...,None],B[...,None]; hh=np.clip(hill*2.4,0,1)[...,None]*(1-m3)
base=np.array([198,156,98],'f4')*(.78+.42*m)*(1-m3)*(1-b3)*(1-hh)+np.array([128,86,64],'f4')*(.62+.75*m)*m3+np.array([70,60,54],'f4')*(.7+.6*m)*b3+np.array([92,76,60],'f4')*(.7+.6*m)*hh*(1-b3)
img=base*s[...,None]*(.93+.14*r.random((H,W,1)))
im=Image.fromarray(np.clip(img,0,255).astype('u1')).point([int(255*(i/255)**1.34*.95) for i in range(256)]*3)
a=np.asarray(im).astype('f4'); mu=a.mean(-1,keepdims=True); a=(66+((a*.6+mu*.4)-95)*.5)*np.array([1.05,.97,.88]); im=Image.fromarray(np.clip(a,0,255).astype('u1')); d=ImageDraw.Draw(im,'RGBA')   # темнее войска; q=np.random.default_rng(5)
q=np.random.default_rng(5)
def palms(x,y,n,sx,sy):
    for _ in range(n):
        a,b=q.normal(x,sx),q.normal(y,sy); d.ellipse([a-6,b-2,a+15,b+10],fill=(16,10,4,120)); c=q.uniform(.75,1.2)
        for t in np.linspace(0,6.28,10)[:-1]: d.line([(a,b),(a+np.cos(t)*13,b+np.sin(t)*11)],fill=(int(36*c),int(82*c),int(34*c),255),width=3)
palms(330,1250,70,70,60); palms(790,1240,80,70,60); palms(560,1375,60,120,24); palms(250,640,22,40,34)
P=[]
while len(P)<62:
    a,b=q.normal(560,92),q.normal(1225,54)
    if abs(a-560)<58 and abs(b-1222)<40 or any(abs(a-u)<25 and abs(b-v)<21 for u,v in P): continue
    P.append((a,b))
for a,b in sorted(P,key=lambda v:v[1]):
    w,l,z=q.uniform(9,14),q.uniform(7,10),q.uniform(9,13); c=q.uniform(.85,1.08); C=lambda t:tuple(int(v*c) for v in t)+(255,)
    d.polygon([(a+w,b-l),(a+w+13,b-l+10),(a+w+13,b+l+z),(a+w,b+l+z)],fill=(20,12,6,130)); d.rectangle([a-w,b+l-1,a+w,b+l+z],fill=C((122,94,66))); d.rectangle([a-w,b-l,a+w,b+l],fill=C((214,182,136)),outline=C((150,118,82))); d.rectangle([a-2,b+l+4,a+3,b+l+z],fill=(44,30,20,255))
# мечеть: двор из сырца с навесом из пальмовых ветвей
d.rectangle([516,1192,612,1262],fill=(20,12,6,120)); d.rectangle([508,1184,604,1250],fill=(150,116,80,255)); d.rectangle([515,1190,597,1244],fill=(206,172,122,255)); d.rectangle([515,1190,597,1207],fill=(92,104,52,255))
for i in range(12): d.line([(518+i*7,1190),(521+i*7,1207)],fill=(60,74,34,255),width=2)
im.save('madina.jpg',quality=92)
im.crop((0,250,1080,1435)).resize((857,940)).save('/tmp/claude-0/s/702691869157/scratchpad/m1.jpg')
