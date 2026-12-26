export class Input {
  constructor(onAction){this.keys=new Set();this.touch=new Set();this.onAction=onAction;this.gamepadJump=false;this.gamepadPause=false;this.gamepadInteract=false;this.padBlocked=false;this.pointers=new Map();
    window.addEventListener('keydown',e=>{if(e.target instanceof Element&&(e.target.closest('input,select,textarea,dialog,[contenteditable]')||e.target.closest('button,a')&&['Space','Enter'].includes(e.code)))return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Escape'].includes(e.code))e.preventDefault();if(!e.repeat&&['Escape','KeyP','KeyM','KeyF','Enter','KeyR','KeyE'].includes(e.code))onAction(e.code);this.keys.add(e.code);});
    window.addEventListener('keyup',e=>this.keys.delete(e.code));window.addEventListener('blur',()=>this.clear());
    for(const button of document.querySelectorAll('[data-control]')){button.addEventListener('pointerdown',e=>{e.preventDefault();button.setPointerCapture(e.pointerId);this.pointers.set(e.pointerId,button.dataset.control);this.touch.add(button.dataset.control);button.classList.add('held');});const release=e=>{this.pointers.delete(e.pointerId);this.touch=new Set(this.pointers.values());button.classList.toggle('held',this.touch.has(button.dataset.control));};button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',release);}
  }
  read(){const has=(...keys)=>keys.some(k=>this.keys.has(k));let axis=Number(has('KeyD','ArrowRight')||this.touch.has('right'))-Number(has('KeyA','ArrowLeft')||this.touch.has('left')),jump=has('Space','KeyW','ArrowUp')||this.touch.has('jump'),roll=has('ArrowDown','KeyS','ShiftLeft','ShiftRight')||this.touch.has('roll');
    const pad=Array.from(navigator.getGamepads?.()||[]).find(Boolean);if(pad){
      const x=pad.axes[0]||0,padJump=!!pad.buttons[0]?.pressed,padRoll=!!pad.buttons[1]?.pressed||!!pad.buttons[13]?.pressed,pause=!!pad.buttons[9]?.pressed,interact=!!pad.buttons[2]?.pressed;
      if(this.padBlocked&&Math.abs(x)<=.18&&!padJump&&!padRoll&&!pad.buttons[14]?.pressed&&!pad.buttons[15]?.pressed&&!interact)this.padBlocked=false;
      if(pause&&!this.gamepadPause)this.onAction('Escape');this.gamepadPause=pause;
      if(interact&&!this.gamepadInteract)this.onAction('GamepadInteract');this.gamepadInteract=interact;
      if(padJump&&!this.gamepadJump)this.onAction('GamepadStart');this.gamepadJump=padJump;
      if(!this.padBlocked){if(Math.abs(x)>.18)axis=x;if(pad.buttons[14]?.pressed)axis=-1;if(pad.buttons[15]?.pressed)axis=1;jump||=padJump;roll||=padRoll;}
    }else this.padBlocked=false;return{axis,jump,roll};}
  clear(){this.keys.clear();this.touch.clear();this.pointers.clear();this.padBlocked=true;document.querySelectorAll('[data-control]').forEach(b=>b.classList.remove('held'));}
}
