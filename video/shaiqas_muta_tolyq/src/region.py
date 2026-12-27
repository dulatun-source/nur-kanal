# Путь на север: Медина — Маан — Мута — Бусра. Север сверху; берега и города по широте и долготе (упрощённо): x=760+(долгота-39.6)*93, y=1290-(широта-24.47)*107.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(629)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
G=lambda lat,lon:(760+(lon-39.6)*93,1290-(lat-24.47)*107)
red=[(18,41),(20,40.2),(21.5,39.1),(23,38.7),(24.1,38.0),(25.2,37.1),(26.2,36.45),(27.35,35.7),(28.05,34.75),(28.9,34.85),(29.5,35.02),(29.45,34.9),(28.7,34.65),(27.75,34.25),(28.3,33.4),(29.1,32.7),(29.95,32.55),(29.6,32.3),(28.4,33.1),(27.2,33.85),(26,34.35),(24.5,35.15),(23,35.6),(18,37.5)]
med=[(40,20),(40,36),(36,35.95),(34.6,35.95),(33.9,35.5),(32.8,34.98),(31.9,34.7),(31.3,34.25),(31.1,33.6),(31.25,32.3),(31.5,31.5),(31.3,29),(31,20)]
ms=Image.new('L',(W,H),255); d=ImageDraw.Draw(ms)
for p in(red,med): d.polygon([G(*q) for q in p],fill=0)
x0,y0=G(31.45,35.48); d.ellipse([x0-9,y0-40,x0+9,y0+40],fill=0)                # Мёртвое море
a=np.asarray(ms).astype('f4')/255; Y,X=np.mgrid[0:H,0:W].astype('f4')
u=np.clip(X+(noise(40)-.5)*26+(noise(12)-.5)*9,0,W-1).astype(int); v=np.clip(Y+(noise(40)-.5)*26+(noise(12)-.5)*9,0,H-1).astype(int); a=a[v,u]
bl=lambda m,s:np.asarray(Image.fromarray((m*255).astype('u1')).filter(ImageFilter.GaussianBlur(s))).astype('f4')/255
land=bl(a,1.1); near=bl(a,45); deep=np.clip((.75-bl(a,30))*1.5,0,1)
hz=np.zeros((H,W),'f4')                                                          # хребты: Хиджаз вдоль моря, Синай, плато за Иорданом
for p,s in([(22,40.0),(24.4,38.7),(26.3,37.5),(28,36),(29.4,35.6),(30.6,35.55),(32.3,35.75)],62),([(28.2,33.95),(29.2,34)],46),([(33.2,35.6),(35,36)],34):
    P=[G(*q) for q in p]; m=np.full((H,W),1e9,'f4')
    for(ax,ay),(bx,by)in zip(P,P[1:]):
        t=np.clip(((X-ax)*(bx-ax)+(Y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1); m=np.minimum(m,np.hypot(X-ax-t*(bx-ax),Y-ay-t*(by-ay)))
    hz=np.maximum(hz,np.exp(-(m/s)**2))
T=dict(med=G(24.47,39.6),tab=G(28.4,36.57),maan=G(30.2,35.73),muta=G(31.09,35.78),busra=G(32.52,36.48))
for x,y in T.values(): hz*=1-.92*np.exp(-(((X-x)**2+(Y-y)**2)/44**2))
def ridge(c,a,b):
    n=noise(c); u=np.clip(X+(noise(c)-.5)*a,0,W-1).astype(int); v=np.clip(Y+(noise(c)-.5)*a,0,H-1).astype(int); return np.clip(1-np.abs(2*n[v,u]-1)*b,0,1)
h=land*(hz*(40*ridge(90,50,1.4)+26*ridge(40,26,1.3)+13*ridge(18,14,1.2)+6*ridge(9,7,1.2))+fbm([(180,14),(70,8),(28,4),(11,2),(5,1)])*(.45+hz))+land*3
gy,gx=np.gradient(h); L=np.array([-.6,-.55,.58]); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx**2+gy**2+1),.2,1.3)/.58
m=fbm([(240,.35),(70,.3),(18,.35)])[...,None]; k=np.clip(hz*1.2,0,1)[...,None]
base=np.array([204,164,108],'f4')*(.76+.44*m)*(1-k)+np.array([138,108,78],'f4')*(.7+.6*m)*k
g=(np.clip((760-Y)/260,0,1)*np.clip(noise(110)*1.6-.45,0,1)*np.clip((620-X)/160,0,1))[...,None]*.5; base=base*(1-g)+np.array([104,112,60],'f4')*g   # зелень Шама
wv=np.sin((Y*.8+X*.35+fbm([(60,46),(22,12)]))/4.2); dp=deep[...,None]
sea=(np.array([42,132,140],'f4')*(1-dp)+np.array([8,44,74],'f4')*dp)*(.92+.1*noise(30)[...,None])+wv[...,None]*3.2
fo=np.clip(1-np.abs(bl(a,2.2)-.42)*5,0,1)[...,None]*.5*(1-land[...,None]); sea=sea*(1-fo)+np.array([222,232,224])*fo
img=(base*sh[...,None])*land[...,None]+sea*(1-land[...,None]); img*=.94+.12*r.random((H,W,1))
im=Image.fromarray(np.clip(img,0,255).astype('u1')).point([int(255*(i/255)**1.28*.95) for i in range(256)]*3)
z=np.asarray(im).astype('f4')*.45+np.asarray(im.filter(ImageFilter.GaussianBlur(3))).astype('f4')*.55; mu=z.mean(-1,keepdims=True)
q_=(60+((z+mu)*.5-95)*.42)*np.array([1.06,.97,.88]); q_=np.where(g>.12,q_*np.array([.93,1.05,.9]),q_); z=q_*land[...,None]+z*.72*(1-land[...,None]); im=Image.fromarray(np.clip(z,0,255).astype('u1')); d=ImageDraw.Draw(im,'RGBA'); q=np.random.default_rng(3)
def palms(x,y,n,s):
    for _ in range(n):
        a,b=q.normal(x,s),q.normal(y,s*.7); d.ellipse([a-3,b-1,a+7,b+5],fill=(16,10,4,110)); c=q.uniform(.7,1.2)
        for t in np.linspace(0,6.28,8)[:-1]: d.line([(a,b),(a+np.cos(t)*6.5,b+np.sin(t)*5.5)],fill=(int(40*c),int(84*c),int(34*c),255),width=2)
def town(x,y,n,s):
    for a,b in sorted([(q.normal(x,s),q.normal(y,s*.62)) for _ in range(n)],key=lambda v:v[1]):
        w,l,z=q.uniform(5,8),q.uniform(4,6),q.uniform(5,8); c=q.uniform(.85,1.1); C=lambda t:tuple(int(v*c) for v in t)+(255,)
        d.polygon([(a+w,b-l),(a+w+8,b-l+6),(a+w+8,b+l+z),(a+w,b+l+z)],fill=(20,12,6,130)); d.rectangle([a-w,b+l-1,a+w,b+l+z],fill=C((122,94,66))); d.rectangle([a-w,b-l,a+w,b+l],fill=C((216,184,138)),outline=C((150,118,82))); d.rectangle([a-1,b+l+2,a+2,b+l+z],fill=(44,30,20,255))
palms(*T['med'],60,38); town(*T['med'],26,24); palms(*T['tab'],22,20); town(*T['tab'],6,12); town(*T['maan'],14,17); town(*T['muta'],9,13); town(*T['busra'],22,21)
im.save('region.jpg',quality=93); print({k:tuple(map(int,v)) for k,v in T.items()})
im.resize((720,1280)).save('/tmp/claude-0/s/702691869157/scratchpad/m1.jpg')
