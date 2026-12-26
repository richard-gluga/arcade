// Shared VFX/beacon atlases are decoded once by Artwork and reused across themes.
export function effectSprite(r,index,x,y,w,h,{angle=0,bottom=false,alpha=1}={}){
 const f=r.art.effectsFrames?.[index];if(!r.art.effects||!f)return false;
 const c=r.ctx;c.save();c.globalAlpha=alpha;c.translate(x,y);c.rotate(angle);c.drawImage(r.art.effects,f.x,f.y,f.w,f.h,-w/2,bottom?-h:-h/2,w,h);c.restore();return true;
}
export function arenaBeacon(r,b,x){
 const index={coast:0,crystal:1,citadel:2,aurora:1,cinder:0,orbit:3}[r.level.theme],f=r.art.beaconsFrames?.[index];if(!r.art.beacons||!f)return false;
 const c=r.ctx,h=155,w=h*f.w/f.h,active=!['dormant','defeated'].includes(b.phase),color=b.phase==='defeated'?'#b1ffd5':b.color;
 c.drawImage(r.art.beacons,f.x,f.y,f.w,f.h,x-w/2,b.floor-h+3,w,h);
 r.ellipse(x,b.floor-h+25,28,28,r.gradient(x,b.floor-h+25,29,[[0,color+'55'],[1,color+'00']]));
 if(active){
  const g=c.createLinearGradient(x-9,0,x+9,0);g.addColorStop(0,color+'00');g.addColorStop(.45,color+'55');g.addColorStop(.5,'#fff4dcaa');g.addColorStop(.55,color+'55');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(x-9,b.floor-410,18,280);
  const t=r.reduced.matches?0:r.time;for(let i=0;i<5;i++){const y=b.floor-145-((t*26+i*51)%250);r.star(x,y,2.2,color+'99',Math.PI/4);}
 }return true;
}
export function patrolCrab(r,e){
 const index={coast:0,crystal:0,citadel:0,aurora:1,cinder:2,orbit:3}[r.level.theme],f=r.art.patrolFrames?.[index];if(!r.art.patrol||!f)return false;
 const c=r.ctx,t=r.reduced.matches?0:r.time,w=81,h=w*f.h/f.w,bob=Math.sin(t*11+e.phase)*1.2;
 c.save();c.translate(e.x,e.y);r.ellipse(0,23,30,5,'#152b4933');c.rotate(bob*.012);c.drawImage(r.art.patrol,f.x,f.y,f.w,f.h,-w/2,24-h+bob,w,h);c.restore();return true;
}
