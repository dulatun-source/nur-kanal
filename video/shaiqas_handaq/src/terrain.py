# Хандак: север сверху. Ухуд сверху справа, лагеря союзников, ров дугой, гора Салъ, дома Медины внизу; лавовые поля по бокам.
# terrain.jpg — до рва, terrain2.jpg — с выкопанным рвом (открывается в кадре по участкам)
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(57)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4'); wx=(noise(90)-.5)*70+(noise(30)-.5)*30; wy=(noise(90)-.5)*60+(noise(30)-.5)*26
x,y=X+wx,Y+wy
edge=345+45*np.sin(x/95+1)+30*np.clip((x-500)/400,0,1)-90*np.exp(-((x-330)/90)**2)
M=np.clip((edge-y)/16,0,1)                                                    # Ухуд
sal=(1-np.clip(((x-560)/200)**2+((y-1130)/66)**2,0,1))**.55                    # гора Салъ
lv=np.clip((62+26*np.sin(Y/120)-x)/14,0,1)+np.clip((x-1018+20*np.sin(Y/100+1))/14,0,1); lv=np.clip(lv,0,1)*(1-M)   # лава
rocks=fbm([(26,16),(12,12),(6,6)])
h=56*np.clip((edge-y)/220,0,1)**.8*(.7+.6*noise(60))+46*sal*(.75+.5*noise(26))+fbm([(220,14),(90,9),(36,5),(14,2.4),(6,1.2),(3,.7)])*(.42+1.2*np.maximum(M,.7*np.clip(sal*2,0,1)))+lv*rocks*1.1
h+=M*fbm([(70,22),(28,9),(12,4)])
L=np.array([-.6,-.55,.58])
def light(h):
    gy,gx=np.gradient(h); return np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx**2+gy**2+1),.14,1.3)/.58
m=fbm([(260,.35),(70,.3),(18,.35)])[...,None]
base=np.array([186,146,92],'f4')*(.78+.42*m)
for k,c in((M,[120,82,62]),(np.clip(sal*2.4,0,1)*.85,[126,98,72]),(lv,[62,54,50])): base=base*(1-k[...,None])+np.array(c,'f4')*(.62+.75*m)*k[...,None]
g=np.clip((Y-1215)/90,0,1)*np.clip(1.25-np.abs(X-560)/470,0,1)*(.35+.6*noise(40)); base=base*(1-.5*g[...,None])+np.array([92,104,58],'f4')*(.5*g[...,None])   # сады Медины
P=(M<.2)&(lv<.2)&(sal<.05)
tex=.93+.14*r.random((H,W,1))
# ров: расстояние до оси
pts=[(x0,800+16*np.sin(x0/90)) for x0 in range(985,239,-6)]
x1,y1=pts[-1]; a=np.linspace(0,np.pi/2,16); pts+=[(x1-70*np.sin(b),y1+70*(1-np.cos(b))) for b in a][1:]; xe,ye=pts[-1]; pts+=[(xe+10*np.sin((q-ye)/60),q) for q in np.arange(ye+6,1175,6)]
D=np.full((H,W),1e3,'f4')
for px,py in pts:
    s=(slice(int(py)-60,int(py)+60),slice(max(0,int(px)-60),min(W,int(px)+60))); D[s]=np.minimum(D[s],np.hypot(X[s]-px,Y[s]-py))
hw=19-7*np.exp(-((X-480)/40)**2)+(noise(16)-.5)*5                               # у x=480 ров уже
ditch=np.clip((hw-D)/7,0,1); bank=np.exp(-((D-hw-8)/7)**2)*.8
h2=h-26*ditch+13*bank*(.7+.6*noise(8)); b2=base*(1-.62*ditch[...,None])*(1+.1*bank[...,None])
rnd=np.random.default_rng(5)
B=[(int(rnd.integers(20,1060)),int(rnd.integers(400,1410)),int(rnd.integers(2,5))) for _ in range(330)]
PL=[(int(rnd.normal(300,90)),int(rnd.normal(1330,42))) for _ in range(46)]+[(int(rnd.normal(840,80)),int(rnd.normal(1325,45))) for _ in range(46)]
seeds=rnd.random((len(PL),2))
def finish(h,base,ditch,name):
    img=base*light(h)[...,None]
    for x0,y0,k in B:
        if not P[y0,x0] or D[y0,x0]<40: continue
        s=(slice(y0-9,y0+9),slice(x0-9,x0+9)); q=.6*np.exp(-((X[s]-x0)**2+(Y[s]-y0)**2)/k**2)[...,None]; img[s]=img[s]*(1-q)+np.array([72,78,42])*q
    im=Image.fromarray(np.clip(img*tex,0,255).astype('u1')); sh=Image.new('L',(W*2,H*2),0); hs=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); d1,d2=ImageDraw.Draw(sh),ImageDraw.Draw(hs); q=np.random.default_rng(9)
    for i in range(44):                                                         # дома Медины: плоские крыши
        hx,hy=560+q.normal(0,120),1322+q.normal(0,34)
        if abs(hx-560)>255 or not 1262<hy<1392: continue
        w,l,z=q.uniform(15,27),q.uniform(12,20),q.uniform(8,14); c=q.uniform(.85,1.1); b=[v*2 for v in(hx-w/2,hy-l/2,hx+w/2,hy+l/2)]
        d1.rectangle([b[0]+z*1.6,b[1]+z*1.4,b[2]+z*1.6,b[3]+z*2],fill=150)
        d2.rectangle([b[0],b[3]-4,b[2],b[3]+z*1.5],fill=tuple(int(v*c) for v in(112,82,54))+(255,)); d2.rectangle(b,fill=tuple(int(v*c) for v in(204,168,118))+(255,),outline=tuple(int(v*c) for v in(150,116,78))+(255,),width=3)
        d2.rectangle([b[0]+w*.7,b[3]+3,b[0]+w*1.05,b[3]+z*1.5],fill=(48,32,20,255))
    sh=sh.filter(ImageFilter.GaussianBlur(5)).resize((W,H),1); im=Image.composite(Image.new('RGB',(W,H),(16,10,6)),im,sh); hs=hs.resize((W,H),1); im.paste(hs,(0,0),hs)
    img=np.asarray(im).astype('f4').copy()
    for (x0,y0),(a0,k0) in zip(PL,seeds):
        if not(20<x0<1050 and 1240<y0<1430): continue
        yy,xx=np.mgrid[-17:18,-17:18]; an=np.arctan2(yy,xx); rr=np.hypot(xx,yy); f=np.clip((15*(.55+.45*np.abs(np.sin(an*4+a0*6)))-rr)/2,0,1); kk=.8+.45*k0
        for yc,xc,al,c in((y0+6,x0+7,f*.45,[20,16,10]),(y0,x0,f,[34*kk,78*kk,34*kk])): v=img[yc-17:yc+18,xc-17:xc+18]; v[:]=v*(1-al[...,None])+np.array(c)*al[...,None]
    im=Image.fromarray(np.clip(img,0,255).astype('u1')).point([int(255*(i/255)**1.38*.94) for i in range(256)]*3)
    ImageEnhance.Color(im).enhance(.88).save(name,quality=92)
finish(h,base,None,'terrain.jpg'); finish(h2,b2,ditch,'terrain2.jpg')
