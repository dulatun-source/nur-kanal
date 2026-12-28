# Карты «Соңғы жылдары» (Акрам, гл. 37): alan — площадь в Хомсе, ui — дом Халида, keng — от Египта до Ирака. sham, jaz, hijaz, madina, qins, jab взяты из прежних роликов. Север вверху.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(57);Y,X=np.mgrid[0:H,0:W].astype('f4')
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

EL=lambda lo,la:((lo-34.2)*230,850-(la-34.2)*235)
def wat(im,D,w):return water(im,np.clip((w-D)/6,0,1),(16,56,82),(30,84,108))
def sham():
    X1,Y1=X/K,Y/K;E=lambda *L:p(*curve([EL(*v) for v in L]));R1=dist(E((35.75,32.2),(35.9,33.0),(36.05,33.5),(36.3,34.0),(36.5,34.6)));R2=dist(E((36.2,33.62),(36.6,33.78),(37.1,34.02),(37.7,34.35),(38.3,34.68),(39.2,35.0)));R3=dist(E((36.0,34.0),(36.0,34.6),(36.15,35.4),(36.2,36.2)));R4=dist(E((36.9,33.9),(37.6,34.0),(38.3,34.25)))
    m=np.clip(G(R1,70)+G(R2,38)*1.05+G(R3,42)*.9+G(R4,26)*.5+(noise(120)-.5)*.5,0,1);im=paint(m,Z,(114,87,58),.85)
    eu=dist(E((37.9,37),(38.1,36.4),(39,35.95),(39.8,35.5),(40.4,35.1),(40.9,34.4)))+(noise(30)-.5)*10;j=dist(E((35.62,33.2),(35.6,32.8),(35.55,32.1),(35.5,31.5)))
    C=[EL(*v) for v in((34,31),(34.6,31.8),(35.0,32.9),(35.4,33.6),(35.75,34.3),(35.87,34.9),(35.78,35.6),(36,36.5),(34,37))];D=inside(curve(C))+(noise(26)-.5)*10
    im=green(im,np.clip(1.35-eu/44,0,.8));im=green(im,np.clip(1.15+D/60,0,.6)*(D<20));im=green(im,np.clip(1.25-np.hypot(X1-EL(36.36,33.5)[0],(Y1-EL(0,33.5)[1])*1.2)/58,0,.85));im=green(im,np.clip(1.1-np.hypot((X1-420)/1.5,Y1-1190)/90,0,.45));im=green(im,np.clip(1.15-np.hypot(X1-580,Y1-725)/42,0,.6))
    for lo,la in((39.07,34.5),(38.57,34.63),(38.87,34.89),(38.75,35.2),(38.28,34.55),(37.24,34.23)):x,y=EL(lo,la);im=green(im,np.clip(1.1-np.hypot(X1-x,Y1-y)/26,0,.7))
    im=wat(im,eu,10);im=water(im,np.clip(D/60,0,1),(8,34,62),(24,72,98));im=wat(im,j,4)
    x,y=EL(35.6,32.8);im=water(im,np.clip(1.2-np.hypot((X1-x)/13,(Y1-y)/21),0,1),(12,44,72),(24,72,98))
    def F(d1,d2):
        for lo,la,n in((36.3,33.5,20),(36.52,33.62,7),(36.48,32.52,16),(36.72,34.73,12),(39.07,34.5,6),(38.57,34.63,7),(38.87,34.89,6),(38.75,35.2,5),(38.28,34.55,14),(37.24,34.23,8),(36.96,34.18,6),(36.16,36.2,20),(34.96,31.68,6),(35.23,31.78,9),(35.72,32.72,5),(36.75,35.13,8),(37.16,36.2,9),(36.21,34.0,6),(39.0,35.95,8),(36.0,32.95,5),(35.47,32.51,8),(35.67,32.44,8),(35.5,32.8,6),(35.95,33.87,8)):
            x0,y0=EL(lo,la)
            for i in range(8):t,w=q.uniform(0,6.28),q.uniform(14,34);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,.8)
            for x,y in sorted([(x0+q.normal(0,13+n*.3),y0+q.normal(0,8+n*.2)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.7)
    things(im,F).save('sham.jpg',quality=90);Image.open('sham.jpg').save('terrain.jpg',quality=88)
def camp6(d1,d2,cx,cy,n,sx,sy,c):
    L=[]
    for _ in range(n*30):
        x,y=cx+q.uniform(-sx,sx),cy+q.uniform(-sy,sy)
        if len(L)<n and all(abs(x-a)>30 or abs(y-b)>20 for a,b in L):L.append((x,y))
    for x,y in sorted(L,key=lambda v:v[1]):tent(d1,d2,x*K,y*K,.62*K,c)
ST=(168,146,116)
f_=lambda c,k:tuple(min(255,int(v*k)) for v in c)+(255,)
def church(d1,d2,x,y,z,c=(214,196,164)):
    d1.rectangle([(x-30*z)*K,y*K,(x+52*z)*K,(y+12*z)*K],fill=160);d2.rectangle([(x-32*z)*K,(y-34*z)*K,(x+32*z)*K,(y-10*z)*K],fill=f_(c,1.1));d2.rectangle([(x-32*z)*K,(y-10*z)*K,(x+32*z)*K,(y+10*z)*K],fill=f_(c,.75));d2.ellipse([(x-15*z)*K,(y-50*z)*K,(x+15*z)*K,(y-20*z)*K],fill=f_(c,1.22))
    for i in range(-3,4):d2.rectangle([(x+i*9*z-2*z)*K,(y-6*z)*K,(x+i*9*z+2*z)*K,(y+10*z)*K],fill=(58,44,32,255))

BS=(118,108,100)  # тёмный камень Хомса
def ringwall(d1,d2,cx,cy,rx,ry,h,front,gates=(),t=10):
    f=lambda k:tuple(min(255,int(v*k)) for v in BS)+(255,);A=np.arange(0,np.pi,.006) if front else np.arange(np.pi,2*np.pi,.006)
    if front:d1.polygon([((cx+np.cos(a)*(rx+6))*K,(cy+np.sin(a)*(ry+22))*K) for a in A]+[((cx+np.cos(a)*(rx-8))*K,(cy+np.sin(a)*(ry-8))*K) for a in A[::-1]],fill=170)
    for a in sorted(A,key=lambda a:np.sin(a)):
        x,y=cx+np.cos(a)*rx,cy+np.sin(a)*ry;k=.72+.26*np.cos(a+.9) if front else .62
        d2.rectangle([(x-1.6)*K,(y-h)*K,(x+1.6)*K,y*K],fill=f(k+.25));d2.rectangle([(x-1.8)*K,(y-h-4)*K,(x+1.8)*K,(y-h+4)*K],fill=f(1.5))
    for i in range(24):
        a=i/24*2*np.pi+.13
        if (np.sin(a)>=0)!=front or any(abs((a-g+np.pi)%(2*np.pi)-np.pi)<.16 for g in gates):continue
        x,y=cx+np.cos(a)*rx,cy+np.sin(a)*ry;d1.rectangle([(x-10)*K,(y-8)*K,(x+24)*K,(y+10)*K],fill=130);d2.rectangle([(x-11)*K,(y-h-16)*K,(x+11)*K,(y+2)*K],fill=f(1.05));d2.rectangle([(x-13)*K,(y-h-23)*K,(x+13)*K,(y-h-11)*K],fill=f(1.65))
    for g in gates:
        if (np.sin(g)>=-.01)!=front:continue
        x,y=cx+np.cos(g)*rx,cy+np.sin(g)*ry
        for u in(-22,22):d2.rectangle([(x+u-10)*K,(y-h-16)*K,(x+u+10)*K,(y+3)*K],fill=f(1.1));d2.rectangle([(x+u-12)*K,(y-h-24)*K,(x+u+12)*K,(y-h-11)*K],fill=f(1.7))
        d2.rectangle([(x-12)*K,(y-24)*K,(x+12)*K,(y+3)*K],fill=(38,24,16,255));d2.ellipse([(x-12)*K,(y-36)*K,(x+12)*K,(y-12)*K],fill=(38,24,16,255))
GT=(-np.pi/2,0.0,np.pi/2,np.pi)  # Растан — север, Дурайб — восток, Масдуд — юг, Худ — запад
def homs():
    X1,Y1=X/K,Y/K;CX,CY,RX,RY=540,900,232,196;im=paint(np.clip((noise(110)-.5)*.4,0,1),Z,(104,86,54),.7);im=green(im,np.clip(.5+(noise(120)-.5)*1.1,0,.62))
    rv=p((90,260),(120,420),(60,600),(110,800),(70,980),(130,1180),(80,1380),(120,1600));D=dist(rv)+(noise(26)-.5)*9;im=green(im,np.clip(1.3-D/50,0,.85));im=wat(im,D,13)
    for P in(((540,700),(545,560),(530,400),(560,220)),((772,900),(900,905),(1140,880)),((540,1096),(530,1250),(560,1420),(550,1600)),((308,900),(200,905),(-40,930))):im=road(im,dist(p(*P)),14)
    e=np.hypot((X1-CX)/(RX+22),(Y1-CY-4)/(RY+22));mo=np.clip((.055-np.abs(e-1))/.03,0,1)  # ров
    a=np.asarray(im).astype('f4');k=mo[...,None]*.9;im=Image.fromarray(np.clip(a*(1-k)+np.array((34,46,48),'f4')*k,0,255).astype('u1'))
    def F(d1,d2):
        global q;q=np.random.default_rng(12)
        for _ in range(150):
            x,y=q.uniform(10,1070),q.uniform(300,1480);z=q.uniform(18,30)
            if (x<250 and x>150 or x>1000) and abs(y-905)>60:palm(d1,d2,x*K,y*K,1.3)
        d2.ellipse([(CX-RX)*K,(CY-RY)*K,(CX+RX)*K,(CY+RY)*K],fill=(98,84,66,255));ringwall(d1,d2,CX,CY,RX,RY,36,False,GT)
        for g in GT:
            x,y=CX+np.cos(g)*(RX+22),CY+4+np.sin(g)*(RY+22);v=abs(np.cos(g))>.5;d2.rectangle([(x-(18 if v else 11))*K,(y-(9 if v else 18))*K,(x+(18 if v else 11))*K,(y+(9 if v else 18))*K],fill=(122,88,54,255))
        L=[]
        for _ in range(9000):
            x,y=q.uniform(310,770),q.uniform(715,1085)
            if np.hypot((x-CX)/(RX-20),(y-CY-4)/(RY-24))>1 or y>CY and np.hypot((x-CX)/(RX-20),(y+30-CY)/(RY-30))>1 and y>1050 or abs(x-540)<13 or abs(y-900)<12 or np.hypot((x-460)/1.2,y-985)<56 or np.hypot((x-625)/1.4,y-820)<36:continue
            if all(abs(x-u)>21 or abs(y-v)>18 for u,v in L):L.append((x,y))
        for x,y in sorted(L,key=lambda k:k[1]):house(d1,d2,x*K,y*K,.95)
        church(d1,d2,625,838,1.05)
        d1.ellipse([396*K,950*K,540*K,1040*K],fill=150);d2.ellipse([398*K,942*K,522*K,1024*K],fill=(112,96,70,255));d2.ellipse([410*K,938*K,510*K,1002*K],fill=(134,116,84,255));fort(d1,d2,424,944,496,984,20,(150,136,118),t=5)  # цитадель на холме
        ringwall(d1,d2,CX,CY,RX,RY,36,True,GT)
    im=green(im,np.clip(.55+(noise(90)-.5)*1.2,0,.55)*np.clip((e-1.12)*8,0,1)*np.clip(D/14-1,0,1),(74,108,44));things(im,F).save('homs.jpg',quality=90)

def ant():
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.42+np.clip((330-Y1)/60,0,1)*.9+np.clip((X1-1010+(noise(90)-.5)*90)/80,0,1)*.6,0,1),Z,(108,88,56),.8);im=green(im,np.clip(.5+(noise(120)-.5)*1.1,0,.6),(64,92,42));rv=p((-20,610),(200,590),(480,612),(760,590),(1100,606));D=dist(rv)+(noise(26)-.5)*8;im=green(im,np.clip(1.3-D/40,0,.8));im=wat(im,D,11);im=road(im,dist(p((540,540),(540,800),(530,1150),(545,1600))),20)
    def F(d1,d2):
        d2.rectangle([110*K,370*K,970*K,530*K],fill=(104,86,66,255));town(d1,d2,130,950,375,505,1.05,340,ok=lambda x,y:np.hypot((x-540)/1.7,y-455)>42,pal=.1);church(d1,d2,540,474,1.3);wall(d1,d2,110,380,970,540,32,(156,140,122),t=8)
        for x in(110,290,485,595,790,970):d2.rectangle([(x-14)*K,492*K,(x+14)*K,544*K],fill=(130,116,100,255));d2.rectangle([(x-17)*K,483*K,(x+17)*K,498*K],fill=(200,182,158,255))
        d2.rectangle([524*K,512*K,556*K,541*K],fill=(46,29,18,255));d2.ellipse([524*K,498*K,556*K,526*K],fill=(46,29,18,255));d2.rectangle([524*K,588*K,556*K,628*K],fill=(150,132,110,255))
        bush(d1,d2,60,lambda x,y:y>640 and abs(x-540)>60)
    things(im,F).save('ant.jpg',quality=90)
def jab():
    X1,Y1=X/K,Y/K;h=np.exp(-(((X1-300)/210)**2+((Y1-430)/110)**2));im=paint(np.clip((noise(110)-.5)*.42+h*.95,0,1),Z,(108,90,54),.8);im=green(im,np.clip(.66+(noise(120)-.5)*1.0,0,.72)*(1-h*.7),(70,102,42));rv=p((1100,420),(900,520),(860,700),(980,900),(1100,1000));D=dist(rv)+(noise(26)-.5)*9;im=green(im,np.clip(1.3-D/50,0,.85));im=wat(im,D,10);im=road(im,dist(p((640,250),(600,600),(520,900),(560,1300),(620,1600))),20)
    def F(d1,d2):
        c=lambda:(70,50,38) if q.random()<.5 else (56,78,54)
        for x0,y0,n,sx,sy in((210,700,12,140,60),(230,1290,16,170,70),(850,1240,18,170,80),(800,330,8,120,40)):tents(d1,d2,n,x0-sx,x0+sx,y0-sy,y0+sy,c(),1.1)
        tent(d1,d2,540*K,860*K,3.0*K,(62,96,66));tent(d1,d2,350*K,890*K,1.7*K,(84,56,42));tent(d1,d2,740*K,890*K,1.7*K,(84,56,42))
        bush(d1,d2,50,lambda x,y:y>520 and (x<120 or x>960))
        for _ in range(18):
            y=q.uniform(470,960);palm(d1,d2,(np.interp(y,(420,520,700,900,1000),(1100,900,860,980,1100))+q.choice((-1,1))*q.uniform(26,56))*K,y*K,1.5)
    things(im,F).save('jab.jpg',quality=90)
def jol():
    X1,Y1=X/K,Y/K;m=np.clip((noise(110)-.5)*.42+np.clip((190-X1+(noise(90)-.5)*140)/110,0,1)*.9+np.clip((X1-960+(noise(90)-.5)*120)/110,0,1)*.6,0,1);im=paint(m,Z,(112,90,58),.9);im=green(im,np.clip(.42+(noise(120)-.5)*1.1,0,.6)*(1-m*.7),(66,92,42));im=road(im,dist(p((560,150),(545,500),(520,850),(560,1200),(530,1600))),26)
    things(im,lambda a,b:bush(a,b,120,lambda x,y:abs(x-540)>330 or q.random()<.06)).save('jol.jpg',quality=90)
# равнина Ярмука: запад — ущелье Раккад, юг — каньон Ярмука, ручей Аллан, холм Джуму'а, лавовые холмы Азра на востоке
RQ=[(236,250),(214,420),(176,600),(186,760),(130,930),(112,1080),(70,1230),(40,1330)];YR=[(-30,1390),(40,1332),(170,1356),(290,1316),(420,1352),(560,1306),(700,1330),(820,1290),(900,1200),(1000,1100),(1100,1040)];AL=[(352,240),(330,480),(352,700),(318,900),(340,1100),(300,1230),(292,1316)]
def yar():
    X1,Y1=X/K,Y/K;a=dist(p(*curve(RQ)))+(noise(44)-.5)*22;b=dist(p(*curve(YR)))+(noise(44)-.5)*24;al=dist(p(*curve(AL)))+(noise(26)-.5)*8
    w=np.clip((Y1-300)/500,0,1)*16+24;ga=np.clip(1.25-a/w,0,1);gb=np.clip(1.25-b/40,0,1);g=np.maximum(ga,gb);hl=np.exp(-(((X1-600)/74)**2+((Y1-640)/52)**2));az=np.clip((X1-930+(noise(90)-.5)*140)/80,0,1)*np.clip((1000-Y1)/120,0,1)
    im=paint(np.clip((noise(120)-.5)*.3+g*1.0+hl*.8+az*1.05,0,1),np.clip(az*.75,0,1),(118,98,60),.8);im=green(im,np.clip(.5+(noise(130)-.5)*1.1,0,.6)*(1-np.clip(g+hl*.6+az,0,1)),(76,100,44))
    A=np.asarray(im).astype('f4');k=np.clip(g*1.35-.25,0,1)[...,None];A=A*(1-k*.72)+np.array((30,20,15),'f4')*k*.72
    ed=np.clip(1-np.abs(g-.16)/.13,0,1)[...,None];A=A+np.array((58,44,26),'f4')*ed*.8;im=Image.fromarray(np.clip(A,0,255).astype('u1'))
    im=wat(im,a,5);im=wat(im,b,8);im=green(im,np.clip(1.2-al/22,0,.7)*(1-g));im=wat(im,al,5);im=road(im,dist(p((720,240),(700,480),(760,760),(860,980),(1100,1060)))+g*60,11)
    things(im,lambda d1,d2:bush(d1,d2,60,lambda x,y:x>860 and y<1050)).save('yar.jpg',quality=92)
def otag():
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.4,0,1),Z,(116,90,60),.7);im=green(im,np.clip(.3+(noise(120)-.5)*1.1,0,.5));im=road(im,dist(p((540,900),(540,1200),(530,1600))),60)
    def F(d1,d2):
        R1=(104,34,28);tents(d1,d2,26,70,1010,330,560,(92,52,38),1.35,70,34,ok=lambda x,y:abs(x-540)>190);tents(d1,d2,22,60,1020,1130,1440,(92,52,38),1.35,70,34,ok=lambda x,y:abs(x-540)>150)
        for x in(150,930):tents(d1,d2,6,x-90,x+90,650,1040,(86,60,40),1.3,60,60)
        tent(d1,d2,540*K,690*K,8.4*K,R1)
        for i in range(-6,7):d2.line([((540-74+i*0)*K,488*K),((540+i*29)*K,690*K)],fill=(168,120,52,90),width=2)
        d1.rectangle([400*K,760*K,690*K,905*K],fill=120);d2.rectangle([392*K,752*K,688*K,900*K],fill=(116,28,30,255))
        for w,c in((8,(206,162,78)),(20,(60,18,24)),(28,(206,162,78))):d2.rectangle([(392+w)*K,(752+w)*K,(688-w)*K,(900-w)*K],outline=c+(255,),width=4)
        for i in range(5):
            for j in range(2):x,y=440+i*50,800+j*52;d2.polygon([(x*K,(y-15)*K),((x+17)*K,y*K),(x*K,(y+15)*K),((x-17)*K,y*K)],fill=(206,162,78,255));d2.polygon([(x*K,(y-9)*K),((x+10)*K,y*K),(x*K,(y+9)*K),((x-10)*K,y*K)],fill=(70,22,30,255))
    things(im,F).save('otag.jpg',quality=90)
def pole():  # поле между войсками, крупно
    X1,Y1=X/K,Y/K;h=np.exp(-(((X1-140)/190)**2+((Y1-420)/120)**2))+np.exp(-(((X1-960)/150)**2+((Y1-1330)/110)**2));im=paint(np.clip((noise(110)-.5)*.45+h*.8,0,1),Z,(116,96,58),.8);im=green(im,np.clip(.5+(noise(130)-.5)*1.1,0,.6)*(1-np.clip(h,0,1)*.7),(76,100,44))
    things(im,lambda a,b:bush(a,b,70,lambda x,y:abs(y-860)>330)).save('pole.jpg',quality=90)
def kamp():  # лагерь мусульман: поле слева, шатры справа
    X1,Y1=X/K,Y/K;az=np.clip((X1-1000+(noise(90)-.5)*120)/80,0,1);im=paint(np.clip((noise(110)-.5)*.42+az*.8,0,1),az*.6,(116,96,58),.8);im=green(im,np.clip(.48+(noise(130)-.5)*1.1,0,.6)*(1-az),(76,100,44))
    def F(d1,d2):
        for c,y0,y1 in(((76,54,40),300,640),((62,92,66),600,960),((84,60,44),920,1240),((60,84,60),1200,1470)):tents(d1,d2,11,770,1040,y0,y1,c,1.7,84,46)
        bush(d1,d2,40,lambda x,y:x<620)
    things(im,F).save('kamp.jpg',quality=90)
def rad():  # брод через Раккад, крупно
    X1,Y1=X/K,Y/K;L=[(430,150),(400,420),(440,640),(410,860),(440,1080),(390,1300),(420,1600)];a=dist(p(*curve(L)))+(noise(44)-.5)*30;rd=dist(p((1100,900),(760,880),(560,850),(410,860),(300,800),(180,770),(-20,700)))
    W0=np.clip((390-X1+(noise(90)-.5)*60)/60,0,1);g=np.clip(1.25-a/84,0,1);cl_=W0*np.clip((rd-36)/50,0,1);im=paint(np.clip((noise(120)-.5)*.35+g*1.0+cl_*1.0,0,1),np.clip(cl_*.25,0,1),(118,98,60),.95);im=green(im,np.clip(.45+(noise(130)-.5)*1.1,0,.55)*(1-np.clip(g+cl_,0,1)),(76,100,44))
    A=np.asarray(im).astype('f4');k=(np.clip(g*1.3-.2,0,1)*np.clip((rd-20)/34,.35,1))[...,None];A=A*(1-k*.74)+np.array((28,19,14),'f4')*k*.74;ed=np.clip(1-np.abs(g-.14)/.1,0,1)[...,None];A=A+np.array((66,50,30),'f4')*ed*.8;im=Image.fromarray(np.clip(A,0,255).astype('u1'))
    im=wat(im,a,11);im=road(im,rd+np.clip(20-a,0,20)*3,19);things(im,lambda d1,d2:bush(d1,d2,60,lambda x,y:x>700 and abs(y-890)>60)).save('rad.jpg',quality=92)

def quds():
    X1,Y1=X/K,Y/K;kd=dist(p(*curve([(905,560),(880,720),(888,900),(850,1060),(700,1150)])));hn=dist(p(*curve([(225,820),(215,960),(270,1090),(430,1140),(700,1150)])));g=np.maximum(np.clip(1.2-kd/44,0,1),np.clip(1.15-hn/36,0,1));ol=np.exp(-(((X1-1000)/70)**2+((Y1-800)/210)**2))
    im=paint(np.clip((noise(110)-.5)*.5+g*.75+ol*.9,0,1),Z,(126,104,70),.85);im=green(im,np.clip(.36+(noise(120)-.5)*1.1,0,.55)*(1-g),(78,96,46));im=road(im,dist(p((560,150),(550,400),(545,640))),20);im=road(im,dist(p((-20,900),(120,880),(260,860))),18);A_=np.asarray(im).astype('f4');k=np.clip(g*1.2-.35,0,1)[...,None]*.5;im=Image.fromarray(np.clip(A_*(1-k),0,255).astype('u1'))
    def F(d1,d2):
        d2.rectangle([270*K,620*K,830*K,1040*K],fill=(112,92,68,255));ok=lambda x,y:np.hypot((x-440)/1.4,y-770)>46 and np.hypot((x-680)/1.4,y-930)>40 and abs(x-548)>13 and abs(y-868)>11
        town(d1,d2,290,812,632,1012,1.0,900,ok,.06);church(d1,d2,440,790,1.5,(222,204,170));church(d1,d2,680,945,1.0)
        C=(190,164,126);wall(d1,d2,270,620,830,1040,40,C,t=9)
        for x,y in[(270,620),(410,620),(690,620),(830,620),(270,760),(830,760),(270,930),(830,930),(270,1040),(410,1040),(690,1040),(830,1040)]:d1.rectangle([(x-12)*K,(y-10)*K,(x+30)*K,(y+10)*K],fill=140);d2.rectangle([(x-14)*K,(y-60)*K,(x+14)*K,(y+2)*K],fill=f_(C,.85));d2.rectangle([(x-17)*K,(y-68)*K,(x+17)*K,(y-54)*K],fill=f_(C,1.3))
        for x,y in((548,620),(548,1040)):
            for u in(-26,26):d2.rectangle([(x+u-11)*K,(y-64)*K,(x+u+11)*K,(y+2)*K],fill=f_(C,.95));d2.rectangle([(x+u-13)*K,(y-72)*K,(x+u+13)*K,(y-58)*K],fill=f_(C,1.35))
            d2.rectangle([(x-13)*K,(y-24)*K,(x+13)*K,(y+1)*K],fill=(52,32,18,255));d2.ellipse([(x-13)*K,(y-37)*K,(x+13)*K,(y-11)*K],fill=(52,32,18,255))
        tents(d1,d2,14,60,220,480,760,(62,92,66),1.1);tents(d1,d2,16,330,470,380,480,(74,54,42),1.1);tents(d1,d2,16,640,860,370,470,(62,92,66),1.1)
        for _ in range(46):
            x,y=q.uniform(935,1060),q.uniform(620,1010);x*=K;y*=K;d1.ellipse([x-6,y,x+18,y+10],fill=120);d2.ellipse([x-10,y-13,x+10,y+5],fill=(70,88,48,255));d2.ellipse([x-7,y-12,x+5,y-2],fill=(98,116,68,255))
    things(im,F).save('quds.jpg',quality=90)
def qins():
    X1,Y1=X/K,Y/K;rg=dist(p(*curve([(-20,520),(250,560),(540,620),(820,590),(1100,650)])));m=np.clip(1.35-rg/125+(noise(90)-.5)*.7,0,1);im=paint(np.clip((noise(110)-.5)*.42+m*.95,0,1),Z,(112,86,56),.9);im=green(im,np.clip(.42+(noise(120)-.5)*1.1,0,.6)*(1-m),(76,98,44));A_=np.asarray(im).astype('f4');k=(m*np.clip(noise(40)*1.5-.1,0,1))[...,None]*.5;im=Image.fromarray(np.clip(A_*(1-k)+np.array((206,196,174),'f4')*(A_.mean(2,keepdims=True)/105)*k,0,255).astype('u1'));im=road(im,dist(p((600,1700),(580,1300),(560,1000),(552,850))),20)
    def F(d1,d2):
        d2.rectangle([330*K,600*K,770*K,830*K],fill=(112,92,70,255));town(d1,d2,350,752,612,802,1.0,420,lambda x,y:np.hypot((x-470)/1.5,y-690)>50 and abs(x-552)>11,.04);church(d1,d2,652,700,1.0);fort(d1,d2,420,655,520,725,26,(176,160,134),t=6);C=(178,160,132);wall(d1,d2,330,600,770,830,36,C,t=9)
        for x,y in[(330,600),(550,600),(770,600),(330,720),(770,720),(330,830),(440,830),(660,830),(770,830)]:d1.rectangle([(x-12)*K,(y-10)*K,(x+30)*K,(y+10)*K],fill=140);d2.rectangle([(x-14)*K,(y-54)*K,(x+14)*K,(y+2)*K],fill=f_(C,.85));d2.rectangle([(x-17)*K,(y-62)*K,(x+17)*K,(y-48)*K],fill=f_(C,1.3))
        d2.rectangle([538*K,804*K,566*K,831*K],fill=(52,32,18,255));d2.ellipse([538*K,790*K,566*K,818*K],fill=(52,32,18,255));bush(d1,d2,70,lambda x,y:y>900 and abs(x-560)>60)
    things(im,F).save('qins.jpg',quality=90)
def haleb():
    global BS
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.42,0,1),Z,(118,90,58),.8);im=green(im,np.clip(.4+(noise(120)-.5)*1.1,0,.6),(76,98,44));D=dist(p(*curve([(150,150),(170,420),(120,700),(150,980),(110,1250),(140,1600)])))+(noise(26)-.5)*8;im=green(im,np.clip(1.3-D/46,0,.8));im=wat(im,D,8);im=road(im,dist(p((560,1700),(545,1400),(540,1150))),20);im=road(im,dist(p((1100,840),(930,850),(850,860))),18)
    def F(d1,d2):
        global BS
        BS=(158,142,116);CX,CY,RX,RY=540,850,310,265;GT=(np.pi/2,0)
        d2.ellipse([(CX-RX)*K,(CY-RY)*K,(CX+RX)*K,(CY+RY)*K],fill=(112,92,68,255));ringwall(d1,d2,CX,CY,RX,RY,36,False,GT);cx,cy=560,790
        town(d1,d2,240,840,600,1096,1.0,2600,lambda x,y:np.hypot((x-CX)/(RX-22),(y-CY-4)/(RY-26))<1 and np.hypot((x-cx)/168,(y-cy)/128)>1 and abs(x-540+(y-1000)*.02)>11 and np.hypot((x-350)/1.4,y-900)>42,.05);church(d1,d2,350,915,.95)
        e=lambda rx,ry,dy,c:d2.ellipse([(cx-rx)*K,(cy+dy-ry)*K,(cx+rx)*K,(cy+dy+ry)*K],fill=c+(255,))
        e(158,118,0,(70,58,44));e(146,107,2,(30,64,78));e(130,94,0,(96,76,52));e(128,90,-5,(138,112,78));e(116,78,-14,(154,128,92));e(100,62,-24,(172,146,106))
        for a in np.linspace(0,6.28,60):d2.line([((cx+np.cos(a)*101)*K,(cy-24+np.sin(a)*63)*K),((cx+np.cos(a)*127)*K,(cy-3+np.sin(a)*89)*K)],fill=(112,90,62,255),width=2)
        fort(d1,d2,cx-74,cy-66,cx+74,cy+16,26,(192,172,138),t=7);d2.rectangle([(cx-11)*K,(cy+16)*K,(cx+11)*K,(cy+112)*K],fill=(170,146,108,255))
        for yy in range(int(cy+30),int(cy+112),12):d2.line([((cx-11)*K,yy*K),((cx+11)*K,yy*K)],fill=(110,88,60,255),width=2)
        ringwall(d1,d2,CX,CY,RX,RY,36,True,GT);bush(d1,d2,60,lambda x,y:np.hypot((x-CX)/(RX+70),(y-CY)/(RY+70))>1 and x>200)
    things(im,F).save('haleb.jpg',quality=90)
def kopir():
    X1,Y1=X/K,Y/K;h=np.exp(-(((X1-120)/200)**2+((Y1-400)/130)**2))+np.exp(-(((X1-980)/170)**2+((Y1-1390)/120)**2));im=paint(np.clip((noise(110)-.5)*.45+h*.85,0,1),Z,(112,92,56),.8);im=green(im,np.clip(.55+(noise(130)-.5)*1.1,0,.65)*(1-np.clip(h,0,1)*.7),(72,98,44));D=dist(p(*curve([(600,150),(560,400),(500,620),(520,860),(560,1080),(510,1300),(540,1650)])))+(noise(30)-.5)*12;im=green(im,np.clip(1.3-D/110,0,.8));im=wat(im,D,56);im=road(im,dist(p((-20,880),(200,870),(520,860),(820,858),(1100,840)))+np.clip(60-D,0,60)*3,26)
    def F(d1,d2):
        d1.rectangle([430*K,850*K,640*K,915*K],fill=170)
        for x in(462,520,578):d2.rectangle([(x-9)*K,880*K,(x+9)*K,908*K],fill=(74,66,58,255))
        d2.rectangle([432*K,828*K,608*K,890*K],fill=(92,86,82,255))
        for x in range(438,608,12):d2.line([(x*K,832*K),(x*K,886*K)],fill=(62,58,56,255),width=3)
        for y in(830,888):d2.rectangle([428*K,(y-5)*K,612*K,(y+3)*K],fill=(138,132,126,255))
        for x in(430,610):
            for y in(824,894):d1.rectangle([(x-15)*K,(y-12)*K,(x+36)*K,(y+12)*K],fill=150);d2.rectangle([(x-16)*K,(y-46)*K,(x+16)*K,(y+6)*K],fill=(118,106,92,255));d2.rectangle([(x-19)*K,(y-56)*K,(x+19)*K,(y-38)*K],fill=(182,168,146,255))
        bush(d1,d2,70,lambda x,y:abs(y-865)>240 and abs(x-540)>100)
    things(im,F).save('kopir.jpg',quality=90)
EJ=lambda lo,la:((lo-35.3)*115,620-(la-36.5)*150)
def jaz():
    X1,Y1=X/K,Y/K;E=lambda *L:p(*curve([EJ(*v) for v in L]));la=36.5-(Y1-620)/150;lo=X1/115+35.3
    T=dist(E((34.5,37.0),(35.6,37.6),(36.6,38.0),(38,38.1),(40,38.3),(42,38.1),(45,37.4)));R3=dist(E((36.0,33.6),(36.05,34.6),(36.15,35.4),(36.25,36.1),(36.5,37.0)));R1=dist(E((36.1,33.2),(36.6,33.8),(37.5,34.3),(38.6,34.7)))
    m=np.clip(G(T,95)*1.15+np.clip((la-38.2)*2,0,1)*.8+G(R3,24)*.8+G(R1,26)*.7+(noise(120)-.5)*.45,0,1);im=paint(m,Z,(114,87,58),.9);im=green(im,np.clip((la-35.9)*.6,0,.5)*np.clip(.5+(noise(110)-.5)*1.6,0,1)*(1-m*.6))
    eu=dist(E((38.6,38.9),(38.4,38.0),(37.9,37.3),(38.1,36.4),(39,35.95),(39.8,35.5),(40.4,35.1),(40.9,34.4),(41.9,34.4),(42.6,33.9),(43.3,33.45),(43.8,33.3),(44.2,32.8),(44.4,32.1),(45,31.5)))+(noise(30)-.5)*7;ti=dist(E((40.2,37.9),(41.5,37.7),(42.4,37.1),(43.1,36.3),(43.4,35.4),(43.6,34.6),(44.2,33.8),(44.5,33.1),(45.3,32.6)))+(noise(30)-.5)*7;kh=dist(E((40.1,36.9),(40.7,36.4),(40.6,35.7),(40.4,35.1)))
    D=(inside(curve([EJ(*v) for v in((34,31),(35.0,32.9),(35.4,33.6),(35.75,34.3),(35.87,34.9),(35.78,35.6),(35.95,36.3),(36.15,36.65),(35.7,36.7),(35.3,36.55),(34.2,36.5),(33,36))]))+(noise(26)-.5)*9)
    for d in(eu,ti):im=green(im,np.clip(1.3-d/38,0,.8));im=wat(im,d,8)
    im=wat(im,kh,4);im=water(im,np.clip(D/50,0,1),(8,34,62),(24,72,98))
    def F(d1,d2):
        for lo_,la_,n in((36.72,34.73,13),(37.16,36.2,14),(36.16,36.2,14),(36.95,37.58,10),(39,35.95,9),(38.8,37.16,10),(41.2,37.07,10),(40.45,35.15,6),(44.4,32.05,12),(36.3,33.5,14),(36.95,35.98,6),(43.1,36.35,8)):
            x0,y0=EJ(lo_,la_)
            for i in range(6):t,w=q.uniform(0,6.28),q.uniform(14,32);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,.75)
            for x,y in sorted([(x0+q.normal(0,12+n*.3),y0+q.normal(0,7+n*.2)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.68)
    things(im,F).save('jaz.jpg',quality=90)
def mar():
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.42+np.clip((560-Y1+(noise(80)-.5)*120)/120,0,1)*1.0+np.clip((150-X1+(noise(90)-.5)*90)/80,0,1)*.5,0,1),Z,(108,86,56),1);im=green(im,np.clip(.5+(noise(120)-.5)*1.1,0,.65)*np.clip((Y1-520)/80,.25,1),(66,92,42));s=np.clip((470-Y1+(noise(60)-.5)*200)/90,0,1)[...,None]*.5;A_=np.asarray(im).astype('f4');im=Image.fromarray(np.clip(A_*(1-s)+np.array((226,230,236),'f4')*(A_.mean(2,keepdims=True)/100)*s,0,255).astype('u1'));im=road(im,dist(p((560,1700),(530,1300),(545,1050),(540,860))),20)
    def F(d1,d2):
        C=(150,138,120);d2.rectangle([310*K,640*K,770*K,840*K],fill=(108,90,68,255));town(d1,d2,330,752,652,812,1.0,420,lambda x,y:np.hypot((x-640)/1.4,y-720)>46 and abs(x-540)>11,.04);church(d1,d2,430,735,1.0);fort(d1,d2,595,690,690,755,24,(160,146,124),t=6);wall(d1,d2,310,640,770,840,38,C,t=9)
        for x,y in[(310,640),(465,640),(615,640),(770,640),(310,745),(770,745),(310,840),(430,840),(650,840),(770,840)]:d1.rectangle([(x-12)*K,(y-10)*K,(x+30)*K,(y+10)*K],fill=140);d2.rectangle([(x-14)*K,(y-56)*K,(x+14)*K,(y+2)*K],fill=f_(C,.85));d2.rectangle([(x-17)*K,(y-64)*K,(x+17)*K,(y-50)*K],fill=f_(C,1.3))
        d2.rectangle([526*K,812*K,554*K,841*K],fill=(48,30,18,255));d2.ellipse([526*K,798*K,554*K,826*K],fill=(48,30,18,255));bush(d1,d2,60,lambda x,y:y>900 and abs(x-545)>70)
    things(im,F).save('mar.jpg',quality=90)

def hall(d1,d2,x0,y0,x1,y1,h,c,pil=0):  # плоская крыша, стена к зрителю
    d1.rectangle([x0*K,(y1-4)*K,(x1+h*.8)*K,(y1+h*.55)*K],fill=170);d2.rectangle([x0*K,(y0-h)*K,x1*K,(y1-h)*K],fill=f_(c,1.22));d2.rectangle([(x0+8)*K,(y0-h+8)*K,(x1-8)*K,(y1-h-8)*K],fill=f_(c,1.05));d2.rectangle([x0*K,(y1-h)*K,x1*K,y1*K],fill=f_(c,.78));d2.rectangle([x0*K,(y1-h)*K,x1*K,(y1-h+4)*K],fill=f_(c,1.4))
    for i in range(pil):
        x=x0+(i+.5)*(x1-x0)/pil;w=(x1-x0)/pil*.3;d2.rectangle([(x-w)*K,(y1-h*.55)*K,(x+w)*K,y1*K],fill=(44,30,20,255));d2.ellipse([(x-w)*K,(y1-h*.55-w)*K,(x+w)*K,(y1-h*.55+w)*K],fill=(44,30,20,255))
def alan():
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.3,0,1),Z,(120,100,72),.5);A_=np.asarray(im).astype('f4');k=(np.clip((330-np.abs(X1-540))/20,0,1)*np.clip((Y1-560)/20,0,1)*np.clip((1330-Y1)/20,0,1))[...,None]
    gx=((X1+(np.floor(Y1/24)%2)*22)%44<1.6)|(Y1%24<1.6);im=Image.fromarray(np.clip(A_*(1-k)+(np.array((150,126,92),'f4')*(.82+.3*noise(30)+.1*noise(8))[...,None]*(1-.28*gx[...,None]))*k,0,255).astype('u1'))
    def F(d1,d2):
        global q;q=np.random.default_rng(8);L=[]
        for _ in range(9000):
            x,y=q.uniform(10,1070),q.uniform(250,1500)
            if 175<x<905 and 330<y<1370 or abs(x-540)<34 or abs(y-950)<26:continue
            if all(abs(x-u)>46 or abs(y-v)>40 for u,v in L):L.append((x,y))
        for x,y in sorted(L,key=lambda k:k[1]):palm(d1,d2,x*K,y*K,4) if q.random()<.12 else house(d1,d2,x*K,y*K,2.0)
        hall(d1,d2,250,440,830,570,56,(188,164,128),9)  # мечеть с галереей
        d1.rectangle([440*K,676*K,664*K,712*K],fill=150);d2.rectangle([432*K,630*K,648*K,676*K],fill=(168,132,88,255));d2.rectangle([432*K,676*K,648*K,692*K],fill=(104,74,46,255));d2.rectangle([444*K,636*K,636*K,670*K],fill=(122,38,34,255));d2.rectangle([450*K,641*K,630*K,665*K],outline=(214,172,92,255),width=3)
        for x in(215,865):
            for y in range(640,1330,115):palm(d1,d2,x*K,y*K,5)
        for i,(x,y) in enumerate(((236,1290),(300,1312),(780,1312),(846,1290))):stall(d1,d2,x,y,1.4,((150,60,44),(60,104,86),(60,104,86),(150,60,44))[i]+(255,))
    things(im,F).save('alan.jpg',quality=90)
def ui():
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.34,0,1),Z,(124,100,68),.6);im=green(im,np.clip(.5+(noise(120)-.5)*1.1,0,.6)*np.clip((np.maximum(np.abs(X1-540)-330,np.abs(Y1-860)-330))/40,0,1),(74,104,44));im=road(im,dist(p((540,1120),(540,1300),(520,1700))),30)
    def F(d1,d2):
        global q;q=np.random.default_rng(5);C=(178,150,110)
        for _ in range(60):
            x,y=q.uniform(20,1060),q.uniform(280,1500)
            if (x<190 or x>890) :palm(d1,d2,x*K,y*K,5)
        for x,y in((90,560),(130,1000),(960,640),(990,1080),(80,1330),(930,1390)):house(d1,d2,x*K,y*K,3)
        wall(d1,d2,240,560,840,1130,44,C,t=9);d2.rectangle([505*K,1080*K,575*K,1134*K],fill=(150,122,84,255))
        for x in(500,580):d2.rectangle([(x-13)*K,1062*K,(x+13)*K,1134*K],fill=f_(C,.95));d2.rectangle([(x-16)*K,1056*K,(x+16)*K,1070*K],fill=f_(C,1.35))
        hall(d1,d2,290,610,660,720,74,(204,174,128));d2.rectangle([456*K,672*K,494*K,720*K],fill=(58,36,22,255));d2.ellipse([456*K,656*K,494*K,690*K],fill=(58,36,22,255))
        for x in(340,400,550,610):d2.rectangle([(x-11)*K,670*K,(x+11)*K,694*K],fill=(46,30,20,255))
        d1.rectangle([700*K,700*K,850*K,730*K],fill=150);d2.rectangle([696*K,632*K,816*K,676*K],fill=(142,108,62,255))
        for x in range(700,816,9):d2.line([(x*K,633*K),(x*K,675*K)],fill=(108,80,44,255),width=3)
        for x in(700,756,810):d2.rectangle([(x-3)*K,676*K,(x+3)*K,716*K],fill=(84,56,32,255))
        for x,y in((292,1010),(330,1060),(796,1040),(760,1086),(286,820)):palm(d1,d2,x*K,y*K,5.5)
        d2.ellipse([742*K,870*K,798*K,906*K],fill=(120,106,88,255));d2.ellipse([750*K,873*K,790*K,897*K],fill=(22,48,60,255))
    things(im,F).save('ui.jpg',quality=90)
EK=lambda lo,la:((lo-29.5)*60,330+(38.6-la)*72)
def keng():
    X1,Y1=X/K,Y/K;E=lambda *L:p(*curve([EK(*v) for v in L]));la=38.6-(Y1-330)/72;lo=X1/60+29.5
    N=E((31.2,24),(32.7,25.5),(32.6,26.2),(31.3,27.2),(30.7,28.3),(31.2,29.3),(31.25,30.1));N1=E((31.25,30.1),(30.8,30.8),(30.4,31.6));N2=E((31.25,30.1),(31.6,30.8),(31.9,31.7))
    MD=[EK(*v) for v in((28,32),(29.8,31.2),(30.6,31.5),(31.8,31.6),(32.5,31.2),(33.8,31.1),(34.35,31.4),(34.95,32.6),(35.4,33.6),(35.85,34.6),(35.78,35.6),(36.1,36.6),(34.6,36.8),(33,36.15),(31.5,36.8),(30.4,36.7),(29,36.5),(27,37))]
    RS=[EK(*v) for v in((32.5,30.0),(33.1,28.6),(34.2,27.6),(34.6,28.0),(34.95,29.5),(34.8,28.1),(35.6,27.3),(37.0,25.6),(38.2,24.0),(39.2,22.3),(37,22),(35.6,24),(34,26.4),(32.6,29.2))]
    PG=[EK(*v) for v in((47.6,30.2),(48.6,30.0),(50,28),(52,28),(52,31),(49,30.6))]
    d1_,d2_,d3_=[inside(curve(P))+(noise(26)-.5)*6 for P in(MD,RS,PG)]
    T=dist(E((29,37.4),(32,37.0),(34.5,37.2),(36,37.7),(38,38.2),(42,38.3),(45,37.2),(46.5,35.2),(48,33)));R1=dist(E((36.0,32.0),(36.1,33.7),(36.3,35.0),(36.4,36.4)));R2=dist(E((35.3,28.5),(37,27),(38.6,25.2),(39.8,23.4)));SI=dist(E((33.6,28.5),(34.1,28.9)))
    m=np.clip(G(T,62)*1.1+G(R1,20)*.9+G(R2,40)*.85+G(SI,24)*.8+(noise(120)-.5)*.42,0,1);im=paint(m,Z,(124,96,62),.85)
    ni=np.minimum(np.minimum(dist(N),dist(N1)),dist(N2))+(noise(26)-.5)*5
    eu=dist(E((38.6,38.9),(38.4,38.0),(37.9,37.3),(38.1,36.4),(39,35.95),(39.8,35.5),(40.4,35.1),(40.9,34.4),(41.9,34.4),(42.6,33.9),(43.3,33.45),(43.8,33.3),(44.2,32.8),(44.4,32.1),(45,31.5),(46.2,31.0),(47.5,30.7)))+(noise(30)-.5)*5
    ti=dist(E((40.2,37.9),(41.5,37.7),(42.4,37.1),(43.1,36.3),(43.4,35.4),(43.6,34.6),(44.2,33.8),(44.5,33.1),(45.3,32.6),(46.6,31.9),(47.5,30.7)))+(noise(30)-.5)*5
    dl=inside([EK(*v) for v in((31.2,30.0),(29.9,31.2),(30.6,31.5),(31.8,31.6),(32.4,31.1))]);im=green(im,np.clip(1.1+dl/10,0,.85),(54,92,40));im=green(im,np.clip((la-36.0)*.6,0,.5)*np.clip(.5+(noise(110)-.5)*1.6,0,1)*(1-m*.6));im=green(im,np.clip(1.2+d1_/26,0,.6)*(d1_<8)*(la>31.6))
    for d,w in((ni,5),(eu,5),(ti,4.5)):im=green(im,np.clip(1.3-d/20,0,.85),(54,92,40));im=wat(im,d,w)
    j=dist(E((35.6,33.1),(35.6,32.7),(35.55,32.1),(35.5,31.4)));im=wat(im,j,3)
    for d in(d1_,d2_,d3_):im=water(im,np.clip(d/50,0,1),(8,34,62),(24,72,98))
    def F(d1,d2):
        for lo_,la_,n in((31.23,30.0,12),(29.95,31.15,8),(36.72,34.73,8),(36.3,33.5,10),(37.16,36.2,8),(35.23,31.78,8),(39.6,24.47,9),(44.4,32.05,9),(40.2,37.9,6),(38.8,37.16,6),(43.1,36.35,6),(47.6,30.4,7),(46.6,24.2,6),(32.55,31.0,4)):
            x0,y0=EK(lo_,la_)
            for i in range(4):t,w=q.uniform(0,6.28),q.uniform(10,22);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,.6)
            for x,y in sorted([(x0+q.normal(0,8+n*.3),y0+q.normal(0,5+n*.2)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.52)
    things(im,F).save('keng.jpg',quality=91)
A=dict(alan=alan,ui=ui,keng=keng)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(91);A[n]()
