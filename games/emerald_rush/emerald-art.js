import {hasEmerald} from './emeralds.js';
export function emeraldIcon(color='#8af5c5',found=true){return `<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M9 3H31L39 15 20 42 1 15Z" fill="${found?color:'#244052'}" stroke="${found?'#f4fff3':'#73909e'}" stroke-width="1.5"/><path d="M9 3 13 15 20 42 27 15 31 3M1 15H39M13 15 20 3 27 15" fill="none" stroke="${found?'#ffffffaa':'#73909e66'}" stroke-width="1.5"/><path d="M9 3 13 15 1 15ZM20 3 27 15 13 15Z" fill="${found?'#ffffff88':'#ffffff0c'}"/></svg>`;}
function gem(r,x,y,color,scale=1){
 const c=r.ctx;c.save();c.translate(x,y);c.scale(scale,scale);
 const g=c.createLinearGradient(-20,-24,17,24);g.addColorStop(0,'#f6fff0');g.addColorStop(.28,color);g.addColorStop(1,'#20495c');
 r.path([[-11,-23],[11,-23],[23,-9],[0,24],[-23,-9]],g,'#effff2',1.5);
 r.path([[-11,-23],[-7,-9],[-23,-9]],'#ffffff88');r.path([[0,-23],[7,-9],[-7,-9]],'#ffffff99');r.path([[7,-9],[23,-9],[0,24]],color+'aa');
 for(const points of [[[-23,-9],[23,-9]],[[-11,-23],[-7,-9],[0,24]],[[11,-23],[7,-9],[0,24]]])r.line(points,'#e5fff6aa',1);
 c.restore();
}
export function drawEmeralds(r,game){
 const c=r.ctx,t=r.reduced.matches?0:r.time;
 for(const e of game.level.EMERALDS){
  if(!r.visible(e.x,150))continue;const found=hasEmerald(game.emeraldMask,e.id),near=Math.hypot(game.player.x-e.x,game.player.y-e.y)<245;
  c.save();c.translate(e.x,e.ledge.y);
  // A small overgrown niche sits above the main upper path, without a route marker.
  r.path([[-46,-2],[-45,-67],[-28,-91],[27,-91],[46,-66],[47,-2],[31,-2],[29,-62],[17,-73],[-17,-73],[-29,-61],[-30,-2]],'#3a5b68','#91b4ac',2);
  r.line([[-43,-66],[-27,-86],[25,-86],[42,-66]],'#c1d2b68a',3);
  r.path([[-34,0],[-27,-13],[27,-13],[34,0]],'#31525f','#b8caba',1.5);
  if(!found){c.globalAlpha=near?1:.36;const glow=c.createRadialGradient(0,-42,3,0,-42,58);glow.addColorStop(0,e.color+'66');glow.addColorStop(1,e.color+'00');r.ellipse(0,-42,58,58,glow);gem(r,0,-42+Math.sin(t*2+e.id)*2,e.color,.75);c.globalAlpha=1;
   if(near){r.star(-23,-59,3,e.color,t);r.star(25,-28,2.5,'#fffce0',-t);}
  }else{r.line([[-8,-11],[-1,-5],[11,-19]],'#acffcf',2.5);}
  // Leaves frame the discovery instead of hiding its collision point.
  for(const side of [-1,1])for(let i=0;i<5;i++){const x=side*(39-i*2),y=-83+i*14;r.line([[x,y-8],[x-side*3,y+13]],'#426e61',2);r.ellipse(x+side*4,y,8,3,i%2?'#89b98b':'#5a917f',side*.7);}
  c.restore();
 }
}
export function drawSuperAura(r,game,x,y,front=false){
 if(!game.superActive)return;const c=r.ctx,t=r.reduced.matches?0:r.time;c.save();c.translate(x,y-15);
 if(!front){
  const glow=c.createRadialGradient(0,0,8,0,0,78);glow.addColorStop(0,'#fff9ce66');glow.addColorStop(.5,'#ffce4f44');glow.addColorStop(1,'#ffc54a00');r.ellipse(0,0,72,83,glow);
  for(let i=0;i<5;i++){const xx=(i-2)*14,wave=r.reduced.matches?0:Math.sin(t*5+i)*7;r.path([[xx-8,29],[xx-18,-8],[xx-5+wave,-62-Math.abs(i-2)*4],[xx+8,-15],[xx+12,25]],'#ffe38b33');}
 }
 for(let i=0;i<7;i++){const a=t*1.3+i*Math.PI*2/7,yy=Math.sin(a)*51;if((yy>0)!==front)continue;r.star(Math.cos(a)*45,yy,3+i%2,'#fff7bd',a);}
 if(front&&game.superFlash>0&&!r.reduced.matches){c.globalAlpha=game.superFlash/1.1;r.ctx.strokeStyle='#fff1ad';r.ctx.lineWidth=3;r.ctx.beginPath();r.ctx.ellipse(0,0,45+(1.1-game.superFlash)*80,50+(1.1-game.superFlash)*85,0,0,Math.PI*2);r.ctx.stroke();}
 c.restore();
}
