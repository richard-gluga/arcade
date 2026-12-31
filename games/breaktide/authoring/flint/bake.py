"""Bake the saved Blender file with studio ink, then trim and pack in camera coordinates."""
import bpy,sys,os,math,ctypes as C,json,zlib,struct
from pathlib import Path
import numpy as np
args=sys.argv[sys.argv.index('--')+1:]
out=Path(args[0])
out.mkdir(parents=True,exist_ok=True)
ink=C.CDLL(args[1])
sc=bpy.context.scene
arm=bpy.data.objects['Flint']
deps=bpy.context.evaluated_depsgraph_get()
parts=sorted([ob for ob in sc.objects if ob.type=='MESH' and not ob.hide_render],key=lambda x:x.name)

def chunk(code,d):
    return struct.pack('>I',len(d))+code+d+struct.pack('>I',zlib.crc32(code+d))
def png(data,path):
    h,w,_=data.shape
    scan=np.zeros((h,w*4+1),dtype=np.uint8)
    scan[:,1:]=data.reshape(h,-1)
    path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,6,0,0,0))
                     +chunk(b'IDAT',zlib.compress(scan.tobytes(),4))+chunk(b'IEND',b''))

def color(c):
    r,g,b=[int(255*max(0,min(1,1.055*max(0,x)**(1/2.4)-.055))+.5) for x in c[:3]]
    return r*65536+g*256+b
def ptr(a):return C.c_void_p(a.ctypes.data)

def select_action(action):
    # A hand-edited action may no longer key every channel. Start from
    # rest so the export is independent of the saved pose and clip order.
    arm.animation_data.action=None
    for b in arm.pose.bones:
        b.location=(0,0,0)
        b.rotation_quaternion=(1,0,0,0)
        b.scale=(1,1,1)
    arm.animation_data.action=action

def render(action,t,factor=1,aa=2,angle=0):
    sc.frame_set(t+1)
    from mathutils import Matrix
    cam=sc.camera
    # Projection at the camera, coordinates relative to the fighter's root.
    view=cam.matrix_world.inverted().to_3x3()@Matrix.Rotation(angle,3,'Z')
    W=round(sc.render.resolution_x*factor)
    H=round(sc.render.resolution_y*factor)
    k=W/cam.data.ortho_scale
    offset=view@cam.location if not angle else cam.matrix_world.inverted().to_3x3()@cam.location
    cx=W/2-offset.x*k;cy=H/2+offset.y*k
    ink.begin(W,H,aa,C.c_float(k),C.c_float(cx),C.c_float(cy))
    for index,source in enumerate(parts):
        ob=source.evaluated_get(deps)
        mesh=ob.data
        mesh.calc_loop_triangles()
        n=len(mesh.vertices);size=len(mesh.loop_triangles)
        co=np.empty((n,3),np.float32)
        normal=np.empty_like(co)
        mesh.vertices.foreach_get('co',co.ravel())
        mesh.vertices.foreach_get('normal',normal.ravel())
        rot=np.array(view@ob.matrix_world.to_3x3(),dtype=np.float32)
        tr=np.array(view@ob.matrix_world.translation,dtype=np.float32)
        verts=np.zeros((n,6),np.float32)
        verts[:,:3]=(co@rot.T+tr)[:,[0,2,1]]
        verts[:,1]*=-1
        verts[:,3:]=(normal@np.linalg.inv(rot))[:,[0,2,1]]
        verts[:,4]*=-1
        faces=np.empty((size,3),np.int32);mi=np.empty(size,np.int32)
        mesh.loop_triangles.foreach_get('vertices',faces.ravel())
        mesh.loop_triangles.foreach_get('material_index',mi)
        colors=np.array([color(m.diffuse_color) if m else 0x969696 for m in mesh.materials] or [0x969696],np.uint32)
        ink.draw(index+1,n,ptr(verts),size,ptr(faces),ptr(mi),ptr(colors))
    data=np.zeros((H,W,4),np.uint8)
    ink.finish(ptr(data))
    return data,round(cx),round(cy)

if len(args)>2:
    for spec in args[2:]:
        name,t,*angle=spec.split(':')
        action=bpy.data.actions[name]
        select_action(action)
        data,x,y=render(action,int(t),1,3,math.radians(float(angle[0])) if angle else 0)
        png(data,out/(spec.replace(':','-')+'.png'))

# Keep rows tight and avoid any resizing in the game. Coordinates and contact
# landmarks use the same camera as the artwork. Transparent gutters on all sides.
def anchor(name,local):
    b=arm.pose.bones[name]
    v=b.matrix@b.bone.matrix_local.inverted()@local
    return [round(v.x),-round(v.z)]

def pack():
    from mathutils import Vector
    factor=.875
    pages=[]
    meta={}
    def insert(frame,pixels):
        height,width=pixels.shape[:2]
        w,h=width+6,height+6
        for i,page in enumerate(pages):
            for row in page['rows']:
                if row[2]>=h and row[0]+w<=2048:
                    if row[2]-h<64:
                        frame[:5]=i,row[0]+3,row[1]+3,width,height
                        page['data'][row[1]+3:row[1]+3+height,row[0]+3:row[0]+3+width]=pixels
                        row[0]+=w
                        return
        for i,page in enumerate(pages):
            if page['used']+h<=2048:
                page['rows'].append([0,page['used'],h]);page['used']+=h
                return insert(frame,pixels)
        pages.append({'rows':[],'used':0,'data':np.zeros((2048,2048,4),np.uint8)})
        return insert(frame,pixels)
    total=0
    for action in sorted(bpy.data.actions,key=lambda a:a.name):
        if not action.use_fake_user or action.name.startswith('.'):continue
        select_action(action)
        meta[action.name]=[]
        for t in range(int(action.frame_range[1])):
            data,cx,cy=render(action,t,factor,3)
            mask=data[:,:,3]>0
            xs=np.flatnonzero(mask.any(axis=0));ys=np.flatnonzero(mask.any(axis=1))
            x,y=int(xs[0]),int(ys[0])
            if min(x,y,mask.shape[1]-xs[-1],mask.shape[0]-ys[-1])<3:
                raise ValueError('Camera clips '+str((action.name,t,x,y,xs[-1],ys[-1])))
            frame=[0]*5+[cx-x,cy-y]
            for name,point in [('Pelvis',(0,0,218)),('Foot.L',(0,23,23)),('Foot.R',(0,-23,23)),
                               ('Fist.L',(0,55,157)),('Fist.R',(0,-55,157))]:
                frame.extend(anchor(name,Vector(point)))
            insert(frame,data[y:ys[-1]+1,x:xs[-1]+1])
            meta[action.name].append(frame)
            total+=1
        print('Baked',action.name,len(meta[action.name]),flush=True)
    for i,page in enumerate(pages):
        name='flint_%02d.png'%i
        png(page['data'][:page['used']],out/name)
    with (out/'frames.gd').open('w') as f:
        f.write('extends RefCounted\n# Generated by authoring/flint/bake.py. See the authoring README for the frame format.\n')
        f.write('const SCALE = '+str(factor)+'\nconst PAGES = '+str(len(pages))+'\nconst DATA = {\n')
        for name,frames in meta.items():
            f.write('\t'+json.dumps(name)+': [\n')
            for row in frames:f.write('\t\t'+json.dumps(row,separators=(',',':'))+',\n')
            f.write('\t],\n')
        f.write('}\n')
    print('Rendered',total,'frames across',len(pages),'pages')
if len(args)==2: pack()
