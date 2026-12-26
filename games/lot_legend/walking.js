// Presentation only: distance, not the destination, drives the walk cycle.
// Keyboard and joystick movement deliberately set the destination to the feet.
export function walkingPose(previous,actor,reduced=false){
 const dx=previous?actor.x-previous.x:0,dy=previous?actor.y-previous.y:0,distance=Math.hypot(dx,dy);
 const moving=distance>.015&&distance<65,phase=(previous?.phase||0)+(moving?distance*.22:0);
 return {x:actor.x,y:actor.y,phase,moving,facing:moving&&Math.abs(dx)>.1?Math.sign(dx):previous?.facing||1,step:moving?Math.sin(phase)*(reduced?3:5.5):0,bob:moving&&!reduced?Math.abs(Math.sin(phase))*1.1:0};
}
