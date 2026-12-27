# Хунайн: север сверху (карта 6 Акрама). Широкая часть долины с лагерем внизу слева, поворот на север, теснина с засадой, проход у Займы, Автас вверху справа.
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(812)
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
el=lambda a,b,c,e:(np.sqrt(((X+wx-a)/c)**2+((Y+wy-b)/e)**2)-1)*min(c,e)
V=[(-500,1270),(-60,1270),(220,1240),(430,1200),(570,1090),(610,940),(590,780),(560,620),(600,480),(740,390)]
rd=seg(V)
hw=np.interp(Y,[430,520,610,700,1000,1120,1200],[70,46,38,70,76,96,112])                 # ширина долины: у прохода уже всего
camp=el(215,1245,250,112); aw=el(790,388,235,92)
d=np.minimum(np.minimum(rd+(noise(40)-.5)*30-hw,camp),aw)
M=np.clip(d/58,0,1); M=M*M*(3-2*M)                                               # 0 — долина, 1 — горы
far=np.clip((300-Y)/60,0,1)
def ridge(c,a,b):                                                                # острые гребни с искажением координат
    n=noise(c); u=np.clip(X+(noise(c)-.5)*a,0,W-1).astype(int); v=np.clip(Y+(noise(c)-.5)*a,0,H-1).astype(int); return np.clip(1-np.abs(2*n[v,u]-1)*b,0,1)
rid=ridge(120,70,1.5); rid2=ridge(52,40,1.4); rid3=ridge(20,16,1.3); rid4=ridge(9,7,1.2)
h=M*(30+54*rid**1.3+(rid*.6+.4)*(25*rid2+10*rid3+4*rid4))+fbm([(200,14),(80,8),(30,4),(12,2.2),(5,1.2),(3,.7)])*(.4+1.3*M)
L=np.array([-.6,-.55,.58]); gy,gx=np.gradient(h); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx**2+gy**2+1),.16,1.3)/.58
m=fbm([(260,.35),(70,.3),(18,.35)])[...,None]
base=np.array([196,156,104],'f4')*(.78+.42*m); k=M[...,None]*.9
base=base*(1-k)+np.array([118,98,74],'f4')*(.66+.7*m)*k
p=(np.clip((20-rd-(noise(10)-.5)*10)/9,0,1)*.32)[...,None]; base=base*(1-p)+np.array([226,192,140],'f4')*p
img=base*sh[...,None]*(.93+.14*r.random((H,W,1)))
q=np.random.default_rng(4)
for _ in range(240):
    x0,y0,kk=int(q.integers(20,1060)),int(q.integers(300,1420)),q.integers(2,4)
    if M[y0,x0]>.3: continue
    s=(slice(y0-9,y0+9),slice(x0-9,x0+9)); a=.55*np.exp(-((X[s]-x0)**2+(Y[s]-y0)**2)/kk**2)[...,None]; img[s]=img[s]*(1-a)+np.array([66,74,38])*a
im=Image.fromarray(np.clip(img,0,255).astype('u1')); S=Image.new('L',(W*2,H*2),0); B=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); d1,d2=ImageDraw.Draw(S),ImageDraw.Draw(B)
bq=np.random.default_rng(11)
for _ in range(1500):                                                           # валуны на склонах узкой части
    bx,by=bq.uniform(400,800),bq.uniform(640,960); a=bq.uniform(3,9)
    if not .1<M[int(by),int(bx)]<.97 or bq.random()<.55: continue
    c=bq.uniform(.7,1.15); e=[v*2 for v in(bx-a,by-a*.75,bx+a,by+a*.75)]
    d1.ellipse([e[0]+a*1.4,e[1]+a*1.2,e[2]+a*1.6,e[3]+a*1.4],fill=150); d2.ellipse(e,fill=tuple(int(v*c) for v in(122,98,72))+(255,)); d2.ellipse([e[0]+a*.3,e[1]+a*.15,e[2]-a*.9,e[3]-a*.9],fill=tuple(int(v*c) for v in(176,146,108))+(255,))
for _ in range(26):                                                             # шатры стана хавазинитов в Автасе
    tx,ty=bq.uniform(840,985),bq.uniform(345,425); w=bq.uniform(13,18); c=bq.uniform(.8,1.1); x2,y2=tx*2,ty*2
    d1.polygon([(x2-w,y2+w),(x2+w*2.4,y2+w*1.5),(x2+w,y2-w*.2)],fill=140); C=lambda t:tuple(int(v*c) for v in t)+(255,)
    d2.polygon([(x2-w,y2+w),(x2,y2-w),(x2+w*.2,y2+w)],fill=C((150,112,76))); d2.polygon([(x2,y2-w),(x2+w,y2+w),(x2+w*.2,y2+w)],fill=C((84,60,42)))
S=S.filter(ImageFilter.GaussianBlur(5)).resize((W,H),1); im=Image.composite(Image.new('RGB',(W,H),(16,10,6)),im,S); B=B.resize((W,H),1); im.paste(B,(0,0),B)
im=im.point([int(255*(i/255)**1.34*.95) for i in range(256)]*3); ImageEnhance.Color(im).enhance(.84).save('terrain.jpg',quality=92)
im.crop((0,250,1080,1435)).resize((857,940)).save('/tmp/claude-0/s/702691869157/scratchpad/m1.jpg')
