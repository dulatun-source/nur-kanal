# Карты «Битвы у Реки»: iraq — Ирак (карта 10 Акрама), aim — земля между Убуллой и Рекой, taq — дворец в Мадаине, kamal — крепость женщины, field/terrain — южный берег Реки. Север везде вверху.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(61);Y,X=np.mgrid[0:H,0:W].astype('f4')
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
def iraq():
    P=lambda x,y:((x-137)*3.05,130+(y-102)*3.05)
    TG=[P(*v) for v in((180,85),(186,102),(205,155),(237,175),(234,236),(252,252),(285,278),(327,308),(350,325),(370,365),(385,393),(420,415),(435,440),(452,487),(480,505),(490,532),(500,545))];EU=[P(*v) for v in((130,205),(187,220),(215,265),(225,330),(245,385),(255,405),(290,415),(330,435),(370,450),(435,443))]
    GF=[P(*v) for v in((530,532),(484,528),(468,540),(462,572),(450,580),(470,590),(488,640),(500,690),(560,690))];MR=[P(*v) for v in((395,388),(425,388),(438,430),(446,475),(420,480),(385,470),(368,440),(372,405))]
    tg,eu=dist(p(*TG)),dist(p(*EU));gf=fbmx(inside(GF),26,60);mr=fbmx(inside(MR),50,60)
    M=np.clip(.95*G(dist(p((520,60),(760,330),(980,640),(1140,900))),150)+(noise(120)-.5)*.45-.12,0,1)
    im=paint(M,Z,(118,92,62),.75);im=green(im,np.clip(1.3-np.minimum(tg,eu)/62,0,1)*.85)
    a=np.asarray(im).astype('f4');k=np.clip(mr/30,0,1)[...,None]*.85;u=np.clip((noise(26)*.6+noise(11)*.4-.46)*9,0,1)[...,None];a=a*(1-k)+(np.array([66,88,48],'f4')*(.75+.5*noise(16))[...,None]*(1-u)+np.array([32,76,90],'f4')*u)*k
    im=Image.fromarray(np.clip(a,0,255).astype('u1'));im=water(im,np.clip(gf/60,0,1));im=water(im,np.clip((9-tg)/16,0,1));im=water(im,np.clip((7-eu)/14,0,1))
    def F(d1,d2):
        for i in range(260):
            L=TG if i%2 else EU;j=q.integers(1,len(L)-2);t=q.random();x=L[j][0]+(L[j+1][0]-L[j][0])*t+q.normal(0,26);y=L[j][1]+(L[j+1][1]-L[j][1])*t+q.normal(0,26);X_,Y_=int(np.clip(x*K,0,W-1)),int(np.clip(y*K,0,H-1))
            if min(tg[Y_,X_],eu[Y_,X_])>13 and gf[Y_,X_]<-8:palm(d1,d2,x*K,y*K,1.3)
        for (a_,b_),n,s in((P(256,250),30,24),(P(429,428),12,15),(P(448,489),15,17),(P(428,513),7,12),(P(443,582),9,14),(P(236,360),18,18)):
            for x,y in sorted([(q.normal(a_,s),q.normal(b_,s*.6)) for _ in range(n)],key=lambda v:v[1]):
                if tg[int(y*K),int(x*K)]>11 and eu[int(y*K),int(x*K)]>9 and gf[int(y*K),int(x*K)]<-3:house(d1,d2,x*K,y*K,1.05)
    things(im,F).save('iraq.jpg',quality=88)
def aim():
    TG=[(690,40),(700,130),(760,350),(800,560),(880,780),(960,1000),(1120,1190)];MQ=[(-60,410),(170,440),(420,400),(620,430),(775,418)];RV=[(-60,640),(130,655),(300,610),(560,645),(822,620)];WC=[(-60,935),(120,890),(260,905),(420,960),(620,935),(925,905)]
    tg,mq,rv,wc=[dist(p(*v)) for v in(TG,MQ,RV,WC)];w=np.minimum(np.minimum(tg*.8,mq),np.minimum(rv,wc*1.3))
    M=np.clip(.35*G(dist(p((-60,1330),(180,1420),(420,1560))),110)+(noise(120)-.5)*.4-.08,0,1);im=paint(M,Z,(120,94,62),.7);im=green(im,np.clip(1.25-w/85,0,1)*.8)
    for d,b,c in((tg,17,26),(mq,8,14),(rv,14,20),(wc,5.5,10)):im=water(im,np.clip((b+(noise(40)-.5)*5-d)/c,0,1))
    RD=[(640,1540),(610,1360),(560,1190),(520,1060),(500,930),(480,800),(470,740)]
    def F(d1,d2):
        for L in(RD,[(560,1190),(700,1120),(880,1060)],[(560,1190),(420,1260),(300,1330)]):
            for (x0,y0),(x1,y1) in zip(L,L[1:]):
                n=int(np.hypot(x1-x0,y1-y0)/7)
                for i in range(0,n,2):d2.line([((x0+(x1-x0)*i/n)*K,(y0+(y1-y0)*i/n)*K),((x0+(x1-x0)*(i+1)/n)*K,(y0+(y1-y0)*(i+1)/n)*K)],fill=(206,172,116,190),width=6)
        for _ in range(330):
            x,y=q.uniform(20,1060),q.uniform(270,1240);X_,Y_=int(x*K),int(y*K)
            if 20<w[Y_,X_]<75 and tg[Y_,X_]>24 and abs(x-480)>45:palm(d1,d2,x*K,y*K,1.7)
        for cx,cy,n,s in((880,1045,22,30),(300,1330,8,18)):
            for x,y in sorted([(q.normal(cx,s),q.normal(cy,s*.6)) for _ in range(n)],key=lambda v:v[1]):
                if tg[int(y*K),int(x*K)]>22:house(d1,d2,x*K,y*K,1.3)
        wall(d1,d2,345,858,425,908,17,(188,146,98),t=5);d2.rectangle([376*K,894*K,392*K,908*K],fill=(60,36,20,255))
        for x,y in((362,882),(400,880)):house(d1,d2,x*K,y*K,1.1)
        for i in range(14):x,y=q.normal(640,26)*K,q.normal(1200,16)*K;s=q.uniform(6,14);d1.rectangle([x,y,x+s*2,y+s*1.4],fill=130);d2.rectangle([x-s,y-s*.6,x+s*.6,y+s*.5],fill=(168,140,102,255));d2.rectangle([x-s,y+s*.1,x+s*.6,y+s*.5],fill=(110,86,58,255))
    things(im,F).save('aim.jpg',quality=88)
def taq():
    rv=fbmx(inside([(-90,150),(140,150),(120,520),(165,900),(120,1200),(150,1560),(-90,1560)]),20,70)
    im=paint(np.clip((noise(90)-.5)*.3,0,1),Z,(126,100,68),.6);im=green(im,np.clip(1.25+rv/120,0,1)*.8);im=water(im,np.clip(rv/80,0,1))
    def F(d1,d2):
        x0,x1,yt,yb=235,1000,330,700;c=(190,146,98);f=lambda k:tuple(min(255,int(v*k)) for v in c)+(255,);R=lambda a,b,e,g,l:d2.rectangle([a*K,b*K,e*K,g*K],fill=l)
        d1.rectangle([(x0-6)*K,(yb-10)*K,(x1+40)*K,(yb+34)*K],fill=170);R(x0,yt,x1,yt+60,f(1.28));R(x0,yt+60,x1,yb,f(.82))
        for r_ in range(4):
            y=yt+72+r_*62
            R(x0,y+53,x1,y+57,f(1.15))
            for i in range(24):
                x=x0+10+i*31.4
                if 505<x+10<735:continue
                R(x,y+10,x+19,y+50,f(.5));d2.ellipse([x*K,(y+1)*K,(x+19)*K,(y+21)*K],fill=f(.5));R(x+22,y,x+25,y+52,f(1.2))
        d2.ellipse([512*K,(yt+66)*K,728*K,(yt+350)*K],fill=f(1.3));R(512,yt+208,728,yb,f(1.3));d2.ellipse([524*K,(yt+80)*K,716*K,(yt+350)*K],fill=(44,28,20,255));R(524,yt+212,716,yb,(44,28,20,255))
        for i in range(7):R(536+i*5,yb-18-i*7,704-i*5,yb-12-i*7,(96+i*8,34,30,255))
        for i in range(38):R(x0+i*20.2,yt-9,x0+i*20.2+11,yt,f(1.2))
        for x,y,k in sorted([(q.uniform(190,1060),q.uniform(1180,1440),q.random()) for _ in range(66)]+[(q.uniform(165,222),q.uniform(330,1150),0) for _ in range(26)],key=lambda v:v[1]):(palm(d1,d2,x*K,y*K,3) if k<.4 else house(d1,d2,x*K,y*K,1.9))
        for x,y in((60,480),(40,820),(80,1100)):boat(d2,x,y,1.6)
    things(im,F).save('taq.jpg',quality=88)
def kamal():
    rv=dist(p((-60,470),(160,430),(380,470),(640,420),(860,455),(1160,410)))+(noise(60)-.5)*16
    im=paint(np.clip((noise(90)-.5)*.35,0,1),Z,(122,96,64),.7);im=green(im,np.clip(1.35-rv/130,0,1)*.8);im=water(im,np.clip((30-rv)/40,0,1))
    def F(d1,d2):
        for x,y in sorted([(q.uniform(20,1060),q.uniform(300,620)) for _ in range(70)],key=lambda v:v[1]):
            if rv[int(y*K),int(x*K)]>44 and not 330<x<760:palm(d1,d2,x*K,y*K,2.8)
        bush(d1,d2,60,lambda x,y:y>900)
        x0,y0,x1,y1=370,590,710,790;d2.rectangle([x0*K,(y0-30)*K,x1*K,y1*K],fill=(142,112,76,255));wall(d1,d2,x0,y0,x1,y1,42,(192,148,100),t=12)
        for x,y in sorted([(q.uniform(395,690),q.uniform(612,725)) for _ in range(15)],key=lambda v:v[1]):house(d1,d2,x*K,y*K,2) if q.random()<.7 else palm(d1,d2,x*K,y*K,2.6)
        for x,y in((370,590),(710,590),(370,790),(710,790)):
            d1.rectangle([(x-22)*K,(y-40)*K,(x+52)*K,(y+22)*K],fill=140);d2.rectangle([(x-24)*K,(y-78)*K,(x+24)*K,y*K],fill=(152,112,74,255));d2.rectangle([(x-26)*K,(y-86)*K,(x+26)*K,(y-70)*K],fill=(236,192,134,255))
        d2.rectangle([512*K,(y1-40)*K,568*K,y1*K],fill=(52,32,18,255));d2.ellipse([512*K,(y1-56)*K,568*K,(y1-22)*K],fill=(52,32,18,255))
    things(im,F).save('kamal.jpg',quality=88)
def field():
    rv=dist(p((-90,408),(150,424),(380,400),(640,420),(880,398),(1170,414)))+(noise(80)-.5)*14
    M=np.clip(.5*G(dist(p((-80,1470),(300,1430),(700,1475),(1160,1420))),80)+(noise(90)-.5)*.22-.05,0,1);im=paint(M,Z,(120,94,62),.8);im=green(im,np.clip(1.5-rv/115,0,1)*.85);im=water(im,np.clip((74-rv)/70,0,1))
    def F(d1,d2):
        bush(d1,d2,110,lambda x,y:y>860)
        for x,y in sorted([(q.uniform(10,1070),q.uniform(262,332)) for _ in range(60)]+[(q.uniform(10,1070),q.uniform(505,545)) for _ in range(20)],key=lambda v:v[1]):
            if rv[int(y*K),int(x*K)]>84:palm(d1,d2,x*K,y*K,2.4)
        for _ in range(420):
            x=q.uniform(5,1075);y=q.choice([326,500])+q.normal(0,7);v=rv[int(y*K),int(x*K)]
            if 66<v<88:
                for j in range(3):d2.line([((x+j*2)*K,y*K),((x+j*2+q.normal(0,2))*K,(y-q.uniform(7,14))*K)],fill=(84,118,52,255),width=3)
        tents(d1,d2,17,70,1010,540,586,(120,44,38),z=.95,dx=52,dy=60)
    im=things(im,F);im.save('field.jpg',quality=88);im.resize((1080,1920),3).save('terrain.jpg',quality=90)
A=dict(iraq=iraq,aim=aim,taq=taq,kamal=kamal,field=field)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(61);A[n]()
