// A battle action has one contact point. Gameplay and sound use this same clock.
// The clock is advanced by active game frames, never wall-clock timers.
import { clamp } from './core.js';

export const smooth = t => { t=clamp(t,0,1);return t*t*(3-2*t); };
export const easeOut = t => 1-(1-clamp(t,0,1))**3;
export const interval = (time,start,end) => clamp((time-start)/(end-start),0,1);

export function createAction({action,sourceSide='hero',source=0,target=0,kind='',reduced=false}) {
  const ranged=sourceSide==='enemy'&&!['warden','conductor','dredger','glasshart','memorial_keeper','adjudicator'].includes(kind)&&action==='attack';
  const timing={restore:[.75,1.28],interrupt:[.38,.92],anchor:[.38,.86],ward:[.68,1.22],duet:[.88,1.5],stagger:[.22,.60],attack:[.48,1.12],spark:[.72,1.23],fire:[.86,1.42],heal:[.66,1.17],potion:[.53,1.03],ether:[.60,1.08],guard:[.26,.66],burst:[1.03,1.92],overload:[.94,1.78],charge:[.60,1.15],flee:[.35,.75]}[action]||[.48,1.12];
  const [impact,duration]=ranged?[.60,1.08]:timing,factor=reduced?.6:1;
  return {action,sourceSide,source,target,kind,ranged,reduced,impact:impact*factor,duration:duration*factor,elapsed:0,contact:false};
}

export function advanceAction(clip,dt) {
  clip.elapsed=Math.min(clip.duration,clip.elapsed+Math.max(0,dt));
  const impact=!clip.contact&&clip.elapsed>=clip.impact;
  if(impact)clip.contact=true;
  return {impact,done:clip.elapsed>=clip.duration};
}

export function actionPose(clip) {
  const t=clip.elapsed/clip.impact,after=interval(clip.elapsed,clip.impact,clip.duration);
  const melee=['attack','interrupt'].includes(clip.action)&&!clip.ranged;
  const drive=smooth(interval(t,.34,.94))*(1-smooth(interval(after,.25,1)));
  const cast=['spark','fire','heal','potion','ether','burst','overload','charge','restore','anchor','ward','duet'].includes(clip.action);
  const frame=t<.42?0:t<.80?1:after<.28?2:3;
  return {frame,cast,drive:clip.reduced?0:drive,lean:clip.reduced?0:melee?-.075*Math.sin(Math.min(t,1)*Math.PI)+.10*drive:Math.sin(Math.min(t,1)*Math.PI)*-.025,
    lift:clip.reduced?0:melee?Math.sin(drive*Math.PI)*.08:cast?Math.sin(Math.min(t,1)*Math.PI)*.012:0,
    charge:clip.elapsed<clip.impact?Math.sin(Math.min(t,1)*Math.PI*.8):Math.max(0,1-after*4),after,t};
}

// Distance-driven gait: standing still cannot cycle the feet, and sprinting
// advances the same walk cycle faster rather than making the character slide.
export function advanceGait(gait,x,y,moving,dt) {
  gait??={x,y,distance:0,blend:0};
  const traveled=Math.hypot(x-gait.x,y-gait.y);
  if(dt>0&&moving&&traveled<80)gait.distance+=traveled;
  if(dt>0)gait.blend+=(Number(moving)-gait.blend)*(1-Math.exp(-dt*14));
  gait.x=x;gait.y=y;
  return gait;
}
