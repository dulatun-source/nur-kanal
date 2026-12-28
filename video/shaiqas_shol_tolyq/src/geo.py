# Карты «Опасного броска» (Акрам, гл. 27, карты 15 и 16): sham — Шам и Ирак (север вверху, долгота/широта), quq — оазис Куракир, kum — барханы, tobe — два холма у скрытого источника. Стан — из полной «Уәләжа». Остальное — общее.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(93);Y,X=np.mgrid[0:H,0:W].astype('f4')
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
def house(d1,d2,x,y,z=1):
    w=q.uniform(8,12)*z;c=q.uniform(.85,1.1);C=lambda t:tuple(int(v*c) for v in t)+(255,);d1.rectangle([x-w,y,x+w*2.4,y+w*1.6],fill=150);d2.rectangle([x-w*1.4,y-w,x+w*1.4,y+w*.3],fill=C((226,186,128)));d2.rectangle([x-w*1.4,y+w*.3,x+w*1.4,y+w*1.3],fill=C((150,112,72)));d2.rectangle([x-w*.25,y+w*.6,x+w*.25,y+w*1.3],fill=C((70,44,26)))
def tent(d1,d2,x,y,z,c=(74,50,40)):
    w,h=26*z,24*z;d1.polygon([(x-w,y),(x+w*1.7,y+h*.7),(x+w,y)],fill=170);k=lambda f:tuple(min(255,int(v*f)) for v in c)+(255,)
    d2.polygon([(x-w*1.15,y),(x-w*.35,y-h),(x+w*.05,y)],fill=k(1.35));d2.polygon([(x-w*.35,y-h),(x+w*.55,y-h*.9),(x+w*1.15,y),(x+w*.05,y)],fill=k(.95));d2.polygon([(x-w*.62,y),(x-w*.35,y-h*.72),(x-w*.14,y)],fill=(24,15,11,255))
    d2.line([(x-w*.35,y-h),(x+w*.55,y-h*.9)],fill=k(1.8),width=2)
p=lambda *L:[(x*K,y*K) for x,y in L];Z=np.zeros((H,W),'f4')
def bush(d1,d2,n,ok):
    for _ in range(n):
        x,y=q.uniform(40,1050),q.uniform(330,1450)
        if not ok(x,y):continue
        x*=K;y*=K;z=q.uniform(4,9);d1.ellipse([x-z,y,x+z*2,y+z],fill=90);d2.ellipse([x-z,y-z*.7,x+z,y+z*.5],fill=(74,78,44,255));d2.ellipse([x-z*.5,y-z*.8,x+z*.7,y],fill=(96,98,56,255))
def tents(d1,d2,n,x0,x1,y0,y1,c,z=1.05,dx=50,dy=26,ok=lambda x,y:True):
    L=[]
    for _ in range(n*30):
        x,y=q.uniform(x0,x1),q.uniform(y0,y1)
        if len(L)<n and ok(x,y) and all(abs(x-a)>dx or abs(y-b)>dy for a,b in L):L.append((x,y))
    for x,y in sorted(L,key=lambda v:v[1]):tent(d1,d2,x*K,y*K,z*K,c)
def wall(d1,d2,x0,y0,x1,y1,h,c=(176,136,92),t=7):  # стена прямоугольником: дальняя, боковые, ближняя
    f=lambda k:tuple(min(255,int(v*k)) for v in c)+(255,);a=[v*K for v in(x0,y0,x1,y1)];h*=K;t*=K
    d1.rectangle([a[0]-t,a[3]-2,a[2]+t*3,a[3]+h*.9],fill=170);d1.rectangle([a[0],a[1],a[2],a[1]+h],fill=120);d1.rectangle([a[0],a[1],a[0]+h*.8,a[3]],fill=110)
    d2.rectangle([a[0]-t,a[1]-h,a[2]+t,a[1]-h+t],fill=f(1.3));d2.rectangle([a[0]-t,a[1]-h+t,a[2]+t,a[1]],fill=f(.72))
    for x in(a[0]-t,a[2]):d2.rectangle([x,a[1]-h,x+t,a[3]],fill=f(1.18))
    d2.rectangle([a[0]-t,a[3]-h,a[2]+t,a[3]-h+t],fill=f(1.35));d2.rectangle([a[0]-t,a[3]-h+t,a[2]+t,a[3]],fill=f(.8))
    for y in np.arange(a[3]-h+t+8,a[3],9):d2.line([(a[0]-t,y),(a[2]+t,y)],fill=f(.68),width=1)
    for yy in(a[1]-h,a[3]-h):
        for x in np.arange(a[0]-t,a[2]+t-6,20):d2.rectangle([x,yy-8,x+11,yy],fill=f(1.25))
def fbmx(D,a,c):return D+(noise(c)-.5)*a+(noise(max(8,c//4))-.5)*a*.35
def water(im,m,deep=(18,54,74),lite=(38,92,108)):  # m — глубина 0..1
    a=np.asarray(im).astype('f4');w=np.clip(m*6,0,1)[...,None];c=np.array(lite,'f4')*(1-np.clip(m,0,1)[...,None])+np.array(deep,'f4')*np.clip(m,0,1)[...,None]
    c=c*(.82+.25*noise(60)+.12*noise(9))[...,None];return Image.fromarray(np.clip(a*(1-w)+c*w,0,255).astype('u1'))
def poly(P,w=0):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon([(x*K,y*K) for x,y in P],fill=255);return m
def inside(P):  # расстояние внутрь многоугольника со знаком
    m=np.asarray(poly(P))>0;D=dist(p(*P,P[0]));return np.where(m,D,-D)
import sys
def green(im,w,c=(62,82,40)):
    a=np.asarray(im).astype('f4');w=np.clip(w*(.6+.6*noise(26)),0,.82)[...,None];return Image.fromarray(np.clip(a*(1-w)+np.array(c,'f4')*(.75+.6*noise(12))[...,None]*w,0,255).astype('u1'))
def boat(d2,x,y,z,s=0):
    x,y,z=x*K,y*K,z*K;d2.ellipse([x-24*z,y+1*z,x+26*z,y+11*z],fill=(8,26,38,140));d2.polygon([(x-25*z,y-6*z),(x+25*z,y-6*z),(x+17*z,y+6*z),(x-17*z,y+6*z)],fill=(92,58,32,255));d2.polygon([(x-22*z,y-5*z),(x+22*z,y-5*z),(x+16*z,y),(x-16*z,y)],fill=(52,32,20,255))
WH=(206,190,164)
def stall(d1,d2,x,y,z,c):
    x*=K;y*=K;z*=K;d1.rectangle([x-20*z,y-2*z,x+27*z,y+13*z],fill=140);d2.rectangle([x-19*z,y,x+19*z,y+10*z],fill=(96,64,38,255))
    for i in range(5):d2.rectangle([x-20*z+i*8*z,y-14*z,x-12*z+i*8*z,y+z],fill=c if i%2==0 else (226,206,170,255))
    for i,f in enumerate(((206,130,48),(150,52,44),(112,132,58),(214,180,92))):d2.ellipse([x-17*z+i*9*z,y+2*z,x-10*z+i*9*z,y+8*z],fill=f+(255,))
def fort(d1,d2,x0,y0,x1,y1,h,c,t=8,z=1):
    d2.rectangle([x0*K,(y0-h*.7)*K,x1*K,y1*K],fill=tuple(int(v*.74) for v in c)+(255,));wall(d1,d2,x0,y0,x1,y1,h,c,t=t);f=lambda k:tuple(min(255,int(v*k)) for v in c)+(255,)
    a,b=(x0+x1)/2,(y0+y1)/2-h*.45;w=(x1-x0)*.24;e=(y1-y0)*.16;d2.rectangle([(a-w)*K,(b-e)*K,(a+w)*K,(b+e*.5)*K],fill=f(1.25));d2.rectangle([(a-w)*K,(b+e*.5)*K,(a+w)*K,(b+e*1.7)*K],fill=f(.82));d2.ellipse([(a-e*.9)*K,(b-e*1.4)*K,(a+e*.9)*K,(b+e*.2)*K],fill=f(1.4))
    for i in range(-3,4):d2.rectangle([(a+i*w*.27-w*.06)*K,(b+e*.75)*K,(a+i*w*.27+w*.06)*K,(b+e*1.7)*K],fill=f(.35))
    T=h*.52
    for x,y in((x0,y0),(x1,y0),(x0,y1),(x1,y1)):
        d1.rectangle([(x-T)*K,(y-h*.5)*K,(x+T*2.2)*K,(y+h*.5)*K],fill=140);d2.rectangle([(x-T)*K,(y-h*1.75)*K,(x+T)*K,y*K],fill=f(.8));d2.rectangle([(x-T*1.12)*K,(y-h*1.95)*K,(x+T*1.12)*K,(y-h*1.55)*K],fill=f(1.35))
    g=h*.62;d2.rectangle([(a-g)*K,(y1-h*.75)*K,(a+g)*K,y1*K],fill=(52,32,18,255));d2.ellipse([(a-g)*K,(y1-h*1.15)*K,(a+g)*K,(y1-h*.35)*K],fill=(52,32,18,255))
def road(im,D,w=46,c=(158,126,86)):
    a=np.asarray(im).astype('f4');k=(np.clip((w-D-(noise(30)-.5)*12)/12,0,1)*.6)[...,None];return Image.fromarray(np.clip(a*(1-k)+np.array(c,'f4')*(.85+.25*noise(16))[...,None]*k,0,255).astype('u1'))
def town(d1,d2,x0,x1,y0,y1,z,n,ok=lambda x,y:True,pal=.2):
    L=[]
    for _ in range(n):
        x,y=q.uniform(x0,x1),q.uniform(y0,y1)
        if ok(x,y) and all(abs(x-u)>15*z or abs(y-v)>13*z for u,v in L):L.append((x,y))
    for x,y in sorted(L,key=lambda k:k[1]):palm(d1,d2,x*K,y*K,z*1.15) if q.random()<pal else house(d1,d2,x*K,y*K,z)

LL=lambda lo,la:((lo-34.3)*96+10,900-(la-32.5)*114)
def blur(a,s):  # размытие через 1/4 размера, float
    m=a.max()+1e-6;b=Image.fromarray(np.clip(a/m*255,0,255).astype('u1')).filter(ImageFilter.GaussianBlur(s));return np.asarray(Image.fromarray(np.asarray(b).astype('f4')).resize((W//4,H//4),4).resize((W,H),3))/255*m
def curve(L,n=6):  # сглаживание
    P=[L[0]]+list(L)+[L[-1]];o=[]
    for i in range(1,len(P)-2):
        for t in np.linspace(0,1,n,endpoint=False):o.append(tuple(.5*(2*P[i][k]+(P[i+1][k]-P[i-1][k])*t+(2*P[i-1][k]-5*P[i][k]+4*P[i+1][k]-P[i+2][k])*t*t+(3*P[i][k]-P[i-1][k]-3*P[i+1][k]+P[i+2][k])*t**3) for k in(0,1)))
    return o+[L[-1]]
EU=[LL(*v) for v in[(38,39),(37.9,37.3),(38.1,36.4),(39,35.95),(39.8,35.5),(40.4,35.1),(40.9,34.4),(41.9,34.4),(42.6,33.9),(43.3,33.45),(43.8,33.3),(44.2,32.8),(44.4,32.1),(45,31.5),(46.2,31)]]
TI=[LL(*v) for v in[(41.5,38),(42.8,36.8),(43.3,35.8),(43.5,34.9),(43.9,34.1),(44.4,33.3),(45,32.7),(46.5,32.4)]]
CO=[LL(*v) for v in[(33,31.0),(34.3,31.4),(34.75,32.1),(35.0,32.9),(35.4,33.6),(35.75,34.3),(35.85,35),(35.75,35.8),(36.1,36.5),(35.5,37),(33,37.2)]]
AQ=[LL(*v) for v in[(34.2,26.5),(34.75,28.2),(35.0,29.5),(34.8,29.4),(34.3,28.2),(33,28)]]
JO=[LL(*v) for v in[(35.6,33.2),(35.6,32.8),(35.55,32.1),(35.5,31.7),(35.45,31.1)]]
def sham():
    X1,Y1=X/K,Y/K;d=np.minimum(dist(p(*curve(EU))),dist(p(*curve(TI))))+(noise(30)-.5)*9;j=dist(p(*JO))
    m=np.clip(G(dist(p(LL(35.7,28),LL(35.9,31),LL(35.95,33.2),LL(36.4,34.2),LL(36.3,36))),60)*1.1+G(dist(p(LL(36.4,33.7),LL(37.4,34.3),LL(38.6,34.8),LL(39.6,35.2))),26)*.8+(noise(110)-.5)*.5,0,1)
    im=paint(m,Z,(112,86,58),.8);im=green(im,np.clip(1.35-d/34,0,.8));im=green(im,np.clip(1.2-dist(p(*CO))/46,0,.6));im=green(im,np.clip(1.2-np.hypot(X1-LL(36.3,33.5)[0],Y1-LL(36.3,33.5)[1])/30,0,.8))
    im=water(im,np.clip((7.5-d)/6,0,1),(16,56,82),(30,84,108));D=np.maximum(inside(curve(CO)),inside(curve(AQ)))+(noise(26)-.5)*8;im=water(im,np.clip(D/60,0,1),(8,34,62),(24,72,98))
    im=water(im,np.clip((3.2-j)/3,0,1),(16,56,82),(30,84,108))
    for lo,la,a,b in((35.6,32.8,5,8),(35.48,31.5,6,26)):x,y=LL(lo,la);im=water(im,np.clip(1.2-np.hypot((X1-x)/a,(Y1-y)/b),0,1),(12,44,72),(24,72,98))
    def F(d1,d2):
        for lo,la,n in((36.3,33.5,10),(36.48,32.5,6),(44.4,32,8),(43.5,32.55,4),(39.87,29.8,4),(38.28,34.55,5),(39.0,35.95,5),(40.9,34.4,4),(36.7,34.75,6),(44.55,33.1,8),(37.15,36.2,6),(39.05,34.5,2),(41.0,33.54,0),(39.47,34.4,0),(36.57,28.4,3),(40.4,35.15,3)):
            x0,y0=LL(lo,la)
            for i in range(9 if n>0 else 6 if lo==41 else 0):t,w=q.uniform(0,6.28),q.uniform(6,20);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,.6)
            for x,y in sorted([(x0+q.normal(0,8),y0+q.normal(0,6)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.55)
    things(im,F).save('sham.jpg',quality=90);Image.open('sham.jpg').save('terrain.jpg',quality=88)
def quq():
    e=np.hypot((X/K-540)/1.5,Y/K-690);im=paint(np.clip((noise(100)-.5)*.5+np.clip((e-470)/160,0,1)*.6,0,1),Z,(120,92,60),.8);im=green(im,np.clip(1.5-e/190,0,.75));P=np.hypot((X/K-540)/1.9,Y/K-640)+(noise(40)-.5)*16
    im=water(im,np.clip((56-P)/30,0,1),(16,56,82),(34,90,110));im=road(im,dist(p((1140,1000),(800,960),(600,900))),22);im=road(im,dist(p((-60,420),(120,560),(330,760),(560,900))),22)
    def F(d1,d2):
        A=[]
        for _ in range(1500):
            x,y=q.uniform(170,910),q.uniform(480,800);D=np.hypot((x-540)/1.9,y-640)
            if 74<D and np.hypot((x-540)/1.5,y-690)<225 and y<765 and all(abs(x-u)>38 or abs(y-v)>24 for u,v in A):A.append((x,y))
        for x,y in sorted(A,key=lambda k:k[1])[:70]:palm(d1,d2,x*K,y*K,2.5)
        for x,y in((330,850),(760,840)):d1.ellipse([(x-26)*K,(y-10)*K,(x+40)*K,(y+20)*K],fill=130);d2.ellipse([(x-26)*K,(y-16)*K,(x+26)*K,(y+16)*K],fill=(150,122,88,255));d2.ellipse([(x-17)*K,(y-10)*K,(x+17)*K,(y+9)*K],fill=(20,52,70,255))
        bush(d1,d2,60,lambda x,y:np.hypot((x-540)/1.5,y-690)>280)
    things(im,F).save('quq.jpg',quality=88)
def kum():
    w=noise(560)*190+noise(200)*62+34*np.sin(X/K/190);u=np.abs(((Y/K+w+.22*X/K)/104)%1);h=np.where(u<.72,(u/.72)**1.4,1-np.clip((u-.72)/.28,0,1)**.8);h=blur(h,4)*(.55+.75*noise(200))
    rp=np.sin((Y/K+noise(60)*22+.35*X/K)*1.15)*.012*(.4+noise(90));gy,gx=np.gradient((h+rp)*120*K/2);s=np.clip(.92+gx*.10-gy*.17,.42,1.42);f=(noise(300)*.5+noise(24)*.5)
    im=np.array((132,97,60),'f4')*(.82+.3*f)[...,None]*s[...,None]*(.96+.08*r.random((H,W,1)));things(Image.fromarray(np.clip(im,0,255).astype('u1')),lambda a,b:None).save('kum.jpg',quality=88)
HL=[(385,650,158),(700,640,148)]
def tobe():  # холмы нарисованы сбоку: освещённый левый склон, тёмный правый, тень
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(90)-.5)*.4+np.clip((400-Y1)/140,0,1)*.5,0,1),Z,(122,92,58),.8);a=np.asarray(im).astype('f4');n1,n2=noise(70)-.5,noise(16)-.5
    for x,y,w in HL:
        sh=np.clip(1.15-np.hypot((X1-x-w*.55)/(w*1.15),(Y1-y-w*.1)/(w*.34)),0,1);a*=(1-.62*blur(sh,8))[...,None]
        u=(X1-x)/w;e=1-np.clip(np.abs(u),0,1);top=y-w*1.02*(3*e*e-2*e**3)**.8+(n1*16+n2*7)*np.clip(e*5,0,1);bot=y+w*.2*np.sqrt(np.clip(1-u*u,0,1))+n2*8;m=np.clip((Y1-top)/2.2,0,1)*np.clip((bot-Y1)/7,0,1)*(np.abs(u)<1)
        v=np.clip((u+.12*(Y1-y)/w+n1*.5+n2*.12)*1.9+.5,0,1);v=v*v*(3-2*v);L=1.16-.74*v+n2*.3+.12*np.clip((y-Y1)/w,0,1);c=np.array((138,103,66),'f4')*np.clip(L,.3,1.5)[...,None]*(.94+.12*r.random((H,W,1)));a=a*(1-m[...,None])+c*m[...,None]
    def F(d1,d2):bush(d1,d2,46,lambda x,y:y>820 and np.hypot(x-560,y-900)>150)
    things(Image.fromarray(np.clip(a,0,255).astype('u1')),F).save('tobe.jpg',quality=88)
A=dict(sham=sham,quq=quq,kum=kum,tobe=tobe)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(87);A[n]()
