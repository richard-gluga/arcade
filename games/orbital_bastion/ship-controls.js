// A tap builds; a drag/pinch only moves the camera. Captured gestures are
// cancelled across menus, combat launches, pointer cancellation and blur.
export function bindShipControls(canvas,{camera,canUse,canBuild,pick,hover}){
 const pointers=new Map();let gesture=null;
 const point=e=>({x:e.clientX,y:e.clientY}),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const clear=()=>{for(const id of pointers.keys())if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);pointers.clear();gesture=null;};
 canvas.addEventListener('pointerdown',e=>{
  if(!canUse()||e.button>1)return;e.preventDefault();canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,point(e));
  gesture={start:point(e),last:point(e),moved:e.button===1||pointers.size>1,pinch:pointers.size>1?distance(...pointers.values()):0};
 });
 canvas.addEventListener('pointermove',e=>{
  if(!canUse()){clear();return;}hover(e.clientX,e.clientY);if(!pointers.has(e.pointerId)||!gesture)return;
  const before=[...pointers.values()],oldCenter=before.reduce((p,q)=>({x:p.x+q.x/before.length,y:p.y+q.y/before.length}),{x:0,y:0});pointers.set(e.pointerId,point(e));
  const after=[...pointers.values()],center=after.reduce((p,q)=>({x:p.x+q.x/after.length,y:p.y+q.y/after.length}),{x:0,y:0});
  if(after.length>1){const span=distance(after[0],after[1]),rect=canvas.getBoundingClientRect();gesture.moved=true;camera.pan(center.x-oldCenter.x,center.y-oldCenter.y);if(gesture.pinch>0)camera.zoom(span/gesture.pinch,center.x-rect.left,center.y-rect.top);gesture.pinch=span;}
  else if(gesture.moved||distance(point(e),gesture.start)>6){gesture.moved=true;camera.pan(e.clientX-gesture.last.x,e.clientY-gesture.last.y);}
  gesture.last=point(e);
 });
 canvas.addEventListener('pointerup',e=>{
  if(!pointers.has(e.pointerId))return;const tap=pointers.size===1&&gesture&&!gesture.moved&&canBuild();pointers.delete(e.pointerId);if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
  if(tap)pick(e.clientX,e.clientY);if(!pointers.size)gesture=null;else{gesture.moved=true;gesture.last=[...pointers.values()][0];gesture.pinch=0;}
 });
 canvas.addEventListener('pointercancel',clear);window.addEventListener('blur',clear);
 canvas.addEventListener('wheel',e=>{if(!canUse())return;e.preventDefault();const rect=canvas.getBoundingClientRect();camera.zoom(Math.exp(-Math.max(-160,Math.min(160,e.deltaY))*.003),e.clientX-rect.left,e.clientY-rect.top);},{passive:false});
 return clear;
}
