# Мута: север сверху. Слегка волнистая равнина, за мусульманами (юг) — пологая гряда холмов; деревня Мута на западе, сухое русло на востоке.
import numpy as np
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
W,H=1080,1920; r=np.random.default_rng(83)
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4'); return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
def fbm(cs): return sum(noise(c)*a for c,a in cs)
Y,X=np.mgrid[0:H,0:W].astype('f4'); wx=(noise(110)-.5)*90+(noise(30)-.5)*24; wy=(noise(110)-.5)*80+(noise(30)-.5)*22
x,y=X+wx,Y+wy
crest=1262+34*np.sin(x/150+.6)+16*np.sin(x/57)
hill=np.exp(-((y-crest)/72)**2)*(.75+.35*np.sin(x/120+2))                      # гряда за мусульманами
hill2=np.exp(-((y-crest-150)/60)**2)*.8
swell=13*np.sin(y/120+x/300)+9*np.sin(x/170-y/230)
wad=np.abs(X-(1000+26*np.sin(Y/135)+10*np.sin(Y/52))); bed=np.clip((30-wad)/16,0,1)
h=swell+66*hill+54*hill2+fbm([(240,22),(90,12),(36,6),(14,2.6),(6,1.3),(3,.7)])*(.45+.9*np.clip(hill+hill2,0,1))-7*bed+3*np.exp(-((wad-40)/10)**2)
L=np.array([-.6,-.55,.58]); gy,gx=np.gradient(h); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(gx**2+gy**2+1),.14,1.3)/.58
m=fbm([(260,.35),(70,.3),(18,.35)])[...,None]
base=np.array([178,132,80],'f4')*(.76+.44*m)
k=np.clip(hill*1.1+hill2-.25,0,1)[...,None]*.75; base=base*(1-k)+np.array([138,100,68],'f4')*(.66+.7*m)*k
g=(np.clip(noise(120)*1.7-.75,0,1)*(.35+.65*noise(9)))[...,None]*.42; base=base*(1-g)+np.array([112,110,58],'f4')*g      # степная трава Балка
b=bed[...,None]*.6; base=base*(1-b)+np.array([196,168,124],'f4')*b
img=base*sh[...,None]*(.93+.14*r.random((H,W,1)))
q=np.random.default_rng(4)
for _ in range(420):                                                            # кусты
    x0,y0,kk=int(q.integers(20,1060)),int(q.integers(300,1420)),q.integers(2,5)
    if bed[y0,x0]>.2: continue
    s=(slice(y0-9,y0+9),slice(x0-9,x0+9)); a=.62*np.exp(-((X[s]-x0)**2+(Y[s]-y0)**2)/kk**2)[...,None]; img[s]=img[s]*(1-a)+np.array([66,74,38])*a
im=Image.fromarray(np.clip(img,0,255).astype('u1')); S=Image.new('L',(W*2,H*2),0); B=Image.new('RGBA',(W*2,H*2),(0,0,0,0)); d1,d2=ImageDraw.Draw(S),ImageDraw.Draw(B)
for i in range(24):                                                             # деревня Мута
    hx,hy=100+q.normal(0,36),1080+q.normal(0,44)
    if not(28<hx<185 and 985<hy<1170): continue
    w,l,z=q.uniform(15,26),q.uniform(12,19),q.uniform(8,13); c=q.uniform(.85,1.1); e=[v*2 for v in(hx-w/2,hy-l/2,hx+w/2,hy+l/2)]
    d1.rectangle([e[0]+z*1.6,e[1]+z*1.4,e[2]+z*1.6,e[3]+z*2],fill=150); C=lambda t:tuple(int(v*c) for v in t)+(255,)
    d2.rectangle([e[0],e[3]-4,e[2],e[3]+z*1.5],fill=C((108,82,56))); d2.rectangle(e,fill=C((196,164,118)),outline=C((144,112,76)),width=3); d2.rectangle([e[0]+w*.7,e[3]+3,e[0]+w*1.05,e[3]+z*1.5],fill=(46,31,20,255))
S=S.filter(ImageFilter.GaussianBlur(5)).resize((W,H),1); im=Image.composite(Image.new('RGB',(W,H),(16,10,6)),im,S); B=B.resize((W,H),1); im.paste(B,(0,0),B)
im=im.point([int(255*(i/255)**1.38*.94) for i in range(256)]*3); ImageEnhance.Color(im).enhance(.8).save('terrain.jpg',quality=92)
im.crop((0,250,1080,1435)).resize((857,940)).save('/tmp/claude-0/s/702691869157/scratchpad/m1.jpg')
