# Обзорная карта Хиджаза: север сверху, слева Красное море. Медина, Бадр, Мекка по широте и долготе (упрощённо).
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(624)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4')
co=[(0,-40),(300,40),(420,120),(600,262),(700,352),(830,398),(960,452),(1080,478),(1200,508),(1300,520),(1420,575),(1920,760)]
cx=np.interp(Y,[a for a,_ in co],[b for _,b in co])+(noise(60)-.5)*44+(noise(22)-.5)*22+(noise(8)-.5)*7
ld=X-cx                                                                          # >0 суша
land=np.clip(ld/2.5+.5,0,1)
hz=np.exp(-((ld-265)/150)**2)*np.clip(ld/70,0,1)                                 # горы Сарават вдоль берега
def ridge(c,a,b):
    n=noise(c); u=np.clip(X+(noise(c)-.5)*a,0,W-1).astype(int); v=np.clip(Y+(noise(c)-.5)*a,0,H-1).astype(int); return np.clip(1-np.abs(2*n[v,u]-1)*b,0,1)
flat=np.ones((H,W),'f4')
for px,py,s in((608,507,62),(432,672,46),(657,1249,58)): flat*=1-np.exp(-(((X-px)**2+(Y-py)**2)/s**2))
hz*=flat
h=land*(hz*(40*ridge(90,50,1.4)+26*ridge(40,26,1.3)+13*ridge(18,14,1.2)+6*ridge(9,7,1.2))+fbm([(180,14),(70,8),(28,4),(11,2),(5,1)])*(.45+hz))+land*3
gy,gx=np.gradient(h); L=np.array([-.6,-.55,.58]); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx**2+gy**2+1),.2,1.3)/.58
m=fbm([(240,.35),(70,.3),(18,.35)])[...,None]; k=np.clip(hz*1.2,0,1)[...,None]
base=np.array([204,164,108],'f4')*(.76+.44*m)*(1-k)+np.array([138,108,78],'f4')*(.7+.6*m)*k
b=np.clip(1-ld/16,0,1)[...,None]*.5; base=base*(1-b)+np.array([232,206,158],'f4')*b
wv=np.sin((Y*.8+X*.35+fbm([(60,46),(22,12)]))/4.2); dp=np.clip(-ld/240,0,1)[...,None]
sea=(np.array([42,132,140],'f4')*(1-dp)+np.array([8,44,74],'f4')*dp)*(.92+.1*noise(30)[...,None])+wv[...,None]*3.2
fo=np.exp(-((ld+5+3*np.sin(Y/9))/3.2)**2)[...,None]*.6; sea=sea*(1-fo)+np.array([222,232,224])*fo
img=(base*sh[...,None])*land[...,None]+sea*(1-land[...,None]); img*=.94+.12*r.random((H,W,1))
im=Image.fromarray(np.clip(img,0,255).astype('u1')).point([int(255*(i/255)**1.28*.95) for i in range(256)]*3)
# поход должен читаться: рельеф темнее, спокойнее и холоднее, чем войско
a=np.asarray(im).astype('f4')*.45+np.asarray(im.filter(ImageFilter.GaussianBlur(3))).astype('f4')*.55; mu=a.mean(-1,keepdims=True)
q_=(58+((a+mu)*.5-95)*.42)*np.array([1.06,.97,.88]); a=q_*land[...,None]+a*.72*(1-land[...,None]); im=Image.fromarray(np.clip(a,0,255).astype('u1')); d=ImageDraw.Draw(im,'RGBA'); q=np.random.default_rng(3)
def palms(x,y,n,s):
    for _ in range(n):
        a,b=q.normal(x,s),q.normal(y,s*.7); d.ellipse([a-3,b-1,a+7,b+5],fill=(16,10,4,110)); c=q.uniform(.7,1.2)
        for t in np.linspace(0,6.28,8)[:-1]: d.line([(a,b),(a+np.cos(t)*6.5,b+np.sin(t)*5.5)],fill=(int(40*c),int(84*c),int(34*c),255),width=2)
def town(x,y,n,s,walls=0):
    P=sorted([(q.normal(x,s),q.normal(y,s*.62)) for _ in range(n)],key=lambda v:v[1])
    for a,b in P:
        w,l,z=q.uniform(5,8),q.uniform(4,6),q.uniform(5,8); c=q.uniform(.85,1.1); C=lambda t:tuple(int(v*c) for v in t)+(255,)
        d.polygon([(a+w,b-l),(a+w+8,b-l+6),(a+w+8,b+l+z),(a+w,b+l+z)],fill=(20,12,6,130)); d.rectangle([a-w,b+l-1,a+w,b+l+z],fill=C((122,94,66))); d.rectangle([a-w,b-l,a+w,b+l],fill=C((216,184,138)),outline=C((150,118,82))); d.rectangle([a-1,b+l+2,a+2,b+l+z],fill=(44,30,20,255))
palms(608,507,70,42); town(608,505,26,24); town(657,1249,40,28); palms(432,668,16,20)
for a,b in((424,678),(440,672)): d.ellipse([a-6,b-5,a+6,b+5],fill=(180,162,132,255)); d.ellipse([a-3,b-3,a+3,b+3],fill=(26,76,96,255))
im.save('region.jpg',quality=93)
im.crop((0,250,1080,1435)).resize((857,940)).save('/tmp/claude-0/s/702691869157/scratchpad/m1.jpg')
