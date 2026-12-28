# najd.jpg — Медина — Бузаха — Гамра по настоящим координатам: x=540+(долгота-40.9)*195, y=400+(28-широта)*225. terrain.jpg — поле у Бузахи (равнина, низкие каменистые холмы на западе и севере, Акрам).
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(37);Y,X=np.mgrid[0:H,0:W].astype('f4')
P=lambda a,b:((540+(a-40.9)*195)*K,(400+(28-b)*225)*K)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4');return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def dist(L):
    D=np.full((H,W),1e5,'f4')
    for (x0,y0),(x1,y1) in zip(L,L[1:]):
        t=np.clip(((X-x0)*(x1-x0)+(Y-y0)*(y1-y0))/((x1-x0)**2+(y1-y0)**2+1e-6),0,1);D=np.minimum(D,np.hypot(X-x0-t*(x1-x0),Y-y0-t*(y1-y0)))
    return D/K
G=lambda D,w:np.exp(-(D/w)**2)
def ridge(c,a,b):
    n=noise(c);u=np.clip(X+(noise(c)-.5)*a,0,W-1).astype(int);v=np.clip(Y+(noise(c)-.5)*a,0,H-1).astype(int);return np.clip(1-np.abs(2*n[v,u]-1)*b,0,1)
def paint(M,dark,base=(104,82,58),amp=1):
    h=M*(46*ridge(110,60,1.4)+30*ridge(48,30,1.3)+13*ridge(20,14,1.2)+5*ridge(9,6,1.1))*amp+noise(140)*18+noise(44)*7+noise(14)*3+noise(6)*1.3
    gy,gx=np.gradient(h);s=np.clip((gx*.6+gy*.55+.58)/np.sqrt(gx**2+gy**2+1),.12,1.3)/.58
    f=(noise(300)*.4+noise(80)*.3+noise(20)*.3)[...,None];k=np.clip(M,0,1)[...,None]
    b=np.array(base,'f4')*(.78+.42*f)*(1-k*.6)+np.array([88,66,48],'f4')*(.7+.6*f)*k*.6;d=dark[...,None];b=b*(1-d)+np.array([52,45,42],'f4')*(.8+.4*f)*d
    return Image.fromarray(np.clip(b*s[...,None]*(.95+.1*r.random((H,W,1))),0,255).astype('u1'))
def things(im,F):
    S=Image.new('L',(W,H),0);B=Image.new('RGBA',(W,H),(0,0,0,0));F(ImageDraw.Draw(S),ImageDraw.Draw(B));im=Image.composite(Image.new('RGB',(W,H),(14,9,6)),im,S.filter(ImageFilter.GaussianBlur(4)));im.paste(B,(0,0),B);return im
q=np.random.default_rng(3)
def palm(d1,d2,x,y,z=1):
    d1.ellipse([x-2,y-2,x+14*z,y+6*z],fill=130);d2.line([(x,y),(x+1,y-11*z)],fill=(92,64,38,255),width=int(2*z)+1)
    for g in np.linspace(0,6.28,8)[:-1]:d2.line([(x+1,y-12*z),(x+1+np.cos(g)*10*z,y-11*z+np.sin(g)*5.5*z)],fill=(62,104,44,255),width=int(3*z))
def house(d1,d2,x,y):
    w=q.uniform(8,12);c=q.uniform(.85,1.1);C=lambda t:tuple(int(v*c) for v in t)+(255,);d1.rectangle([x-w,y,x+w*2.4,y+w*1.6],fill=150);d2.rectangle([x-w*1.4,y-w,x+w*1.4,y+w*.3],fill=C((226,186,128)));d2.rectangle([x-w*1.4,y+w*.3,x+w*1.4,y+w*1.3],fill=C((150,112,72)));d2.rectangle([x-w*.25,y+w*.6,x+w*.25,y+w*1.3],fill=C((70,44,26)))
def tent(d1,d2,x,y,z,c=(74,50,40)):
    w,h=26*z,24*z;d1.polygon([(x-w,y),(x+w*1.7,y+h*.7),(x+w,y)],fill=170);k=lambda f:tuple(min(255,int(v*f)) for v in c)+(255,)
    d2.polygon([(x-w*1.15,y),(x-w*.35,y-h),(x+w*.05,y)],fill=k(1.35));d2.polygon([(x-w*.35,y-h),(x+w*.55,y-h*.9),(x+w*1.15,y),(x+w*.05,y)],fill=k(.95));d2.polygon([(x-w*.62,y),(x-w*.35,y-h*.72),(x-w*.14,y)],fill=(24,15,11,255))
    d2.line([(x-w*.35,y-h),(x+w*.55,y-h*.9)],fill=k(1.8),width=2)
# --- Неджд
aja=dist([P(40.75,28.35),P(41.1,28.0),P(41.45,27.62),P(41.6,27.42)]);sal=dist([P(41.95,27.55),P(42.35,27.2),P(42.75,26.95)]);hij=dist([P(38.2,26.6),P(38.7,25.6),P(39.05,24.6),P(39.3,23.6)])
M=np.clip(G(aja,34)*1.1+G(sal,30)+.9*G(hij,60)+(noise(150)-.5)*.3,0,1)*.95+.08
D=np.clip(G(dist([P(39.75,25.95),P(40.05,25.4),P(40.0,25.05)]),62)*1.25+(noise(60)-.5)*.6-.25,0,.8)
def F(d1,d2):
    def town(a,b,n,sx,pal):
        x0,y0=P(a,b);T=[(x0+q.normal(0,sx*2.5),y0+q.normal(0,sx*1.7)+sx*2.6,1) for _ in range(pal)]+[(x0+q.normal(0,sx*2),y0+q.normal(0,sx*1.3),0) for _ in range(n)]
        for x,y,p in sorted(T,key=lambda v:v[1]):(palm(d1,d2,x,y,1.5) if p else house(d1,d2,x,y))
    town(39.6,24.47,38,15,30);town(39.3,25.7,12,9,18)
    for a,b,n in((41.35,27.25,14),(40.5,27.62,9),(40.95,28.02,8),(42.3,26.72,5)):
        x0,y0=P(a,b);[tent(d1,d2,x,y,1.15,(150,112,84)) for x,y in sorted([(x0+q.normal(0,40),y0+q.normal(0,24)) for _ in range(n)],key=lambda v:v[1])]
im=things(paint(M,D),F);im.save('najd.jpg',quality=88)
# --- поле у Бузахи
p=lambda *L:[(x*K,y*K) for x,y in L]
M=np.clip(1.1*G(dist(p((-60,300),(40,520),(20,760),(-30,980))),90)+1.1*G(dist(p((-60,250),(300,262),(620,238),(1140,280))),70)+.9*G(dist(p((160,640),(175,665))),34)+.8*G(dist(p((250,410),(290,400))),36)+.8*G(dist(p((905,395),(950,410))),38)+(noise(90)-.5)*.35-.04,0,1)
def F2(d1,d2):
    L=[]
    for _ in range(60):
        x,y=q.uniform(300,820),q.uniform(372,452)
        if abs(x-560)>85 and all(abs(x-a)>46 or abs(y-b)>20 for a,b,_ in L):L.append((x,y,.95))
    for x,y in((430,1262),(500,1278),(580,1266),(655,1282),(360,1282),(730,1264)):L.append((x,y,1.05))
    for x,y,z in sorted(L,key=lambda v:v[1]):tent(d1,d2,x*K,y*K,z*K,(122,72,56) if y<800 else (112,120,78))
    tent(d1,d2,560*K,432*K,2.3*K,(150,52,40))
    x,y=850*K,520*K;d1.ellipse([x-30,y-14,x+44,y+26],fill=140);d2.ellipse([x-30,y-20,x+30,y+20],fill=(150,122,86,255));d2.ellipse([x-20,y-13,x+20,y+12],fill=(18,30,38,255));d2.ellipse([x-14,y-4,x+14,y+11],fill=(40,86,104,255))
    for x,y in((880,500),(902,524),(826,498),(894,552),(870,478),(918,498)):palm(d1,d2,x*K,y*K,2.4)
    for _ in range(46):
        x,y=q.uniform(60,1040)*K,q.uniform(470,1330)*K;z=q.uniform(4,9);d1.ellipse([x-z,y,x+z*2,y+z],fill=90);d2.ellipse([x-z,y-z*.7,x+z,y+z*.5],fill=(74,78,44,255));d2.ellipse([x-z*.5,y-z*.8,x+z*.7,y],fill=(96,98,56,255))
im=things(paint(M,np.zeros((H,W),'f4'),(112,86,58),.8),F2);im.save('field.jpg',quality=88);im.resize((1080,1920),3).save('terrain.jpg',quality=90)
# --- Зу-Хусса / Зу-ль-Касса: лагерь отступников на склоне, спуск к югу (к Медине)
M=np.clip(1.15*G(dist(p((-60,330),(260,300),(560,330),(860,300),(1140,360))),110)+.8*G(dist(p((-40,560),(70,760),(30,980))),70)+.8*G(dist(p((1130,520),(1030,700),(1080,900))),70)+(noise(90)-.5)*.35-.04,0,1)
def F3(d1,d2):
    L=[]
    for _ in range(90):
        x,y=q.uniform(270,820),q.uniform(480,590)
        if len(L)<20 and all(abs(x-a)>48 or abs(y-b)>24 for a,b in L):L.append((x,y))
    for x,y in sorted(L,key=lambda v:v[1]):tent(d1,d2,x*K,y*K,1.05*K,(122,72,56))
    for _ in range(40):
        x,y=q.uniform(120,980)*K,q.uniform(640,1330)*K;z=q.uniform(4,9);d1.ellipse([x-z,y,x+z*2,y+z],fill=90);d2.ellipse([x-z,y-z*.7,x+z,y+z*.5],fill=(74,78,44,255));d2.ellipse([x-z*.5,y-z*.8,x+z*.7,y],fill=(96,98,56,255))
im=things(paint(M,np.zeros((H,W),'f4'),(112,86,58),.8),F3);im.save('qassa.jpg',quality=88)
o=Image.new('RGB',(1080,960));[o.paste(Image.open(f).resize((540,960)),(i*540,0)) for i,f in enumerate(('qassa.jpg','field.jpg'))];o.save('/tmp/claude-0/s/702691869157/scratchpad/geo.jpg')
