const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

// A readable command-core view, independent of ship size and combat geometry.
// Long wings remain reachable by pan or Overview instead of shrinking every gun.
export function combatView(width,height){
 const scale=Math.min((width-24)/460,clamp((height-60)/540,.65,1.4));
 const coreY=height*(height<300?.55:width>720?.66:.7);
 return {x:360,y:656-(coreY-(height-20)/2)/scale,scale};
}

// Group offscreen contacts into a bounded set of edge markers. Projection uses
// the actual rendered transform, so manual gestures and launch easing agree.
export function offscreenContacts(enemies,{scale,ox,oy},width,height){
 const groups=new Map(),cx=width/2,cy=height/2;
 const insetX=Math.min(24,width*.1),top=height<300?Math.min(48,height*.25):78,bottom=height-(width>720&&height>300?126:24);
 for(const e of enemies){
  if(e.hp<=0||e.cloaked)continue;
  const x=ox+e.x*scale,y=oy+e.y*scale,r=(e.radius||20)*scale;
  if(x+r>=0&&x-r<=width&&y+r>=0&&y-r<=height)continue;
  const dx=x-cx,dy=y-cy;
  const tx=dx===0?Infinity:((dx>0?width-insetX:insetX)-cx)/dx;
  const ty=dy===0?Infinity:((dy>0?bottom:top)-cy)/dy;
  const side=tx<ty?(dx>0?'right':'left'):(dy>0?'bottom':'top'),t=Math.min(tx,ty);
  const horizontal=side==='top'||side==='bottom',span=horizontal?width:height;
  const fraction=clamp((horizontal?cx+dx*t:cy+dy*t)/span,0,.999);
  const buckets=horizontal?Math.max(1,Math.min(7,Math.floor(width/80))):Math.max(1,Math.min(5,Math.floor((bottom-top)/40)));
  const bucket=Math.floor(fraction*buckets),key=side+bucket;
  let group=groups.get(key);
  if(!group){
   const along=(bucket+.5)/buckets*span;
   group={side,x:horizontal?clamp(along,32,width-32):side==='left'?insetX:width-insetX,y:horizontal?(side==='top'?top:bottom):clamp(along,top,bottom),count:0,boss:false};
   groups.set(key,group);
  }
  group.count++;group.boss||=!!e.boss;
 }
 return [...groups.values()];
}

export function drawContacts(ctx,contacts){
 ctx.save();ctx.font='bold 11px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 for(const contact of contacts){
  const {x,y,side,count,boss}=contact,color=boss?'#ffd79a':'#ffb09a';
  ctx.fillStyle='#091523eb';ctx.strokeStyle=color;ctx.lineWidth=1;
  ctx.beginPath();ctx.roundRect(x-17,y-10,34,20,5);ctx.fill();ctx.stroke();
  ctx.fillStyle=color;ctx.fillText(String(count),x,y+1);
  ctx.save();ctx.translate(x,y);ctx.rotate(({top:0,right:Math.PI/2,bottom:Math.PI,left:-Math.PI/2})[side]);
  ctx.beginPath();ctx.moveTo(0,-17);ctx.lineTo(4,-12);ctx.lineTo(-4,-12);ctx.closePath();ctx.fill();ctx.restore();
 }
 ctx.restore();
}
