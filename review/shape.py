import numpy as np
from PIL import Image,ImageDraw
rng=np.random.default_rng(42)
n=620*86
t=np.tile(np.arange(620)/620,86)*2*np.pi
a=np.repeat(np.arange(86)/86,620)*2*np.pi+3*t
def knot(t):
    return np.array([np.sin(t)+2*np.sin(2*t),np.cos(t)-2*np.cos(2*t),-1.25*np.sin(3*t)]).T
def unit(v):
    return v/np.linalg.norm(v,axis=1)[:,None]
d=unit(knot(t+.001)-knot(t-.001))
b=unit(np.cross(d,[0,0,1]))
c=np.cross(d,b)
normal=b*np.cos(a[:,None])+c*np.sin(a[:,None])
rad=.81+rng.exponential(.16,n)*(rng.random(n)<.08)
x,y,z=(knot(t)+normal*rad[:,None]).T
def rotate(x,y,r):
    return x*np.cos(r)-y*np.sin(r),y*np.cos(r)+x*np.sin(r)
y,z=rotate(y,z,.47)
x,z=rotate(x,z,-.23)
x,y=rotate(x,y,-1.42)
size=4
im=Image.new('L',(520*size,460*size),255)
p=ImageDraw.Draw(im)
def center(v):
    return v-np.percentile(v,[.2,99.8]).mean()
for i in np.argsort(z):
    if i%10000==0: pass
    j=0
X=(260+center(x)*65)*size
Y=(230+center(y)*60)*size
R=rng.uniform(.45,.92,n)*size
L=np.clip(22+(-z)*19+rng.normal(0,20,n),8,160)
for i in np.argsort(z):
    u,v,r=X[i],Y[i],R[i]
    p.ellipse((u-r,v-r,u+r,v+r),int(L[i]))
im.resize((520,460),Image.Resampling.LANCZOS).save('preview.png')
im.resize((1560,1380),Image.Resampling.LANCZOS).save('knot.webp',quality=93)



