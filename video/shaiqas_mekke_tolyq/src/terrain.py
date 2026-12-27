# Мекка и Нахла: рельеф коротких версий, земля приглушена (как shaiqas_lib/tone.py), дома остаются светлыми.
import numpy as np,re
from PIL import Image
def quiet(im,k):
    a=np.asarray(im.convert('RGB')).astype('f4'); a=255*(a/255)**1.34*.95; mu=a.mean(-1,keepdims=True); o=(62+((a*.6+mu*.4)-95)*.55)*np.array([1.05,.97,.88])*k
    return Image.fromarray(np.clip(np.minimum(o,a),0,255).astype('u1'))
def build(src,out,k,cut=()):
    s=open(src).read(); s=s.replace('S=S.filter(','im=quiet(im,K); S=S.filter(',1); s=re.sub(r"im=im\.point\(.*\n","im.save(OUT,quality=93)\n",s); s=re.sub(r"im\.crop\(.*\n?","",s)
    for a,b in cut: assert a in s; s=s.replace(a,b)
    exec(compile(s,src,'exec'),dict(quiet=quiet,K=k,OUT=out))
build('../../shaiqas_mekke/src/terrain.py','terrain.jpg',1.14,[('range(4000)','range(9000)')])
build('../../shaiqas_hunain/src/terrain.py','nahla.jpg',1.14,[('for _ in range(26):','for _ in range(0):'),('for _ in range(1500):','for _ in range(0):')])
