# Карты «Бусры» (Акрам, гл. 28, карты 15 и 16): east — восточный Шам от Сувы до Бусры (север вверху), arak — крепость в пустыне, asu — Перевал Орла над Гутой, rahit — равнина у Мардж Рахита, busra — город и поле к западу от него (запад внизу). Остальное — общее.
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

EL=lambda lo,la:((lo-35.3)*240,850-(la-33.9)*285)
def wat(im,D,w):return water(im,np.clip((w-D)/6,0,1),(16,56,82),(30,84,108))
def east():
    X1,Y1=X/K,Y/K;E=lambda *L:p(*curve([EL(*v) for v in L]));R1=dist(E((35.75,32.2),(35.9,33.0),(36.05,33.5),(36.3,34.0),(36.5,34.6)));R2=dist(E((36.2,33.62),(36.6,33.78),(37.1,34.02),(37.7,34.35),(38.3,34.68),(39.2,35.0)));R3=dist(E((36.0,34.0),(36.0,34.6),(36.15,35.4),(36.2,36.2)));R4=dist(E((36.9,33.9),(37.6,34.0),(38.3,34.25)))
    m=np.clip(G(R1,70)+G(R2,38)*1.05+G(R3,42)*.9+G(R4,26)*.5+(noise(120)-.5)*.5,0,1);im=paint(m,Z,(114,87,58),.85)
    eu=dist(E((37.9,37),(38.1,36.4),(39,35.95),(39.8,35.5),(40.4,35.1),(40.9,34.4)))+(noise(30)-.5)*10;j=dist(E((35.62,33.2),(35.6,32.8),(35.55,32.1),(35.5,31.5)))
    C=[EL(*v) for v in((34,31),(34.6,31.8),(35.0,32.9),(35.4,33.6),(35.75,34.3),(35.87,34.9),(35.78,35.6),(36,36.5),(34,37))];D=inside(curve(C))+(noise(26)-.5)*10
    im=green(im,np.clip(1.35-eu/44,0,.8));im=green(im,np.clip(1.15+D/60,0,.6)*(D<20));im=green(im,np.clip(1.25-np.hypot(X1-EL(36.36,33.5)[0],(Y1-EL(0,33.5)[1])*1.2)/58,0,.85));im=green(im,np.clip(1.1-np.hypot((X1-190)/1.5,Y1-1190)/110,0,.45));im=green(im,np.clip(1.15-np.hypot(X1-341,Y1-613)/50,0,.6))
    for lo,la in((39.07,34.5),(38.57,34.63),(38.87,34.89),(38.75,35.2),(38.28,34.55),(37.24,34.23)):x,y=EL(lo,la);im=green(im,np.clip(1.1-np.hypot(X1-x,Y1-y)/26,0,.7))
    im=wat(im,eu,10);im=water(im,np.clip(D/60,0,1),(8,34,62),(24,72,98));im=wat(im,j,4)
    x,y=EL(35.6,32.8);im=water(im,np.clip(1.2-np.hypot((X1-x)/13,(Y1-y)/21),0,1),(12,44,72),(24,72,98))
    def F(d1,d2):
        for lo,la,n in((36.3,33.5,20),(36.52,33.62,7),(36.48,32.52,16),(36.72,34.73,12),(39.07,34.5,6),(38.57,34.63,7),(38.87,34.89,6),(38.75,35.2,5),(38.28,34.55,14),(37.24,34.23,8),(36.96,34.18,7),(39.0,35.95,8),(36.0,32.95,5)):
            x0,y0=EL(lo,la)
            for i in range(8):t,w=q.uniform(0,6.28),q.uniform(14,34);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,.8)
            for x,y in sorted([(x0+q.normal(0,13+n*.3),y0+q.normal(0,8+n*.2)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.7)
    things(im,F).save('east.jpg',quality=90);Image.open('east.jpg').save('terrain.jpg',quality=88)
def arak():
    m=np.clip((noise(100)-.5)*.5+np.clip((430-Y/K)/170,0,1)*.6,0,1);im=paint(m,Z,(118,90,58),.8);im=green(im,np.clip(1.3-np.hypot((X/K-540)/1.6,Y/K-650)/230,0,.55));im=road(im,dist(p((540,780),(540,1000),(700,1200),(1140,1330))),24)
    def F(d1,d2):
        for x,y in sorted([(q.uniform(120,960),q.uniform(470,800)) for _ in range(150)],key=lambda k:k[1]):
            if abs(x-540)>275 or y<480:palm(d1,d2,x*K,y*K,1.9)
        fort(d1,d2,300,520,780,770,50,(176,140,96),t=9)
        town(d1,d2,330,750,560,735,1.15,42,ok=lambda x,y:abs(x-540)>105 or y<545,pal=.12);bush(d1,d2,60,lambda x,y:y>830)
    things(im,F).save('arak.jpg',quality=88)
def asu():  # хребет с проходом: восток-северо-восток вверху справа, Гута внизу слева
    X1,Y1=X/K,Y/K;ax=(Y1-(980-.32*X1));P0=dist(p((1140,470),(840,610),(620,740),(520,860),(400,1010),(250,1180),(60,1420)))
    m=np.clip(G(ax,150)*1.25*np.clip((P0-34)/90,0,1)+(noise(110)-.5)*.45*np.clip(P0/110,0,1),0,1);im=paint(m,np.clip(G(ax,130)*.35,0,.35),(116,88,58),1.1)
    g=np.clip((ax-190)/190,0,1);im=green(im,g*(.62+.3*noise(60)));im=road(im,P0,22);im=wat(im,dist(p((-60,1300),(200,1330),(420,1430),(640,1600)))+(noise(30)-.5)*8,11)
    def F(d1,d2):
        o=[(q.uniform(0,1080),q.uniform(1080,1800)) for _ in range(620)];o=[(x,y) for x,y in o if y-(980-.32*x)>250 and abs(y-(1180-(x-250)*1.2))>50]
        for x,y in sorted(o,key=lambda k:k[1]):palm(d1,d2,x*K,y*K,1.7) if q.random()<.86 else house(d1,d2,x*K,y*K,1.05)
        bush(d1,d2,70,lambda x,y:y<900)
    things(im,F).save('asu.jpg',quality=88)
def rahit():
    X1,Y1=X/K,Y/K;P0=dist(p((1140,360),(860,560),(640,760),(430,1010),(330,1150)));m=np.clip((noise(110)-.5)*.5+np.clip((440-Y1-.25*(1080-X1))/170,0,1),0,1);im=paint(m,Z,(116,90,58),.8);im=green(im,np.clip((X1*-.7+Y1-600)/420,0,.75)*(.6+.4*noise(70)));im=road(im,P0,26)
    def F(d1,d2):
        for x,y in sorted([(q.uniform(20,1000),q.uniform(900,1700)) for _ in range(260)],key=lambda k:k[1]):
            if y>1040+max(0,x-380)*.45 and abs(x-300)>220 or y>1400:palm(d1,d2,x*K,y*K,1.8)
        town(d1,d2,90,520,1100,1330,1.35,120,ok=lambda x,y:np.hypot((x-300)/1.7,y-1215)<130,pal=.14)
    things(im,F).save('rahit.jpg',quality=88)
def busra():
    X1,Y1=X/K,Y/K;m=np.clip((noise(110)-.5)*.42,0,1);im=paint(m,Z,(104,80,56),.8);im=green(im,np.clip(.62-np.abs(Y1-1210)/330+(noise(120)-.5)*1.1,0,.5));im=road(im,dist(p((540,620),(540,900),(480,1150),(300,1420))),26)
    B=(104,98,96)
    def F(d1,d2):
        for x,y in sorted([(q.uniform(0,1080),q.uniform(330,690)) for _ in range(170)],key=lambda k:k[1]):
            if x<115 or x>965:palm(d1,d2,x*K,y*K,1.8)
        fort(d1,d2,150,300,930,640,46,B,t=10)
        d2.rectangle([170*K,300*K,910*K,590*K],fill=(92,76,60,255));town(d1,d2,185,895,318,575,1.35,130,ok=lambda x,y:abs(x-540)>26 and np.hypot((x-720)/1.1,y-440)>112 and np.hypot((x-330)/1.2,y-420)>70,pal=.08)
        # римский театр
        for k,c in((100,(74,70,70)),(84,(132,124,118)),(68,(98,92,90)),(52,(138,130,122)),(36,(96,90,88)),(22,(150,134,112))):d2.pieslice([(720-k*1.12)*K,(440-k*.86)*K,(720+k*1.12)*K,(440+k*.86)*K],180,360,fill=c+(255,))
        d2.rectangle([(720-112)*K,440*K,(720+112)*K,470*K],fill=(120,112,106,255));d2.rectangle([(720-112)*K,470*K,(720+112)*K,484*K],fill=(62,58,58,255))
        for i in range(9):d2.rectangle([(720-100+i*24)*K,447*K,(720-93+i*24)*K,470*K],fill=(196,184,166,255))
        # дворец наместника
        d1.rectangle([262*K,400*K,430*K,480*K],fill=150);d2.rectangle([262*K,384*K,398*K,420*K],fill=(170,150,124,255));d2.rectangle([262*K,420*K,398*K,462*K],fill=(112,96,80,255));d2.ellipse([300*K,352*K,360*K,404*K],fill=(196,172,138,255))
        for i in range(6):d2.rectangle([(272+i*21)*K,430*K,(281+i*21)*K,462*K],fill=(50,38,30,255))
        bush(d1,d2,90,lambda x,y:y>720)
    things(im,F).save('busra.jpg',quality=88)
A=dict(east=east,arak=arak,asu=asu,rahit=rahit,busra=busra)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(87);A[n]()
