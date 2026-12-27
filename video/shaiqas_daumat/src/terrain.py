# Даумат аль-Джандаль (аль-Джауф): север сверху. Оазис во впадине среди скал, крепость с замком на холме, пальмы; дорога из Табука — с запада (слева).
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(377)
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
pl=el(600,860,440,480); rd=np.minimum(seg([(-200,1130),(60,1120),(260,1060),(440,960),(560,850),(620,760)]),1e4)
d=np.minimum(pl,seg([(-300,1130),(120,1110),(330,1040)])-120+(noise(40)-.5)*36)
d=np.maximum(d,-(np.hypot((X-215+wx*.5)/1.5,(Y-930+wy*.5))-34)); d=np.maximum(d,-(np.hypot((X-330+wx*.5)/1.3,(Y-1235+wy*.5))-32))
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
    if M[y0,x0]>.3 or ((x0-600)/220)**2+((y0-600)/155)**2<1: continue
    s=(slice(y0-9,y0+9),slice(x0-9,x0+9)); a=.55*np.exp(-((X[s]-x0)**2+(Y[s]-y0)**2)/kk**2)[...,None]; img[s]=img[s]*(1-a)+np.array([66,74,38])*a
im=Image.fromarray(np.clip(img,0,255).astype('u1')); S=Image.new('L',(W*2,H*2),0); B=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); d1,d2=ImageDraw.Draw(S),ImageDraw.Draw(B)
bq=np.random.default_rng(5); CX,CY,RX,RY=600,600,205,140; mul=lambda t,c:tuple(int(v*c) for v in t)+(255,)
def palm(x,y,k):
    x*=2;y*=2;d1.ellipse([x+4,y-2,x+34*k,y+16*k],fill=130)
    d2.line([(x,y),(x+3*k,y-24*k)],fill=(92,64,38,255),width=max(3,int(4*k)))
    for a in np.linspace(0,2*np.pi,10)[:-1]+bq.uniform(0,.7):
        c=bq.uniform(.7,1.2);ex,ey=x+3*k+np.cos(a)*19*k,y-24*k+np.sin(a)*11*k+4*k
        d2.line([(x+3*k,y-26*k),((x+3*k+ex)/2,(y-26*k+ey)/2-4*k),(ex,ey)],fill=mul((58,92,40),c),width=max(3,int(4*k)))
pp=[]
while len(pp)<250:                                                              # пальмовые рощи оазиса к востоку и югу от стен
    x,y=(bq.normal(905,46),bq.uniform(560,980)) if bq.random()<.6 else (bq.normal(760,80),bq.normal(1190,38))
    if 640<x<985 and 540<y<1270 and M[int(y),int(x)]<.12 and all(np.hypot(x-a,(y-b)*1.3)>13 for a,b in pp): pp.append((x,y))
for x,y in sorted(pp,key=lambda v:v[1]): palm(x,y,bq.uniform(.9,1.25))
n=14; A=[(i+.5)*2*np.pi/n for i in range(n)]; P=[((CX+np.cos(a)*RX)*2,(CY+np.sin(a)*RY)*2) for a in A]; HH=52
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
    hx,hy=bq.uniform(420,780),bq.uniform(490,710); w,l=bq.uniform(22,36),bq.uniform(16,24)
    if ((hx-CX)/(RX-34))**2+((hy-CY+4)/(RY-32))**2>1 or abs(hx-600)<18 and hy>620 or np.hypot(hx-600,(hy-560)*1.25)<72: continue
    if any(abs(hx-a)<(w+b)/2+5 and abs(hy-c)<(l+e)/2+12 for a,c,b,e in hs): continue
    hs.append((hx,hy,w,l))
    if len(hs)>=46: break
for hx,hy,w,l in sorted(hs,key=lambda v:v[1]):
    z=bq.uniform(9,15); c=bq.uniform(.8,1.08); e=[v*2 for v in(hx-w/2,hy-l/2,hx+w/2,hy+l/2)]; C=lambda t:mul(t,c)
    d2.polygon([(e[2],e[1]+8),(e[2]+z*1.5,e[1]+16),(e[2]+z*1.5,e[3]+z*1.6),(e[0]+8,e[3]+z*1.7),(e[0]+8,e[3])],fill=(70,48,30,150))
    d2.rectangle([e[0],e[3]-4,e[2],e[3]+z*1.5],fill=C((116,88,62))); d2.rectangle(e,fill=C((208,174,126)),outline=C((150,118,82)),width=3); d2.rectangle([e[0]+w*.7,e[3]+3,e[0]+w*1.05,e[3]+z*1.5],fill=(46,31,20,255))
# замок Марид на скале посреди города
x,y=600*2,585*2; d1.ellipse([x-96,y-20,x+130,y+62],fill=150); d2.ellipse([x-92,y-34,x+92,y+46],fill=(104,78,52,255)); d2.ellipse([x-80,y-44,x+80,y+30],fill=(140,108,74,255))
for dx,w,h0 in((-52,22,88),(52,22,88),(0,30,124)):
    d2.rectangle([x+dx-w,y-h0,x+dx+w,y+12],fill=(178,138,92,255)); d2.rectangle([x+dx+w*.3,y-h0,x+dx+w,y+12],fill=(112,82,54,255)); d2.rectangle([x+dx-w-4,y-h0-8,x+dx+w+4,y-h0+3],fill=(220,182,130,255))
    for q in range(4): d2.rectangle([x+dx-w-4+q*(w*2+8)/3.6,y-h0-18,x+dx-w+6+q*(w*2+8)/3.6,y-h0-8],fill=(220,182,130,255))
    d2.rectangle([x+dx-5,y-h0+20,x+dx+3,y-h0+40],fill=(40,26,16,255))
d2.rectangle([x-34,y-34,x+34,y+14],fill=(160,122,80,255)); d2.pieslice([x-11,y-22,x+11,y+4],180,360,fill=(40,24,12,255)); d2.rectangle([x-11,y-9,x+11,y+14],fill=(40,24,12,255))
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
