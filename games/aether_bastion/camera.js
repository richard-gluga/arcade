// Orthographic framing is presentation only: no game state or save writes.
export const MIN_ZOOM=1,MAX_ZOOM=2.6;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export class BattleCamera{
  constructor(view){this.view=view;this.zoom=1;this.x=0;this.z=0;}
  apply(){
    const reach=1-1/this.zoom;this.x=clamp(this.x,-6*reach,6*reach)||0;this.z=clamp(this.z,-4*reach,4*reach)||0;
    const c=this.view.camera;c.zoom=this.zoom;const pose=this.view.portrait?[24,24,2.8]:[14,17,19];c.position.set(pose[0]+this.x,pose[1],pose[2]+this.z);c.lookAt(this.x,-.4,this.z);c.updateProjectionMatrix();c.updateMatrixWorld(true);
  }
  reset(){const changed=this.zoom!==1||this.x!==0||this.z!==0;this.zoom=1;this.x=this.z=0;this.apply();return changed;}
  setZoom(value,anchor){
    if(!Number.isFinite(value))return false;const next=clamp(value,MIN_ZOOM,MAX_ZOOM);if(Math.abs(next-this.zoom)<1e-6)return false;
    const before=anchor&&this.view.pointAt(anchor.x,anchor.y);this.zoom=next;this.apply();
    const after=before&&this.view.pointAt(anchor.x,anchor.y);if(after){this.x+=before.x-after.x;this.z+=before.z-after.z;this.apply();}return true;
  }
  pan(from,to){
    if(this.zoom===1)return false;const a=this.view.pointAt(from.x,from.y),b=this.view.pointAt(to.x,to.y);if(!a||!b)return false;
    const x=this.x,z=this.z;this.x+=a.x-b.x;this.z+=a.z-b.z;this.apply();return Math.abs(x-this.x)+Math.abs(z-this.z)>1e-6;
  }
  reveal(x,z){if(this.zoom===1)return;this.x=x;this.z=z;this.apply();}
}

// Resolve taps on release, so pinching/dragging can never place towers or cast.
export function bindBattleCamera({canvas,controls,view,allowed,activate,hover,engage,onChange=()=>{},onCommit=()=>{}}){
  const pointers=new Map(),abort=new AbortController(),signal=abort.signal;let suppress=false,changed=false,wheelTimer;
  const point=e=>({x:e.clientX,y:e.clientY}),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  const paint=()=>{controls.querySelector('output').textContent=Math.round(view.navigation.zoom*100)+'%';controls.querySelector('[data-camera="out"]').disabled=view.navigation.zoom<=MIN_ZOOM;controls.querySelector('[data-camera="in"]').disabled=view.navigation.zoom>=MAX_ZOOM;onChange();};
  const commit=()=>{if(changed)onCommit();changed=false;};
  function cancel(){const ids=[...pointers.keys()];pointers.clear();for(const id of ids)if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);suppress=false;changed=false;clearTimeout(wheelTimer);canvas.classList.remove('panning');hover(null);}
  canvas.addEventListener('pointerdown',e=>{
    if(!allowed()||![0,1,2].includes(e.button))return;e.preventDefault();if(!pointers.size){suppress=false;changed=false;engage();canvas.focus({preventScroll:true});}
    pointers.set(e.pointerId,{...point(e),start:point(e),drag:e.button!==0||e.shiftKey});canvas.setPointerCapture(e.pointerId);if(pointers.size>1){suppress=true;hover(null);}
  },{signal});
  canvas.addEventListener('pointermove',e=>{
    if(!allowed()){cancel();return;}const old=pointers.get(e.pointerId),now=point(e);if(!old){hover(now);return;}
    const before=[...pointers.values()];pointers.set(e.pointerId,{...old,...now});const after=[...pointers.values()];
    if(before.length>=2){const a=mid(before[0],before[1]),b=mid(after[0],after[1]),d=distance(before[0],before[1]);if(d>5){changed=view.navigation.setZoom(view.navigation.zoom*distance(after[0],after[1])/d,a)||changed;changed=view.navigation.pan(a,b)||changed;}suppress=true;}
    else if(old.drag||distance(old.start,now)>6||suppress){suppress=true;if(view.navigation.zoom>1)changed=view.navigation.pan(old,now)||changed;}
    if(suppress){hover(null);canvas.classList.add('panning');paint();}
  },{signal});
  canvas.addEventListener('pointerup',e=>{
    const p=pointers.get(e.pointerId);if(!p)return;const tap=!suppress&&!p.drag&&pointers.size===1&&distance(p.start,point(e))<=6;
    pointers.delete(e.pointerId);if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
    if(!pointers.size){canvas.classList.remove('panning');if(allowed()&&tap)activate(point(e));commit();suppress=false;}
  },{signal});
  canvas.addEventListener('pointercancel',cancel,{signal});canvas.addEventListener('lostpointercapture',e=>{if(pointers.has(e.pointerId))cancel();},{signal});
  canvas.addEventListener('pointerleave',()=>{if(!pointers.size)hover(null);},{signal});canvas.addEventListener('contextmenu',e=>e.preventDefault(),{signal});
  canvas.addEventListener('wheel',e=>{
    if(!allowed())return;e.preventDefault();const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1);
    changed=view.navigation.setZoom(view.navigation.zoom*Math.exp(-clamp(delta,-200,200)*.002),point(e))||changed;paint();clearTimeout(wheelTimer);wheelTimer=setTimeout(commit,220);
  },{signal,passive:false});
  function action(kind){if(!allowed())return;const n=view.navigation;changed=(kind==='reset'?n.reset():n.setZoom(n.zoom*(kind==='in'?1.25:1/1.25)))||changed;paint();commit();}
  controls.addEventListener('click',e=>{const b=e.target.closest('[data-camera]');if(b)action(b.dataset.camera);},{signal});
  canvas.addEventListener('keydown',e=>{if(!allowed()||!['+','=','-','_','Home'].includes(e.key))return;e.preventDefault();action(e.key==='Home'?'reset':['+','='].includes(e.key)?'in':'out');},{signal});
  window.addEventListener('blur',cancel,{signal});document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();},{signal});
  paint();return{cancel,refresh:paint,destroy(){cancel();abort.abort();}};
}
