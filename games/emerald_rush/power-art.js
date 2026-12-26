import {POWER_TYPES} from './powerups.js';
// The same original vector emblems drive the world capsules, HUD and field guide.
const ICONS={
 shield:[['M24 4 41 11 38 29Q35 39 24 45Q13 39 10 29L7 11Z','#268bbb','#d4ffff',2],['M24 8 36 13 34 27Q32 34 24 39Z','#85f6ff'],['M16 15 22 13 19 28 15 25Z','#e9ffff']],
 magnet:[['M9 8H19V26Q19 32 24 32Q29 32 29 26V8H39V27Q39 43 24 43Q9 43 9 27Z','#e45eaf','#ffd1ef',2],['M9 8H19V18H9ZM29 8H39V18H29Z','#fff5f5'],['M13 23V28Q13 37 23 38','#ffffff00','#ffa9de',2],['M4 20 1 24M44 20 47 24M24 3V8','#ffffff00','#ffe5a3',2]],
 star:[['M24 3 30 17 45 19 34 29 37 44 24 36 11 44 14 29 3 19 18 17Z','#ffcf4a','#fff7c4',2],['M24 3 24 25 3 19 18 17ZM24 25 37 44 34 29 45 19Z','#fff1a2'],['M24 15 27 22 34 24 27 27 24 34 21 27 14 24 21 22Z','#fffdf0']],
 feather:[['M10 40Q3 24 20 10Q31 1 42 5Q45 21 31 32Q20 42 10 40Z','#77ddbd','#e2fff0',2],['M9 42 35 12M18 34 16 23M24 27 24 15M29 22 38 19M21 31 31 29','#ffffff00','#edfff5',2.5],['M7 37 3 45','#ffffff00','#fff3bd',3]],
 cache:[['M29 6A10 13 0 1 0 29 32A10 13 0 1 0 29 6Z','#bd7b24','#ffdf7d',3],['M15 16A10 13 0 1 0 15 42A10 13 0 1 0 15 16Z','#b67429','#ffe59b',3],['M29 11A5 8 0 1 0 29 27A5 8 0 1 0 29 11ZM15 21A5 8 0 1 0 15 37A5 8 0 1 0 15 21Z','#163a55','#fff0bc',1],['M38 30V42M32 36H44','#ffffff00','#fff8d9',3]],
};
const paths=new Map();
export function powerIcon(type){return `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">${ICONS[type].map(([d,fill,stroke,width])=>`<path d="${d}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`:''}/>`).join('')}</svg>`;}
function icon(c,type,x,y,size){
 c.save();c.translate(x-size/2,y-size/2);c.scale(size/48,size/48);
 for(const [d,fill,stroke,width]of ICONS[type]){let path=paths.get(d);if(!path){path=new Path2D(d);paths.set(d,path);}c.fillStyle=fill;c.fill(path);if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke(path);}}
 c.restore();
}
function oval(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'55');g.addColorStop(1,color+'00');oval(c,x,y,r,r,g);}

export function drawPowerups(r,game){
 const c=r.ctx,t=r.reduced.matches?0:r.time;
 for(const [i,item]of game.powerItems.entries()){
  if(!r.visible(item.x,110))continue;const def=POWER_TYPES[item.type],floor=item.y+40,bob=item.taken?0:Math.sin(t*2.5+i)*3;
  c.save();c.translate(item.x,floor);oval(c,0,1,33,5,'#0a2f4266');
  const metal=c.createLinearGradient(-27,0,27,0);metal.addColorStop(0,'#244157');metal.addColorStop(.4,'#8ca6b1');metal.addColorStop(.55,'#d1e3d9');metal.addColorStop(1,'#22445d');
  c.fillStyle=metal;c.beginPath();c.roundRect(-27,-10,54,11,4);c.fill();c.fillStyle=item.taken?'#3d686a':def.color;c.fillRect(-19,-8,38,2);
  if(item.taken){c.strokeStyle='#bfdfe744';c.lineWidth=2;c.beginPath();c.moveTo(-24,-11);c.lineTo(-28,-23);c.lineTo(-17,-18);c.moveTo(25,-11);c.lineTo(23,-20);c.stroke();c.restore();continue;}
  c.translate(0,-42+bob);glow(c,0,0,65,def.color);
  const glass=c.createRadialGradient(-13,-18,1,0,0,37);glass.addColorStop(0,'#d8fbff99');glass.addColorStop(.3,'#305572d9');glass.addColorStop(.8,'#112d4eee');glass.addColorStop(1,'#86c4ccaa');
  oval(c,0,0,31,33,glass);c.strokeStyle=def.color;c.lineWidth=2.5;c.beginPath();c.ellipse(0,0,31,33,0,0,Math.PI*2);c.stroke();
  c.strokeStyle='#f2fff6bb';c.lineWidth=2;c.beginPath();c.ellipse(0,0,26,28,0,Math.PI*1.07,Math.PI*1.5);c.stroke();
  icon(c,item.type,0,1,39);oval(c,-17,-20,5,2,'#ffffffaa');
  for(let j=0;j<3;j++){const a=t*.7+j*Math.PI*2/3+i;c.save();c.translate(Math.cos(a)*39,Math.sin(a)*34);c.rotate(a+Math.PI/4);c.fillStyle=def.color;c.fillRect(-2,-2,4,4);c.restore();}
  c.fillStyle='#ecfff4';c.font=`800 ${Math.max(9,9/r.scale)}px "Game Sans",sans-serif`;c.textAlign='center';c.shadowColor='#071c36';c.shadowBlur=3;c.fillText(def.short.toUpperCase(),0,-46);c.restore();
 }
}

export function drawPowerAura(r,game,x,y,front=false){
 const c=r.ctx,p=game.powers,t=r.reduced.matches?0:r.time;
 c.save();c.translate(x,y-14);
 if(!front){
  if(p.star)glow(c,0,0,70,'#ffe99a');
  if(p.shield){const g=c.createRadialGradient(-12,-18,2,0,0,48);g.addColorStop(0,'#ddffff19');g.addColorStop(.75,'#55d5ff0a');g.addColorStop(1,'#a2f8ff66');oval(c,0,0,37,46,g);c.strokeStyle='#96efffb0';c.lineWidth=2;c.beginPath();c.ellipse(0,0,37,46,0,0,Math.PI*2);c.stroke();}
  if(p.feather){for(const side of [-1,1]){c.save();c.scale(side,1);c.strokeStyle='#b4ffd3bb';c.lineWidth=3;c.lineCap='round';for(let i=0;i<3;i++){c.beginPath();c.moveTo(19,12+i*4);c.quadraticCurveTo(42+i*6,-5,39+i*6,-19+i*6);c.stroke();}c.restore();}}
 }
 if(p.magnet){for(let i=0;i<2;i++){const a=t*2+i*Math.PI,fy=Math.sin(a)*37;if((fy>0)!==front)continue;const fx=Math.cos(a)*47;c.strokeStyle='#ffade5';c.lineWidth=2;c.beginPath();c.ellipse(fx,fy,4,6,.3,0,Math.PI*2);c.stroke();c.strokeStyle='#ffade533';c.beginPath();c.ellipse(0,0,47,37,0,a-.55,a);c.stroke();}}
 if(p.star){for(let i=0;i<5;i++){const a=t*2.4+i*Math.PI*2/5,fy=Math.sin(a)*45;if((fy>0)!==front)continue;r.star(Math.cos(a)*45,fy,5+i%2*2,'#fff4b9',a);}}
 if(front&&p.shield){c.strokeStyle='#e2ffffdd';c.lineWidth=2;c.beginPath();c.ellipse(0,0,32,40,0,Math.PI*1.12,Math.PI*1.48);c.stroke();oval(c,-21,-25,4,2,'#ffffffbb');}
 c.restore();
}
