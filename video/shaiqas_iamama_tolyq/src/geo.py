# Карты Йамамы: field/terrain — поле Акраба по карте 9 Акрама; garden — Сад Смерти; fort — крепость Хиджр; pass — перевал, где взяли Муджжаа.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(37);Y,X=np.mgrid[0:H,0:W].astype('f4')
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
# --- Акраба (Акрам, карта 9): вади Ханифа между двумя обрывами, Джубайла и водосток на северном берегу, сад на северо-востоке, лагерь на юге
NB=p((-60,690),(150,745),(290,775),(470,765),(640,768),(800,785),(930,850),(1140,1010));SB=p((-60,1215),(150,1120),(300,1050),(470,1012),(640,985),(800,990),(930,1050),(1140,1200))
nb,sb=dist(NB),dist(SB);gul=dist(p((585,665),(610,715),(632,775)));wad=np.clip(1-dist(p((-60,950),(300,915),(600,880),(820,900),(1140,1110)))/105,0,1)
M=np.clip(1.0*G(nb,15)+.75*G(sb,17)+.45*G(gul,9)+.5*G(dist(p((520,905),(590,900))),26)+.8*G(dist(p((-60,330),(200,350),(420,320))),50)+(noise(90)-.5)*.3-.05,0,1)
def F(d1,d2):
    bush(d1,d2,60,lambda x,y:not(600<x<960 and 340<y<560))
    for a in np.linspace(0,1,46):
        x=np.interp(a,[0,.3,.6,1],[60,360,640,1040])+q.normal(0,16);y=np.interp(x,[60,360,640,820,1040],[960,905,870,900,1040])+q.normal(0,26);bush
        if q.random()<.4:palm(d1,d2,x*K,y*K,1.5)
    for x,y in sorted([(q.uniform(640,800),q.uniform(585,640)) for _ in range(17)],key=lambda v:v[1]):house(d1,d2,x*K,y*K,1.5)
    for _ in range(12):palm(d1,d2,q.uniform(810,900)*K,q.uniform(580,650)*K,1.6)
    x0,y0,x1,y1=690,385,880,505;d2.rectangle([x0*K,y0*K-10,x1*K,y1*K],fill=(84,86,44,255));wall(d1,d2,x0,y0,x1,y1,13,t=5)
    for x,y in sorted([(q.uniform(x0+10,x1-12),q.uniform(y0+14,y1-16)) for _ in range(44)],key=lambda v:v[1]):palm(d1,d2,x*K,y*K,1.5)
    d2.rectangle([772*K,(y1-13)*K,798*K,y1*K],fill=(52,30,16,255))
    tents(d1,d2,26,250,830,1165,1290,(112,120,78),ok=lambda x,y:abs(x-540)>85 or y>1250);tent(d1,d2,540*K,1225*K,2.1*K,(126,136,84))
im=things(paint(M,np.clip(.4*G(gul,10),0,.5),(112,86,58),.75),F)
a=np.asarray(im).astype('f4');w=wad[...,None]*.42;im=Image.fromarray(np.clip(a*(1-w)+np.array([176,146,104],'f4')*(.6+.45*noise(24))[...,None]*w,0,255).astype('u1'));im.save('field.jpg',quality=88);im.resize((1080,1920),3).save('terrain.jpg',quality=90)
# --- Сад Смерти крупно
def F2(d1,d2):
    bush(d1,d2,60,lambda x,y:not(200<x<880 and 380<y<1010));x0,y0,x1,y1=230,420,850,960
    d2.rectangle([x0*K,y0*K-20,x1*K,y1*K],fill=(92,88,48,255))
    for _ in range(900):
        x,y=q.uniform(x0,x1)*K,q.uniform(y0,y1)*K;c=q.uniform(.8,1.25);d2.ellipse([x-9,y-5,x+9,y+5],fill=(int(92*c),int(90*c),int(46*c),70 if 0 else 255))
    d2.rectangle([520*K,440*K,560*K,950*K],fill=(134,106,70,255));wall(d1,d2,x0,y0,x1,y1,30)
    L=[(q.uniform(x0+14,x1-14),q.uniform(y0+26,y1-40)) for _ in range(420)]
    for x,y in sorted([v for v in L if v[1]<470 or v[0]<290 or v[0]>790 or (abs(v[0]-540)>150 and hash(int(v[0]))%9==0)],key=lambda v:v[1]):palm(d1,d2,x*K,y*K,3.6)
    d2.rectangle([505*K,(y1-31)*K-10,575*K,y1*K+2],fill=(112,86,58,255));[d2.rectangle([x*K,(y1-40)*K,(x+12)*K,y1*K],fill=(206,162,110,255)) for x in(493,575)]
im=things(paint(np.clip((noise(90)-.5)*.5,0,1),Z,(112,86,58),.8),F2);im.save('garden.jpg',quality=88)
# --- крепость Йамамы (Хиджр): к ней подъезжали с севера, поэтому стена с воинами вверху
def F3(d1,d2):
    bush(d1,d2,50,lambda x,y:y<840);x0,y0,x1,y1=170,905,910,1420
    d2.rectangle([x0*K,y0*K-60,x1*K,y1*K],fill=(128,100,66,255));wall(d1,d2,x0,y0,x1,y1,46,t=13)
    for x,y,pl in sorted([(q.uniform(x0+24,x1-34),q.uniform(y0+40,y1-70),q.random()<.35) for _ in range(120)],key=lambda v:v[1]):(palm(d1,d2,x*K,y*K,2.8) if pl else house(d1,d2,x*K,y*K,1.8))
    for x in(170,350,730,910):d2.rectangle([(x-24)*K,(y0-70)*K,(x+24)*K,y0*K],fill=(150,114,76,255));d2.rectangle([(x-24)*K,(y0-70)*K,(x+24)*K,(y0-56)*K],fill=(226,182,126,255))
    d2.rectangle([505*K,(y0-30)*K,575*K,(y0+2)*K],fill=(64,38,20,255))
    for _ in range(70):palm(d1,d2,*( (v*K) for v in((q.uniform(20,140) if q.random()<.5 else q.uniform(945,1060)),q.uniform(600,1400))),2.8)
im=things(paint(np.clip(.9*G(dist(p((-60,330),(300,310),(700,330),(1140,300))),60)+(noise(90)-.5)*.4,0,1),Z,(112,86,58),.8),F3);im.save('fort.jpg',quality=88)
# --- перевал Санийят аль-Йамама
M=np.clip(1.15*G(dist(p((120,280),(170,560),(120,820),(190,1100),(120,1400))),125)+1.15*G(dist(p((960,280),(900,560),(960,800),(890,1100),(960,1400))),125)+(noise(90)-.5)*.3,0,1)
def F4(d1,d2):
    bush(d1,d2,40,lambda x,y:abs(x-540)<230)
    for x,y in((470,760),(610,790),(540,850)):
        for g in range(9):d2.ellipse([(x+13*np.cos(g*.7))*K-7,(y+8*np.sin(g*.7))*K-5,(x+13*np.cos(g*.7))*K+7,(y+8*np.sin(g*.7))*K+5],fill=(70,58,48,255))
im=things(paint(M,Z,(108,84,58),1),F4);im.save('pass.jpg',quality=88)
o=Image.new('RGB',(2160,960));[o.paste(Image.open(f).resize((540,960)),(i*540,0)) for i,f in enumerate(('field.jpg','garden.jpg','fort.jpg','pass.jpg'))];o.save('/tmp/claude-0/s/702691869157/scratchpad/geo.jpg')
