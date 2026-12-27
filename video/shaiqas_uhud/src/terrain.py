# Ухуд: север сверху. Гора сверху, отрог слева, ущелье посередине, холм лучников справа
import numpy as np
from PIL import Image,ImageEnhance
W,H=1080,1920; r=np.random.default_rng(31)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4'); wx=(noise(90)-.5)*80+(noise(30)-.5)*30; wy=(noise(90)-.5)*70+(noise(30)-.5)*26
x,y=X+wx,Y+wy
edge=545+70*np.exp(-((x-60)/150)**2)*3.2-150*np.exp(-((x-430)/62)**2)+20*np.sin(x/70)-30*np.clip((x-700)/380,0,1)   # подножие горы
M=np.clip((edge-y)/16,0,1)                                                       # гора
h0=1-np.clip(((x-850)/104)**2+((y-795)/58)**2,0,1)                              # холм Айнайн
hill=h0**.6
le=62+22*np.sin(Y/150)+14*np.sin(Y/57+1)+wx*.25; ri=1022+16*np.sin(Y/140+2)+10*np.sin(Y/58)+wx*.25
P=np.clip((X-le)/7,0,1)*np.clip((ri-X)/7,0,1)*(1-M)
rough=1-P
crest=np.clip((edge-y)/260,0,1)
h=62*crest**.8*(.7+.6*noise(60))+30*hill*(.85+.3*noise(20))-3*P+fbm([(220,16),(90,10),(36,6),(14,2.6),(6,1.3),(3,.7)])*(.42+1.25*np.maximum(M,.45*rough))
h+=M*fbm([(70,22),(28,9),(12,4)])
gy,gx=np.gradient(h); L=np.array([-.6,-.55,.58]); n=np.sqrt(gx**2+gy**2+1); s=np.clip((-gx*L[0]-gy*L[1]+L[2])/n,.16,1.25)/.58
m=fbm([(260,.35),(70,.3),(18,.35)])[...,None]; k=np.clip(P-.65*np.clip(hill*2.5,0,1),0,1)[...,None]
base=np.array([190,148,90],'f4')*(.78+.42*m)*k+(np.array([122,84,64],'f4')*M[...,None]+np.array([112,88,66],'f4')*(1-M[...,None]))*(.62+.75*m)*(1-k)   # Ухуд красноватый
c=np.abs(noise(46)-.5); cr=np.clip((.012-c)/.012,0,1)*np.clip((noise(120)-.5)*5,0,1)*P; base*=(1-.4*cr[...,None])
img=base*s[...,None]
def bush(x,y,k,a0,col):
    a=np.exp(-(((X[max(0,y-9):y+9,max(0,x-9):x+9]-x)**2+(Y[max(0,y-9):y+9,max(0,x-9):x+9]-y)**2)/k**2))[...,None]; v=img[max(0,y-9):y+9,max(0,x-9):x+9]; v[:]=v*(1-a0*a)+np.array(col)*a0*a
for _ in range(420):
    x0,y0=int(r.integers(9,W-9)),int(r.integers(620,H-9))
    if P[y0,x0]>.5 and r.random()>.25: continue
    bush(x0,y0,int(r.integers(2,5)),.6,[72,78,42])
def palm(x0,y0):
    if not(20<x0<1060 and 330<y0<1890): return
    yy,xx=np.mgrid[-17:18,-17:18]; an=np.arctan2(yy,xx); q=np.hypot(xx,yy)
    def put(yc,xc,a,c): v=img[yc-17:yc+18,xc-17:xc+18]; v[:]=v*(1-a[...,None])+np.array(c)*a[...,None]
    f=np.clip((15*(.55+.45*np.abs(np.sin(an*4+r.random()*6)))-q)/2,0,1)
    if x0<1050: put(y0+6,x0+7,f*.45,[20,16,10])
    kk=r.uniform(.8,1.25); put(y0,x0,f,[34*kk,78*kk,34*kk])
for _ in range(70): palm(int(r.normal(975,42)),int(r.normal(1330,42)))        # оазис в сторону Медины
for _ in range(34): palm(int(r.normal(80,28)),int(r.normal(1340,50)))
img*=(.93+.14*r.random((H,W,1)))
im=Image.fromarray(np.clip(img,0,255).astype('u1')).point([int(255*(i/255)**1.38*.94) for i in range(256)]*3)
ImageEnhance.Color(im).enhance(.86).save('terrain.jpg',quality=92)
