# Tileable value noise, warped multi-octave ridges. Output is equirectangular.
import numpy as np
from PIL import Image
from math import pi
rng=np.random.default_rng(4920)
def noise(x,y,n,m):
    a=rng.uniform(-1,1,(m,n)).astype('f')
    u,v=x*n,y*m
    i,j=np.floor(u).astype('i'),np.floor(v).astype('i')
    u-=i;v-=j
    u=u*u*(3-2*u);v=v*v*(3-2*v)
    return ((1-u)*a[j%m,i%n]+u*a[j%m,(i+1)%n])*(1-v)+((1-u)*a[(j+1)%m,i%n]+u*a[(j+1)%m,(i+1)%n])*v
def fb(x,y,n,m,oct=8,k=.6):
    return sum(k**o*noise(x,y,n*2**o,m*2**o) for o in range(oct))
def grid(w,h):
    return np.arange(w,dtype='f')[None,:]/w,np.arange(h,dtype='f')[:,None]/h
def sat(x): return np.clip(x,0,1)
def mix(a,b,t):return a+(b-a)*t[...,None]
def c(*args): return np.array(args,'f')
def save(path,p): Image.fromarray(np.clip(p,0,255).astype('u1')).save('art/'+path)
def sky():
    w,h=4096,2048
    u,v=grid(w,h)
    x,y=u-.5,v-.5
    p=fb(u,v,9,5,7);q=fb(u+.43,v,11,5,7)
    gas=fb(u+.028*p,v+.055*q,17,10,8,.64)
    threads=fb(u+.026*p,v+.065*q,30,15,7,.62)
    # Join the wave smoothly at the back of the sky, preserving the forward view.
    t=sat((abs(x)-.2)/.25)
    angle=x*(7-(7-2*pi)*t*t*(3-2*t))
    band=np.exp(-((y+.123*np.sin(angle+0.23)+.039*gas+.018*p)/.091)**2)
    dark=sat((threads+.42*gas-.18)*1.3)
    core=np.exp(-((y+.13*np.sin(angle+.23)+.038*gas)**2*810))
    mass=(band*(.46+.27*gas+.29*threads)+.4*core)*(.9-.64*dark)
    warm=np.exp(-((x-.119)**2*113+(y+.099)**2*28))
    base=c(3,7,20)+sat(.36+q*.25+p*.15+gas*.07)[...,None]*c(9,22,34)
    col=base+sat(mass)[...,None]*mix(c(44,113,155),c(320,152,60),sat(warm*1.5))
    col+=sat(.24*band+.32*core+.1*gas)[...,None]*mix(c(27,62,75),c(150,39,12),warm)
    col+=warm[...,None]*c(32,12,14)
    r=np.sqrt(((x-.106)*2)**2+(y+.091)**2)
    col+=np.exp(-r[...,None]*18)*c(127,66,20)+np.minimum(1,(.01/(r+.00001))**1.4)[...,None]*c(230,210,160)
    col=mix(col,c(4,10,24),sat(abs(y)*6-2))
    for j in range(44000):
        i,k=rng.integers(7,w-7),rng.integers(7,h-7)
        f=rng.random()**5
        l=(.23+f*.8)*np.sin(k*pi/h)
        rgb=c(181,212,255) if rng.random()<.72 else c(255,217,180)
        col[k,i]+=l*rgb
        if f>.57: col[k-1:k+2,i-1:i+2]+=l*.19*rgb
        if f>.968:
            a,b=grid(13,13);d=((a*13-6)**2+(b*13-6)**2)
            col[k-6:k+7,i-6:i+7]+=(.5*np.exp(-d*.52)+.17*np.exp(-d*.074))[...,None]*l*rgb
    Image.fromarray(np.clip(col,0,255).astype('u1')).save('art/meridian.jpg',quality=96,subsampling=0)
def terrain():
    u,v=grid(2048,1024)
    x=u+.04*fb(u,v,9,5); y=v+.06*fb(u,v,10,5)
    h=fb(x,y,8,4,9,.64); f=fb(x,y,23,12,7)
    sea=mix(c(5,26,61),c(8,122,154),sat(.42+h*.66+f*.09))
    land=mix(c(27,69,75),c(209,147,94),sat(.37+f*.46+h*.22))
    land=mix(land,c(239,217,179),sat(f*.35+h*.7-.7))
    a=mix(sea,land,sat((h-.36)*23))
    a=a*sat(.87+(np.roll(h,2,1)-h)*.57)[...,None]
    g=fb(u,v,11,5,6);cl=fb(u+.045*g,v+.06*fb(u+.6,v,8,5,7),19,15,7,.63)
    a=mix(a,c(240,247,250),sat((cl-.02)*.89+sat(abs(v-.5)*12-4)))
    save('tethra.png',a)
    u,v=grid(512,512)
    a=fb(u,v,6,6,7,.74)
    b=fb(u+.06*a,v+.05*a,13,13,6,.65)
    save('stone.png',sat(.55+.15*a+.08*b+(.12*(np.roll(b,1,1)-b))-.18*np.exp(-abs(b)*7))*255)
if __name__ == "__main__":
    terrain()
    sky()
