const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t);
// The cinematic is an offset from the player's camera, never a replacement for it.
export function captureFrame(animation,{reduced=false}={}){
 if(!animation?.defender||animation.fast||reduced)return null;
 const t=clamp(animation.age/animation.duration,0,1),blend=ease(clamp(t/.28,0,1))*(1-ease(clamp((t-.78)/.22,0,1)));
 const attacker=animation.attacker.root.position,defender=animation.impactPosition;
 return{blend,x:(attacker.x+defender.x)/2,y:.85,z:(attacker.z+defender.z)/2,distance:Math.max(7.2,Math.hypot(attacker.x-defender.x,attacker.z-defender.z)*1.35+5.6),elevation:.66};
}
