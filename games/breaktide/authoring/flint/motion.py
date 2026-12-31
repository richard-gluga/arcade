"""Authored timelines in fight ticks. The solver turns targets into editable FK."""
from math import sin,cos,sqrt,pi,radians
from mathutils import Vector as V, Matrix as M
from model import side,xyz,bones

I=M.Identity(3)
def rz(t): return M.Rotation(radians(t),3,'Z')
def ry(t): return M.Rotation(radians(t),3,'Y')
def rx(t): return M.Rotation(radians(t),3,'X')
def limit(x):return min(1.,max(0.,x))
def ramp(a,b,t):
    x=limit((t-a)/(b-a))
    return x*x*(3-2*x)
def bell(a,b,c,t): return ramp(a,b,t)*ramp(c,b,t)
def bound(p,k): return p.normalized()*k if p.length>k else p
def transform(R,origin):
    m=R.to_4x4()
    m.translation=origin
    return m

def limb(a,b,upper,lower,pole):
    delta=b-a
    axis=delta.normalized()
    d=max(abs(upper-lower)+1,delta.length)
    ratio=max(1.,d/(upper+lower))
    x=(d*d+(upper*upper-lower*lower)*ratio*ratio)/(2*d)
    remain=(upper*ratio)**2-x*x
    k=upper*3.1
    bow=sqrt(.5*(remain+sqrt(remain**2+k*k)))
    side=(pole-axis*axis.dot(pole)).normalized()
    return a+axis*x+side*bow

def link(a,b,l):
    # Swing from the bind direction. Preserve volume by stretching only along Z.
    if l==91:
        # Keep the thumb side stable when a guard passes through vertical.
        z=(a-b).normalized()
        ref=xyz(.06,1,.03)
        x=ref.cross(z).normalized()
        y=z.cross(x)
        return M((x,y,z)).transposed()@M.Diagonal((1,1,(b-a).length/l))
    q=xyz(0,0,-1).rotation_difference(b-a)
    return q.to_matrix()@M.Diagonal((1,1,(b-a).length/l))

class Pose:
    def __init__(self):
        self.center=xyz(0,0,184)
        self.yaw=-41;self.turn=-43
        self.bend=11;self.curl=1;self.bank=0
        self.gaze=-27;self.nod=4;self.up=0;self.floor=0;self.brace=0
        self.hands=[xyz(45,-59,289),xyz(137,28,309)]
        self.feet=[xyz(-98,-48,23),xyz(84,34,23)]
        self.roll=[0,0]
        self.swivel=[-38,-4]
        self.elbows=[xyz(-.55,-.43,-1),xyz(-.42,.52,-1)]
        self.knees=[xyz(.78,-.85,0),xyz(1,.37,0)]
        # Roll the thumb into a punch independently of the elbow. Pitch
        # turns the knuckles around the wrist rather than sliding the fist.
        self.wrist=[0,0]
        self.pronate=[0,0]
        self.reach=[0,0]
        self.straight=[0,0]
        self.snap=[0,0]
        self.wind=0;self.wave=0;self.flick=0;self.hair=0
    def solve(self):
        mats={}
        def place(name,pos,R):
            mats[name]=transform(R,pos-R@bones[name][1])
        mats['Root']=M.Identity(4)
        hip=self.center
        pelvis=ry(self.bend*.48)@rz(self.yaw)
        place('Pelvis',hip,pelvis)
        low=hip+pelvis@xyz(0,0,30)
        mid=ry(self.bend)@rx(self.bank*.38)@rz((self.turn+self.yaw)*.5)
        place('Spine',low,mid)
        high=low+mid@xyz(0,0,44)
        rib=ry(self.bend+self.curl)@rx(self.bank)@rz(self.turn)
        place('Chest',high,rib)
        neck=high+rib@xyz(0,0,46)
        n=ry(self.bend*.62+self.nod*.4+5)@rz(self.gaze)
        place('Neck',neck,n)
        jaw=neck+n@xyz(3,0,22)
        skull=ry(self.nod)@rx(self.bank*.14)@rz(self.gaze)
        place('Head',jaw,skull)
        place('Crown',jaw+skull@xyz(0,0,39),skull@ry(self.hair))
        for i,s in enumerate((-1,1)):
            a=side(s)
            socket=hip+pelvis@xyz(0,23*s,0)
            ankle=self.feet[i]
            pole=self.knees[i]
            if s>0:
                # Roll over the knee during extension. A static forward pole
                # reverses direction when an airborne foot crosses hip height.
                d=ankle-socket
                guide=xyz(-d.z,.15*d.length,max(26,d.x)).normalized()
                pole=pole.lerp(guide,ramp(55,127,ankle.z))
            knee=limb(socket,ankle,99,96,pole)
            if self.floor:
                knee.z=max(knee.z,32*self.floor)
            knee=knee.lerp(socket.lerp(ankle,.505)+xyz(3,0,2),self.snap[i])
            place('Thigh'+a,socket,link(socket,knee,99))
            place('Shin'+a,knee,link(knee,ankle,96))
            place('Foot'+a,ankle,rz(self.swivel[i])@ry(self.roll[i]))
            collar=high+rib@xyz(0,13*s,34)
            base=high+rib@xyz(0,55*s,29)+xyz(self.reach[i],0,self.up)
            grip=self.hands[i]
            base+=bound(grip-base,1)*min(15,max(0,(grip-base).length-159)*.55)
            place('Clavicle'+a,collar,(xyz(0,42*s,0)).rotation_difference(base-collar).to_matrix()
                  @M.Diagonal((1,(base-collar).length/42,1)))
            elbow=limb(base,grip,73,91,self.elbows[i])
            # At a close fold the elbow wraps around the ribs instead of
            # swinging through the middle of the body.
            span=grip-base
            wrap=ramp(85,18,span.x)*ramp(155,65,span.length)
            tuck=base+xyz(-46,29*s,-47)+span*.28
            elbow=elbow.lerp(tuck,wrap*.90)
            if self.floor:
                elbow=elbow.lerp(base.lerp(grip,.45)+xyz(-37,s*25,25),self.brace)
            elbow=elbow.lerp(base.lerp(grip,.445)+xyz(0,0,-3),self.straight[i])
            place('Upper'+a,base,link(base,elbow,73))
            forearm=link(elbow,grip,91)
            place('Fore'+a,elbow,forearm)
            wrist=elbow+forearm@xyz(0,0,-64)
            place('Fist'+a,wrist,ry(self.wrist[i])@forearm@rz(self.pronate[i]))
            knot=hip+pelvis@xyz(-35,8*s,5)
            for k in range(5):
                flutter=sin(self.wave-k*.91+1.4*i)
                dy=-14*s+8*sin(self.wave-k*.54)
                pitch=(-24+13*i)+flutter*(15+4*k)+self.wind*(17-4*i)+self.flick*(k*.36)
                if k==0:pitch-=10
                pitch=max(-63,min(58,pitch))
                r=rz(dy)@ry(pitch)@rx(18*s*flutter)
                place('Tail%d'%k+a,knot,r)
                knot=knot+r@xyz(-30,0,0)
        return mats
    def pivot(self,i,angle):
        # Roll on the toe without penetrating the floor.
        self.roll[i]=angle
        self.feet[i]+=rz(self.swivel[i])@(xyz(39,0,-23)-ry(angle)@xyz(39,0,-23))

def idle(t):
    p=Pose()
    u=2*pi*t/72
    a,b=sin(u),sin(u*2-.5)
    p.center+=xyz(15*a,4*cos(u),8*b+3*a)
    p.bend+=4*sin(u-.6)
    p.curl+=2*sin(2*u-1)
    p.yaw+=10*cos(u);p.turn-=12*sin(u-.8)
    p.bank=4*sin(u-.36)
    p.wrist=[-7*a,8*b]
    p.pronate=[14*b,-14*a]
    p.nod+=2*b;p.gaze+=3*sin(u-1)
    p.hands[0]+=xyz(13*a+9*cos(2*u),5*b,14*sin(2*u-1.2))
    p.hands[1]+=xyz(14*a-13*cos(u-.2),-4*b,12*sin(2*u-.2)+7*a)
    p.pivot(0,6*(1+sin(u-.7)))
    p.hair=4*sin(2*u-2)
    p=blend(Pose(),p, .45+.55*sin(u*.5)**2)
    p.wave=2*u
    return p

def punch(t,name):
    start,end={'lp':(4,14),'mp':(7,22),'hp':(11,33)}[name]
    q={'lp':.38,'mp':.76,'hp':1}[name]
    p=Pose()
    load=bell(0,start*.44,start*.84,t)*q
    drive=bell(start*.34,start*.88,end-2,t)
    follow=bell(start,start+3,end-6,t)
    catch=bell(start+3,start+(end-start)*.6,end-1,t)
    strike=ramp(start-min(6,start),start,t)*ramp(start+(end-start)*.61,start+3,t)
    shoulder=bell(start*.47,start+1,end-4,t)
    settle=bell(start+6,end-7,end,t)*q
    side=1 if name!='lp' else -1
    p.center+=xyz(-29*load+26*q*drive-16*settle,0,-38*load-9*q*drive+9*settle-9*follow)
    p.center.x+=6*q*follow
    p.yaw+=side*(63*drive*q-29*load)
    p.turn+=side*(92*shoulder*q-32*load-11*settle)
    p.bend+=7*load+q*(10*drive+5*follow)-9*settle
    p.curl+=8*load+5*q*shoulder-6*follow
    p.nod+=5*load-6*shoulder+4*settle
    p.bank=side*(-12*shoulder+10*load+5*settle)
    p.gaze+=13*shoulder-6*load
    p.up=13*drive-7*load
    p.wrist[0 if side>0 else 1]=11*load-9*catch
    p.pronate[0 if side>0 else 1]=side*(27*strike-14*load+10*follow)
    p.reach[0 if side>0 else 1]=1*drive
    p.swivel[0]+=31*drive*q
    p.pivot(0,drive*41*q)
    p.snap[0]=drive*q*.93
    p.feet[0].x-=23*drive*q
    p.straight[0 if side>0 else 1]=strike*(.97 if name!='mp' else .77)
    step=ramp(start*.32,start-.5,t)*ramp(end-1,end-9,t)
    p.feet[1].x+=16*step*q
    p.feet[1].z+=16*bell(start*.28,start*.64,start-.2,t)*q
    p.feet[1].z+=8*settle
    if side>0:
        low=xyz(-35,-78,216) if name=='hp' else xyz(-12,-81,208)
        p.hands[0]=p.hands[0].lerp(low,load)
        p.hands[0]=p.hands[0].lerp(xyz(218 if name=='hp' else 188,-21,293 if name=='hp' else 263),strike)
        # A hook travels low on the way out and returns high. The rear
        # straight comes out above the line and drops back to the ribs.
        arc=sin(pi*strike)
        out=1-ramp(start,start+2,t)
        height=(24*out-39*(1-out)) if name=='hp' else (-43*out+29*(1-out))
        p.hands[0]+=xyz(15*settle,-24*arc,height*arc-8*settle-12*follow)
        p.elbows[0]+=xyz(-.4*load,-.8*arc,.5*load)
        p.hands[1]+=xyz(7*load-54*drive,25*drive,-4*load-37*shoulder+14*settle)
        p.wrist[1]=12*drive
    else:
        p.hands[1]=p.hands[1].lerp(xyz(158,0,303),strike)
        p.hands[0]+=xyz(-8*drive,2,13*drive)
    p.wave=2*pi*t/end
    p.hair=-12*drive+13*settle
    p.wind=drive
    p.flick=-17*load+23*strike-22*settle
    return p

def blend(a,b,u):
    # Blend world targets before solving, never tween completed images.
    for attr,v in vars(a).items():
        next_value=getattr(b,attr)
        if isinstance(v,list):
            value=[l+(r-l)*u for l,r in zip(v,next_value)]
        else:value=v+(next_value-v)*u
        setattr(a,attr,value)
    return a

def step(t):
    p=Pose()
    phase=t/12
    u=phase%1
    wave=sin(pi*phase)
    lift=sin(pi*u)**2
    free=int(phase<1)
    p.feet[free].x+=76.8*(2*ramp(0,1,u)-u-.5)
    p.feet[1-free].x+=76.8*(.5-u)
    p.feet[free].z+=37*lift
    p.roll[free]=lift*(35-77*u)
    p.center+=xyz(13*wave,8*cos(pi*phase),6-21*lift)
    p.bend+=3*wave
    p.yaw+=18*cos(pi*phase)
    p.bank=5*wave
    p.wrist=[-8*wave,12*wave]
    p.turn-=22*cos(pi*(phase-.19))
    p.gaze-=3*sin(pi*phase)
    p.hands[0]+=xyz(21*cos(pi*phase-.4),-5*wave,11*wave-8*lift)
    p.hands[1]+=xyz(-16*cos(pi*phase-.4),3*wave,-12*wave-8*lift)
    p.wind=.6;p.wave=phase*2*pi;p.hair=6*cos(phase*2*pi)
    return p

def enter_step(t,back):
    # The supporting boot travels with the floor from the first tick.
    # Give the free knee four ticks to rise into a full stride.
    phase=18-.78*(t+1) if back else 6+t+1
    full=step(phase)
    pivot=1 if back else 0
    p=blend(Pose(),full,ramp(-1,4,t))
    p.feet[pivot]=full.feet[pivot]
    return p

def brake_step(t):
    # Eight exit directions distributed along the walk cycle. Bring the
    # moving shoe down and pull the weight back between the ankles.
    frame=t%4
    stride=(t//4)*3
    p=step(stride)
    p=blend(p,Pose(),ramp(-1,4,frame))
    p.center.z-=8*bell(-1,1,4,frame)
    p.nod+=3*bell(0,2,4,frame)
    p.hair-=7*bell(-1,2,4,frame)
    return p

def low(t):
    p=Pose()
    p.center=xyz(-20,-4,101)
    p.bend=26;p.curl=12;p.yaw=-64;p.turn=-56
    p.nod=-2
    p.knees[0]=xyz(-.80,-1,-.95)
    p.hands=[xyz(45,-54,195),xyz(129,8,211)]
    p.feet[0].x+=6
    p.pivot(0,32)
    p.feet[0].z+=4
    p.wave=t*.22;p.wind=.28;p.floor=.96
    return blend(Pose(),p,ramp(0,5,t))

def jump(t):
    p=Pose()
    u=t/41
    tuck=bell(0,17,39,t)
    rise=bell(-2,7,25,t)
    drop=bell(17,33,42,t)
    p.center+=xyz(4*rise-11*drop,0,-9*tuck)
    p.feet[0]+=xyz(7*tuck-22*rise,0,68*rise+68*tuck+25*drop)
    p.feet[1]+=xyz(-35*tuck+32*drop,2,108*tuck+19*rise+27*drop)
    p.roll=[48*rise+22*tuck,23*rise-12*drop]
    p.hands[0]+=xyz(-89*rise-34*drop,0,50*rise-51*drop)
    p.hands[1]+=xyz(-46*rise-2*drop,0,39*rise-24*drop)
    p.turn-=29*rise-35*drop
    p.bank=12*rise-9*drop
    p.wrist=[17*tuck,-11*drop]
    p.curl+=17*tuck
    p.bend+=14*drop-6*rise
    p.nod+=15*tuck
    p.wind=1.9*drop-1.6*rise
    p.wave=t*.18;p.hair=-13*rise+9*drop
    return p

def land(t):
    p=Pose()
    u=bell(-1,2,10,t)
    p.center+=xyz(-15,0,-55)*u
    p.bend+=22*u;p.nod+=10*u
    p.turn+=22*bell(0,4,10,t);p.yaw-=9*u
    p.hands[0]+=xyz(-50,0,-76)*u
    p.hands[1]+=xyz(-12,0,-55)*u
    p.pivot(0,18*u)
    p.wave=t*.32;p.wind=-.7*u;p.hair=-12*u
    return p

def dash(t,sign):
    a=bell(-1,3,11,t);stop=bell(4,8,11,t)
    p=Pose()
    p.center+=xyz(sign*(19*a-14*stop),0,-46*a-16*stop)
    p.bend+=sign*(20*a-9*stop);p.nod-=5*a
    p.hands[0]+=xyz(-116*a if sign>0 else -55*a,0,-88*a)
    p.hands[1]+=xyz(-26*a,0,-63*a)
    p.feet[0]+=xyz(-30*sign*a,0,25*a)
    p.feet[1]+=xyz(29*sign*stop,0,32*stop)
    p.roll[0]=21*a;p.roll[1]=-9*stop
    p.wave=t*.27;p.wind=1.5*a;p.hair=-11*a
    return p

def kick(t,key):
    start,end,reach,height={'LowKick':(5,18,148,110),'BodyKick':(8,26,185,191),'HighKick':(13,37,208,282)}[key]
    load=bell(0,start*.38,start*.88,t)
    chamber=bell(0,start*.68,end-1,t)
    extend=ramp(start-min(6,start),start,t)*ramp(start+.64*(end-start),start+4,t)
    hold=ramp(0,start*.64,t)*ramp(end-1,end-10,t)
    turn=bell(start*.22,start+1,end-4,t)
    angle={'LowKick':14,'BodyKick':32,'HighKick':48}[key]
    rise=bell(start*.25,start*.72,start+2,t)
    follow=bell(start,start+4,end-3,t)
    refold=bell(start+2,max(start+5,end-11),end-3,t)
    settle=bell(end-10,end-5,end-1,t)
    p=Pose()
    p.center+=xyz(-31*chamber+29*extend+12*settle,0,26*hold-31*load-18*settle)
    p.turn+=17*load-43*turn+21*refold;p.yaw-=37*turn-9*load
    p.bend+=19*load-angle*turn+8*refold+6*settle
    p.curl-=8*turn
    p.nod+=14*turn-7*refold;p.bank+=12*turn-8*load
    p.gaze-=9*load
    p.feet[0].x+=22*chamber
    p.swivel[0]-=52*turn
    p.pivot(0,17*turn)
    # Fold the heel under the pelvis, open past the knee, then tuck
    # along a separate curved path. The head counterbalances the hip.
    folded=xyz(54-21*refold,24,126+angle*.7+7*rise-21*refold)
    p.feet[1]=p.feet[1].lerp(folded,hold).lerp(xyz(reach,9,height),extend)
    p.feet[1].z+=17*follow-19*refold
    p.knees[1]+=xyz(.1,-.2*turn,.33*rise)
    p.pronate=[-24*turn,22*turn]
    p.wrist=[-18*follow,13*rise]
    p.feet[1].z+=25*sin(extend*pi)
    p.roll[1]=47*hold-extend*(50+angle)-14*refold
    p.swivel[1]+=9*extend
    p.snap[1]=.96*extend
    p.hands[0]+=xyz(-209*turn-9*follow,-44*hold,-86*turn+13*load+27*refold)
    p.hands[1]+=xyz((-38-angle*.72)*turn+39*refold,27*turn,22*turn-22*load+12*follow)
    p.wind=turn;p.flick=18*turn;p.wave=2*pi*t/end
    p.hair=-9*load+7*turn
    return p

def crouching(t,boot):
    u=bell(0,9,24,t);v=bell(3,10,20,t)
    p=low(5)
    p.center+=xyz(56*u,0,-18*u)
    p.bank=8*u;p.pronate[0]=22*v
    p.wave=t*.22;p.wind+=u
    if boot:
        p.feet[1]=p.feet[1].lerp(xyz(207,18,56),v)
        p.roll[1]-=19*v
        p.snap[1]=v
        p.bend-=42*u;p.yaw-=21*u
        p.hands[0]=p.hands[0].lerp(xyz(-129,-96,55),u)
        p.hands[1]+=xyz(-37*u,0,-29*u)
    else:
        p.turn+=85*u;p.bend+=13*u
        p.hands[0]=p.hands[0].lerp(xyz(210,-19,161),v)
        p.straight[0]=v
        p.hands[1]+=xyz(-42*u,47*u,-25*u)
    return p

def air_strike(t,boot):
    p=jump(17)
    u=bell(.1,8,23,t)
    v=ramp(2,8,t)*ramp(21,14,t)
    p.center+=xyz(-9*u,0,-8*u)
    p.bend+=(-21 if boot else 28)*u
    p.bank+=14*u;p.pronate[0]=30*u
    p.nod+=5*u
    if boot:
        p.feet[1]=p.feet[1].lerp(xyz(166,13,104),v)
        p.roll[1]=30*v
        p.feet[0].z+=12*u
        p.feet[0].x-=37*u
        p.hands[0]=p.hands[0].lerp(xyz(-149,-91,227),u)
        p.snap[1]=v*.94
    else:
        p.feet[1]+=xyz(28,0,-48)*u
        p.hands[0]=p.hands[0].lerp(xyz(179,-27,177),v)
        p.hands[1]+=xyz(-74*u,0,-6*u)
        p.turn+=82*u;p.straight[0]=v
    p.wave=t*.21;p.flick=21*u
    return p

def throw(t):
    p=Pose()
    grab=bell(0,5,15,t)
    lift=bell(6,12,28,t)
    p.bend+=29*grab-45*lift
    p.bank=9*grab-19*lift;p.pronate=[-36*lift,36*lift]
    p.turn+=39*grab+75*lift
    p.center+=xyz(17*grab-22*lift,0,31*lift-26*grab)
    for i in (0,1):
        p.hands[i]=p.hands[i].lerp(xyz(131,-41+82*i,243),grab).lerp(xyz(65+34*i,-28+54*i,373),lift)
    p.pivot(0,23*grab);p.wave=t*.2;p.wind=lift
    return p

def special(t,key):
    p=Pose()
    if key in ('Sun','Horizon'):
        start,end=(13,39) if key=='Sun' else (10,60)
        load=bell(0,start-5,start,t)
        push=ramp(start-6,start,t)*ramp(end-1,end-18,t)
        roll=sin((t-start)*.72)*push*(1 if key=='Horizon' else .3)
        recoil=bell(start,start+4,start+13,t)
        p.center+=xyz(-41*load+37*push+roll*5-16*recoil,0,-42*load-21*push-7*roll+8*recoil)
        p.bank=8*load-9*push+5*recoil
        p.wrist=[13*load-14*recoil,-17*load+14*recoil]
        p.pronate=[34*push,-34*push]
        p.bend+=14*push-11*load-6*recoil
        p.turn+=46*push-34*load;p.yaw+=35*push-18*load
        for i in (0,1):
            grip=xyz(-21+31*i,-56+53*i,186+53*i)
            target=xyz(174+12*i-8*roll-17*recoil,-28+56*i,233+38*i+roll*9)
            p.hands[i]=p.hands[i].lerp(grip,load).lerp(target,push)
            p.straight[i]=push*.86
        p.pivot(0,30*push)
        p.feet[0].x-=28*push
        p.snap[0]=.82*push
        p.nod+=4*load+4*roll
        p.wave=t*.24;p.wind=1.5*push;p.hair=-15*push
    elif key=='Mast':
        u=bell(0,3,6,t)
        fly=ramp(1,7,t)*ramp(39,21,t)
        lift=ramp(2,6,t)*ramp(29,15,t)
        p.yaw+=74*fly;p.turn+=88*fly
        p.bend+=21*u-18*fly;p.nod-=20*fly
        p.bank=17*u-11*fly;p.pronate[0]=48*fly
        p.center+=xyz(32*fly-14*u,0,-58*u)
        p.hands[0]=p.hands[0].lerp(xyz(11,-60,193),u).lerp(xyz(119-61*ramp(6,14,t),-18,394+51*fly),lift)
        p.hands[1]+=xyz(-117*fly,0,-79*fly)
        p.straight[0]=lift*.78
        p.feet[1]+=xyz(-43,0,142)*fly
        p.feet[0]+=xyz(43,0,27)*fly
        p.roll=[45*fly,14*fly]
        p.wave=t*.24;p.wind=-1.2*fly;p.flick=26*ramp(12,24,t)*fly
    else:
        p=kick(t*37/43,'HighKick')
        u=ramp(0,9,t)*ramp(41,27,t)
        hit=max(bell(4,10,15,t),bell(15,21,30,t))
        p.feet[1]=Pose().feet[1].lerp(xyz(24,16,166),u).lerp(xyz(181,11,201),hit)
        p.snap[1]=hit;p.roll[1]=31*u-50*hit
        p.feet[0]+=xyz(11,0,62)*u
        p.center+=xyz(0,0,19)*u
        p.hands[0]+=xyz(8,0,-41*u)
        p.wind=1.6*u
    return p

def defend(t,key):
    p=Pose()
    if key=='Block':
        p.hands=[xyz(78,-45,323),xyz(103,16,333)]
        p.turn-=26;p.bend-=9
        p.wrist=[-11,16]
        p.center+=xyz(-21,0,-19)
        return blend(Pose(),p,ramp(0,5,t))
    if key in ('Reel','Fall'):
        fall=key=='Fall'
        u=1 if fall else ramp(17,4,t)
        recoil=ramp(0,9,t) if fall else bell(-3,3,14,t)
        p.center+=xyz(-23*u,0,-17*u)
        p.bend-=33*u+18*recoil
        p.nod-=28*recoil
        p.turn-=39*recoil
        p.bank=12*recoil;p.wrist=[13*recoil,-17*recoil]
        p.hands[0]+=xyz(-94*u-44*recoil,0,-54*u)
        p.hands[1]+=xyz(-40*u,0,-86*u)
        if fall:
            p.feet[0]+=xyz(134,0,108)*recoil
            p.feet[1]+=xyz(39,0,174)*recoil
        p.wave=t*.22;p.wind=-.8*u;p.flick=19*recoil
        return p
    # Palm brace, knees draw in, then drive up through the feet.
    p.center=xyz(-5,0,58+12*bell(0,3,7,t))
    p.floor=1;p.brace=1
    p.bend=-96;p.curl=4;p.nod=-89;p.gaze=-46;p.turn=-54
    p.hands=[xyz(-70,-102,40),xyz(-158,48,97)]
    p.feet=[xyz(170,-31,35),xyz(149,31,49)]
    p.roll=[-61,-40]
    p.knees=[xyz(.5,-.4,1),xyz(.5,.6,1)]
    p.wind=1.67;p.wave=t*.16
    q=low(5)
    q.hands[0]=xyz(-85,-71,58)
    q.floor=.74;q.brace=.16
    q.bend=6
    p=blend(p,q,ramp(6,17,t))
    p=blend(p,Pose(),ramp(15,26,t))
    return p

CLIPS={'AdvanceIn':4,'RetreatIn':4,'Plant':32,'Guard':72,'Heavy':33,'Jab':14,'Cross':22,'Footwork':24,'Duck':6,'Jump':42,'Land':11,
       'Dash':11,'Retreat':11,'LowKick':18,'BodyKick':26,'HighKick':37,'Sweep':25,'LowPunch':25,
       'Dive':24,'AirFist':24,'Throw':29,'Sun':39,'Horizon':60,'Mast':44,'Cinder':43,
       'Block':6,'Reel':18,'Fall':10,'Stand':27,'Impact':9,'KickImpact':10}

def pose(key,t):
    if key=='Guard':return idle(t)
    if key=='Footwork':return step(t)
    if key in ('AdvanceIn','RetreatIn'):return enter_step(t,key=='RetreatIn')
    if key=='Plant':return brake_step(t)
    if key=='Duck':return low(t)
    if key=='Jump':return jump(t)
    if key=='Land':return land(t)
    if key in ('Dash','Retreat'):return dash(t,1 if key=='Dash' else -1)
    if key in ('HighKick','BodyKick','LowKick'):return kick(t,key)
    if key in ('Sweep','LowPunch'):return crouching(t,key=='Sweep')
    if key in ('Dive','AirFist'):return air_strike(t,key=='Dive')
    if key=='Throw':return throw(t)
    if key in ('Sun','Horizon','Mast','Cinder'):return special(t,key)
    if key in ('Reel','Fall','Stand','Block'):return defend(t,key)
    if key in ('Impact','KickImpact'):
        p=punch(11,'hp') if key=='Impact' else kick(13,'HighKick')
        if key=='KickImpact': t*=8/9
        p.wave+=.49*sin(pi*t/8);p.flick+=14*sin(pi*t/8)
        p.hair+=13*sin(pi*t/8)
        p.nod-=3*sin(pi*t/8)
        return p
    return punch(t,{'Heavy':'hp','Jab':'lp','Cross':'mp'}[key])
