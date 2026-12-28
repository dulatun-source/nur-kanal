# Карты полной «Уәләжа шайқасы»: field/terrain — равнина по карте 13 Акрама (вверху запад-северо-запад), camp — стан у Реки, shol — пустыня, egin — возделанный край. Карта Ирака и дворец — из ozen.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(71);Y,X=np.mgrid[0:H,0:W].astype('f4')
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
def field():
    W1=G(dist(p((150,478),(330,440),(520,462),(720,436),(905,470))),46);NE=G(dist(p((1000,560),(1030,700),(1075,860))),44);E1=G(dist(p((1130,1200),(930,1262),(700,1300),(430,1330),(210,1395))),52)
    M=np.clip(np.maximum(np.maximum(W1,NE),E1)*1.05+(noise(90)-.5)*.2-.05,0,1);im=paint(M,Z,(122,95,63),.95)
    rv=dist(p((985,120),(1040,330),(1110,470),(1200,620)))+(noise(50)-.5)*10;im=green(im,np.clip(1.25-rv/75,0,1)*.8+np.clip((noise(70)-.62)*2.2,0,.35)*(1-np.clip(M*2,0,1)));im=water(im,np.clip((22-rv)/26,0,1))
    def F(d1,d2):
        bush(d1,d2,130,lambda x,y:M[int(y*K),int(x*K)]<.3 and rv[int(y*K),int(x*K)]>40)
        for x,y in sorted([(q.uniform(880,1070),q.uniform(280,520)) for _ in range(34)],key=lambda v:v[1]):
            if 34<rv[int(y*K),int(x*K)]<80:palm(d1,d2,x*K,y*K,2.2)
    im=things(im,F);im.save('field.jpg',quality=88);im.resize((1080,1920),3).save('terrain.jpg',quality=90)
def camp():
    rv=dist(p((-90,350),(200,372),(520,345),(820,368),(1170,340)))+(noise(80)-.5)*14
    im=paint(np.clip((noise(90)-.5)*.35,0,1),Z,(120,94,62),.8);im=green(im,np.clip(1.5-rv/130,0,1)*.85);im=water(im,np.clip((58-rv)/60,0,1))
    def F(d1,d2):
        bush(d1,d2,70,lambda x,y:y>1150)
        for x,y in sorted([(q.uniform(10,1070),q.uniform(440,545)) for _ in range(60)],key=lambda v:v[1]):
            if rv[int(y*K),int(x*K)]>76:palm(d1,d2,x*K,y*K,2.6)
        tents(d1,d2,32,90,990,590,880,(58,78,58),z=1.25,dx=78,dy=52,ok=lambda x,y:np.hypot(x-540,(y-760)*1.3)>120)
        tent(d1,d2,540*K,755*K,2.1*K,(40,96,72))
        for x,y in((250,930),(430,948),(690,940),(860,925)):d1.ellipse([(x-9)*K,(y-3)*K,(x+16)*K,(y+8)*K],fill=130);d2.ellipse([(x-9)*K,(y-4)*K,(x+9)*K,(y+4)*K],fill=(60,34,20,255));d2.polygon([((x-5)*K,y*K),(x*K,(y-15)*K),((x+5)*K,y*K)],fill=(240,140,40,255));d2.polygon([((x-2)*K,y*K),(x*K,(y-9)*K),((x+3)*K,y*K)],fill=(255,220,120,255))
    things(im,F).save('camp.jpg',quality=88)
def shol():
    u=(Y/K+34*np.sin(X/K/150)+22*np.sin(X/K/67+1.3)+(noise(200)-.5)*46)/82;f=u-np.floor(u);h=np.where(f<.72,f/.72,(1-f)/.28);s=np.where(f<.72,1.08,.66)
    s=np.asarray(Image.fromarray((s*150).astype('u1')).filter(ImageFilter.GaussianBlur(5))).astype('f4')/150;amp=.35+.65*noise(260);s=1+(s-1)*amp
    rp=1+.045*np.sin((Y/K+9*noise(60)*3+4*np.sin(X/K/19))*1.05);b=np.array((158,116,70),'f4')*(.86+.2*noise(300)+.06*noise(30))[...,None]
    im=Image.fromarray(np.clip(b*(s*rp)[...,None]*(.96+.08*r.random((H,W,1))),0,255).astype('u1'))
    def F(d1,d2):
        for _ in range(26):
            x,y=q.uniform(40,1040)*K,q.uniform(320,1440)*K;z=q.uniform(3,8);d1.ellipse([x-z,y,x+z*2,y+z],fill=110);d2.ellipse([x-z,y-z*.7,x+z,y+z*.5],fill=(120,92,62,255));d2.ellipse([x-z*.5,y-z*.7,x+z*.6,y],fill=(168,132,90,255))
        for x,y in((330,980),(790,690)):
            for g in np.linspace(-2.9,-.25,9):d2.line([(x*K,y*K),(x*K+np.cos(g)*22,y*K+np.sin(g)*26)],fill=(94,72,44,255),width=2)
    things(im,F).save('shol.jpg',quality=88)
def egin():
    rv=dist(p((-90,430),(180,408),(470,442),(800,412),(1170,440)))+(noise(70)-.5)*14
    im=paint(np.clip((noise(90)-.5)*.3,0,1),Z,(122,96,62),.7);im=green(im,np.clip(1.6-rv/260,0,1)*.8);im=water(im,np.clip((36-rv)/40,0,1))
    def F(d1,d2):
        for i,(x,y,w,h_) in enumerate(((60,520,190,92),(280,520,170,92),(640,520,180,92),(850,520,180,92),(60,640,230,84),(320,640,190,84),(560,640,200,84),(800,640,230,84))):
            c=((96,122,44),(150,134,52),(78,110,48))[i%3];d1.rectangle([x*K,(y+h_)*K,(x+w)*K,(y+h_+5)*K],fill=90);d2.rectangle([x*K,y*K,(x+w)*K,(y+h_)*K],fill=(74,58,36,255))
            for k in range(int(h_/8)):
                yy=y+5+k*8
                for xx in np.arange(x+4,x+w-4,5):d2.line([(xx*K,yy*K),((xx+q.normal(0,.8))*K,(yy-q.uniform(4,7))*K)],fill=tuple(int(v*q.uniform(.8,1.25)) for v in c)+(255,),width=3)
        for x,y in((478,548),(560,556),(500,590),(590,598)):house(d1,d2,x*K,y*K,2)
        for x,y in sorted([(q.uniform(10,1070),q.uniform(468,508)) for _ in range(34)]+[(q.uniform(10,1070),q.uniform(330,372)) for _ in range(40)],key=lambda v:v[1]):
            if rv[int(y*K),int(x*K)]>44:palm(d1,d2,x*K,y*K,2.6)
        bush(d1,d2,50,lambda x,y:y>1180)
    things(im,F).save('egin.jpg',quality=88)
A=dict(field=field,camp=camp,shol=shol,egin=egin)
if __name__=='__main__':
    for n in sys.argv[1:] or A:r=np.random.default_rng(71);A[n]()
