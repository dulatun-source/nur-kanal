# Карты «Фахля» (Акрам, гл. 31–32): hijaz — от Медины до Шама, qala — осаждённый Дамаск, lager — лагерь у Дамаска, bazar — ярмарка Абу аль-Кудс, sham — Шам, fahl0/fahl1 — поле у Фахля до и после затопления (запад вверху).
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
def qala():
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.42,0,1),Z,(108,86,56),.75);e=np.maximum(np.abs(X1-540)/1.35,np.abs(Y1-840));im=green(im,np.clip(.75-(e-260)/330+(noise(90)-.5)*.7,0,.72)*(e>205))
    D=dist(p((-60,520),(200,548),(420,560),(700,556),(900,570),(1140,610)))+(noise(26)-.5)*8;im=wat(im,D,9)
    for P in(((170,840),(60,846),(-60,860)),((910,840),(1010,838),(1140,830)),((420,600),(410,480),(380,330)),((740,600),(750,470),(790,330)),((330,1040),(320,1250),(280,1500)),((720,1040),(735,1250),(790,1500))):im=road(im,dist(p(*P)),13)
    def F(d1,d2):
        o=[(q.uniform(0,1080),q.uniform(330,1500)) for _ in range(520)]
        G6=((740,440),(420,440),(330,1190),(720,1190),(62,840),(1015,850))
        for x,y in sorted(o,key=lambda k:k[1]):
            if (x<128 or x>960 or y<560 or y>1110) and all(np.hypot((x-a),(y-b)*1.1)>98 for a,b in G6) and all(abs(x-a)>26 for a in(415,745,325,725)) and abs(y-(545+x*.03))>24:palm(d1,d2,x*K,y*K,1.35)
        d2.rectangle([170*K,600*K,910*K,1040*K],fill=(104,86,66,255));wall(d1,d2,170,640,910,1040,44,ST,t=11)
        d2.rectangle([181*K,822*K,899*K,858*K],fill=(158,134,102,255))  # главная улица
        for x in(420,740):d2.rectangle([(x-9)*K,640*K,(x+9)*K,822*K],fill=(146,122,92,255))
        for x in(330,720):d2.rectangle([(x-9)*K,858*K,(x+9)*K,1000*K],fill=(146,122,92,255))
        L=[]
        for _ in range(9000):
            x,y=q.uniform(196,886),q.uniform(662,980)
            if 806<y<876 or min(abs(x-420),abs(x-740))<24 and y<830 or min(abs(x-330),abs(x-720))<24 and y>850 or abs(x-540)<62 and 700<y<830:continue
            if all(abs(x-u)>22 or abs(y-v)>19 for u,v in L):L.append((x,y))
        for x,y in sorted(L,key=lambda k:k[1]):house(d1,d2,x*K,y*K,.98)
        church(d1,d2,540,792,1.35)
        for x,y in((170,640),(330,640),(580,640),(910,640),(170,1040),(525,1040),(910,1040)):
            d1.rectangle([(x-15)*K,(y-20)*K,(x+34)*K,(y+22)*K],fill=140);d2.rectangle([(x-17)*K,(y-70)*K,(x+17)*K,y*K],fill=f_(ST,.84));d2.rectangle([(x-20)*K,(y-80)*K,(x+20)*K,(y-62)*K],fill=f_(ST,1.35))
        for x,y in((420,640),(740,640),(330,1040),(720,1040)):  # ворота севера и юга
            for u in(-26,26):d2.rectangle([(x+u-9)*K,(y-60)*K,(x+u+9)*K,y*K],fill=f_(ST,.92));d2.rectangle([(x+u-11)*K,(y-68)*K,(x+u+11)*K,(y-56)*K],fill=f_(ST,1.35))
            d2.rectangle([(x-15)*K,(y-30)*K,(x+15)*K,y*K],fill=(50,31,18,255));d2.ellipse([(x-15)*K,(y-44)*K,(x+15)*K,(y-16)*K],fill=(50,31,18,255))
        for x in(170,910):  # западные и восточные ворота
            for u in(-34,34):d2.rectangle([(x-15)*K,(840+u-46)*K,(x+15)*K,(840+u)*K],fill=f_(ST,.86));d2.rectangle([(x-18)*K,(840+u-56)*K,(x+18)*K,(840+u-42)*K],fill=f_(ST,1.35))
            d2.rectangle([(x-12)*K,810*K,(x+12)*K,858*K],fill=(50,31,18,255))
        for a,b in G6:camp6(d1,d2,a,b+(26 if b>1100 else -30 if b<500 else 0),11,72 if 200<a<950 else 44,26 if 200<a<950 else 66,(70,50,38) if q.random()<.5 else (58,74,52))
        fort(d1,d2,985,1010,1052,1050,16,(150,84,62),t=4)  # Красный монастырь — Дайр Халид
    things(im,F).save('qala.jpg',quality=90)

HL=lambda lo,la:(540+(lo-37.5)*97,1480-(la-23.8)*112)
def hijaz():
    X1,Y1=X/K,Y/K;h=lambda *L:p(*curve([HL(*v) for v in L]));R=dist(h((35.2,29.2),(35.9,28.2),(36.9,26.9),(38.2,25.4),(39.2,24.2),(40.4,22.8)));R2=dist(h((35.5,31.4),(35.6,30.4),(35.4,29.4)));R3=dist(h((35.8,33.2),(36.1,34.2),(36.3,35)))
    m=np.clip(G(R,75)+G(R2,34)*.8+G(R3,34)+(noise(120)-.5)*.55,0,1);im=paint(m,Z,(124,92,58),.85)
    hh=lambda *L:curve([HL(*v) for v in L]);A1=inside(hh((34.97,29.5),(34.8,28.6),(34.55,28.05),(35.2,27.85),(35.7,27.3),(36.45,26.2),(37.25,25.0),(38.05,24.0),(38.7,22.6),(35.6,22.6),(35,24.3),(34.2,26.1),(33.6,27.6),(32.7,29),(32.45,29.95),(32.8,29.6),(33.3,28.6),(34.25,27.72),(34.45,28.2),(34.72,29),(34.93,29.55)));B1=inside(hh((31,31.5),(32.3,31.2),(33.7,31.1),(34.3,31.35),(34.9,32.5),(35.1,33.1),(35.5,33.9),(35.9,34.6),(35.8,35.8),(31,35.8)))
    D=np.maximum(A1,B1)+(noise(26)-.5)*8;im=green(im,np.clip(1.1+B1/50,0,.55)*(B1<20))
    for lo,la,w in((36.3,33.5,34),(39.6,24.47,30),(36.6,28.4,18),(37.9,26.6,18),(39.3,25.7,18)):x,y=HL(lo,la);im=green(im,np.clip(1.2-np.hypot(X1-x,Y1-y)/w,0,.8))
    im=water(im,np.clip(D/60,0,1),(8,34,62),(24,72,98));im=wat(im,dist(h((35.6,33.2),(35.6,32.7),(35.55,31.8))),3);im=wat(im,dist(h((35.5,31.7),(35.45,31.15))),6)
    def F(d1,d2):
        for lo,la,n in((36.3,33.5,18),(39.6,24.47,20),(36.6,28.4,6),(37.9,26.6,6),(39.3,25.7,5),(35.7,31.3,5),(35.8,30.3,5),(36.48,32.52,7)):
            x0,y0=HL(lo,la)
            for i in range(8):t,w=q.uniform(0,6.28),q.uniform(14,32);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,.9)
            for x,y in sorted([(x0+q.normal(0,9+n*.35),y0+q.normal(0,6+n*.22)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.75)
    things(im,F).save('hijaz.jpg',quality=90)
def lager():  # лагерь мусульман, вдали Дамаск
    X1,Y1=X/K,Y/K;im=paint(np.clip((noise(110)-.5)*.42+np.clip((330-Y1)/60,0,1)*.8,0,1),Z,(108,86,56),.75);im=green(im,np.clip(.42+(noise(120)-.5)*1.1,0,.55));im=green(im,np.clip(1.2-np.abs(Y1-480)/60,0,.7));im=road(im,dist(p((540,500),(545,760),(520,1100),(480,1600))),26)
    def F(d1,d2):
        for x in np.arange(10,1080,30):
            for y in(508,540):
                if abs(x-540)>50:palm(d1,d2,(x+q.uniform(-9,9))*K,(y+q.uniform(-8,8))*K,1.5)
        d2.rectangle([150*K,390*K,930*K,462*K],fill=(100,82,62,255));town(d1,d2,165,915,385,446,1.05,220,pal=.12);church(d1,d2,540,430,.9);wall(d1,d2,150,392,930,470,30,ST,t=7)
        for x in(150,345,505,575,735,930):d2.rectangle([(x-13)*K,424*K,(x+13)*K,474*K],fill=f_(ST,.86));d2.rectangle([(x-16)*K,416*K,(x+16)*K,430*K],fill=f_(ST,1.35))
        d2.rectangle([526*K,444*K,554*K,471*K],fill=(50,31,18,255))
        for y0 in(620,668,716):
            for x in np.arange(50,1060,62):
                if abs(x-540)>80:tent(d1,d2,(x+q.uniform(-8,8))*K,(y0+q.uniform(-6,6))*K,.95*K,(70,48,38) if q.random()<.6 else (60,74,52))
        for y0 in(1330,1384,1438):
            for x in np.arange(40,1060,62):
                if abs(x-500)>70:tent(d1,d2,(x+q.uniform(-8,8))*K,(y0+q.uniform(-6,6))*K,.95*K,(70,48,38) if q.random()<.6 else (60,74,52))
        tent(d1,d2,800*K,850*K,2.1*K,(66,92,62));tent(d1,d2,250*K,890*K,1.7*K,(84,54,40));bush(d1,d2,40,lambda x,y:900<y<1290 and abs(x-520)>200)
    things(im,F).save('lager.jpg',quality=88)
def bazar():  # ярмарка в долине у подножья гор
    X1,Y1=X/K,Y/K;m=np.clip(np.clip((190-X1+(noise(90)-.5)*120)/110,0,1)*1.1+np.clip((X1-930+(noise(90)-.5)*120)/110,0,1)+np.clip((400-Y1)/60,0,1)+(noise(110)-.5)*.35,0,1);im=paint(m,Z,(112,90,56),1);im=green(im,np.clip(.45+(noise(120)-.5)*1.1,0,.6)*(1-m));im=road(im,dist(p((540,430),(545,700),(530,1000),(480,1600))),30)
    def F(d1,d2):
        church(d1,d2,770,470,1.7);town(d1,d2,240,860,440,520,1.3,60,ok=lambda x,y:abs(x-770)>75 and abs(x-540)>40)
        CC=((150,40,40,255),(40,96,104,255),(60,110,64,255),(176,112,40,255),(108,54,110,255))
        for r,y in enumerate((560,606,652)):
            for i,x in enumerate(np.arange(250,850,62)):
                if abs(x-541)>40:stall(d1,d2,x,y,1.25,CC[(i*2+r)%5])
        bush(d1,d2,90,lambda x,y:y>780 and abs(x-530)>60)
        for x in(215,872):
            for y in range(560,780,34):palm(d1,d2,(x+q.uniform(-14,14))*K,y*K,1.8)
    things(im,F).save('bazar.jpg',quality=90)
def fahl():  # запад вверху: Байсан — река Иордан — Фахль на склоне
    global q
    X1,Y1=X/K,Y/K;m=np.clip(np.clip((Y1-1330+(noise(90)-.5)*110)/80,0,1)*1.05+np.clip((345-Y1)/60,0,1)*.7+(noise(110)-.5)*.4*np.clip((np.abs(Y1-800)-170)/150,0,1),0,1)
    im=paint(m,Z,(112,90,56),1);im=green(im,np.clip(.5+(noise(120)-.5)*1.1,0,.62)*(1-m*.7));rv=p((-60,800),(120,790),(300,822),(470,786),(640,816),(820,782),(960,808),(1140,790));D=dist(rv)+(noise(26)-.5)*10;im=green(im,np.clip(1.3-D/50,0,.85));dry=wat(im,D,13)
    n=(noise(70)-.5)*70+(noise(24)-.5)*26;e=150-np.abs(Y1-805)+n;d=np.clip(e/150,0,1)*.75+np.clip((16-D)/16,0,1)*.4
    F3=np.minimum.reduce([np.abs(X1-a-22*np.sin(Y1/60+a)) for a in(230,560,850)]);d=np.where(F3<15,np.minimum(d,.10+.05*noise(18)),d);isl=np.clip((noise(34)-.70)*6,0,1);d=d*(1-isl*.85)
    wet=water(im,np.clip(d,0,1),(30,58,56),(84,92,62));w2=np.clip((np.abs(Y1-805)-150-n)/30,0,1);a=np.asarray(wet).astype('f4');k=(np.clip(1-w2,0,1)*(e<0)*.5)[...,None];wet=Image.fromarray(np.clip(a*(1-k)+np.array((70,60,42),'f4')*k,0,255).astype('u1'))
    for nm,I,fl in(('fahl0',dry,0),('fahl1',wet,1)):
        q=np.random.default_rng(8)
        def F(d1,d2):
            d2.rectangle([330*K,350*K,750*K,440*K],fill=(100,82,62,255));town(d1,d2,345,735,352,420,1.1,150,pal=.1);church(d1,d2,540,408,.9);wall(d1,d2,330,356,750,446,28,ST,t=7)
            for x in(330,440,505,575,640,750):d2.rectangle([(x-12)*K,402*K,(x+12)*K,449*K],fill=f_(ST,.86));d2.rectangle([(x-15)*K,394*K,(x+15)*K,408*K],fill=f_(ST,1.35))
            d2.rectangle([527*K,420*K,553*K,447*K],fill=(50,31,18,255))
            town(d1,d2,330,760,1345,1440,1.35,90,ok=lambda x,y:np.hypot((x-545)/1.4,y-1385)>42,pal=.2);church(d1,d2,545,1400,1.2)
            for _ in range(150):
                x,y=q.uniform(20,1060),805+q.choice((-1,1))*q.uniform(20,175);z=q.uniform(5,9)*K
                for u in(-3,0,3):d2.line([(x*K+u*2,y*K),(x*K+u*4,y*K-z*1.5)],fill=(96,112,54,255),width=3)
            bush(d1,d2,50,lambda x,y:480<y<620 or 1000<y<1300)
            if fl:  # плотина ниже по течению (юг слева)
                for i in range(15):x,y=70+q.uniform(-9,9),800+(i-7)*17;d1.ellipse([(x-14)*K,(y-6)*K,(x+24)*K,(y+14)*K],fill=140);d2.ellipse([(x-15)*K,(y-11)*K,(x+15)*K,(y+10)*K],fill=f_((138,120,98),q.uniform(.8,1.25)))
                for u in(-16,16):d2.line([((70+u)*K,676*K),((70+u)*K,928*K)],fill=(92,60,34,255),width=9)
                for i in range(9):d2.line([(50*K,(690+i*28)*K),(90*K,(696+i*28)*K)],fill=(124,84,48,255),width=7)
        things(I,F).save(nm+'.jpg',quality=90)
A=dict(hijaz=hijaz,qala=qala,lager=lager,bazar=bazar,sham=sham,fahl=fahl)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(87);A[n]()
