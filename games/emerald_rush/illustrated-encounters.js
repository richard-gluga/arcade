import {effectSprite} from './combat-art.js';
// Atlas art follows simulation-owned positions; effects never create extra hitboxes.
const types={roller:[0,60,60],hare:[1,76,100],salamander:[0,112,70],beetle:[1,88,85],satellite:[0,112,86],bloom:[1,86,104]};
export function encounterSprite(r,index,x,y,width,height,{angle=0,flip=1,bottom=false,stretch=false,from=0}={}){
 const f=r.art.encountersFrames?.[index],image=r.art.encounters;if(!image||!f||f.w<=0)return false;
 const sourceHeight=f.h*(1-from),scale=Math.min(width/f.w,height/sourceHeight),w=stretch?width:f.w*scale,h=stretch?height:sourceHeight*scale,c=r.ctx;
 c.save();c.translate(x,y);c.rotate(angle);c.scale(flip,1);c.drawImage(image,f.x,f.y+f.h*from,f.w,sourceHeight,-w/2,bottom?-h:-h/2,w,h);c.restore();return true;
}
export function flame(r,x,y,length,height,t=0,vertical=false){
 if(r.art.effects){
  if(vertical)effectSprite(r,0,x,y,height*(.96+Math.sin(t*14)*.04),length*(.98+Math.sin(t*11)*.02),{bottom:true});
  else effectSprite(r,1,x+length/2,y,length,height);
  const c=r.ctx;c.save();c.globalAlpha=.15;for(let i=0;i<6;i++){const f=((t*.7+i*.16)%1+1)%1,offset=Math.sin(i*3+t)*height*.24;r.ellipse(vertical?x+offset:x+f*length,vertical?y-f*length:y+offset,1.2,1.8,'#fff4c7');}c.restore();return;
 }
 const c=r.ctx;c.save();c.translate(x,y);if(vertical)c.rotate(-Math.PI/2);
 for(let k=0;k<3;k++){
  const l=length*(1-k*.14),h=height*(1-k*.27),wave=Math.sin(t*16+k)*h*.12,g=c.createLinearGradient(0,0,l,0);
  g.addColorStop(0,k?'#fff4c7':'#ffb450');g.addColorStop(.35,k?'#ffe49a':'#f97635');g.addColorStop(1,k?'#ffcf6b00':'#e9443000');
  c.beginPath();c.moveTo(0,-h*.23);c.bezierCurveTo(l*.23,-h*.6,l*.54,-h*.43+wave,l,-h*.12);c.bezierCurveTo(l*.7,h*.12,l*.63,h*.43-wave,l*.35,h*.25);c.bezierCurveTo(l*.12,h*.52,l*.2,h*.2,0,h*.23);c.closePath();c.fillStyle=g;c.fill();
 }
 for(let i=0;i<7;i++){const f=((t*.9+i*.137)%1+1)%1,yy=Math.sin(i*7+t*3)*height*.28;r.ellipse(f*length,yy,1.4+f*2.6,1.2,'#ffe3aa88');}
 c.restore();
}
export function paintedEnemy(r,e){
 const spec=types[e.type];if(!spec||!r.art.encounters)return false;
 const c=r.ctx,t=r.reduced.matches?0:e.clock,[index,w,h]=spec;
 r.ellipse(0,24,Math.min(35,w*.3),5,'#10263c38');
 const roller=e.type==='roller';
 encounterSprite(r,index,0,roller?-2:e.type==='satellite'?-3:26,w,h,{bottom:!roller&&e.type!=='satellite',flip:['hare','salamander','beetle'].includes(e.type)?e.facing:1,angle:roller?(r.reduced.matches?0:(e.x-e.home)/30):Math.sin(t*3)*.025});
 if(e.type==='salamander'){
  c.save();c.scale(e.facing,1);if(e.state==='attack')flame(r,27,-2,126,45,t);else if(e.state==='warning')r.ellipse(38,-3,14,12,r.gradient(38,-3,16,[[0,'#fff4bdcc'],[1,'#ff8b3c00']]));c.restore();
 }
 if(e.type==='beetle'){r.ellipse(2,-2,8,8,r.gradient(2,-2,9,[[0,e.armored?'#ffc178':'#b4ffd7'],[1,'#6bffd800']]));}
 if(e.type==='bloom'&&e.state==='warning')r.ellipse(0,-24,18,18,r.gradient(0,-24,19,[[0,'#fff1b6b0'],[1,'#ffc1ec00']]));
 return true;
}
export function paintedObstacle(r,o){
 const c=r.ctx,l=r.level,x=o.x,y=l.objectY(o),active=o.state==='active',warning=o.state==='warning',t=r.reduced.matches?0:o.clock;
 if(!r.art.encounters)return false;
 if(o.behavior==='boulder'){
  const xx=x+110,yy=l.objectY(o,xx);encounterSprite(r,3,xx,yy+3,122,100,{bottom:true});
  if(active){r.ellipse(o.hitX,o.hitY+28,28,5,'#15334c44');encounterSprite(r,2,o.hitX,o.hitY,64,64,{angle:t*5});}
  if(warning)for(let i=0;i<7;i++){const yy2=yy-80-((t*32+i*11)%30);r.ellipse(xx-37+i*12,yy2,2+i%2,2,'#efffffbb');}return true;
 }
 if(o.behavior==='press'){
  encounterSprite(r,3,x,y+4,194,300,{bottom:true,stretch:true});
  const top=y-263,length=Math.max(1,o.hitY-27-top),steel=c.createLinearGradient(x-12,0,x+12,0);steel.addColorStop(0,'#202331');steel.addColorStop(.23,'#796958');steel.addColorStop(.42,'#d6cbb9');steel.addColorStop(.58,'#7c838a');steel.addColorStop(1,'#252b37');c.fillStyle=steel;c.fillRect(x-12,top,24,length);r.line([[x-5,top+6],[x-5,top+length]],'#f6e8cb88',1);for(let yy=top+12;yy<top+length;yy+=28)r.line([[x-11,yy],[x+11,yy]],'#a37e55',3);
  encounterSprite(r,2,x,o.hitY,100,65,{from:.4,stretch:true});r.ellipse(x,y-276,8,8,r.gradient(x,y-276,9,[[0,warning?'#fff0ab':active?'#ff8060':'#9bf0bf'],[1,'#faca7c00']]));
  if(active&&o.hitY>y-38)for(let i=0;i<8;i++){const xx=x+(i-3.5)*17;r.ellipse(xx,y-5-Math.abs(Math.sin(t*9+i))*13,2.2,1.5,'#ffcf9288');}return true;
 }
 if(o.type==='laser'){
  encounterSprite(r,2,x,y+6,106,34,{bottom:true});encounterSprite(r,2,x,y-o.h-5,106,34,{angle:Math.PI,bottom:true});
  const g=c.createLinearGradient(x-o.w/2,0,x+o.w/2,0);g.addColorStop(0,'#f184df00');g.addColorStop(.32,'#f79de6a8');g.addColorStop(.5,'#fff1fa');g.addColorStop(.68,'#f79de6a8');g.addColorStop(1,'#f184df00');
  if(active){c.fillStyle=g;c.fillRect(x-o.w/2,y-o.h,o.w,o.h);r.line([[x,y-12],[x,y-o.h+6]],'#fff4ff',3);for(let i=0;i<7;i++){const yy=y-10-((t*85+i*17)%(o.h-20));r.line([[x-19,yy+4],[x-7,yy],[x+15,yy-5]],'#ffe3f699',1);}}
  else{c.save();c.setLineDash([5,9]);r.line([[x,y-16],[x,y-o.h+7]],warning?'#ffc2ef':'#b7b9df55',warning?3:1.5);c.restore();}
  for(const yy of [y-15,y-o.h+8])r.ellipse(x,yy,18,6,r.gradient(x,yy,20,[[0,active?'#fff0fddd':warning?'#ffb0e7bb':'#a3f4d433'],[1,'#d9a6ff00']]));return true;
 }
 if(o.behavior==='gravity'){
  const glow=c.createRadialGradient(x,y-150,12,x,y-150,170);glow.addColorStop(0,'#a2ffe512');glow.addColorStop(.7,'#a2ffe509');glow.addColorStop(1,'#a2ffe500');r.ellipse(x,y-150,o.w*.5,o.h*.5,glow);
  c.save();c.strokeStyle='#b1e6df55';c.lineWidth=1.2;for(let i=0;i<6;i++){const yy=y-25-((t*32+i*49)%(o.h-35)),rad=56+Math.sin((y-yy)/o.h*Math.PI)*42;c.beginPath();c.ellipse(x,yy,rad,rad*.12,0,0,Math.PI*2);c.stroke();}
  for(let i=0;i<12;i++){const yy=y-20-((t*30+i*27)%(o.h-25)),xx=x+Math.sin(i*2+t)*o.w*.42;r.star(xx,yy,i%3===0?3:1.5,'#c0ffeaaa',i);}
  c.restore();encounterSprite(r,3,x,y+5,114,57,{bottom:true});return true;
 }
 return false;
}
