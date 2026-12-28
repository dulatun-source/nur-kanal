# Карты второй «Дәумат әл-Жәндал»: region2 — от Медины до Ирака (по координатам первой «Дәумат»), dumat — крепость со всех сторон (север вверху), alan — поле к северу от крепости (север внизу). Остальное — общее.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(81);Y,X=np.mgrid[0:H,0:W].astype('f4')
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
P=lambda a,b:(540+(a-39.5)*51,340+(34.9-b)*57)
def region2():
    im=Image.open('../../shaiqas_daumat_tolyq/src/region.jpg').convert('RGB')
    E=[(38.8,35.9),(40.2,35.3),(41,34.5),(42.2,34.1),(43,33.5),(43.9,33.1),(44.3,32.3),(44.6,31.8),(45.3,31.3),(46.5,30.95),(47.4,30.9),(48.1,30.1)];Ti=[(42.9,36.4),(43.4,35.4),(43.9,34.5),(44.4,33.4),(44.9,32.8),(45.9,32.4),(46.8,31.6),(47.4,30.9)]
    D=np.minimum(dist(p(*[P(*k) for k in E])),dist(p(*[P(*k) for k in Ti])))+(noise(24)-.5)*7
    im=green(im,np.clip(1.3-D/24,0,.75));im=water(im,np.clip((6.5-D)/6,0,1),(16,56,82),(30,84,108))
    o=P(39.9,29.8);im=green(im,np.clip(1.4-(np.hypot(X/K-o[0],Y/K-o[1])+(noise(20)-.5)*14)/24,0,.7))
    def F(d1,d2):
        for a,b,n,c in((43.45,32.57,6,1),(44.35,31.95,9,0),(44.58,33.1,9,0),(39.9,29.8,9,1),(46.8,24.2,9,1)):
            x0,y0=P(a,b)
            for i in range(n*3*c):
                t,w=q.uniform(0,6.28),q.uniform(9,22);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.75)*K,.62)
            for x,y in sorted([(x0+q.normal(0,8),y0+q.normal(0,6)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,.62)
    things(im,F).save('region2.jpg',quality=88)
C=(176,146,112)
def dumat():
    im=paint(np.clip((noise(90)-.5)*.3+G(X/K-10,60)*.8+G(X/K-1075,55)*.8,0,1),Z,(122,94,62),.8);D=np.hypot((X/K-540)/1.25,Y/K-835)+(noise(60)-.5)*60
    im=green(im,np.clip(1.5-D/270,0,1)*.8)
    for L in(((540,2000),(540,930)),((540,720),(560,400),(620,-60)),((370,830),(200,760),(-60,640))):im=road(im,dist(p(*L)),24)
    def F(d1,d2):
        A=[]
        for _ in range(2600):
            x,y=q.uniform(60,1020),q.uniform(620,1040)
            if D[int(y*K),int(x*K)]<300 and not(300<x<780 and 640<y<985) and abs(y-800)>0 and (x<300 or x>780) and not(x<300 and 735<y<830) and all(abs(x-u)>34 or abs(y-v)>24 for u,v in A):A.append((x,y))
        for x,y in sorted(A,key=lambda k:k[1]):palm(d1,d2,x*K,y*K,2.5)
        fort(d1,d2,385,745,695,925,46,C,t=11);f=lambda k:tuple(min(255,int(v*k)) for v in C)+(255,)
        d2.rectangle([518*K,702*K,562*K,745*K],fill=f(1.0));d2.rectangle([524*K,712*K,556*K,745*K],fill=(52,32,18,255))
    things(im,F).save('dumat.jpg',quality=88)
def alan():
    im=paint(np.clip((noise(90)-.5)*.35+G(X/K-5,60)*.6+G(X/K-1078,55)*.6,0,1),Z,(124,97,64),.7);im=road(im,dist(p((540,2000),(540,640))),40)
    e=np.minimum(np.abs(X/K-90),np.abs(X/K-990));im=green(im,np.clip(1-e/130,0,1)*np.clip((760-Y/K)/120,0,1)*.8)
    def F(d1,d2):
        A=[]
        for _ in range(1500):
            x,y=q.uniform(20,1060),q.uniform(300,745)
            if not(205<x<900) and all(abs(x-u)>38 or abs(y-v)>28 for u,v in A):A.append((x,y))
        for x,y in sorted(A,key=lambda k:k[1]):palm(d1,d2,x*K,y*K,3)
        fort(d1,d2,265,440,815,670,70,C,t=15);bush(d1,d2,50,lambda x,y:y>780 and abs(x-540)>60)
    things(im,F).save('alan.jpg',quality=88)
A=dict(region2=region2,dumat=dumat,alan=alan)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(87);A[n]()
