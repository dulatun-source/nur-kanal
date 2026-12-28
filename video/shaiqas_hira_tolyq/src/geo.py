# Карты полной «Хира»: amgi — опустевшая Амгишия, hira/terrain — окрестности Хиры (север вверху), qala — город с четырьмя крепостями, aqs — Белый дворец. Река с плотиной — из ullais, крепость — из ozen.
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
def amgi():
    im=paint(np.clip((noise(90)-.5)*.3,0,1),Z,(124,97,64),.55);rd=np.minimum(dist(p((540,2000),(540,300))),dist(p((60,850),(1020,850))))
    im=green(im,np.clip((noise(120)-.5)*1.6,0,.5)*(rd>60));a=np.asarray(im).astype('f4');w=(np.clip((58-rd-(noise(30)-.5)*10)/10,0,1)*.75)[...,None];im=Image.fromarray(np.clip(a*(1-w)+np.array((158,126,86),'f4')*(.85+.25*noise(16))[...,None]*w,0,255).astype('u1'))
    def F(d1,d2):
        L=[]
        for _ in range(4000):
            x,y=q.uniform(50,1030),q.uniform(330,1330)
            if rd[int(y*K),int(x*K)]>86 and all(abs(x-u)>46 or abs(y-v)>40 for u,v in L):L.append((x,y))
        for x,y in sorted(L,key=lambda v:v[1]):
            if q.random()<.16:palm(d1,d2,x*K,y*K,3)
            else:house(d1,d2,x*K,y*K,3.1)
        for i,x in enumerate((150,235,320,405,675,760,845,930)):
            stall(d1,d2,x,806,1.5,(150,40,40,255) if i%2 else (40,96,104,255));stall(d1,d2,x+10,886,1.5,(60,110,64,255) if i%2 else (176,112,40,255))
        for y in(480,570,660,1010,1100,1190):stall(d1,d2,482,y,1.4,(150,40,40,255));stall(d1,d2,600,y+20,1.4,(40,96,104,255))
    things(im,F).save('amgi.jpg',quality=88)
HE=((700,-120),(740,200),(800,420),(845,620),(835,800),(862,980),(880,1180),(905,1400),(900,2100));HA=((880,1180),(790,1225),(690,1235),(600,1290),(520,1400),(470,1560),(440,2100))
def hira():
    e=dist(p(*HE))+(noise(60)-.5)*12;v=dist(p(*HA))+(noise(40)-.5)*7;im=paint(np.clip((noise(90)-.5)*.35+G(X/K-40+(noise(120)-.5)*90,90)*.5,0,1),Z,(124,97,64),.75)
    im=green(im,np.clip(np.maximum(1.45-e/100,1.2-v/60),0,1)*.85);im=water(im,np.clip((32-e)/38,0,1));im=water(im,np.clip((13-v)/18,0,1)*(e>28))
    def F(d1,d2):
        for x,y in sorted([(q.uniform(10,1070),q.uniform(300,1500)) for _ in range(1000)],key=lambda k:k[1]):
            a,b=e[int(y*K),int(x*K)],v[int(y*K),int(x*K)]
            if 40<a<74 and b>30 or 24<b<44 and a>50 and q.random()<.5:palm(d1,d2,x*K,y*K,2)
        L=[]
        for _ in range(900):
            x,y=q.uniform(425,655),q.uniform(655,830)
            if all(abs(x-u)>24 or abs(y-w)>19 for u,w in L) and not any(abs(x-u)<42 and abs(y-w)<36 for u,w in FT):L.append((x,y))
        for x,y in sorted(L,key=lambda k:k[1]):house(d1,d2,x*K,y*K,1.45) if q.random()<.85 else palm(d1,d2,x*K,y*K,1.9)
        for i,(x,y) in enumerate(FT):fort(d1,d2,x-25,y-15,x+25,y+17,13,WH if i==0 else (192,148,100),t=3)
        x,y=400,452;fort(d1,d2,x-34,y-20,x+34,y+22,17,(196,160,112),t=4)
        for _ in range(16):
            a,b=x+q.uniform(-80,80),y+q.uniform(-52,64)
            if abs(a-x)>50 or abs(b-y)>40:palm(d1,d2,a*K,b*K,1.9)
        bush(d1,d2,60,lambda x,y:x<330 and y>500)
    im=things(im,F);im.save('hira.jpg',quality=88);im.resize((1080,1920),3).save('terrain.jpg',quality=90)
FT=((465,690),(615,690),(465,800),(615,800))
def qala():
    im=paint(np.clip((noise(90)-.5)*.3,0,1),Z,(126,99,66),.5);rd=np.minimum(dist(p((540,2000),(540,300))),dist(p((-50,800),(1130,800))));a=np.asarray(im).astype('f4');w=(np.clip((52-rd-(noise(30)-.5)*10)/10,0,1)*.7)[...,None];im=Image.fromarray(np.clip(a*(1-w)+np.array((158,126,86),'f4')*(.85+.25*noise(16))[...,None]*w,0,255).astype('u1'))
    def F(d1,d2):
        L=[]
        for _ in range(3000):
            x,y=q.uniform(20,1060),q.uniform(330,1400)
            if rd[int(y*K),int(x*K)]>66 and not any(abs(x-u)<205 and abs(y-w)<160 for u,w in FQ) and all(abs(x-u)>36 or abs(y-w)>31 for u,w in L):L.append((x,y))
        for x,y in sorted(L,key=lambda k:k[1]):house(d1,d2,x*K,y*K,2.3) if q.random()<.75 else palm(d1,d2,x*K,y*K,2.7)
        for i,(x,y) in enumerate(FQ):fort(d1,d2,x-92,y-42,x+92,y+62,32,WH if i==0 else (192,148,100),t=8)
    things(im,F).save('qala.jpg',quality=88)
FQ=((285,570),(795,570),(285,1050),(795,1050))
def aqs():
    im=paint(np.clip((noise(90)-.5)*.35,0,1),Z,(124,97,64),.7);im=green(im,np.clip((noise(110)-.52)*1.8,0,.5))
    def F(d1,d2):
        for x,y in sorted([(q.uniform(20,1060),q.uniform(320,760)) for _ in range(70)],key=lambda v:v[1]):
            if not 170<x<930:palm(d1,d2,x*K,y*K,3) if q.random()<.6 else house(d1,d2,x*K,y*K,2.6)
        bush(d1,d2,40,lambda x,y:y>900);fort(d1,d2,240,520,840,790,72,WH,t=15)
    things(im,F).save('aqs.jpg',quality=88)
A=dict(amgi=amgi,hira=hira,qala=qala,aqs=aqs)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(83);A[n]()
