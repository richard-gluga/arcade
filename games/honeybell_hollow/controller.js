// Standard-mapped controllers only. Edges, dead zones and release gates keep
// a held menu button from becoming an action when the meadow resumes.
export function flightAxes(x=0,z=0){
  if(!Number.isFinite(x)||!Number.isFinite(z))return {x:0,z:0};
  const length=Math.hypot(x,z),strength=Math.min(1,Math.max(0,(length-.2)/.8));
  return strength?{x:x/length*strength,z:z/length*strength}:{x:0,z:0};
}
const commands={0:'confirm',1:'back',2:'ability',3:'journal',4:'atlas',5:'skills',8:'home',9:'pause',10:'hide',11:'snack'};
export class Controller {
  constructor(){this.index=null;this.previous=[];this.gated=true;this.direction='';this.repeat=0;this.pad=null;}
  suspend(){this.gated=true;}
  sample(pads,dt=.016){
    const pad=Array.from(pads||[]).find(p=>p?.connected&&p.mapping==='standard');
    const disconnected=this.index!==null&&(!pad||pad.index!==this.index);
    if(!pad){this.index=null;this.pad=null;this.previous=[];this.gated=true;return {x:0,z:0,dash:false,events:[],connected:false,disconnected};}
    if(pad.index!==this.index){this.gated=true;this.previous=[];this.direction='';}
    this.index=pad.index;this.pad=pad;
    const pressed=Array.from(pad.buttons,b=>b.pressed||b.value>.5),axes=flightAxes(pad.axes[0],pad.axes[1]);
    const direction=pressed[12]||axes.z<-.5?'up':pressed[13]||axes.z>.5?'down':pressed[14]||axes.x<-.5?'left':pressed[15]||axes.x>.5?'right':'';
    if(!pressed.some(Boolean)&&!axes.x&&!axes.z)this.gated=false;
    const events=[];
    if(!this.gated){
      for(const [i,command] of Object.entries(commands))if(pressed[i]&&!this.previous[i])events.push(command);
      if(direction!==this.direction){this.repeat=.4;if(direction)events.push(direction);}
      else if(direction){this.repeat-=dt;if(this.repeat<=0){events.push(direction);this.repeat=.18;}}
    }
    this.previous=pressed;this.direction=direction;
    return {x:this.gated?0:axes.x,z:this.gated?0:axes.z,dash:!this.gated&&(pressed[6]||pressed[7]),events,connected:true,disconnected};
  }
  rumble(kind){
    const actuator=this.pad?.vibrationActuator;
    try{const result=actuator?.playEffect('dual-rumble',{duration:kind==='hurt'?100:55,startDelay:0,weakMagnitude:kind==='hurt'?.2:.12,strongMagnitude:kind==='hurt'?.15:0});result?.catch(()=>{});}catch{}
  }
  stopRumble(){try{this.pad?.vibrationActuator?.reset()?.catch(()=>{});}catch{}}
}

// Use the same visible controls for keyboard, touch and controller navigation.
export function navigateMenu(root,direction){
  const controls=[...root.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),summary,[tabindex="0"]')].filter(el=>el.getClientRects().length&&!el.closest('[hidden]'));
  if(!controls.length)return;
  const focused=document.activeElement,index=controls.indexOf(focused);
  if(focused?.matches('input[type=range],select')&&['left','right'].includes(direction)){
    const delta=direction==='right'?1:-1;
    if(focused.tagName==='SELECT'){focused.selectedIndex=Math.max(0,Math.min(focused.options.length-1,focused.selectedIndex+delta));focused.dispatchEvent(new Event('change',{bubbles:true}));}
    else{focused.value=Number(focused.value)+delta*5;focused.dispatchEvent(new Event('input',{bubbles:true}));}
    return;
  }
  const step=['up','left'].includes(direction)?-1:1,target=controls[(index<0?0:(index+step+controls.length)%controls.length)];
  target.focus({preventScroll:true});target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
}
