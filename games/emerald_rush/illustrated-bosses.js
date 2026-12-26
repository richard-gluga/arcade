import {encounterSprite,flame} from './illustrated-encounters.js';
import {effectSprite} from './combat-art.js';

// Reactor anchors are measured in each cropped pose. Keep the visible target inside
// the original 68×56 collision region; decorative wings/horns never extend damage.
export const BOSS_ART={
 'tidebreaker':{cores:[[.50,.53],[.55,.56],[.493,.514]],width:300},
 'prism-warden':{cores:[[.50,.59],[.51,.69],[.492,.54]],width:290},
 'sunsteel-roc':{cores:[[.55,.53],[.62,.65],[.568,.475]],width:310},
 'frosthorn':{cores:[[.53,.64],[.56,.61],[.533,.606]],width:300},
 'furnace-hydra':{cores:[[.48,.74],[.49,.74],[.499,.674]],width:325},
 'orbit-lotus':{cores:[[.50,.52],[.50,.52],[.498,.537]],width:300},
};
export function bossPose(b){return b.phase==='defeated'?3:b.phase==='recovery'||b.phase==='hurt'?2:b.phase==='attack'||b.phase==='warning'&&b.timer/b.duration>.42?1:0;}
export function bossArtPlacement(art,b){
 const pose=bossPose(b),f=art.bossFrames?.[pose],spec=BOSS_ART[b.id];if(!art.boss||!f||f.w<=0)return null;
 if(pose===3){const scale=Math.min(290/f.w,155/f.h);return {pose,frame:f,x:-f.w*scale/2,y:b.floor-b.y-f.h*scale+3,w:f.w*scale,h:f.h*scale,coreY:null};}
 const [cx,cy]=spec.cores[pose],scale=Math.min(spec.width/f.w,88/(f.h*(1-cy)));
 return {pose,frame:f,x:-f.w*cx*scale,y:-f.h*cy*scale-28,w:f.w*scale,h:f.h*scale,coreY:-28};
}
function halo(r,b,placement){
 const c=r.ctx,t=r.reduced.matches?0:r.time,open=b.phase==='recovery',radius=Math.max(92,placement.w*.49),y=-65;
 r.ellipse(0,y,radius,radius,r.gradient(0,y,radius,[[0,b.color+'22'],[.55,b.color+'0f'],[1,b.color+'00']]));
 if(b.id==='orbit-lotus'||b.id==='prism-warden'){
  c.save();c.translate(0,y);c.rotate(t*(b.id==='orbit-lotus'?.12:-.1));c.strokeStyle=b.id==='orbit-lotus'?'#f4d29855':'#9bcaff55';c.lineWidth=1.2;
  for(const rad of [radius*.83,radius]){c.beginPath();c.ellipse(0,0,rad,rad,0,0,Math.PI*2);c.stroke();}
  for(let i=0;i<12;i++){const a=i*Math.PI/6,xx=Math.cos(a)*radius,yy=Math.sin(a)*radius;r.star(xx,yy,i%3?2:5,b.color+'88',a);r.line([[xx*.91,yy*.91],[xx*.97,yy*.97]],'#f5d8ae66',1.5);}c.restore();
 }
 const count=b.id==='furnace-hydra'?12:8;
 for(let i=0;i<count;i++){
  const life=((t*(b.id==='furnace-hydra'?.48:.24)+i/count)%1+1)%1,xx=Math.sin(i*7.3+life*2)*radius*.78,yy=-20-life*(placement.h*.92),alpha=(1-life)*.45;
  c.globalAlpha=alpha;if(b.id==='frosthorn')r.star(xx,yy,2+i%3,'#c8fff2',life);else if(b.id==='furnace-hydra')r.ellipse(xx,yy,1.5,2.5,'#ffce76');else r.ellipse(xx,yy,1+i%2,1+i%2,open?'#b8ffd7':b.color);
 }c.globalAlpha=1;
}
function reactor(r,b){
 const c=r.ctx,t=r.reduced.matches?0:r.time,y=-28,open=b.phase==='recovery',warning=b.phase==='warning',color=open?'#b8ffd4':warning?'#ffd09d':b.color;
 if(open){
  r.ellipse(0,y,41,41,r.gradient(0,y,41,[[0,'#aaffda55'],[.55,'#8bffd52a'],[1,'#8bffd500']]));
  c.strokeStyle='#dbfff4';c.lineWidth=1.6;c.beginPath();c.arc(0,y,21,0,Math.PI*2);c.stroke();
  for(let i=0;i<4;i++){const a=t*.7+i*Math.PI/2;c.beginPath();c.arc(0,y,27,a,a+.65);c.strokeStyle='#afffd9aa';c.lineWidth=2;c.stroke();}
  r.star(-5,y-5,5,'#f2fff1',t*.25);
 }else if(warning){
  c.strokeStyle='#ffd39b';c.lineWidth=2.5;c.beginPath();c.arc(0,y,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,b.timer/b.duration));c.stroke();
 }
 if(b.hp<=2&&b.phase!=='dormant'){for(let i=0;i<3;i++){const a=t*.9+i*2.1;r.star(Math.cos(a)*31,y+Math.sin(a)*31,2.2,color+'bb',a);}}
}
export function paintedBoss(r,game){
 const b=game.boss,p=bossArtPlacement(r.art,b);if(!p)return false;
 const c=r.ctx,t=r.reduced.matches?0:r.time;
 c.save();c.translate(b.x,b.y);
 if(p.pose===3){c.drawImage(r.art.boss,p.frame.x,p.frame.y,p.frame.w,p.frame.h,p.x,p.y,p.w,p.h);c.restore();return true;}
 halo(r,b,p);
 const breath=r.reduced.matches?0:Math.sin(t*2.2)*.009,lean=b.phase==='attack'&&b.id==='sunsteel-roc'?b.direction*.055:0;
 c.save();c.translate(0,-28);c.rotate(lean+(b.phase==='hurt'&&!r.reduced.matches?Math.sin(b.timer*24)*.035:0));c.scale(1+breath,1-breath*.4);c.translate(0,28);
 // The direction only mirrors lateral attacks; the symmetric reactor stays fixed.
 if(['tidebreaker','sunsteel-roc'].includes(b.id)&&b.direction<0)c.scale(-1,1);
 c.drawImage(r.art.boss,p.frame.x,p.frame.y,p.frame.w,p.frame.h,p.x,p.y,p.w,p.h);c.restore();reactor(r,b);
 c.restore();return true;
}
export function paintedBossHazard(r,b,h){
 const c=r.ctx,t=r.reduced.matches?0:r.time;
 if(b.id==='furnace-hydra'&&b.phase==='attack'){
  r.ellipse(h.x,b.floor-8,48,14,r.gradient(h.x,b.floor-8,51,[[0,'#fff4c7bb'],[.5,'#ff9a4c77'],[1,'#ff773300']]));flame(r,h.x,b.floor,318,94,t+h.x,true);return true;
 }
 if(b.id==='frosthorn'&&r.art.encounters){
  r.ellipse(h.x,b.floor-5,45,12,'#a3f7e42b');if(!effectSprite(r,2,h.x,b.floor+3,78,60,{bottom:true}))encounterSprite(r,3,h.x,b.floor+3,67,61,{bottom:true,flip:h.direction});
  for(let i=0;i<4;i++){const x=h.x-h.direction*(i*17+15),y=b.floor-8-Math.sin(t*8+i)*8;r.ellipse(x,y,3+i,2,'#bafaff55');}return true;
 }
 if(b.id==='orbit-lotus'&&r.art.encounters){
  r.ellipse(h.x,h.y,36,36,r.gradient(h.x,h.y,36,[[0,'#ffdfed66'],[1,'#ffaddf00']]));encounterSprite(r,0,h.x,h.y,58,44,{angle:Math.sin(t*3+h.x)*.12});return true;
 }
 if(b.id==='prism-warden'&&b.phase==='attack'&&!h.landed&&r.art.cliff){
  if(effectSprite(r,3,h.x,h.y,43,86))return true;
  const points=[[h.x,h.y-35],[h.x+20,h.y-12],[h.x+13,h.y+17],[h.x,h.y+35],[h.x-18,h.y-10]];
  c.save();r.path(points,'#b6d7f2');c.clip();c.drawImage(r.art.cliff,0,0,r.art.cliff.naturalWidth,r.art.cliff.naturalHeight,h.x-23,h.y-38,46,76);c.restore();r.path(points,null,'#dfecff',1.5);r.line([[h.x,h.y-31],[h.x-3,h.y+29]],'#f5f4ff',2);r.path([[h.x,h.y-31],[h.x+17,h.y-11],[h.x-3,h.y+29]],'#c8faff44');return true;
 }
 return false;
}
