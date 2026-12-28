# Карты «Последних битв в Ираке» (Акрам, гл. 26, карта 14): shol — пустыня западнее Евфрата (наклон как в книге), hus — поле у Хусайда, tun — лагерь в Мусайяхе, sani — лагерь в Сани, fir — Евфрат у Фираза. region2 — из второй «Дәумат» с верхним Евфратом. Остальное — общее.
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
RV=[(520,-60),(503,300),(478,439),(510,521),(524,604),(611,686),(672,755),(762,824),(823,884),(818,989),(900,1071),(884,1253),(930,1400),(1000,2000)]
TG=[(860,-60),(900,300),(940,520),(990,700),(1010,860),(1040,1000),(1100,1160)]
SH={'mus':(290,442),'san':(312,664),'zum':(359,832),'han':(492,879),'hus':(564,972),'ayn':(366,1132),'anb':(862,860),'mad':(1000,960),'hir':(850,1290)}
def shol():
    d=dist(p(*RV))+(noise(40)-.5)*22+(noise(14)-.5)*8;e=dist(p(*TG))+(noise(40)-.5)*22
    im=paint(np.clip((noise(120)-.42)*1.2*np.clip(d/140,0,1)*np.clip((800-X/K)/180,0,1),0,1),Z,(120,92,60),.8);D=np.minimum(d,e)
    im=green(im,np.clip(1.4-D/70,0,.78));im=water(im,np.clip((17-D)/15,0,1),(16,56,82),(30,84,108))
    def F(d1,d2):
        for k,(x0,y0) in SH.items():
            big=k in('anb','mad','hir');n=9 if big else 3 if k=='ayn' else 0
            for i in range(26 if big or k=='ayn' else 9):
                t,w=q.uniform(0,6.28),q.uniform(16,44);palm(d1,d2,(x0+np.cos(t)*w)*K,(y0+np.sin(t)*w*.7)*K,1.05)
            for x,y in sorted([(x0+q.normal(0,17),y0+q.normal(0,12)) for _ in range(n)],key=lambda k:k[1]):house(d1,d2,x*K,y*K,1.05)
            if n==0:
                for x,y in sorted([(x0+q.uniform(-26,26),y0+q.uniform(-14,14)) for _ in range(5)],key=lambda k:k[1]):tent(d1,d2,x*K,y*K,.42*K,(120,74,48))
    things(im,F).save('shol.jpg',quality=88)
def hus():
    im=paint(np.clip((noise(90)-.5)*.35+G(X/K-5,70)*.7+G(X/K-1078,60)*.7+G(Y/K-300,60)*.5,0,1),Z,(126,98,64),.75);im=road(im,dist(p((500,2000),(540,1200),(560,800),(640,-40))),30)
    def F(d1,d2):tents(d1,d2,26,190,900,385,545,(122,66,46),1.15,58,30,lambda x,y:abs(x-590)>34);bush(d1,d2,60,lambda x,y:y>620 and abs(x-540)>50)
    things(im,F).save('hus.jpg',quality=88)
def tun():
    e=np.hypot((X/K-540)/1.15,Y/K-810);im=paint(np.clip((noise(100)-.5)*.5+np.clip((e-430)/160,0,1)*.8,0,1),Z,(118,92,62),.85)
    for L in(((540,800),(180,560),(-60,430)),((540,800),(900,560),(1140,430)),((540,800),(540,1300),(560,2000))):im=road(im,dist(p(*L)),26)
    def F(d1,d2):
        ok=lambda x,y:np.hypot((x-540)/1.35,y-800)<215 and abs(x-540)>26
        tents(d1,d2,64,240,840,590,1000,(116,70,48),1.1,52,30,ok);bush(d1,d2,70,lambda x,y:np.hypot((x-540)/1.35,y-800)>270)
    things(im,F).save('tun.jpg',quality=88)
def sani():
    c=430+60*np.sin(X/K/170)+(noise(80)-.5)*60;m=np.clip((c+60-Y/K)/110,0,1);im=paint(np.clip((noise(90)-.5)*.4+m,0,1),Z,(112,90,60),1.0)
    im=green(im,np.clip(1.2-np.hypot((X/K-760)/1.4,Y/K-690)/120,0,.7))
    def F(d1,d2):
        for i in range(30):
            t,w=q.uniform(0,6.28),q.uniform(10,110);x,y=760+np.cos(t)*w*1.4,690+np.sin(t)*w*.7
            if y>600:palm(d1,d2,x*K,y*K,2.2)
        ok=lambda x,y:np.hypot((x-440)/1.5,y-720)<150 or np.hypot((x-690)/1.4,y-850)<95
        tents(d1,d2,46,180,880,580,960,(104,72,54),1.1,54,31,ok);bush(d1,d2,60,lambda x,y:y>1010)
    things(im,F).save('sani.jpg',quality=88)
FR=[(-80,760),(150,735),(380,770),(600,815),(820,800),(1160,840)]
def fir():
    d=dist(p(*FR))+(noise(60)-.5)*26+(noise(16)-.5)*6;im=paint(np.clip((noise(90)-.5)*.35+G(X/K-5,60)*.5*(np.abs(Y/K-790)>200),0,1),Z,(122,96,64),.7)
    im=green(im,np.clip(1.9-d/110,0,.8));im=water(im,np.clip((88-d)/60,0,1));im=road(im,dist(p((250,2000),(300,1300),(330,900))),24)
    def F(d1,d2):
        A=[]
        for _ in range(900):
            x,y=q.uniform(20,1060),q.uniform(560,1010);D=d[int(y*K),int(x*K)]
            if 104<D<150 and not(y<700 and (90<x<470 or 610<x<990)) and not(y>880 and 180<x) and all(abs(x-u)>34 or abs(y-v)>24 for u,v in A):A.append((x,y))
        fort(d1,d2,130,430,430,580,42,(168,150,128),t=10);fort(d1,d2,650,440,950,600,42,(176,132,92),t=10)
        for x,y in sorted(A,key=lambda k:k[1]):palm(d1,d2,x*K,y*K,2.3)
        bush(d1,d2,50,lambda x,y:y>1000)
    things(im,F).save('fir.jpg',quality=88)
def region2():  # карта второй «Дәумат» + верхний Евфрат, чтобы река не обрывалась
    im=Image.open('../../shaiqas_daumat2_tolyq/src/region2.jpg').convert('RGB');D=dist(p((512,290),(500,279),(470,255),(452,215),(458,120),(440,-60)))+(noise(24)-.5)*7
    im=green(im,np.clip(1.3-D/24,0,.75));water(im,np.clip((6.5-D)/6,0,1),(16,56,82),(30,84,108)).save('region2.jpg',quality=88)
A=dict(region2=region2,shol=shol,hus=hus,tun=tun,sani=sani,fir=fir)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(87);A[n]()
