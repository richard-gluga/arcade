import {shortcutSurface,rampHeight} from './shortcuts.js';
import {clamp,road} from './world.js';

export const HANDLING={
 bicycle:{acceleration:150,grip:7,coast:1.15,slide:.85,label:'Light & nimble',note:'Quick pedals, short coasts, little tyre scrubs.'},
 roadbike:{acceleration:185,grip:6.5,coast:.85,slide:.7,label:'Quick & flowing',note:'Brisk acceleration and a longer freewheel.'},
 hatchback:{acceleration:160,grip:3.8,coast:.42,slide:.38,label:'Playful & loose',note:'Flick into a corner, hold the brake, catch the slide.'},
 van:{acceleration:112,grip:3.1,coast:.36,slide:.5,label:'Smooth & weighty',note:'Carry your speed. Brake before the tighter turns.'},
 truck:{acceleration:78,grip:2.5,coast:.3,slide:.65,label:'Heavy & deliberate',note:'Long coasts and broad turns. Give your cargo room.'},
 plane:{acceleration:125,grip:1.6,coast:.2,slide:1.6,label:'Sweeping & graceful',note:'Build airspeed and carve broad arcs across the bay.'},
};
// Only presentation lives here. Physics reads the saved speed and travel angle,
// so a cloned/cloud-restored career follows exactly the same next trajectory.
const feedback=new WeakMap();
const angleDelta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export const driving=s=>feedback.get(s.position)||{bodyAngle:s.position.angle,slip:0,drifting:false,boosting:false,braking:false,throttle:0,speed:s.position.speed,road:road(s.position)};
export function integrateDriving(s,cfg,v,dt,input){
 const p=s.position,h=HANDLING[cfg.id],heavy=!!s.job?.loaded&&s.extras?.cargo.kind==='heavy',part=s.extras?.part;
 let x=clamp(Number.isFinite(input.x)?input.x:0,-1,1),y=clamp(Number.isFinite(input.y)?input.y:0,-1,1),length=Math.hypot(x,y);
 const throttle=length>.08?Math.min(1,length):0;if(length){x/=length;y/=length;}
 const moving=throttle>0,boosting=!!input.boost&&moving&&!input.brake&&s.stamina>1;
 s.stamina=clamp(s.stamina+(boosting?(part==='turbo'?-20.8:-26):15)*dt,0,100);
 const surface=shortcutSurface(p,cfg.id),paved=s.airborne||road(p)||surface>0,empty=cfg.fuel&&v.fuel<=0;
 const max=cfg.speed*(heavy?.9:1)*(surface||1)*(1+v.upgrades[0]*.1)*(paved?1:.62)*(.55+v.condition*.0045)*(boosting?1.35:1)*(empty?(s.airborne?.45:.22):1)*(cfg.id==='plane'&&!s.airborne?.22:1);
 const wanted=moving?Math.atan2(y,x):p.angle,turn=Math.abs(angleDelta(wanted,p.angle));
 const handbrake=!!input.brake&&!s.airborne,momentum=p.speed;
 const sliding=handbrake&&moving&&momentum>48&&turn>.18;
 let vx=Math.cos(p.angle)*p.speed,vy=Math.sin(p.angle)*p.speed;
 if(moving){
  const forward=vx*x+vy*y,sideX=vx-x*forward,sideY=vy-y*forward;
  const traction=(sliding?h.slide:h.grip*(part==='grip'?1.18:1))*(paved?1:.55);
  const lateral=Math.exp(-traction*dt),target=max*throttle*(handbrake?.2:1);
  const acceleration=h.acceleration*(heavy?.72:1)*(part==='restored'?1.12:1)*(1+v.upgrades[0]*.1)*(boosting?1.15:1)*(empty?.3:1);
  const longitudinal=forward+clamp(target-forward,-acceleration*2*dt,acceleration*dt);
  vx=x*longitudinal+sideX*lateral;vy=y*longitudinal+sideY*lateral;
  if(handbrake){const scrub=Math.exp(-(sliding?1.25:7)*(heavy?.65:1)*dt);vx*=scrub;vy*=scrub;}
 }else{const drag=Math.exp(-(handbrake?12*(heavy?.65:1):h.coast)*dt);vx*=drag;vy*=drag;}
 let speed=Math.hypot(vx,vy);
 // Surface/condition changes slow a moving vehicle smoothly instead of snapping.
 if(speed>max){const capped=Math.max(max,speed-h.acceleration*dt);vx*=capped/speed;vy*=capped/speed;speed=capped;}
 if(speed<.4){vx=0;vy=0;speed=0;}
 p.speed=Math.min(600,speed);if(speed)p.angle=Math.atan2(vy,vx);
 const old=feedback.get(p),bodyTarget=moving?wanted:p.angle;
 const bodyAngle=(old?.bodyAngle??p.angle)+angleDelta(bodyTarget,old?.bodyAngle??p.angle)*(1-Math.exp(-dt*(s.airborne?3:11)));
 const slip=Math.abs(Math.sin(angleDelta(bodyAngle,p.angle)))*speed;
 feedback.set(p,{bodyAngle,slip,drifting:!s.airborne&&speed>42&&slip>19,boosting,braking:handbrake,throttle,speed,road:paved,jump:rampHeight(p,cfg.id)});
 return {mx:vx*dt,my:vy*dt};
}
