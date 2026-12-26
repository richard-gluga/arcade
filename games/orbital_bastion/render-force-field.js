const TAU=Math.PI*2;
const cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
// Cache a small enclosing polygon, not a texture as large as the whole ship.
export function fieldOutline(modules){
 const points=modules.flatMap(m=>[-45,45].flatMap(x=>[-45,45].map(y=>({x:m.x*54+x,y:m.y*54+y})))).sort((a,b)=>a.x-b.x||a.y-b.y);
 const half=items=>{const h=[];for(const p of items){while(h.length>1&&cross(h.at(-2),h.at(-1),p)<=0)h.pop();h.push(p);}h.pop();return h;};
 return [...half(points),...half([...points].reverse())];
}
function trace(c,points){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();}
function local(p,angle){const x=p.x-360,y=p.y-656;return {x:x*Math.cos(angle)+y*Math.sin(angle),y:-x*Math.sin(angle)+y*Math.cos(angle)};}
function edgePoint(points,p){
 let best=null,distance=Infinity;
 for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy))),q={x:a.x+dx*t,y:a.y+dy*t},d=(q.x-p.x)**2+(q.y-p.y)**2;if(d<distance){distance=d;best=q;}}
 return best;
}
function fracture(c,p){
 c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(p.y,p.x));c.beginPath();
 c.moveTo(6,-27);c.lineTo(-5,-16);c.lineTo(3,-5);c.lineTo(-12,6);c.lineTo(-5,19);c.lineTo(-20,34);
 c.moveTo(-12,6);c.lineTo(-26,1);c.lineTo(-39,12);c.moveTo(-5,-16);c.lineTo(-22,-28);c.lineTo(-31,-23);c.stroke();c.restore();
}
export class ForceFieldVisual {
 draw(renderer,battle){
  const f=battle.forceField;if(!f)return;const c=renderer.ctx,motion=renderer.graphics.motion,a=battle.rotation.angle;
  if(this.battle!==battle){this.battle=battle;this.points=fieldOutline(battle.run.modules);}
  const points=this.points,online=f.charges>0,damaged=f.charges===1,breaking=!online&&f.transition==='break'&&f.flash>0&&motion;
  c.save();c.translate(360,656);c.rotate(a);c.lineJoin='round';
  const color=damaged?'#ffd18a':'#7cefff',width=1/Math.max(.4,renderer.scale);
  if(online||breaking){
   c.save();trace(c,points);c.clip();c.fillStyle=damaged?'#f5ba5b0c':'#4bdcff10';c.fill();
   const view=renderer.worldView(),corners=[{x:view.left,y:view.top},{x:view.right,y:view.top},{x:view.left,y:view.bottom},{x:view.right,y:view.bottom}].map(p=>local(p,a));
   const left=Math.min(...corners.map(p=>p.x)),right=Math.max(...corners.map(p=>p.x)),top=Math.min(...corners.map(p=>p.y)),bottom=Math.max(...corners.map(p=>p.y));
   const step=Math.max(30,18/renderer.scale,Math.sqrt((right-left)*(bottom-top)/450));
   c.strokeStyle=damaged?'#ffcf8755':'#90efff40';c.lineWidth=.6*width;c.globalAlpha=breaking?f.flash:.65;c.beginPath();
   for(let row=Math.floor(top/(step*.87));row<=Math.ceil(bottom/(step*.87));row++)for(let col=Math.floor(left/step);col<=Math.ceil(right/step);col++){
    const x=col*step+(row%2)*step*.5,y=row*step*.87,r=step*.52;
    for(let i=0;i<=6;i++){const angle=i*TAU/6,px=x+Math.cos(angle)*r,py=y+Math.sin(angle)*r;i?c.lineTo(px,py):c.moveTo(px,py);}
   }c.stroke();c.restore();
   c.globalAlpha=breaking?f.flash:.95;trace(c,points);c.strokeStyle=color+'24';c.lineWidth=12*width;c.stroke();
   c.strokeStyle=color;c.lineWidth=2*width;if(damaged)c.setLineDash([22,4,9,3]);c.stroke();c.setLineDash([]);
   if(f.charges===2){c.save();c.scale(.965,.965);trace(c,points);c.strokeStyle='#dcffff66';c.lineWidth=width;c.stroke();c.restore();}
   if(f.crack){const p=edgePoint(points,local(f.crack,f.crack.angle));c.strokeStyle='#ffddae';c.lineWidth=1.6*width;fracture(c,p);}
   if(f.impact&&f.flash>0&&motion){
    const p=edgePoint(points,local(f.impact,f.impact.angle)),r=12+(1-f.flash)*50;
    c.globalAlpha=f.flash;c.strokeStyle=breaking?'#ffd7ab':'#d8ffff';c.lineWidth=2*width;c.beginPath();c.arc(p.x,p.y,r,0,TAU);c.stroke();
    if(breaking){fracture(c,p);for(let i=0;i<9;i++){const angle=i*TAU/9,d=15+(1-f.flash)*65,x=p.x+Math.cos(angle)*d,y=p.y+Math.sin(angle)*d;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(angle+.5)*12,y+Math.sin(angle+.5)*12);c.stroke();}}
   }
   if(f.transition==='restore'&&f.flash>0&&motion){c.globalAlpha=f.flash*.65;c.strokeStyle='#e4ffff';c.lineWidth=(2+f.flash*5)*width;trace(c,points);c.stroke();}
  }else{
   c.strokeStyle='#89a7b030';c.lineWidth=width;c.setLineDash([4,20]);trace(c,points);c.stroke();
  }
  c.restore();
 }
}
