# Карты «Аджнадайна» (Акрам, гл. 29): falas — Палестина от Бусры до Аджнадайна (север вверху), alan — поле: лагерь румов вверху (запад), лагерь мусульман внизу, пригорок между ними. Остальное — общее.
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

FL=lambda lo,la:((lo-34.2)*400,850-(la-31.9)*470)
def wat(im,D,w):return water(im,np.clip((w-D)/6,0,1),(16,56,82),(30,84,108))
def falas():
    X1,Y1=X/K,Y/K;E=lambda *L:p(*curve([FL(*v) for v in L]));R1=dist(E((35.12,31.2),(35.1,31.5),(35.2,31.8),(35.25,32.2),(35.3,32.5)));R2=dist(E((35.75,30.5),(35.7,31.2),(35.8,31.8),(35.8,32.4)));R3=dist(E((35.3,32.95),(35.45,33.4)));R4=dist(E((36.65,32.7),(36.8,32.4)))
    m=np.clip(G(R1,72)+G(R2,66)*.95+G(R3,60)*.8+G(R4,60)*.8+(noise(120)-.5)*.45,0,1);j=dist(E((35.62,33.3),(35.6,32.8),(35.56,32.3),(35.55,31.75)));im=paint(m,Z,(114,87,58),.85)
    C=[FL(*v) for v in((32,30.2),(33.9,31.1),(34.25,31.28),(34.46,31.55),(34.75,32.05),(34.87,32.5),(34.97,32.82),(35.1,33.1),(35.25,33.6),(32,34))];D=inside(curve(C))+(noise(26)-.5)*8
    im=green(im,np.clip(1.2+D/95,0,.6)*(D<20)*np.clip((1180-Y1)/160,0,1));im=green(im,np.clip(1.2-j/42,0,.65)*(Y1<930));im=green(im,np.clip(1.1-np.hypot((X1-900)/1.5,Y1-560)/110,0,.5));im=green(im,np.clip(1.15-np.hypot(X1-500,Y1-866)/30,0,.7));im=green(im,np.clip(1.1-np.hypot(X1-304,Y1-953)/70,0,.5))
    im=water(im,np.clip(D/60,0,1),(8,34,62),(24,72,98));im=wat(im,j,5);ds=inside(curve([FL(*v) for v in((35.5,31.77),(35.58,31.7),(35.59,31.45),(35.5,31.22),(35.45,31.05),(35.4,31.15),(35.4,31.45),(35.43,31.65))]))+(noise(20)-.5)*5;im=water(im,np.clip(ds/16,0,1),(12,40,66),(28,78,100))
    x,y=FL(35.59,32.82);im=water(im,np.clip(1.2-np.hypot((X1-x)/24,(Y1-y)/42),0,1),(12,44,72),(24,72,98))
    def F(d1,d2):
        for lo,la,n in((36.48,32.52,22),(35.23,31.78,30),(34.46,31.5,16),(34.76,32.05,14),(35.89,32.28,12),(35.45,31.86,8),(35.1,31.53,8),(34.9,31.61,9),(35.0,32.9,8),(35.2,32.45,8),(36.1,32.62,8)):
            x0,y0=FL(lo,la)
            for i in range(9):t,w=q.uniform(0,6.28),q.uniform(18,38);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,.85)
            for x,y in sorted([(x0+q.normal(0,12+n*.35),y0+q.normal(0,8+n*.25)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.75)
    things(im,F).save('falas.jpg',quality=90);Image.open('falas.jpg').save('terrain.jpg',quality=88)
def alan():
    X1,Y1=X/K,Y/K;m=np.clip((noise(120)-.5)*.42,0,1);im=paint(m,Z,(102,82,54),.8);im=green(im,np.clip(.42+(noise(130)-.5)*1.1,0,.5))
    a=np.asarray(im).astype('f4');dx,dy=(X1-395)/92,(Y1-812)/50;R0=np.hypot(dx,dy)+(noise(24)-.5)*.16;h=np.clip(1-R0,0,1);w=np.clip(h*3,0,1)[...,None];s=np.clip(1.02-dx*.5-dy*.62,.28,1.6)[...,None]
    sh=np.clip(1.15-np.hypot((X1-440)/118,(Y1-838)/54),0,1)[...,None]*.6;a=a*(1-sh);a=a*(1-w)+np.array((92,68,44),'f4')*(.45+.5*ridge(16,10,1.1)+.45*ridge(6,4,1.1)+.3*noise(30))[...,None]*s*w;im=Image.fromarray(np.clip(a,0,255).astype('u1'))
    im=road(im,dist(p((-60,470),(300,486),(700,478),(1140,500))),20)
    def F(d1,d2):
        for y0 in(322,362,402,440):
            for x in np.arange(50+(y0//40%2)*22,1050,46):
                if abs(x-540)>54:tent(d1,d2,(x+q.uniform(-5,5))*K,(y0+q.uniform(-4,4))*K,.86*K,(150,44,40) if q.random()<.45 else (170,150,120))
        tent(d1,d2,540*K,424*K,2.3*K,(150,30,34))
        for x in np.arange(60,1050,66):  # повозки у дороги
            if abs(x-540)>80:d1.rectangle([(x-13)*K,467*K,(x+20)*K,480*K],fill=130);d2.rectangle([(x-13)*K,456*K,(x+13)*K,470*K],fill=(112,74,42,255));d2.rectangle([(x-13)*K,456*K,(x+13)*K,460*K],fill=(150,106,62,255));[d2.ellipse([(x+u-5)*K,466*K,(x+u+5)*K,476*K],fill=(46,28,16,255)) for u in(-8,8)]
        for y0 in(1322,1366,1412,1458,1504):
            for x in np.arange(60+(y0//44%2)*26,1050,58):
                if abs(x-540)>60:tent(d1,d2,(x+q.uniform(-7,7))*K,(y0+q.uniform(-5,5))*K,.95*K,(70,48,38) if q.random()<.6 else (60,74,52))
        tent(d1,d2,540*K,1392*K,1.7*K,(44,84,64));bush(d1,d2,80,lambda x,y:500<y<1270 and np.hypot(x-395,(y-812)*1.6)>120)
        for x,y in((36,560),(1046,640),(28,1180),(1052,1210),(1040,900),(30,860)):palm(d1,d2,x*K,y*K,1.9)
    things(im,F).save('alan.jpg',quality=88)
A=dict(falas=falas,alan=alan)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(87);A[n]()
