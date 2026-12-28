# Обзорная карта по настоящим координатам: Шам — Табук — Даумат — Медина — Наджран. x=540+(долгота-39.5)*51, y=340+(34.9-широта)*57; файл вдвое крупнее экрана.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
K=2;W,H=1080*K,1920*K;r=np.random.default_rng(91)
P=lambda a,b:((540+(a-39.5)*51)*K,(340+(34.9-b)*57)*K)
SEA=[[(36.0,42),(36.0,36.9),(35.8,35.5),(35.9,34.6),(35.5,33.8),(35.1,33.0),(34.9,32.5),(34.6,31.7),(34.2,31.3),(33,31.1),(32.3,31.2),(31,31.5),(29,30.9),(26,31.2),(26,42)],
[(32.35,29.6),(32.7,28.8),(33.6,27.8),(33.9,27),(34.9,25),(35.6,23.9),(35.6,22.8),(37.2,21),(37.2,19.5),(38.5,18.1),(39.5,15.5),(40.5,14.8),(43,12.6),(43.4,12.6),(42.7,15),(42.7,16.5),(41.7,17.9),(41,19.1),(40,20.2),(39.1,21.4),(38.9,22.4),(38.1,23.9),(37.2,25),(36.5,26),(35.5,27.4),(34.9,28),(34.62,28.06),(34.78,28.6),(34.98,29.3),(35.02,29.52),(34.86,29.45),(34.62,28.7),(34.42,28.05),(34.25,27.75),(33.6,28.3),(33.1,29),(32.65,29.8),(32.5,29.95)],
[(48,30),(48.2,29.5),(48.2,28.5),(49.2,27.4),(50.1,26.6),(50.2,25.6),(51,24.5),(56,24.5),(56,30),(50,30)],[(35.5,31.78),(35.6,31.5),(35.5,31.1),(35.38,31.3),(35.4,31.65)]]
def noise(c):
    q=r.random((H//c+3,W//c+3)).astype('f4');return np.asarray(Image.fromarray(q).resize((W+2*c,H+2*c),3))[c:c+H,c:c+W]
Y,X=np.mgrid[0:H,0:W].astype('f4')
m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m)
for s in SEA:d.polygon([P(*q) for q in s],fill=255)
u=np.clip(X+(noise(40)-.5)*26+(noise(14)-.5)*10,0,W-1).astype(int);v=np.clip(Y+(noise(40)-.5)*26+(noise(14)-.5)*10,0,H-1).astype(int)
sea=np.asarray(m)[v,u]>127
def dist(L):
    D=np.full((H,W),1e5,'f4')
    for a,b in zip(L,L[1:]):
        (x0,y0),(x1,y1)=P(*a),P(*b);t=np.clip(((X-x0)*(x1-x0)+(Y-y0)*(y1-y0))/((x1-x0)**2+(y1-y0)**2),0,1);D=np.minimum(D,np.hypot(X-x0-t*(x1-x0),Y-y0-t*(y1-y0)))
    return D/K
hj=dist([(35.6,28.6),(36.3,27.2),(37.6,25.6),(38.7,23.9),(39.6,22.3),(40.3,21),(41.4,19.4),(42.6,18),(43.6,16.6),(44,14)])
sh=np.minimum(dist([(36.1,34.6),(35.8,33.4),(35.7,32.2)]),dist([(35.65,31.2),(35.45,30.3),(35.4,29.6)]));eg=dist([(32.6,28),(33.6,26),(34.6,24),(35,22),(36,20)]);si=dist([(33.9,28.6),(34.1,28.9)])
G=lambda D,w:np.exp(-(D/w)**2)
M=np.clip(G(hj,52)+.75*G(sh,26)+.8*G(eg,44)+.8*G(si,30)+(noise(150)-.5)*.35,0,1)*.95+.1
road=dist([(39.6,24.5),(38.7,25.8),(37.8,27.1),(36.6,28.4)]);M=M*(1-.75*G(road,16))
def ridge(c,a,b):
    n=noise(c);u=np.clip(X+(noise(c)-.5)*a,0,W-1).astype(int);v=np.clip(Y+(noise(c)-.5)*a,0,H-1).astype(int);return np.clip(1-np.abs(2*n[v,u]-1)*b,0,1)
h=M*(46*ridge(110,60,1.4)+30*ridge(48,30,1.3)+13*ridge(20,14,1.2)+5*ridge(9,6,1.1))+noise(120)*16+noise(40)*7+noise(14)*3+noise(6)*1.3
gy,gx=np.gradient(h);s=np.clip((gx*.6+gy*.55+.58)/np.sqrt(gx**2+gy**2+1),.12,1.3)/.58
f=(noise(300)*.4+noise(80)*.3+noise(20)*.3)[...,None];k=np.clip(M,0,1)[...,None]
b=np.array([104,82,58],'f4')*(.78+.42*f)*(1-k*.45)+np.array([92,76,58],'f4')*(.7+.6*f)*k*.45
img=b*s[...,None]*(.95+.1*r.random((H,W,1)))
q=np.asarray(Image.fromarray((sea*255).astype('u1')).filter(ImageFilter.GaussianBlur(16*K))).astype('f4')[...,None]/255
w=(np.array([14,44,58])*(1.25-.6*q)+(noise(30)[...,None]-.5)*7+(noise(8)[...,None]-.5)*4);img=np.where(sea[...,None],w,img*(1-.0*q))
ed=np.asarray(Image.fromarray((sea*255).astype('u1')).filter(ImageFilter.GaussianBlur(2*K))).astype('f4')/255;e=(np.exp(-((ed-.5)/.22)**2)*.42)[...,None];img=img*(1-e)+np.array([178,150,108])*e
im=Image.fromarray(np.clip(img,0,255).astype('u1'));S=Image.new('L',(W,H),0);B=Image.new('RGBA',(W,H),(0,0,0,0));d1,d2=ImageDraw.Draw(S),ImageDraw.Draw(B);q=np.random.default_rng(3)
def town(a,b,n,sx,pal=0):
    x0,y0=P(a,b);T=[(x0+q.normal(0,sx*K*1.25),y0+q.normal(0,sx*K*.8)+sx*K*1.5,1) for _ in range(pal)]+[(x0+q.normal(0,sx*K),y0+q.normal(0,sx*K*.7),0) for _ in range(n)]
    for x,y,p in sorted(T,key=lambda v:v[1]):
        if p:
            d1.ellipse([x-2,y-2,x+12,y+5],fill=130);d2.line([(x,y),(x+1,y-9)],fill=(92,64,38,255),width=2)
            for g in np.linspace(0,6.28,8)[:-1]:d2.line([(x+1,y-10),(x+1+np.cos(g)*8,y-9+np.sin(g)*4.5)],fill=(62,104,44,255),width=3)
        else:
            w=q.uniform(4.5,7);c=q.uniform(.85,1.1);C=lambda t:tuple(int(v*c) for v in t)+(255,);d1.rectangle([x-w,y,x+w*2.4,y+w*1.6],fill=150);d2.rectangle([x-w*1.4,y-w,x+w*1.4,y+w*.3],fill=C((226,186,128)));d2.rectangle([x-w*1.4,y+w*.3,x+w*1.4,y+w*1.3],fill=C((150,112,72)))
for a in((39.6,24.5,34,13,22),(39.83,21.4,22,10),(36.3,33.5,30,12,10),(36.7,34.75,24,10),(36.6,28.4,12,7,14),(39.9,29.8,20,8,24),(35.0,29.62,12,6,4),(35.62,30.32,10,7),(34.86,28.38,8,5,6),(44.2,17.55,24,10,18)):town(*a)
S=S.filter(ImageFilter.GaussianBlur(4));im=Image.composite(Image.new('RGB',(W,H),(14,9,6)),im,S);im.paste(B,(0,0),B);im.save('region.jpg',quality=88);im.resize((540,960)).save('/tmp/claude-0/s/702691869157/scratchpad/geo.jpg')
