import {WORLD} from './data.js';
export const CAMERA_HOME=Math.atan2(170,780);
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const angle=v=>Math.atan2(Math.sin(v),Math.cos(v));
const preferenceKey='little-chef:camera:v1';
export class CameraRig {
 constructor(){this.zoom=1;this.yaw=CAMERA_HOME;this.displayYaw=this.yaw;this.following=true;this.focus={x:575,y:850};try{const p=JSON.parse(localStorage.getItem(preferenceKey));if(p&&Number.isFinite(p.zoom)&&p.zoom>=.14&&p.zoom<=2.8&&Number.isFinite(p.yaw)){this.zoom=p.zoom;this.yaw=angle(p.yaw);this.displayYaw=this.yaw;}}catch{}}
 save(){try{localStorage.setItem(preferenceKey,JSON.stringify({zoom:this.zoom,yaw:this.yaw}));}catch{}}
 magnify(factor){if(!Number.isFinite(factor)||factor<=0)return;this.zoom=clamp(this.zoom*factor,.14,2.8);this.save();}
 rotate(delta){if(!Number.isFinite(delta))return;this.yaw=angle(this.yaw+delta);this.save();}
 home(){this.zoom=1;this.yaw=CAMERA_HOME;this.following=true;this.save();}
 follow(){this.following=true;}
 pan(dx,dy,anchor,scale,elevation=.85){if(this.following){this.focus={...anchor};this.following=false;}const v=this.groundDelta(dx,dy,scale,elevation);this.focus.x=clamp(this.focus.x-v.x,50,WORLD.w-50);this.focus.y=clamp(this.focus.y-v.y,70,WORLD.h-70);}
 groundDelta(dx,dy,scale=1,elevation=.85){const a=this.displayYaw;return{x:(Math.cos(a)*dx+Math.sin(a)*dy/elevation)/scale,y:(-Math.sin(a)*dx+Math.cos(a)*dy/elevation)/scale};}
 target(anchor,dt){this.displayYaw+=angle(this.yaw-this.displayYaw)*(1-Math.exp(-dt*8));return this.following?anchor:this.focus;}
 inspect(){return{zoom:this.zoom,yaw:this.yaw,displayYaw:this.displayYaw,following:this.following,focus:{...this.focus}};}
}
export class ViewControls {
 constructor(canvas,renderer,enabled,onUpdate=()=>{}){this.canvas=canvas;this.renderer=renderer;this.rig=renderer.rig;this.enabled=enabled;this.onUpdate=onUpdate;this.points=new Map();this.blockClickUntil=0;this.moved=false;this.mode='pan';
 canvas.addEventListener('wheel',e=>{if(!enabled())return;e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);this.rig.magnify(Math.exp(-clamp(dy,-500,500)*.0015));this.changed();},{passive:false});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('pointerdown',e=>{if(!enabled()||e.button>2)return;e.preventDefault();canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);this.points.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY});if(this.points.size===1){this.moved=false;this.mode=e.button===1||e.button===2||e.shiftKey?'rotate':'pan';}else this.moved=true;});
 canvas.addEventListener('pointermove',e=>{const old=this.points.get(e.pointerId);if(!old)return;if(!enabled()){this.cancel();return;}const before=this.gesture();const dx=e.clientX-old.x,dy=e.clientY-old.y;if(Math.hypot(e.clientX-old.startX,e.clientY-old.startY)>5)this.moved=true;Object.assign(old,{x:e.clientX,y:e.clientY});const after=this.gesture();if(this.points.size>=2){if(before.distance>8&&after.distance>8)this.rig.magnify(after.distance/before.distance);this.rig.rotate(angle(after.angle-before.angle));this.pan(after.x-before.x,after.y-before.y);this.blockClickUntil=performance.now()+450;}else if(this.moved){if(this.mode==='rotate')this.rig.rotate(-dx*.007);else this.pan(dx,dy);}this.changed();});
 const release=e=>{if(!this.points.has(e.pointerId))return;this.points.delete(e.pointerId);if(this.moved)this.blockClickUntil=performance.now()+450;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);};for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release);
 window.addEventListener('blur',()=>this.cancel());document.addEventListener('visibilitychange',()=>{if(document.hidden)this.cancel();});
 }
 gesture(){const p=[...this.points.values()];if(p.length<2)return{x:p[0]?.x||0,y:p[0]?.y||0,distance:0,angle:0};return{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,distance:Math.hypot(p[1].x-p[0].x,p[1].y-p[0].y),angle:Math.atan2(p[1].y-p[0].y,p[1].x-p[0].x)};}
 pan(dx,dy){this.rig.pan(dx,dy,this.renderer.anchor||this.renderer.cam,this.renderer.cam.z,this.renderer.elevation||.85);}
 changed(){this.onUpdate(this.rig.inspect());}
 cancel(){for(const id of this.points.keys())if(this.canvas.hasPointerCapture(id))this.canvas.releasePointerCapture(id);this.points.clear();this.blockClickUntil=performance.now()+300;}
 consumedClick(){return performance.now()<this.blockClickUntil;}
 action(name){if(!this.enabled())return false;if(name==='in')this.rig.magnify(1.23);else if(name==='out')this.rig.magnify(1/1.23);else if(name==='left')this.rig.rotate(-Math.PI/8);else if(name==='right')this.rig.rotate(Math.PI/8);else if(name==='home')this.rig.home();else if(name==='follow')this.rig.follow();else return false;this.changed();return true;}
 key(e){if(e.ctrlKey||e.metaKey||e.altKey||!this.enabled())return false;const action=({'=':'in','+':'in','-':'out','_':'out','[':'left',']':'right','0':'home','c':'follow'})[e.key.toLowerCase()];if(!action)return false;e.preventDefault();this.action(action);return true;}
}
