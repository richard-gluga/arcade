// Cosmetic randomness is derived from time slots, never from combat RNG.
// Only the last three slots can be visible; pauses cannot build an event queue.
const TAU=Math.PI*2;
const hash=n=>{n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;};
const clamp=n=>Math.max(0,Math.min(1,n));
let sprites;
function glow(color){
 const canvas=Object.assign(document.createElement('canvas'),{width:64,height:64}),c=canvas.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);
 g.addColorStop(0,color+'ff');g.addColorStop(.18,color+'b0');g.addColorStop(.5,color+'35');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,64,64);return canvas;
}
export function surfaceStrikes(time,compact=false){
 const t=Math.max(0,time)+12,interval=compact?4.9:3.4,slot=Math.floor(t/interval),events=[];
 for(let id=slot-2;id<=slot;id++){
  const age=t-id*interval-hash(id*31+17)*.9;if(age<0||age>6.4)continue;
  events.push({id,age,kind:hash(id*41+73)<.5?'bomb':'laser',x:.08+hash(id*53+19)*.84,depth:.19+hash(id*67+23)*.64,size:.75+hash(id*79+29)*.5,side:hash(id*83+37)<.5?-1:1});
 }
 return events;
}
export class SurfaceWar {
 constructor(graphics){this.graphics=graphics;this.visible=0;}
 draw(c,time,{width,height,horizon,scale,drift=0}){
  sprites||={fire:glow('#ffac62'),laser:glow('#a0dce6'),smoke:glow('#17212e')};
  const events=surfaceStrikes(time,this.graphics.compact);this.visible=events.length;
  const size=Math.max(.85,Math.min(1.3,scale));
  c.save();
  for(const e of events){
   const x=e.x*width+drift,limb=horizon(x),depth=height-limb;if(depth<24)continue;
   const y=limb+depth*e.depth,s=size*e.size,age=e.age,impact=age-.52;
   // Brief approach traces stay close to the ground, below the planet mask.
   if(age<.65){
    const arrival=clamp(age/.52),fade=Math.sin(clamp(age/.65)*Math.PI),dx=(e.kind==='laser'?58:18)*s*e.side,dy=(e.kind==='laser'?10:30)*s;
    c.globalCompositeOperation='screen';c.globalAlpha=fade*.36;c.strokeStyle=e.kind==='laser'?'#b3e5eb':'#f7c492';c.lineWidth=e.kind==='laser'?.8:.65;c.lineCap='round';
    const tail=e.kind==='laser'?0:Math.max(0,arrival-.38);
    c.beginPath();c.moveTo(x+dx*(1-arrival),y-dy*(1-arrival));c.lineTo(x+dx*(1-tail),y-dy*(1-tail));c.stroke();
    if(e.kind==='laser'){c.globalAlpha=fade*.24;c.drawImage(sprites.laser,x+dx-5*s,y-dy-2*s,10*s,4*s);}
   }
   if(impact<0)continue;
   const flash=Math.exp(-impact*2.2)*clamp(impact/.14),ember=Math.pow(clamp(1-impact/5.8),2),radius=(e.kind==='bomb'?18:12)*s;
   c.globalCompositeOperation='screen';c.globalAlpha=flash*.46+ember*.12;
   c.drawImage(sprites.fire,x-radius,y-radius*.52,radius*2,radius*1.04);
   c.globalAlpha=flash*.4;c.fillStyle='#fff0c8';c.beginPath();c.ellipse(x,y,(1.5+flash)*s,.9*s,0,0,TAU);c.fill();
   // A low, flattened pressure ring conveys the distant surface perspective.
   if(impact<2.1){const r=(3+impact*12)*s;c.globalAlpha=Math.sin(impact/2.1*Math.PI)*.15;c.strokeStyle='#e5b181';c.lineWidth=.65;c.beginPath();c.ellipse(x,y,r,r*.32,0,0,TAU);c.stroke();}
   c.globalAlpha=ember*.35;c.fillStyle='#ef9b60';for(let i=0;i<3;i++){const dx=(hash(e.id*97+i*11)-.5)*9*s,dy=(hash(e.id*101+i*13)-.5)*3*s;c.fillRect(x+dx,y+dy,1.2*s,.7*s);}
   // A single faint plume, with no persistent particles or expanding cache.
   if(!this.graphics.compact){const smoke=Math.sin(clamp(impact/5.8)*Math.PI)*.14,r=(4+impact*1.5)*s;c.globalCompositeOperation='source-over';c.globalAlpha=smoke;c.drawImage(sprites.smoke,x-r+impact*s,y-r-impact*1.6*s,r*2,r*1.5);}
  }
  c.restore();
 }
}
