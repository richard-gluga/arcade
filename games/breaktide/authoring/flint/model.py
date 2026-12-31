"""Flint • editable Blender source model, X forward, Z up, camera on -Y.
One modelling unit is a pixel at the gameplay camera. No external assets.
"""
import math
from math import sin, cos, pi, radians
import bpy
from mathutils import Vector as V, Matrix
from collections import defaultdict

# Base colours are also the inputs to the ink pass. Separate materials remain
# editable in Blender. The last number groups lines within a surface.
palette = {
    'Ink':'23162e','Coal':'332e4a','Tank':'343754','Coal trim':'514463',
    'Vest':'e32b33','Lapels':'ff4742','Red shadow':'a41332',
    'Ribbon':'f12832','Gold':'ffae24','Pipe':'ffdf60','Leather':'b7182e',
    'Glove':'f83338','Wrist':'343047','Piping':'fff1dc','Pants':'eee9f4',
    'Pant fold':'beb8d6','Boot':'dc3135','Sole':'fdf0df',
    'Skin':'f19661','Skin shade':'c7593c','Cheek':'ffae6a','Tape':'fff2d9',
    'Hair':'e51328','Hair flame':'fd2933','Hair root':'9b1230',
    'Eye':'fff5e3','Iris':'a85211','Pupil':'1d0e21','Teeth':'fff9e1',
}
materials = {}
objects = []
bones = {}
arm = None
def xyz(x,y,z): return V((x,y,z))
def side(s): return '.R' if s<0 else '.L'

def skeleton():
    global arm
    data = bpy.data.armatures.new("Flint • deformation rig")
    arm = bpy.data.objects.new("Flint",data)
    bpy.context.collection.objects.link(arm)
    bpy.context.view_layer.objects.active=arm
    arm.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    def bone(name,parent,a,b):
        e=data.edit_bones.new(name)
        e.head=a
        e.tail=b
        if parent: e.parent=data.edit_bones[parent]
        bones[name]=(parent,V(a),V(b))
    bone('Root',None,(0,0,0),(0,0,40))
    bone('Pelvis','Root',(0,0,218),(0,0,248))
    bone('Spine','Pelvis',(0,0,248),(0,0,292))
    bone('Chest','Spine',(0,0,292),(0,0,338))
    bone('Neck','Chest',(0,0,338),(3,0,360))
    bone('Head','Neck',(3,0,360),(3,0,411))
    bone('Crown','Head',(3,0,399),(-20,0,425))
    for s in (-1,1):
        a=side(s)
        bone('Thigh'+a,'Pelvis',(0,s*23,218),(0,s*23,119))
        bone('Shin'+a,'Thigh'+a,(0,s*23,119),(0,s*23,23))
        bone('Foot'+a,'Shin'+a,(0,s*23,23),(42,s*23,15))
        bone('Clavicle'+a,'Chest',(0,s*13,326),(0,s*55,321))
        bone('Upper'+a,'Clavicle'+a,(0,s*55,321),(0,s*55,248))
        bone('Fore'+a,'Upper'+a,(0,s*55,248),(0,s*55,184))
        bone('Fist'+a,'Fore'+a,(0,s*55,184),(0,s*55,150))
        for k in range(5):
            bone('Tail%d'%k+a,'Pelvis' if k==0 else 'Tail%d'%(k-1)+a,
                 (-35-30*k,s*8,223),(-65-30*k,s*8,223))
    bpy.ops.object.mode_set(mode='OBJECT')
    data.display_type='STICK'
    arm.show_in_front=False
    for name,h in palette.items():
        m=bpy.data.materials.new(name)
        m.diffuse_color=tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))+(1,)
        m.roughness=.86
        materials[name]=m
    return arm

def weight(w):
    if isinstance(w,str): return {w:1.0}
    if isinstance(w,tuple):
        a,b,t=w
        return {a:1-t,b:t}
    return w

class Mesh:
    """Surfaces share deform weights at each cross section."""
    def __init__(self,name):
        self.name=name
        self.v=[]; self.f=[]; self.m=[]; self.w=[]
    def ring(self,points,w):
        start=len(self.v)
        self.v.extend(points)
        self.w.extend([weight(w)]*len(points))
        return list(range(start,len(self.v)))
    def face(self,ids,mat):
        self.f.append(ids)
        self.m.append(mat)
    def skin(self,rows,mat,cap=True,wrap=True):
        for j,(a,b) in enumerate(zip(rows,rows[1:])):
            for i in range(len(a)-int(not wrap)):
                q=(i+1)%len(a)
                self.face([a[i],a[q],b[q],b[i]],mat if isinstance(mat,str) else mat(j,i))
        if cap:
            self.face(rows[0][::-1],mat if isinstance(mat,str) else mat(0,0))
            self.face(rows[-1],mat if isinstance(mat,str) else mat(len(rows)-2,0))
    def body(self,rings,mat,n=24,fn=None):
        rows=[]
        for j,(z,x,y,rx,ry,w) in enumerate(rings):
            pts=[]
            for i in range(n):
                a=i*2*pi/n
                p=xyz(x+rx*cos(a),y+ry*sin(a),z)
                pts.append(fn(p,a,j) if fn else p)
            rows.append(self.ring(pts,w))
        self.skin(rows,mat)
    def oval(self,center,radius,w,mat,tilt=0,roll=0,n=14):
        rot=Matrix.Rotation(tilt,3,'Y')@Matrix.Rotation(roll,3,'X')
        p=V(center)
        rows=[]
        for h in (-.999,-.89,-.6,-.28,0,.28,.6,.89,.999):
            r=math.sqrt(1-h*h)
            pts=[p+rot@xyz(radius[0]*r*cos(i*2*pi/n),radius[1]*r*sin(i*2*pi/n),h*radius[2]) for i in range(n)]
            rows.append(self.ring(pts,w))
        self.skin(rows,mat)
    def tube(self,points,rs,w,mat,n=8,aspect=1,guide=(0,1,0)):
        rows=[]
        pts=list(map(V,points))
        u=V(guide)
        for j,(p,r) in enumerate(zip(pts,rs)):
            d=(pts[min(j+1,len(pts)-1)]-pts[max(j-1,0)]).normalized()
            v=d.cross(u)
            if v.length<.001: v=d.cross(xyz(1,0,0))
            v.normalize()
            u=v.cross(d).normalized()
            rows.append(self.ring([p+r*(u*cos(i*2*pi/n)+v*aspect*sin(i*2*pi/n)) for i in range(n)],
                                  w[j] if isinstance(w,list) else w))
        self.skin(rows,mat)
    def patch(self,pts,w,mat):
        self.face(self.ring([V(p) for p in pts],w),mat)
    def done(self):
        data=bpy.data.meshes.new(self.name)
        data.from_pydata(self.v,[],self.f)
        names=list(dict.fromkeys(self.m))
        for m in names:data.materials.append(materials[m])
        for p,m in zip(data.polygons,self.m):
            p.material_index=names.index(m);p.use_smooth=True
        data.update()
        ob=bpy.data.objects.new(self.name,data)
        bpy.context.collection.objects.link(ob)
        ob.parent=arm
        groups=defaultdict(list)
        for i,d in enumerate(self.w):
            for bone,t in d.items():
                if t>0: groups[bone,round(t,4)].append(i)
        for (bone,t),ix in groups.items():
            g=ob.vertex_groups.get(bone) or ob.vertex_groups.new(name=bone)
            g.add(ix,t,'REPLACE')
        mod=ob.modifiers.new('Skin • Flint','ARMATURE')
        mod.object=arm
        mod.use_deform_preserve_volume=True
        objects.append(ob)
        return ob

def torso():
    p,s,c='Pelvis','Spine','Chest'
    b=Mesh('01 • Torso and boxing vest')
    b.body([(189,0,0,17,27,p),(202,-2,0,30,42,p),(218,-2,0,32,45,p),(236,0,0,29,41,p)],'Pants')
    # The tank shows through the opening between the two gold facings.
    shape=[(211,26,38,p),(226,29,41,p),(245,27,37,(p,s,.54)),(261,27,37,s),
           (278,29,41,(s,c,.31)),(295,34,47,(s,c,.74)),(308,35,51,c),
           (321,29,53,c),(331,24,46,c),(342,17,23,c)]
    b.body([(z,0,0,rx,ry,w) for z,rx,ry,w in shape],'Tank')
    # Neck and collar meet at the trapezius.
    b.body([(328,0,0,21,24,c),(345,1,0,18,18,('Chest','Neck',.6)),
            (361,3,0,17,17,('Neck','Head',.35)),(374,4,0,19,17,'Head')],'Skin')
    rows=[]
    for j,(z,rx,ry,w) in enumerate(shape):
        opening=[.20,.27,.31,.38,.45,.52,.57,.61,.54,.45][j]
        coords=[]
        for i in range(33):
            t=i/32
            a=opening+(2*pi-2*opening)*t
            ridge=1.4*sin(a*8+j*.68) if j<6 else .4*sin(a*8)
            hem=12*abs(sin(a))**2 if j==0 else 0
            coords.append(xyz((rx+5+ridge)*cos(a),(ry+4+ridge)*sin(a),z-hem))
        rows.append(b.ring(coords,w))
    b.skin(rows,lambda j,i: 'Pipe' if i in (0,31) else ('Red shadow' if j==0 else 'Vest'),False,False)
    for sign in (-1,1):
        # Standing collar with contrasting inner facing.
        b.tube([(-22,0,333),(-20,sign*20,338),(-9,sign*26,342),(6,sign*22,336),(21,sign*15,321)],
               [10,11,10,8,3],c,'Red shadow',10,.55,guide=(0,0,1))
        b.tube([(-22,0,341),(-23,sign*20,347),(-10,sign*26,350),(8,sign*23,340),(23,sign*16,324)],
               [2,3.3,3,3,1],c,'Lapels',8)
        b.oval((17,sign*14,305),(20,19,13),c,'Tank',.16)
        b.oval((1,sign*49,318),(21,20,18),('Chest','Clavicle'+side(sign),.64),'Vest')
    # Woven across the back, seen only during a full turn.
    for sign in (-1,1):
        b.tube([(-28,sign*34,320),(-36,sign*17,310),(-40,0,303)],
               [.8,2.8,3],c,'Red shadow')
        b.tube([(-26,sign*23,245),(-31,sign*8,255),(-31,-sign*8,258)],
               [1,3,.1],s,'Red shadow')
        b.tube([(25,sign*24,277),(25,sign*28,266),(29,sign*18,253)],
               [.7,2,.2],s,'Red shadow')
    b.patch([(-44,-9,323),(-44,10,323),(-44,0,308),(-44,8,308),(-44,-9,286),(-44,-3,304),(-44,-13,304)],c,'Gold')
    b.done()
    b=Mesh('02 • Belt and spark buckle')
    b.body([(211,0,0,35,46,p),(215,0,0,37,47,p),(231,0,0,37,46,p),(235,0,0,35,45,p)],
           lambda j,i:['Ink','Leather','Red shadow'][j])
    b.oval((36,0,223),(5,21,13),p,'Ink')
    b.oval((39,0,223),(4,18,11),p,'Gold')
    b.patch([(44,-3,231),(44,10,231),(44,1,224),(44,7,224),(44,-8,215),(44,-4,222),(44,-10,222)],p,'Ink')
    b.done()

def legs(sign):
    a=side(sign)
    y=sign*23
    t,h,f='Thigh'+a,'Shin'+a,'Foot'+a
    b=Mesh('03 • Folded trouser'+a)
    # Offset rings create compressed accordion folds inside knee and cuff.
    specs=[(30,0,18,17,h),(41,0,19,19,h),(46,0,22,22,h),(51,1,31,25,h),
           (60,0,32,25,h),(64,-2,27,25,h),(73,-1,32,27,h),(93,-3,31,27,h),
           (110,0,26,23,(h,t,.20)),(119,2,28,25,(h,t,.5)),(129,3,29,26,(h,t,.75)),
           (143,2,30,27,t),(147,0,28,26,t),(157,-2,34,28,t),(180,0,37,30,t),
           (198,0,35,31,(t,'Pelvis',.15)),(211,0,32,30,(t,'Pelvis',.35)),(221,0,25,24,(t,'Pelvis',.75))]
    def pleat(p,a,j):
        r=(.6 if j>13 else 1.8)*sin(5*a+j*1.45)
        p.x+=1.45*r*cos(a);p.y+=1.45*r*sin(a)
        p.z+=(4 if j in (3,4,5,6,8,9,10,12,13) else 1)*sin(a*2+j*.7)
        return p
    def seam(j,i):
        outer=i if sign>0 else 27-i
        if j==3:return 'Gold'
        if j==1:return 'Ink'
        if outer in (6,7) and j>=4:return 'Red shadow' if outer==7 else 'Vest'
        if j in [4,8,12] and i%6<2:return 'Pant fold'
        return 'Pants'
    b.body([(z,x,y,rx,ry,w) for z,x,rx,ry,w in specs],seam,28,pleat)
    b.done()
    b=Mesh('04 • High top'+a)
    def shoe(p,a,j):
        p.y+=sign*2*cos(a)
        if j in (1,2,3):p.z+=max(0,p.x-24)*.19
        return p
    b.body([(0,10,y,30,18,f),(2,11,y,34,19,f),(9,11,y,35,20,f),
            (15,11,y,35,20,f),(21,8,y,32,20,f),(28,1,y,23,19,f),
            (37,-1,y,18,18,f),(43,-1,y,20,19,f),(47,-1,y,19,19,f)],
            lambda j,i:['Ink','Sole','Piping','Boot','Boot','Leather','Glove','Ink'][j],22,shoe)
    for s in (-1,1):
        b.tube([(-19,y+12*s,29),(-3,y+19*s,21),(13,y+19*s,19),(25,y+18*s,21)],
               [1,3,3,1],f,'Piping')
    for x,z in [(30,23),(24,26),(19,29)]:
        b.tube([(x-4,y-12,z-3),(x,y,z),(x-4,y+12,z-3)],[1,2,1],f,'Gold',guide=(0,0,1))
    b.done()

def arms(sign):
    a=side(sign)
    y=55*sign
    u,l,f='Upper'+a,'Fore'+a,'Fist'+a
    b=Mesh('05 • Deltoid and arm'+a)
    specs=[(180,0,13,13,l),(200,0,14,14,l),(218,1,20,17,l),(230,0,19,18,l),
           (240,0,15,14,(l,u,.14)),(248,0,16,15,(l,u,.50)),(256,0,16,16,(l,u,.78)),
           (270,0,20,18,u),(284,1,24,21,u),(298,0,23,21,u),(310,0,23,22,u),
           (321,0,23,23,(u,'Clavicle'+a,.30)),(334,0,19,17,(u,'Clavicle'+a,.65)),(341,0,9,8,'Clavicle'+a)]
    b.body([(z,x,y,rx,ry,w) for z,x,rx,ry,w in specs],'Skin')
    b.oval((0,y+sign*2,318),(25,24,25),(u,'Clavicle'+a,.46),'Skin',-.3)
    b.oval((11,y,284),(15,19,22),u,'Skin',.18)
    b.oval((-10,y,290),(15,18,26),u,'Skin',-.22)
    b.done()
    b=Mesh('06 • Glove and cuff'+a)
    b.body([(172,0,y,16,17,f),(183,0,y,18,18,(l,f,.45)),(188,0,y,20,19,l),
            (204,0,y,22,21,l),(210,0,y,23,22,l),(217,0,y,22,21,l),(219,0,y,21,20,l)],
           lambda j,i:['Leather','Gold','Wrist','Coal','Piping','Ink'][j])
    b.body([(136,1,y,16,16,f),(139,0,y,21,21,f),(148,0,y,24,23,f),
            (165,0,y,23,22,f),(176,0,y,19,18,f),(182,0,y,16,16,f)],'Glove',18)
    for k in [-1,1]:
        b.tube([(-20,y+k*11,147),(-14,y+k*19,146),(0,y+k*23,146),(12,y+k*20,147),(22,y+k*9,148)],
               [1,1.7,1.6,1.8,.5],f,'Leather')
        b.tube([(-21,y+k*11,167),(-15,y+k*18,172),(-5,y+k*21,175),(6,y+k*20,175),(19,y+k*13,165)],
               [.4,1.2,1.8,1.4,.2],f,'Red shadow')
        b.tube([(-22,y+k*5,198),(-15,y+k*16,194),(1,y+k*21,191),(14,y+k*15,194),(21,y+k*6,200)],
               [.3,1.5,2,2,.2],l,'Coal trim')
    b.oval((12,y+sign*14,163),(14,13,17),f,'Leather',-.38)
    for x in (-10,0,10):
        b.tube([(x,y+18*sign,143),(x+1,y+10*sign,136),(x,y,135)],
               [.32,.9,.18],f,'Red shadow',5,guide=(1,0,0))
    b.done()
    b=Mesh('07 • Belt tail'+a)
    rows=[]
    for k in range(11):
        prev=max(0,(k-1)//2)
        nxt=min(4,k//2)
        w='Tail%d'%prev+a if prev==nxt else ('Tail%d'%prev+a,'Tail%d'%nxt+a,.50)
        x=-35-15*k
        r=(6 if sign>0 else 9)*(1.0 if k<9 else 1-(k-9)*.16)
        rows.append(b.ring([xyz(x,8*sign+dy,223+r*dz) for dy,dz in
                            [(0,-1),(2,-.74),(2,.76),(0,1),(-2,.76),(-2,-.74)]],w))
    b.skin(rows,lambda j,i:'Gold' if i in (2,3) and sign==1 else 'Ribbon')
    b.done()

def head():
    b=Mesh('08 • Jaw and profile')
    h='Head'
    rings=[(350,21,6,8),(354,16,14,14),(362,10,22,20),(371,6,28,25),
           (380,4,30,28),(387,3,29,29),(397,3,31,31),(409,1,29,29),
           (421,0,23,23),(426,0,12,12)]
    b.body([(z,x,0,w,d,h) for z,x,w,d in rings],'Skin',32)
    # A wedge-shaped nose and a narrow lower lip.
    b.body([(372,32,0,3,4,h),(375,35,0,7,4,h),(385,31,0,2,3,h)],'Skin',8)
    b.tube([(33,-4,372),(38,-2,372),(41,0,374),(38,2,372),(33,4,372)],
           [.25,.75,.86,.75,.25],h,'Ink')
    for s in [-1,1]:
        b.oval((-4,28*s,378),(7,5,10),h,'Skin',-.44)
        b.oval((-4,32*s,378),(4,1.4,6),h,'Skin shade',-.44)
        b.oval((-5,33*s,371),(2,2,2),h,'Gold')
        # Eye facets and brows follow the cheek rather than the screen.
        def pt(y,z,d=0):
            return (34.1-.043*y*y+.2*y+d,y*s,z)
        eye=[pt(5,384),pt(11,385,1),pt(17,387,1),pt(22,390,1.4),pt(17,380,1.3),pt(10,379,1)]
        b.patch(eye,h,'Eye')
        b.oval(pt(11,383,1.9),(1.6,3,3.8),h,'Pupil',0,0,10)
        b.oval(pt(10,384.5,3.2),(.7,1,1),h,'Eye',n=7)
        b.tube([pt(4,384,1.3),pt(10,385,2),pt(17,387,2.4),pt(23,390,2.9)],
               [.6,1.25,1.4,.35],h,'Ink',6)
        b.tube([pt(2,386,1.6),pt(8,390,2.6),pt(16,394,3.5),pt(24,397,4)],
               [.45,2.1,2.5,.3],h,'Pupil',8,.82)
        b.tube([pt(6,366,0),pt(10,367,.1),pt(12,367,.2),pt(13,367,.2)],
               [.75,.83,.8,.1],h,'Ink')
        if s<0:
            b.patch([pt(15,377,2),pt(22,376,4),pt(22,372,4),pt(15,373,2)],h,'Tape')
    b.tube([(33.4,-9,366),(34.7,0,366.5),(33.4,9,366)],[.32,1,.32],h,'Ink')
    b.done()
    b=Mesh('09 • Flame crest')
    b.oval((-6,0,405),(34,33,29),h,'Hair root',n=24)
    # Tapered curved locks. The outer ends trail the head.
    def flame(points,r,mat,thick=.68,lag=.76):
        b.tube(points,r,[(h,'Crown',lag*t) for t in (0,.17,.68,1)],mat,9,thick)
    for s in (-1,1):
        flame([(7,21*s,413),(-10,27*s,407),(-32,30*s,398),(-52,32*s,396)],
              [10,11,8,.3],'Hair',.8)
        flame([(2,22*s,399),(-14,23*s,395),(-31,22*s,383),(-46,23*s,381)],
              [8,10,5,.2],'Hair root',.85)
        flame([(13,21*s,417),(4,28*s,401),(6,28*s,389),(5,27*s,376)],
              [10,8,5,.3],'Hair root',.9,.32)
        flame([(18,13*s,416),(-4,24*s,424),(-22,29*s,419),(-46,38*s,425)],
              [11,13,8,.3],'Hair flame')
        flame([(23,11*s,414),(13,19*s,423),(1,20*s,436),(-12,24*s,446)],
              [11,13,7,.3],'Hair')
        flame([(22,13*s,409),(29,16*s,404),(31,20*s,396),(32,20*s,388)],
              [9,7,4,.3],'Hair',.85,.36)
        flame([(-8,13*s,417),(-19,14*s,424),(-30,16*s,430),(-48,22*s,438)],
              [11,12,6,.4],'Hair')
        flame([(-8,16*s,413),(-25,20*s,411),(-36,22*s,411),(-57,25*s,418)],
              [11,10,7,.3],'Hair')
        flame([(-11,11*s,399),(-26,11*s,398),(-38,10*s,393),(-55,13*s,388)],
              [11,12,5,.5],'Hair root')
    flame([(14,0,410),(11,0,426),(0,0,442),(-2,0,455)],
          [15,15,9,.2],'Hair flame',1)
    flame([(-5,0,412),(-15,0,426),(-25,0,439),(-42,0,450)],
          [15,14,9,.2],'Hair',1)
    flame([(12,0,418),(25,0,428),(33,0,434),(33,-1,445)],
          [11,11,6,.2],'Hair',1)
    flame([(14,-7,412),(31,-7,420),(46,-5,410),(53,-6,398)],
          [13,13,6,.2],'Hair flame')
    flame([(14,0,418),(29,0,411),(35,-2,403),(36,-5,391)],
          [13,10,6,.2],'Hair',.85,.38)
    b.done()

def build():
    skeleton()
    torso()
    for sign in [-1,1]:
        legs(sign)
        arms(sign)
    head()
    return arm
