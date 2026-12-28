# Карты «Битвы цепей»: kaz — Убулла, Хуфайр и Казима (карты 11 и 12 Акрама, север вверху); field/terrain — равнина у Казимы (вверху северо-восток); port — Убулла.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(53);Y,X=np.mgrid[0:H,0:W].astype('f4')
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
# --- карта края
TG=[(500,40),(582,115),(585,264),(636,345),(717,453),(752,499),(865,539),(946,629),(973,723),(1040,765)];EU=[(-30,150),(96,210),(204,291),(420,286),(592,264)]
GF=[(1240,752),(1027,750),(905,722),(825,709),(798,763),(838,898),(765,955),(740,1015),(785,1042),(852,1020),(870,1088),(892,1196),(933,1331),(1014,1439),(1080,1520),(1240,1520)];IS=[(858,745),(915,775),(941,831),(912,905),(862,825)]
MR=[(200,60),(560,60),(590,250),(640,345),(690,450),(560,430),(500,400),(420,370),(250,440),(200,330)]
tg,eu=dist(p(*TG)),dist(p(*EU));gf=fbmx(inside(GF),26,60);isl=fbmx(inside(IS),16,40);mr=fbmx(inside(MR),60,70)
gr=np.clip(1.25-np.minimum(np.minimum(tg,eu*1.2),dist(p((730,480),(640,560))))/75,0,1)*.75
M=np.clip(.42*G(dist(p((-60,900),(200,760),(330,900),(420,1130),(560,1330),(700,1480))),130)+(noise(120)-.5)*.55-.1,0,1)*(gf<-20)
im=paint(M,Z,(118,92,62),.7);a=np.asarray(im).astype('f4');w=(gr*(.6+.6*noise(26)))[...,None];w=np.clip(w,0,.8);a=a*(1-w)+np.array([62,82,40],'f4')*(.75+.6*noise(12))[...,None]*w
k=np.clip(mr/40,0,1)[...,None]*.85;u=np.clip((noise(26)*.6+noise(11)*.4-.46)*9,0,1)[...,None];MS=np.array([66,88,48],'f4')*(.75+.5*noise(16))[...,None]*(1-u)+np.array([32,76,90],'f4')*u;a=a*(1-k)+MS*k
im=Image.fromarray(np.clip(a,0,255).astype('u1'));im=water(im,np.clip(np.where(isl>0,-1,gf)/60,0,1));im=water(im,np.clip((13-tg)/22,0,1));im=water(im,np.clip((8-eu)/18,0,1))
RD=[[(730,480),(690,525),(590,604),(500,705),(430,860),(385,970),(285,1170),(96,1420),(20,1520)],[(690,525),(693,700),(712,850),(708,985)],[(708,985),(640,1022),(520,1055),(447,1118),(285,1170)],[(708,1000),(728,1075),(660,1250),(650,1520)]]
def F0(d1,d2):
    for P in RD:
        L=[(x*K,y*K) for x,y in P];n=[]
        for (x0,y0),(x1,y1) in zip(L,L[1:]):
            for t in np.arange(0,1,14/np.hypot(x1-x0,y1-y0)):n.append((x0+(x1-x0)*t,y0+(y1-y0)*t))
        for i in range(0,len(n)-1,2):d2.line([n[i],n[i+1]],fill=(206,172,116,190),width=6)
    for _ in range(150):
        i=q.integers(3,8);t=q.random();x=TG[i][0]+(TG[i+1][0]-TG[i][0])*t+q.normal(0,32);y=TG[i][1]+(TG[i+1][1]-TG[i][1])*t+q.normal(0,32);X_,Y_=int(np.clip(x*K,0,W-1)),int(np.clip(y*K,0,H-1))
        if tg[Y_,X_]>16 and gf[Y_,X_]<-10:palm(d1,d2,x*K,y*K,1.5)
    for cx,cy,n,s in((716,492,17,30),(590,604,7,17),(700,985,13,23)):
        for x,y in sorted([(q.normal(cx,s),q.normal(cy,s*.6)) for _ in range(n)],key=lambda v:v[1]):
            if tg[int(y*K),int(x*K)]>13 and gf[int(y*K),int(x*K)]<-3:house(d1,d2,x*K,y*K,1.15)
im=things(im,F0);im.save('kaz.jpg',quality=88)
# --- равнина у Казимы, вверху северо-восток: город и залив сзади персов, холмы и пустыня за мусульманами
sea=fbmx(inside([(820,200),(845,400),(905,520),(935,640),(1010,760),(1200,860),(1200,200)]),30,60)
M=np.clip(.95*G(dist(p((-80,1240),(140,1190),(330,1235),(540,1195),(760,1240),(950,1190),(1160,1230))),52)+.7*G(dist(p((-80,1400),(300,1370),(640,1420),(1160,1370))),70)+(noise(90)-.5)*.22-.05,0,1)
im=paint(M,Z,(122,94,62),.8);im=water(im,np.clip(sea/55,0,1))
def F(d1,d2):
    bush(d1,d2,130,lambda x,y:y>560 and sea[int(y*K),int(x*K)]<-12)
    for x,y in sorted([(q.uniform(250,790),q.uniform(345,470)) for _ in range(75)],key=lambda v:v[1]):
        if sea[int(y*K),int(x*K)]<-14:(palm(d1,d2,x*K,y*K,2) if q.random()<.35 else house(d1,d2,x*K,y*K,1.5))
    for x,y in((330,515),(470,508),(610,516),(740,520)):  # колодцы Казимы
        d1.ellipse([(x-13)*K,(y-7)*K,(x+20)*K,(y+12)*K],fill=130);d2.ellipse([(x-13)*K,(y-9)*K,(x+13)*K,(y+9)*K],fill=(168,140,104,255));d2.ellipse([(x-9)*K,(y-6)*K,(x+9)*K,(y+6)*K],fill=(30,84,104,255));d2.arc([(x-9)*K,(y-6)*K,(x+9)*K,(y+6)*K],200,320,fill=(140,200,210,255),width=3)
im=things(im,F);im.save('field.jpg',quality=88);im.resize((1080,1920),3).save('terrain.jpg',quality=90)
# --- Убулла: порт на Тигре
riv=fbmx(inside([(700,150),(690,480),(730,760),(700,1050),(745,1300),(735,1560),(1250,1560),(1250,150)]),20,70)
im=paint(np.clip((noise(90)-.5)*.3,0,1),Z,(124,98,66),.6);a=np.asarray(im).astype('f4');w=(np.clip(1.2+riv/150,0,.75)*(.5+.7*noise(40)))[...,None];w=np.clip(w,0,.7);a=a*(1-w)+np.array([66,84,42],'f4')*(.8+.5*noise(12))[...,None]*w
im=water(Image.fromarray(np.clip(a,0,255).astype('u1')),np.clip(riv/90,0,1))
def ship(d1,d2,x,y,z):
    x,y,z=x*K,y*K,z*K;d2.ellipse([x-44*z,y+4*z,x+54*z,y+22*z],fill=(8,26,38,150));d2.polygon([(x-46*z,y-8*z),(x+48*z,y-12*z),(x+32*z,y+12*z),(x-32*z,y+12*z)],fill=(96,60,32,255));d2.polygon([(x-46*z,y-8*z),(x+48*z,y-12*z),(x+45*z,y-5*z),(x-42*z,y-2*z)],fill=(150,102,58,255))
    d2.line([(x,y-8*z),(x,y-74*z)],fill=(70,44,24,255),width=int(3*z));d2.polygon([(x-30*z,y-22*z),(x+4*z,y-76*z),(x+36*z,y-26*z)],fill=(206,190,154,255));d2.polygon([(x+4*z,y-76*z),(x+36*z,y-26*z),(x+6*z,y-23*z)],fill=(168,150,116,255))
def F5(d1,d2):
    for y in(640,870,1110):d1.rectangle([660*K,(y-8)*K,815*K,(y+20)*K],fill=90);d2.rectangle([655*K,(y-10)*K,800*K,(y+10)*K],fill=(134,96,58,255));[d2.line([(x*K,(y-10)*K),(x*K,(y+10)*K)],fill=(86,58,32,255),width=3) for x in range(662,800,9)]
    for x,y,z in((900,560,1),(880,770,1.15),(985,930,.9),(885,1010,1.1),(940,1200,1.2),(1010,690,.8)):ship(d1,d2,x,y,z)
    x0,y0,x1,y1=130,420,610,700;d2.rectangle([x0*K,y0*K-60,x1*K,y1*K],fill=(142,112,76,255));wall(d1,d2,x0,y0,x1,y1,40,(188,142,96),t=11)
    d1.rectangle([255*K,470*K,530*K,610*K],fill=130);d2.rectangle([250*K,440*K,490*K,540*K],fill=(214,168,112,255));d2.rectangle([250*K,540*K,490*K,600*K],fill=(150,106,66,255))
    for i in range(9):x=262+i*26;d2.rectangle([x*K,550*K,(x+11)*K,600*K],fill=(92,58,34,255));d2.ellipse([x*K,544*K,(x+11)*K,558*K],fill=(92,58,34,255))
    d2.ellipse([325*K,425*K,415*K,500*K],fill=(176,128,78,255));d2.ellipse([335*K,428*K,398*K,480*K],fill=(230,186,126,255));d2.rectangle([335*K,(y1-38)*K,405*K,y1*K],fill=(70,42,22,255))
    for x in(130,610):d2.rectangle([(x-20)*K,(y1-66)*K,(x+20)*K,y1*K],fill=(156,114,74,255));d2.rectangle([(x-20)*K,(y1-66)*K,(x+20)*K,(y1-54)*K],fill=(232,186,128,255))
    for x,y,k in sorted([(q.uniform(40,600),q.uniform(1010,1440),q.random()) for _ in range(85)]+[(q.uniform(30,110),q.uniform(380,1000),0) for _ in range(20)],key=lambda v:v[1]):(palm(d1,d2,x*K,y*K,3) if k<.4 else house(d1,d2,x*K,y*K,1.9))
im=things(im,F5);im.save('port.jpg',quality=88)
o=Image.new('RGB',(1620,960));[o.paste(Image.open(f).resize((540,960)),(i*540,0)) for i,f in enumerate(('kaz.jpg','field.jpg','port.jpg'))];o.save('/tmp/claude-0/s/702691869157/scratchpad/geo.jpg')
