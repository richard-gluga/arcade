"""Draw the tileable, layered basalt bank. Run from the game directory."""
from random import Random
r = Random(13)
rng = r.randint
out = open('art/bank.svg','w')
def emit(line):
    print(line, file=out)
def poly(color, *points):
    emit('<polygon fill="#%s" points="%s"/>' % (color,' '.join('%d,%d'%p for p in points)))
def path(color, d):
    emit('<path fill="#%s" d="%s"/>' % (color,d))
emit('''<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">
<defs><linearGradient id="fog" x2="0" y2="1">
<stop stop-color="#061936" stop-opacity="0"/><stop offset=".65" stop-color="#081432" stop-opacity=".84"/><stop offset="1" stop-color="#0c1834"/></linearGradient></defs>
<rect width="1024" height="1024" fill="#12233d"/>''')
# Faults line up across the two ends of the strip.
for y in range(820,0,-146):
    x=0
    while x<1024:
        w=rng(80,201)
        if 1024-x-w<70: w=1024-x
        u=x+w
        t=y-rng(5,58)
        mid=x+w*rng(30,70)//100
        hi,lit,shade=r.choice([('5c7290','355476','203557'),('728397','405375','292f52'),('547c91','325378','203658'),('4c657e','304968','192d47')])
        poly(lit,(x,t+28),(mid,t),(u-3,t+21),(u-3,y+130),(mid,y+166),(x,y+129))
        poly(shade,(mid,t+28),(u-3,t+21),(u-3,y+130),(mid,y+166),(mid-10,y+100))
        poly(hi,(x,t+28),(mid,t),(u-3,t+21),(mid,t+43))
        poly('8296a3',(x,t+28),(mid,t+43),(mid-8,t+46))
        poly(shade,(x,y+90),(x+16,y+101),(x+9,y+68),(mid,y+166),(x,y+129))
        for k in range(5):
            a,b=rng(x+4,mid-4),rng(t+52,y+110)
            poly(hi,(a,b),(a+5,b+2),(a+6,b+rng(5,23)))
        x=u
emit('<rect y="28" width="1024" height="996" fill="url(#fog)"/>')
# Shelves, soil, trailing succulents and a fine rim of sunlight.
for base,body,edge in [(108,'162840','143451'),(89,'71364a','4d2c44'),(73,'c4643e','ffad5a'),(56,'0b5960','063b54'),(41,'048953','09a559'),(28,'54c936','99ea30'),(14,'bcf430','eaff74')]:
    poly(body,(0,0),(1024,0),(1024,base),(0,base))
    x=0
    while x<1024:
        w=rng(21,79)
        if 1024-x-w<22: w=1024-x
        d=rng(4,base//2+6)
        a=x+w
        poly(body,(x,base-2),(a,base-2),(x+w*.32,base+d),(x+4,base+d*.44))
        poly(edge,(x+4,base-d*.42),(a,base-4),(x+w*.32,base+d*.44))
        x=a
    if base==56:
        for i in range(19):
            x=rng(35,988)
            for n in range(rng(2,10),0,-1):
                y=48+n*17
                h=rng(13,34)
                a=r.choice([-1,1])*rng(12,32)
                path('092d42',f'M{x} {y-24}v44h6v-44Z')
                path('064657',f'M{x} {y}q{a} -7 {a} {h}q{-a} 0 {-a} {-h}')
                path(r.choice(['097964','159457','13b454']),f'M{x} {y-4}q{a} -7 {a} {h}Z')
emit('<rect width="1024" height="5" fill="#fffdba"/>')
emit('</svg>')
