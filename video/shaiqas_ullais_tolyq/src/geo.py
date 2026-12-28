# Карты полной «Уллайс шайқасы»: field/terrain — междуречье у Уллайса (вверху северо-запад), bogen — плотина и русло, dastar — персидский лагерь с едой. Карта Ирака и дворец — из ozen, стан и край — из ualazha.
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
EU=((500,-120),(560,180),(640,300),(760,440),(880,600),(965,800),(1010,1000),(1030,1250),(1050,2100));RV=((560,180),(430,300),(300,430),(185,600),(110,800),(72,1000),(52,1250),(30,2100))
def field():  # Евфрат справа, Река слева, сходятся вверху над Уллайсом
    im=paint(np.clip((noise(90)-.5)*.4,0,1),Z,(122,95,63),.8)
    e=dist(p(*EU))+(noise(60)-.5)*12;v=dist(p(*RV))+(noise(50)-.5)*10
    im=green(im,np.clip(np.maximum(1.4-e/95,1.25-v/80),0,1)*.85);im=water(im,np.clip((40-e)/44,0,1))
    bed=np.clip((27-v)/8,0,1)[...,None]*(e>38)[...,None];a=np.asarray(im).astype('f4');sand=np.array((150,118,78),'f4')*(.8+.3*noise(24)+.15*noise(7))[...,None];a=a*(1-bed)+sand*bed  # пересохшее русло Реки
    im=water(Image.fromarray(np.clip(a,0,255).astype('u1')),np.clip((5-v)/12,0,1)*(noise(40)>.42)*.8)
    def F(d1,d2):
        for x,y in sorted([(q.uniform(480,690),q.uniform(330,440)) for _ in range(90)],key=lambda v:v[1])[::3]:
            if e[int(y*K),int(x*K)]>52 and v[int(y*K),int(x*K)]>40:house(d1,d2,x*K,y*K,1.5)
        for x,y in sorted([(q.uniform(10,1070),q.uniform(300,1500)) for _ in range(900)],key=lambda v:v[1]):
            a,b=e[int(y*K),int(x*K)],v[int(y*K),int(x*K)]
            if 48<a<78 and b>50 or 34<b<56 and a>60 and q.random()<.5:palm(d1,d2,x*K,y*K,2.1)
        bush(d1,d2,60,lambda x,y:e[int(y*K),int(x*K)]>90 and v[int(y*K),int(x*K)]>80 and y>1050)
        x,y=335,392;d2.line([((x-26)*K,(y-20)*K),((x+26)*K,(y+22)*K)],fill=(96,64,36,255),width=9*K);d2.line([((x-26)*K,(y-24)*K),((x+26)*K,(y+18)*K)],fill=(168,120,70,255),width=5*K)
    im=things(im,F);im.save('field.jpg',quality=88);im.resize((1080,1920),3).save('terrain.jpg',quality=90)
def bogen():  # русло Реки с плотиной, вода стоит выше неё (сверху)
    c=[(540,-200),(560,120),(545,420),(560,640),(500,860),(560,1100),(520,1400),(540,2150)];D=dist(p(*c))+(noise(80)-.5)*16
    im=paint(np.clip(G(D-150,46)*.35+(noise(90)-.5)*.3,0,1),Z,(120,94,62),.7);im=green(im,np.clip(1.5-np.abs(D-110)/90,0,1)*.7*(D>70))
    bed=np.clip((104-D)/14,0,1)[...,None];a=np.asarray(im).astype('f4');a=a*(1-bed)+np.array((146,114,74),'f4')*(.74+.34*noise(40)+.16*noise(8))[...,None]*(.75+.25*np.clip(D/104,0,1))[...,None]*bed
    im=Image.fromarray(np.clip(a,0,255).astype('u1'));top=(Y/K<668);wet=im.copy();im.paste(water(im,np.clip((100-D)/70,0,1)),(0,0),Image.fromarray((top*255).astype('u1')))
    full=water(wet,np.clip((100-D)/70,0,1))
    def F(d1,d2):
        for x,y in sorted([(q.uniform(10,1070),q.uniform(300,1480)) for _ in range(260)],key=lambda v:v[1]):
            if 118<D[int(y*K),int(x*K)]<190:palm(d1,d2,x*K,y*K,2.9)
        bush(d1,d2,50,lambda x,y:D[int(y*K),int(x*K)]>210)
    def dam(im,op):
        def f(d1,d2):
            F(d1,d2) if op is None else None
            x0,x1,y=420,694,668
            for a,b in(((x0,500),(612,x1)) if op else ((x0,x1),)):
                d1.rectangle([a*K,(y+26)*K,b*K,(y+52)*K],fill=170);d2.rectangle([a*K,(y-16)*K,b*K,(y+4)*K],fill=(170,122,72,255));d2.rectangle([a*K,(y+4)*K,b*K,(y+32)*K],fill=(104,70,40,255))
                for x in range(a,b,17):d2.line([(x*K,(y-16)*K),(x*K,(y+32)*K)],fill=(70,46,26,255),width=3)
            for x in(x0-6,500,612,x1-2):d2.rectangle([x*K,(y-34)*K,(x+13)*K,(y+38)*K],fill=(128,88,50,255));d2.rectangle([x*K,(y-34)*K,(x+13)*K,(y-29)*K],fill=(206,160,104,255))
        return f
    global q
    q=np.random.default_rng(5);im=things(im,F);things(im,dam(im,0)).save('bogen.jpg',quality=88)
    q=np.random.default_rng(5);full=things(full,F);things(full,dam(full,1)).save('bogen2.jpg',quality=88)
def dastar():
    im=paint(np.clip((noise(90)-.5)*.3,0,1),Z,(120,94,62),.7);im=green(im,np.clip((noise(120)-.55)*1.6,0,.4))
    def F(d1,d2):
        tents(d1,d2,16,80,1000,420,560,(120,44,38),z=1.3,dx=92,dy=50)
        for j,y in enumerate((690,830,970,1110)):
            for x in((215,540,865) if j%2==0 else (330,750)):
                w,h=112,30;d1.rectangle([(x-w)*K,(y-h+4)*K,(x+w+8)*K,(y+h+8)*K],fill=120);d2.rectangle([(x-w)*K,(y-h)*K,(x+w)*K,(y+h)*K],fill=(120,26,34,255));d2.rectangle([(x-w+6)*K,(y-h+5)*K,(x+w-6)*K,(y+h-5)*K],outline=(214,164,84,255),width=4)
                for i,dx in enumerate(range(-84,85,34)):
                    for dy in(-11,12):
                        cx,cy=(x+dx+(8 if dy>0 else 0))*K,(y+dy)*K
                        if (i+(dy>0))%3==0:d2.ellipse([cx-24,cy-15,cx+24,cy+15],fill=(246,232,204,255));d2.ellipse([cx-15,cy-9,cx+12,cy+7],fill=(226,200,156,255))
                        elif (i+(dy>0))%3==1:d2.ellipse([cx-20,cy-14,cx+20,cy+14],fill=(176,132,70,255));d2.ellipse([cx-15,cy-11,cx+15,cy+9],fill=(116,60,28,255))
                        else:d2.ellipse([cx-20,cy-13,cx+20,cy+13],fill=(190,196,200,255));[d2.ellipse([cx+a-6,cy+b-6,cx+a+6,cy+b+6],fill=f) for a,b,f in((-7,-2,(206,84,40,255)),(5,-4,(226,160,48,255)),(0,4,(146,40,58,255)))]
        for x,y in((120,760),(700,760),(960,900),(120,1030),(540,1040)):
            d1.ellipse([(x-16)*K,(y-2)*K,(x+26)*K,(y+12)*K],fill=150);d2.ellipse([(x-16)*K,(y-22)*K,(x+16)*K,(y+7)*K],fill=(44,40,40,255));d2.ellipse([(x-13)*K,(y-22)*K,(x+13)*K,(y-9)*K],fill=(170,96,44,255));d2.polygon([((x-9)*K,(y+9)*K),(x*K,(y+1)*K),((x+9)*K,(y+9)*K)],fill=(244,150,44,255))
    things(im,F).save('dastar.jpg',quality=88)
A=dict(field=field,bogen=bogen,dastar=dastar)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(81);A[n]()
