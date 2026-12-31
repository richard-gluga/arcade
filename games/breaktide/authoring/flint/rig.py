"""Generate a new editable project from the procedural source. Never used for rebaking a hand-edited blend."""
import bpy, sys, os
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from model import build,bones,V
from motion import pose,CLIPS
from math import radians
args=sys.argv[sys.argv.index('--')+1:]
dst=Path(args[0]).resolve()
if dst.exists() and '--replace' not in args:
    raise FileExistsError('Choose a new path or explicitly pass --replace')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
arm=build()
sc=bpy.context.scene
sc.unit_settings.system='NONE'
sc.render.fps=60
sc.render.resolution_x=640
sc.render.resolution_y=640
sc.render.resolution_percentage=100
sc.render.film_transparent=True
sc.render.engine='BLENDER_WORKBENCH'
sc.display.shading.light='STUDIO'
sc.display.shading.color_type='MATERIAL'
sc.display.shading.show_object_outline=True
sc.display.shading.show_cavity=True
sc.view_settings.view_transform='Standard'
c=bpy.data.cameras.new('Orthographic side view')
cam=bpy.data.objects.new('Gameplay • 1 unit per pixel',c)
sc.collection.objects.link(cam)
cam.location=(0,-1100,210)
cam.rotation_euler[0]=radians(90)
c.type='ORTHO';c.ortho_scale=640;c.clip_end=3000
sc.camera=cam
arm.animation_data_create()
rest={b.name:b.matrix_local.copy() for b in arm.data.bones}
# Keep a separate named Action for each move. Convert model-space samples
# into local pose channels using each parent’s animated rest transform.
for key,n in CLIPS.items():
    action=bpy.data.actions.new(key)
    action.use_fake_user=True
    action.use_frame_range=True
    action.frame_start=1;action.frame_end=n
    arm.animation_data.action=action
    values={}
    prev={}
    for t in range(n):
        skin=pose(key,t).solve()
        for name,(parent,_,_) in bones.items():
            local=skin[parent].inverted()@skin[name] if parent else skin[name]
            m=rest[name].inverted()@local@rest[name]
            loc,q,s=m.decompose()
            if name in prev and prev[name].dot(q)<0:q.negate()
            prev[name]=q.copy()
            for path,vec in [('location',loc),('rotation_quaternion',q),('scale',s)]:
                for i,v in enumerate(vec):
                    values.setdefault((name,path,i),[]).append(v)
    for (name,path,i),vs in values.items():
        default=int(path=='scale' or (path=='rotation_quaternion' and i==0))
        # Include resting channels too. Otherwise Blender keeps their value
        # from the previous move when switching actions in the editor.
        if max(abs(v-default) for v in vs)<.0001:
            vs=[default]*n
        fc=action.fcurves.new('pose.bones["'+name+'"].'+path,index=i,action_group=name)
        fc.keyframe_points.add(n)
        fc.keyframe_points.foreach_set('co',[v for t,x in enumerate(vs) for v in (t+1,x)])
        for k in fc.keyframe_points:k.interpolation='LINEAR'
        fc.update()
    arm.animation_data.action=None
arm.animation_data.action=bpy.data.actions['Guard']
sc.frame_start=1;sc.frame_end=CLIPS['Guard'];sc.frame_set(1)
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            a=area.spaces.active
            a.region_3d.view_perspective='CAMERA'
            a.region_3d.view_location=(0,0,210)
            a.region_3d.view_distance=640
            a.clip_end=4000
            a.overlay.show_overlays=False
            a.shading.color_type='MATERIAL'
            a.shading.show_object_outline=True
        if area.type=='DOPESHEET_EDITOR' and screen.name=='Animation':
            area.spaces.active.mode='ACTION'
bpy.ops.wm.save_as_mainfile(filepath=str(dst),compress=True)
print('Saved',dst,len(bones),'bones',len(CLIPS),'clips')
