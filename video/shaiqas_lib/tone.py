# Приглушить грунт, чтобы войска читались: python3 tone.py вход.jpg выход.jpg [яркость]
import sys,numpy as np
from PIL import Image
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype('f4'); mu=a.mean(-1,keepdims=True); green=((a[...,1]>a[...,0]*1.15)|(a[...,2]>a[...,0]*1.05))[...,None]
o=(62+((a*.6+mu*.4)-95)*.55)*np.array([1.05,.97,.88])*float(sys.argv[3] if len(sys.argv)>3 else 1); o=np.minimum(o,a)
Image.fromarray(np.clip(np.where(green,a,o),0,255).astype('u1')).save(sys.argv[2],quality=93)
