# Бадр: север сверху. Долина, по бокам каменистые гряды, снизу песчаный холм аль-Аканкаль, колодцы у мусульман
import numpy as np
from PIL import Image,ImageEnhance
W,H=1080,1920; r=np.random.default_rng(17)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4'); wx=(noise(90)-.5)*80+(noise(30)-.5)*30; wy=(noise(90)-.5)*70+(noise(30)-.5)*26
x,y=X+wx,Y+wy
le=95+45*np.sin(Y/170+.6)+70*np.clip((560-Y)/260,0,1)**1.5+20*np.sin(Y/61); ri=1000-34*np.sin(Y/150+1)-90*np.clip((520-Y)/240,0,1)**1.4+14*np.sin(Y/53)
dist=np.maximum(le-x,x-ri); M=np.clip(dist/16,0,1); crest=np.clip(dist/150,0,1)
top=np.clip((400+18*np.sin(X/80)-y)/16,0,1)*np.clip((np.abs(x-620)-70-.45*np.clip(y-300,0,200))/20,0,1); M=np.maximum(M,top); crest=np.maximum(crest,np.clip((400-y)/160,0,1)*top)  # проход к Медине
P=1-M
def dune(cx,cy,a,b,rot):                                                          # серповидный бархан
    c,s=np.cos(rot),np.sin(rot); u=((x-cx)*c+(y-cy)*s)/a; v=(-(x-cx)*s+(y-cy)*c)/b+.35*u*u; q=np.clip(1-u*u-v*v,0,1)
    return q**.7*np.clip(.55+.75*v,0.1,1.2)
D=34*dune(560,1335,330,62,.03)+18*dune(230,560,95,38,.4)+20*dune(905,905,80,36,-.5)+15*dune(300,1210,80,26,.2)
rip=np.sin((y*.9+x*.22+fbm([(60,40),(24,10)]))/3.1)*.26
h=55*crest**.8*(.7+.6*noise(60))+D+rip*P+fbm([(220,14),(90,8),(36,4),(14,1.8),(6,.9),(3,.5)])*(.4+1.3*M)+M*fbm([(70,26),(28,11),(12,4.5)])
gy,gx=np.gradient(h); L=np.array([-.6,-.55,.58]); n=np.sqrt(gx**2+gy**2+1); s=np.clip((-gx*L[0]-gy*L[1]+L[2])/n,.16,1.25)/.58
m=fbm([(260,.35),(70,.3),(18,.35)])[...,None]; k=P[...,None]; dn=np.clip(D/16,0,1)[...,None]
base=(np.array([196,158,102],'f4')*(1-dn)+np.array([222,184,122],'f4')*dn)*(.78+.42*m)*k+np.array([104,82,66],'f4')*(.62+.75*m)*(1-k)
wet=np.exp(-(((X-560)/230)**2+((Y-610)/75)**2))*np.clip(noise(40)*1.6,0,1); base*=(1-.3*(wet*P)[...,None])
img=base*s[...,None]
def bush(x,y,k,a0,col):
    a=np.exp(-(((X[max(0,y-9):y+9,max(0,x-9):x+9]-x)**2+(Y[max(0,y-9):y+9,max(0,x-9):x+9]-y)**2)/k**2))[...,None]; v=img[max(0,y-9):y+9,max(0,x-9):x+9]; v[:]=v*(1-a0*a)+np.array(col)*a0*a
for _ in range(330):
    x0,y0=int(r.integers(9,W-9)),int(r.integers(330,H-9))
    if r.random()<.25 or M[y0,x0]>.5 and r.random()<.5: bush(x0,y0,int(r.integers(2,5)),.6,[78,82,44])
def palm(x0,y0):
    if not(20<x0<1060 and 330<y0<1890): return
    yy,xx=np.mgrid[-17:18,-17:18]; an=np.arctan2(yy,xx); q=np.hypot(xx,yy)
    def put(yc,xc,a,c): v=img[yc-17:yc+18,xc-17:xc+18]; v[:]=v*(1-a[...,None])+np.array(c)*a[...,None]
    f=np.clip((15*(.55+.45*np.abs(np.sin(an*4+r.random()*6)))-q)/2,0,1)
    if x0<1050: put(y0+6,x0+7,f*.45,[20,16,10])
    kk=r.uniform(.8,1.25); put(y0,x0,f,[34*kk,78*kk,34*kk])
for a,b,sx,sy,n in((330,555,38,30,22),(840,545,46,34,30),(560,520,120,22,16)):
    for _ in range(n): palm(int(r.normal(a,sx)),int(r.normal(b,sy)))
def well(cx,cy,R):                                                                # колодец с каменной кладкой
    yy,xx=np.mgrid[-R-8:R+9,-R-8:R+9]; q=np.hypot(xx,yy); an=np.arctan2(yy,xx); v=img[cy-R-8:cy+R+9,cx-R-8:cx+R+9]
    sh=np.clip((R+3-np.hypot(xx-5,yy-5))/3,0,1)[...,None]*.5; v[:]=v*(1-sh)
    ring=np.clip((R-q)/1.5,0,1)[...,None]; st=(np.array([176,158,130])*(.75+.35*(np.sin(an*6+cx)>-.5)*(.7+.3*np.sin(an-2.3+3.14)))[...,None]); v[:]=v*(1-ring)+st*ring
    w=np.clip((R*.62-q)/1.5,0,1)[...,None]; v[:]=v*(1-w)+np.array([26,72,92])*w
    g=np.exp(-((xx+R*.2)**2+(yy+R*.2)**2)/(R*.17)**2)[...,None]; v[:]=v+g*np.array([120,150,160])
for a in((470,640,19),(560,618,22),(655,642,19)): well(*a)
img*=(.93+.14*r.random((H,W,1)))
im=Image.fromarray(np.clip(img,0,255).astype('u1')).point([int(255*(i/255)**1.38*.92) for i in range(256)]*3)
ImageEnhance.Color(im).enhance(.86).save('terrain.jpg',quality=92)
