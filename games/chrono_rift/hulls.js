import { VESSELS } from './frontier.js';

// Half profiles shared by the hangar schematics, fallback and bevelled 3D hulls.
const PROFILES = [
  [[22,0],[-17,16],[-9,0]],
  [[21,0],[14,7],[19,17],[5,13],[-10,20],[-23,18],[-9,10],[-18,6],[-12,0]],
  [[31,0],[24,8],[11,8],[8,15],[-19,15],[-24,11],[-21,0]],
  [[35,0],[0,5],[-17,17],[-12,5],[-21,0]],
  [[20,0],[13,6],[3,19],[-12,23],[-20,18],[-6,11],[-12,0]],
  [[17,0],[5,7],[10,18],[-14,20],[-8,7],[-22,0]],
  [[28,0],[-5,17],[-25,16],[1,6],[-10,0]],
  [[21,0],[18,10],[23,16],[0,20],[-19,13],[-17,0]],
  [[25,0],[5,4],[13,16],[7,21],[-12,18],[-16,13],[-2,9],[-22,0]],
];
export function profile(id) {
  const half=PROFILES[id];
  return [...half,...half.slice(1,-1).reverse().map(([x,y])=>[x,-y])];
}

export function drawHull(ctx,id,x,y,angle,scale=1,color=VESSELS[id]?.[2] || '#7ffcff') {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.scale(scale,scale);
  ctx.lineWidth=1.6;
  ctx.strokeStyle=color;
  const fill=ctx.createLinearGradient(0,-20,0,20);
  fill.addColorStop(0,color); fill.addColorStop(0.46,'#09162e'); fill.addColorStop(0.85,'#37516f'); fill.addColorStop(1,color);
  ctx.fillStyle=fill;
  ctx.beginPath();
  for(const [u,v] of profile(id)) ctx.lineTo(u,v);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.shadowColor=color;
  ctx.shadowBlur=8;
  ctx.beginPath();
  ctx.moveTo(-4,0);
  ctx.lineTo(-28,0);
  ctx.stroke();
  ctx.fillStyle='#f1fcff';
  ctx.beginPath();
  ctx.ellipse(6,0,7,2.5,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();
}
