# Мекка: север сверху (карта 5 Акрама). Долина среди тёмных гор, четыре прохода, дома, Кааба в середине.
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(630)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4')
def seg(P):                                                                     # расстояние до ломаной
    D=np.full((H,W),1e4,'f4')
    for (a,b),(c,d) in zip(P,P[1:]):
        t=np.clip(((X-a)*(c-a)+(Y-b)*(d-b))/((c-a)**2+(d-b)**2),0,1); D=np.minimum(D,np.hypot(X-a-t*(c-a),Y-b-t*(d-b)))
    return D
wx=(noise(70)-.5)*56+(noise(24)-.5)*22; wy=(noise(70)-.5)*56+(noise(24)-.5)*22
val=np.sqrt(((X+wx-520)/300)**2+((Y+wy-850)/235)**2)                             # котловина города
camp=np.sqrt(((X+wx-225)/205)**2+((Y+wy-385)/118)**2)                              # ровное место под стан на северо-западе
roads=[[(250,240),(290,430),(390,620),(470,760)],[(1080,520),(900,610),(760,700),(610,800)],[(250,1440),(290,1270),(380,1080),(460,930)],[(690,1440),(660,1270),(600,1090),(560,930)]]
rd=np.min([seg(p) for p in roads],0)
d=np.minimum(np.minimum((val-1)*235,(camp-1)*118),rd+(noise(40)-.5)*34-52)
M=np.clip(d/46,0,1); M=M*M*(3-2*M)                                               # 0 — долина, 1 — горы
far=np.clip((300-Y)/60,0,1)
def ridge(c,a,b):                                                                # острые гребни с искажением координат
    n=noise(c); u=np.clip(X+(noise(c)-.5)*a,0,W-1).astype(int); v=np.clip(Y+(noise(c)-.5)*a,0,H-1).astype(int); return np.clip(1-np.abs(2*n[v,u]-1)*b,0,1)
rid=ridge(120,70,1.5); rid2=ridge(52,40,1.4); rid3=ridge(20,16,1.3); rid4=ridge(9,7,1.2)
h=M*(30+54*rid**1.3+(rid*.6+.4)*(25*rid2+10*rid3+4*rid4))+fbm([(200,14),(80,8),(30,4),(12,2.2),(5,1.2),(3,.7)])*(.4+1.3*M)
L=np.array([-.6,-.55,.58]); gy,gx=np.gradient(h); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx**2+gy**2+1),.16,1.3)/.58
m=fbm([(260,.35),(70,.3),(18,.35)])[...,None]
base=np.array([196,156,104],'f4')*(.78+.42*m); k=M[...,None]*.9
base=base*(1-k)+np.array([118,98,74],'f4')*(.66+.7*m)*k
p=(np.clip((17-rd-(noise(10)-.5)*8)/8,0,1)*.4)[...,None]; base=base*(1-p)+np.array([226,192,140],'f4')*p
img=base*sh[...,None]*(.93+.14*r.random((H,W,1)))
q=np.random.default_rng(4)
for _ in range(240):
    x0,y0,kk=int(q.integers(20,1060)),int(q.integers(300,1420)),q.integers(2,4)
    if M[y0,x0]>.3 or rd[y0,x0]<20 or val[y0,x0]<1: continue
    s=(slice(y0-9,y0+9),slice(x0-9,x0+9)); a=.55*np.exp(-((X[s]-x0)**2+(Y[s]-y0)**2)/kk**2)[...,None]; img[s]=img[s]*(1-a)+np.array([66,74,38])*a
im=Image.fromarray(np.clip(img,0,255).astype('u1')); S=Image.new('L',(W*2,H*2),0); B=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); d1,d2=ImageDraw.Draw(S),ImageDraw.Draw(B)
hs=[]
for _ in range(4000):                                                           # дома вокруг открытой площади
    hx,hy=q.uniform(265,775),q.uniform(660,1040); w,l=q.uniform(17,28),q.uniform(13,20)
    if M[int(hy),int(hx)]>.12 or rd[int(hy),int(hx)]<30 or np.hypot((hx-520)/118,(hy-850)/92)<1 or np.hypot((hx-520)/255,(hy-850)/195)>1: continue
    if any(abs(hx-a)<(w+c)/2+7 and abs(hy-b)<(l+e)/2+13 for a,b,c,e in hs): continue
    hs.append((hx,hy,w,l))
    if len(hs)>=92: break
for hx,hy,w,l in sorted(hs,key=lambda v:v[1]):
    z=q.uniform(9,15); c=q.uniform(.82,1.1); e=[v*2 for v in(hx-w/2,hy-l/2,hx+w/2,hy+l/2)]
    d1.rectangle([e[0]+z*1.6,e[1]+z*1.4,e[2]+z*1.6,e[3]+z*2],fill=150); C=lambda t:tuple(int(v*c) for v in t)+(255,)
    d2.rectangle([e[0],e[3]-4,e[2],e[3]+z*1.5],fill=C((116,88,62))); d2.rectangle(e,fill=C((208,174,126)),outline=C((150,118,82)),width=3); d2.rectangle([e[0]+w*.7,e[3]+3,e[0]+w*1.05,e[3]+z*1.5],fill=(46,31,20,255))
S=S.filter(ImageFilter.GaussianBlur(5)).resize((W,H),1); im=Image.composite(Image.new('RGB',(W,H),(16,10,6)),im,S); B=B.resize((W,H),1); im.paste(B,(0,0),B)
im=im.point([int(255*(i/255)**1.34*.95) for i in range(256)]*3); ImageEnhance.Color(im).enhance(.84).save('terrain.jpg',quality=92); print(len(hs))
im.crop((0,250,1080,1435)).resize((857,940)).save('/tmp/claude-0/s/702691869157/scratchpad/m1.jpg')
