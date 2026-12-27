# Таиф: север сверху. Плато среди гор, город в стене, ворота на юг, виноградники на юго-западе, дорога с востока (карта 6 Акрама: подошли с тыла, со стороны Нихба).
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(918)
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
pl=el(500,850,455,505); rd=np.minimum(seg([(470,840),(480,930),(640,1010),(860,1050),(1200,1060)]),seg([(-100,985),(120,965),(300,900),(470,850)]))
d=np.minimum(pl,seg([(700,1040),(1300,1060)])-105+(noise(40)-.5)*30); d=np.minimum(d,seg([(-200,985),(260,960)])-70)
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
    if M[y0,x0]>.3 or ((x0-470)/250)**2+((y0-640)/180)**2<1: continue
    s=(slice(y0-9,y0+9),slice(x0-9,x0+9)); a=.55*np.exp(-((X[s]-x0)**2+(Y[s]-y0)**2)/kk**2)[...,None]; img[s]=img[s]*(1-a)+np.array([66,74,38])*a
im=Image.fromarray(np.clip(img,0,255).astype('u1')); S=Image.new('L',(W*2,H*2),0); B=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); d1,d2=ImageDraw.Draw(S),ImageDraw.Draw(B)
bq=np.random.default_rng(5); CX,CY,RX,RY=470,640,235,165; mul=lambda t,c:tuple(int(v*c) for v in t)+(255,)
for gy in range(13):                                                            # виноградники
    for gx in range(19):
        x=(112+gx*12+gy*3+bq.uniform(-2,2))*2; y=(1030+gy*13+bq.uniform(-2,2))*2; a=bq.uniform(7,11); c=bq.uniform(.75,1.15)
        if bq.random()<.06: continue
        d1.ellipse([x-a+8,y-a*.6+7,x+a+10,y+a*.7+9],fill=130); d2.ellipse([x-a,y-a*.8,x+a,y+a*.7],fill=mul((58,78,34),c)); d2.ellipse([x-a*.6,y-a*.75,x+a*.3,y],fill=mul((98,120,52),c))
n=16; A=[(i+.5)*2*np.pi/n for i in range(n)]; P=[((CX+np.cos(a)*RX)*2,(CY+np.sin(a)*RY)*2) for a in A]; HH=52
d1.polygon([(x+36,y+26) for x,y in P],fill=60); d1.line([(x+22,y+16) for x,y in P+[P[0]]],fill=190,width=44)
d2.polygon(P,fill=(150,118,80,255))
def wall(i):
    (a,b),(c,e)=P[i],P[(i+1)%n]; back=(b+e)/2<CY*2; f=.62 if back else (.98 if c<a and (a+c)/2<CX*2 else .86); f*=1.0
    d2.polygon([(a,b),(c,e),(c,e-HH),(a,b-HH)],fill=mul((188,148,100),f)); 
    for q in range(1,4): d2.line([(a,b-HH*q/4),(c,e-HH*q/4)],fill=mul((150,114,74),f),width=2)
    m=int(np.hypot(c-a,e-b)/17)
    for q in range(m):
        u,v=q/m,(q+.55)/m; X0=lambda w:(a+(c-a)*w,b+(e-b)*w-HH)
        x0,x1=X0(u),X0(v); d2.polygon([x0,x1,(x1[0],x1[1]-11),(x0[0],x0[1]-11)],fill=mul((214,174,122),f+.05))
def tower(i):
    x,y=P[i]; w=25; d2.rectangle([x-w,y-HH-30,x+w,y+7],fill=mul((196,156,106),.95)); d2.rectangle([x+w*.35,y-HH-30,x+w,y+7],fill=mul((128,96,62),.95)); d2.rectangle([x-w-4,y-HH-38,x+w+4,y-HH-27],fill=mul((222,184,132),1))
    for q in range(4): d2.rectangle([x-w-4+q*16,y-HH-48,x-w+6+q*16,y-HH-38],fill=mul((222,184,132),1))
    d2.rectangle([x-5,y-HH-8,x+3,y-HH+10],fill=(40,26,16,255))
o=sorted(range(n),key=lambda i:P[i][1]); bk=[i for i in range(n) if (P[i][1]+P[(i+1)%n][1])/2<CY*2]
for i in bk: wall(i)
for i in o:
    if P[i][1]<CY*2-20: tower(i)
hs=[]
for _ in range(6000):                                                           # дома внутри стены
    hx,hy=bq.uniform(270,670),bq.uniform(510,765); w,l=bq.uniform(22,36),bq.uniform(16,24)
    if ((hx-CX)/(RX-34))**2+((hy-CY+4)/(RY-32))**2>1 or abs(hx-470)<20 and hy>640 or np.hypot(hx-470,(hy-632)*1.4)<36: continue
    if any(abs(hx-a)<(w+b)/2+5 and abs(hy-c)<(l+e)/2+12 for a,c,b,e in hs): continue
    hs.append((hx,hy,w,l))
    if len(hs)>=60: break
for hx,hy,w,l in sorted(hs,key=lambda v:v[1]):
    z=bq.uniform(9,15); c=bq.uniform(.8,1.08); e=[v*2 for v in(hx-w/2,hy-l/2,hx+w/2,hy+l/2)]; C=lambda t:mul(t,c)
    d2.polygon([(e[2],e[1]+8),(e[2]+z*1.5,e[1]+16),(e[2]+z*1.5,e[3]+z*1.6),(e[0]+8,e[3]+z*1.7),(e[0]+8,e[3])],fill=(70,48,30,150))
    d2.rectangle([e[0],e[3]-4,e[2],e[3]+z*1.5],fill=C((116,88,62))); d2.rectangle(e,fill=C((208,174,126)),outline=C((150,118,82)),width=3); d2.rectangle([e[0]+w*.7,e[3]+3,e[0]+w*1.05,e[3]+z*1.5],fill=(46,31,20,255))
for i in range(n):
    if i not in bk: wall(i)
for i in o:
    if P[i][1]>=CY*2-20: tower(i)
gx,gy=CX*2,P[3][1]; d2.rectangle([gx-30,gy-HH-6,gx+30,gy+2],fill=(210,170,118,255)); d2.pieslice([gx-20,gy-46,gx+20,gy-6],180,360,fill=(40,24,12,255)); d2.rectangle([gx-20,gy-27,gx+20,gy+2],fill=(92,56,28,255)); d2.line([(gx,gy-44),(gx,gy+2)],fill=(36,20,10,255),width=3)
for q in(-18,-8): d2.line([(gx-20,gy+q),(gx+20,gy+q)],fill=(48,30,18,255),width=3)
print(len(hs),gy/2)
S=S.filter(ImageFilter.GaussianBlur(5)).resize((W,H),1); im=Image.composite(Image.new('RGB',(W,H),(16,10,6)),im,S); B=B.resize((W,H),1); im.paste(B,(0,0),B)
im=im.point([int(255*(i/255)**1.34*.95) for i in range(256)]*3); ImageEnhance.Color(im).enhance(.84).save('terrain.jpg',quality=92)
im.crop((0,250,1080,1435)).resize((857,940)).save('/tmp/claude-0/s/702691869157/scratchpad/m1.jpg')
