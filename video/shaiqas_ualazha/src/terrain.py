# Фон карты: рельеф с отмывкой (запад сверху, как карта 13 у Акрама, повёрнутая на 90°)
import numpy as np
from PIL import Image
W,H=1080,1920; r=np.random.default_rng(12)
def noise(c):
    g=r.random((H//c+3,W//c+3)).astype('f4')
    return np.asarray(Image.fromarray(g).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4')
wx=(noise(90)-.5)*70+(noise(30)-.5)*24; wy=(noise(90)-.5)*60+(noise(30)-.5)*20
def ridge(x0,y0,x1,y1,w):
    x,y=X+wx,Y+wy; dx,dy=x1-x0,y1-y0; t=np.clip(((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy),0,1)
    d=np.hypot(x-x0-t*dx,y-y0-t*dy); return np.exp(-(d/w)**2)
R=ridge(170,512,880,498,38)+.6*ridge(700,512,800,560,24)+ridge(905,700,960,900,24)+ridge(110,1420,620,1385,34)
R=np.clip(R,0,1)
# песчаная равнина посередине, тёмные каменистые края — как в образце
le=130+28*np.sin(Y/150)+18*np.sin(Y/63+1)+wx*.25; ri=950+26*np.sin(Y/170+2)+14*np.sin(Y/58)+wx*.25
P=np.clip((X-le)/7,0,1)*np.clip((ri-X)/7,0,1); P*=1-.92*np.clip((R-.3)*5,0,1)
h=R*34*(.75+.5*noise(26))-3*P+fbm([(220,16),(90,9),(36,5),(14,2.4),(6,1.3),(3,.7)])*(1.15-.75*P)
gy,gx=np.gradient(h); L=np.array([-.6,-.55,.58]); n=np.sqrt(gx**2+gy**2+1)
s=np.clip((-gx*L[0]-gy*L[1]+L[2])/n,.16,1.25)/.58
m=fbm([(260,.35),(70,.3),(18,.35)])[...,None]
base=np.array([190,148,88],'f4')*(.78+.42*m)*P[...,None]+np.array([98,82,66],'f4')*(.6+.8*m)*(1-P[...,None])
c=np.abs(noise(46)-.5); cr=np.clip((.012-c)/.012,0,1)*np.clip((noise(120)-.5)*5,0,1)*P; base*=(1-.4*cr[...,None])
# рукав Евфрата справа
rx=1030+22*np.sin(Y/170)+10*np.sin(Y/61); d=np.abs(X-rx+(noise(40)-.5)*14); 
gr=np.exp(-(d/75)**2)[...,None]*(.45+.6*noise(12)[...,None]); base=base*(1-.62*gr)+np.array([84,104,52])*.62*gr
img=base*s[...,None]
wa=np.clip((24-d)/5,0,1)[...,None]; img=img*(1-wa)+np.array([47,92,104])*(.85+.3*noise(8)[...,None])*wa
# кусты
for _ in range(900):
    x,y=r.integers(0,W),r.integers(0,H); 
    if R[y,x]>.35 or P[y,x]>.5 and r.random()>.2 or r.random()>(.25+gr[y,x,0]): continue
    k=r.integers(2,5); a=np.exp(-(((X[max(0,y-9):y+9,max(0,x-9):x+9]-x)**2+(Y[max(0,y-9):y+9,max(0,x-9):x+9]-y)**2)/k**2))[...,None]
    img[max(0,y-9):y+9,max(0,x-9):x+9]=img[max(0,y-9):y+9,max(0,x-9):x+9]*(1-.6*a)+np.array([70,78,40])*.6*a
# пальмы у воды
for _ in range(170):
    x,y=int(r.normal(935,48)),int(r.normal(1500,62))
    if r.random()<.35: x,y=int(r.normal(960,18)),int(r.uniform(960,1600))
    if not(20<x<995 and 330<y<1890): continue
    yy,xx=np.mgrid[-17:18,-17:18]; an=np.arctan2(yy,xx); q=np.hypot(xx,yy)
    def put(y0,x0,a,c):
        v=img[y0-17:y0+18,x0-17:x0+18]; v[:]=v*(1-a[...,None])+np.array(c)*a[...,None]
    f=np.clip((15*(.55+.45*np.abs(np.sin(an*4+r.random()*6)))-q)/2,0,1)
    if y+30<H: put(y+6,x+7,f*.45,[20,16,10])
    k=r.uniform(.8,1.25); put(y,x,f,[34*k,78*k,34*k])
img*= (.93+.14*r.random((H,W,1)))
Image.fromarray(np.clip(img,0,255).astype('u1')).save('terrain.jpg',quality=93)

# цветокоррекция: глубже тени, гуще цвет
from PIL import ImageEnhance
im=Image.open('terrain.jpg').convert('RGB');im=im.point([int(255*(i/255)**1.38*.94) for i in range(256)]*3)
ImageEnhance.Color(im).enhance(.84).save('terrain.jpg',quality=92)
