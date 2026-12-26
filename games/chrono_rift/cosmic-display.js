// World-space warnings use the same collision coordinates on both renderers.
const TAU = 2 * Math.PI;
const green = '#48ffe3';

function circle(ctx, x, y, r, color, fill = false) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  if (fill) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.strokeStyle = color;
    ctx.stroke();
  }
}

function ellipse(ctx, a, r, project, color, width = 2) {
  ctx.beginPath();
  for (let i = 0; i <= 72; i++) {
    const u = TAU * i / 72;
    const pt = project(a.x + Math.cos(u) * r, a.y + Math.sin(u) * r);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function beam(ctx, from, to, project, color, radius, hot) {
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const dx = -Math.sin(angle) * radius, dy = Math.cos(angle) * radius;
  ctx.save();
  ctx.beginPath();
  for (const [p, sign] of [[from,1],[to,1],[to,-1],[from,-1]]) {
    const s = project(p.x + dx*sign, p.y + dy*sign);
    ctx.lineTo(s.x,s.y);
  }
  ctx.closePath();
  ctx.fillStyle = color + (hot ? '66' : '30');
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = hot ? 1 : 2;
  if (!hot) ctx.setLineDash([7, 5]);
  ctx.stroke();
  if (hot) {
    const p = project(from.x, from.y), q = project(to.x, to.y);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.shadowBlur = 12;
    ctx.shadowColor = color;
    ctx.beginPath();
    ctx.moveTo(p.x,p.y);
    ctx.lineTo(q.x,q.y);
    ctx.stroke();
  }
  ctx.restore();
}

function marker(ctx, s, w, h, color, label) {
  const x = Math.max(42, Math.min(w-42, s.x));
  const y = Math.max(h < 470 ? 127 : w <= 740 ? 185 : 153, Math.min(h-80, s.y));
  if (x === s.x && y === s.y) return;
  ctx.save();
  ctx.translate(x,y);
  ctx.fillStyle = '#041125f2';
  ctx.beginPath();
  ctx.roundRect(-27,-10,54,20,5);
  ctx.fill();
  ctx.font = 'bold 11px system-ui';
  ctx.textAlign = 'center';
  ctx.fillStyle = color;
  ctx.fillText(label,0,4);
  const angle = Math.atan2(s.y-y,s.x-x);
  ctx.rotate(angle);
  ctx.translate(14+17*Math.abs(Math.cos(angle)),0);
  ctx.beginPath();
  ctx.moveTo(7,0);
  ctx.lineTo(0,5);
  ctx.lineTo(0,-5);
  ctx.fill();
  ctx.restore();
}

export function drawCosmicSignals(ctx, world, project, w, h) {
  if (world.phase !== 'combat') return;
  drawFrontier(ctx,world,project,w,h);
  ctx.save();
  for (const e of world.enemies) {
    if (e.type !== 'colossus') continue;
    if (e.lance) beam(ctx,e,e.lance,project,e.color,22,e.lance.fired);
    const s = project(e.x,e.y - 118);
    ctx.fillStyle = '#030b1e';
    ctx.fillRect(s.x-43,s.y-1,86,7);
    ctx.fillStyle = e.color;
    ctx.fillRect(s.x-42,s.y,84*Math.max(0,e.hp/e.maxHp),5);
  }
  const a = world.cosmos;
  if (a) {
    const { t, color } = a;
    const center = project(a.x,a.y);
    const player = project(world.player.x,world.player.y);
    if (a.kind === 'hole') {
      ctx.setLineDash([6,5]);
      ellipse(ctx,a,55,project,'#ffbc60');
      ellipse(ctx,a,55+160*(1-t%1),project,'#ffa85877',1);
    } else if (a.kind === 'pulsar') {
      const dx = 535*Math.cos(a.angle), dy = 535*Math.sin(a.angle);
      // Leave the stellar core clear so that the sweep direction is visible.
      for (const side of [-1,1]) beam(ctx, {x:a.x+side*dx*0.064,y:a.y+side*dy*0.064},
        {x:a.x+side*dx,y:a.y+side*dy},project,color,16,t>=1.5);
    } else if (a.kind === 'rewind') {
      const p = world.player;
      ctx.setLineDash([5,8]);
      for (let i=0; i<4; i++) {
        const phase = (i/4+t*0.55)%1;
        ellipse(ctx,p,26+380*(1-phase),project,green+'99',1.5);
      }
      // Draw the direction of travel back along each shot's old trajectory.
      for (const b of world.enemyBullets) {
        const start = project(b.x,b.y), end = project(b.x-b.vx*0.26,b.y-b.vy*0.26);
        ctx.beginPath();
        ctx.moveTo(start.x,start.y);
        ctx.lineTo(end.x,end.y);
        ctx.stroke();
      }
    } else if (a.kind === 'planet' || a.kind === 'nova') {
      if (a.saved) { ellipse(ctx,a,105,project,green,3); } else if (a.burst) {
        const waveColor = a.kind === 'planet' ? green : color;
        ellipse(ctx,a,a.radius,project,waveColor+'45',22);
        ellipse(ctx,a,a.radius,project,waveColor,5);
        ellipse(ctx,a,a.radius,project,'white',1.6);
      } else {
        ctx.setLineDash([7,5]);
        ellipse(ctx,a,96+72*(1-t/3.4),project,color,2);
      }
    } else if (a.hunter && !a.horrors) {
      if (a.attack && a.attack.left > 0) {
        if (a.kind === 'hunger') beam(ctx,a,a.attack,project,color,85,false);
        else {
          ellipse(ctx,a.attack,94,project,color,3);
          ellipse(ctx,a.attack,94*a.attack.left/1.2,project,'#ffffff',2);
        }
      }
      marker(ctx,center,w,h,color,'FLEE');
    }
    if (a.hunter && a.ports[0]) {
      const gate = project(a.ports[0].x,a.ports[0].y);
      marker(ctx,gate,w,h,green,'EXIT');
      const angle = Math.atan2(gate.y-player.y,gate.x-player.x);
      ctx.save();
      ctx.translate(player.x,player.y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(52,0);
      ctx.lineTo(39,-8);
      ctx.lineTo(39,8);
      ctx.closePath();
      ctx.fillStyle = green;
      ctx.fill();
      ctx.restore();
    }
    ctx.setLineDash([]);
    // Preserve the pilot's position when a large silhouette overlaps the ship.
    if (a.hunter || a.kind === 'hole' || a.kind === 'planet' || a.kind === 'nova') {
      if (a.horrors || Math.hypot(world.player.x-a.x,world.player.y-a.y) < 115) {
        const facing = world.player.aimAngle;
        const nose = project(world.player.x + Math.cos(facing)*30, world.player.y + Math.sin(facing)*30);
        ctx.translate(player.x,player.y);
        ctx.rotate(Math.atan2(nose.y-player.y,nose.x-player.x));
        ctx.lineWidth = 2;
        circle(ctx,0,0,18,green);
        ctx.beginPath();
        ctx.moveTo(15,0);
        ctx.lineTo(-10,-9);
        ctx.lineTo(-6,0);
        ctx.lineTo(-10,9);
        ctx.closePath();
        ctx.fillStyle = '#022641';
        ctx.strokeStyle = '#b8ffff';
        ctx.fill();
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

export function drawFlatCosmos(ctx, a) {
  if (!a) return;
  ctx.save();
  const { color, t } = a;
  ctx.lineWidth = 3;
  for (const [index,p] of a.ports.entries()) {
    ctx.save();
    ctx.translate(p.x,p.y);
    const hue = index ? '#b188ff' : green;
    circle(ctx,0,0,58,'#060624',true);
    for (let j=0;j<8;j++) {
      ctx.rotate(TAU/8);
      ctx.beginPath();
      ctx.arc(0,0,16+j*6,t*4,t*4+4.6);
      ctx.strokeStyle = hue;
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.translate(a.x,a.y);
  ctx.shadowBlur = 14;
  ctx.shadowColor = color;
  if (a.hunter && !a.horrors) {
    for (let j=0;j<12;j++) {
      ctx.save();
      ctx.rotate(a.angle+j*TAU/12);
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(65,0);
      ctx.quadraticCurveTo(112,Math.sin(t*4+j)*65,160,Math.cos(t*3+j)*41);
      ctx.stroke();
      ctx.restore();
    }
    circle(ctx,0,0,85,'#10091e',true);
    circle(ctx,0,0,79,color);
    circle(ctx,0,0,42,color,true);
    ctx.scale(a.kind === 'maw' ? 0.89 : 0.32,1);
    circle(ctx,0,0,35,'#040313',true);
  } else if (a.kind === 'pulsar') {
    circle(ctx,0,0,30,'#ccfbff',true);
  } else if (a.kind === 'hole') {
    circle(ctx,0,0,52,'#010205',true);
    circle(ctx,0,0,54,color);
    ctx.rotate(-0.36);
    ctx.scale(1,0.29);
    for (let i=0;i<6;i++) circle(ctx,0,0,66+i*12,color+'b0');
  } else if (a.kind === 'planet' || a.kind === 'nova') {
    const planet = a.kind === 'planet';
    if (!a.burst) {
      const grad = ctx.createRadialGradient(-25,-30,4,0,0,82);
      grad.addColorStop(0,planet ? '#95f4ff' : '#fff9b3');
      grad.addColorStop(0.6,planet ? '#156096' : '#ff7821');
      grad.addColorStop(1,planet ? '#10142d' : '#a02312');
      circle(ctx,0,0,82,grad,true);
      ctx.rotate(t*0.26);
      ctx.strokeStyle = '#ff9c3c';
      for (let i=0;i<9;i++) {
        ctx.rotate(TAU/9);
        ctx.beginPath();
        ctx.moveTo(81,0);
        ctx.lineTo(61,9);
        ctx.lineTo(48,-6);
        ctx.lineTo(46-t*12,0);
        ctx.stroke();
      }
    } else {
      for (let i=0;i<48;i++) {
        ctx.rotate(2.4);
        ctx.fillStyle = i%3 ? color : '#934437';
        ctx.fillRect(36+a.radius*(0.6+0.4*Math.cos(i)),0,8+i%13,5+i%9);
      }
    }
  }
  ctx.restore();
}

export function drawFlatColossus(ctx,e) {
  ctx.save();
  ctx.translate(e.x,e.y);
  ctx.rotate(e.facing);
  ctx.fillStyle = '#191931';
  ctx.strokeStyle = e.color;
  ctx.lineWidth = 4;
  for (const side of [-1,1]) {
    ctx.beginPath();
    ctx.moveTo(106,12*side);
    ctx.lineTo(-83,99*side);
    ctx.lineTo(-59,36*side);
    ctx.lineTo(-96,0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  circle(ctx,0,0,46,'#232944',true);
  circle(ctx,0,0,40,e.color);
  circle(ctx,0,0,e.lance ? 32 : 20,e.color,true);
  ctx.restore();
}

import { drawHull } from './hulls.js';

function drawEye(ctx,center,r,color,t,closed) {
  ctx.save();
  ctx.translate(center.x,center.y);
  const aura=ctx.createRadialGradient(0,0,0,0,0,r*1.7);
  aura.addColorStop(0,'#fff'); aura.addColorStop(0.38,color); aura.addColorStop(0.65,color+'50'); aura.addColorStop(1,color+'00');
  circle(ctx,0,0,r*1.7,aura,true);
  ctx.rotate(t*0.23);
  for(let i=0;i<28;i++) {
    ctx.rotate(TAU/28);
    ctx.fillStyle=i%2?color:'#ffffff';
    ctx.beginPath();
    ctx.moveTo(r*0.66,0);
    ctx.lineTo(r*(0.88+0.22*Math.sin(t*3+i)),r*0.1);
    ctx.lineTo(r*0.69,r*0.18);
    ctx.fill();
  }
  ctx.rotate(-t*0.23);
  circle(ctx,0,0,r*0.67,'#0a0620',true);
  ctx.scale(1,closed?0.07:0.67);
  circle(ctx,0,0,r*0.57,color,true);
  circle(ctx,Math.cos(t)*r*0.12,0,r*0.37,'#110621',true);
  circle(ctx,-r*0.13,-r*0.14,r*0.10,'#fff',true);
  ctx.restore();
}

function drawHorror(ctx,h,project,z,width,height) {
  const s=project(h.x,h.y);
  const color=h.color;
  if (h.kind==='devourer') {
    ctx.beginPath();
    for(let y=-1400;y<=1400;y+=24) {
      const pt=project(h.x+Math.sin(y*0.22+h.t*5)*18,y);
      ctx.lineTo(pt.x,pt.y);
    }
    ctx.lineTo(-60,height+60);
    ctx.lineTo(-60,-60);
    ctx.closePath();
    ctx.fillStyle='#040213d9';
    ctx.fill();
    ctx.lineWidth=3;
    ctx.strokeStyle=color;
    ctx.stroke();
    for(let i=-4;i<=4;i++) drawEye(ctx,project(h.x-67,162*i),z*64,color,h.t+i,false);
    return;
  }
  if (h.body) {
    for(let i=h.body.length-1;i>=0;i--) {
      const v=h.body[i],pt=project(v.x,v.y);
      const r=(38+Math.cos(i+h.t*5)*5)*z;
      circle(ctx,pt.x,pt.y,r,'#200b28',true);
      circle(ctx,pt.x,pt.y,r,color);
      circle(ctx,pt.x,pt.y,r*0.66,i%3===0?color:'#814441',true);
      circle(ctx,pt.x,pt.y,r*0.45,'#170d2b',true);
    }
  }
  if (h.kind==='silence' || h.radius) {
    const r=h.radius||235;
    ellipse(ctx,h,r,project,color+'44',16);
    ellipse(ctx,h,r,project,color);
    if (h.kind==='silence') {
      for(let i=0;i<4;i++) ellipse(ctx,h,(1-(h.t*0.4+i/4)%1)*r,project,color+'80',1);
    }
  }
  drawEye(ctx,s,(h.kind==='sun'?101:68)*z,color,h.t,h.frozen||h.open===false);
  if (!h.body) marker(ctx,s,width,height,color,h.frozen?'HELD':'FLEE');
}

function drawWar(ctx,a,project,z,width,height) {
  const moon=project(a.moon.x,a.moon.y);
  const r=z*52;
  ctx.save();
  const fill=ctx.createRadialGradient(moon.x-r*0.5,moon.y-r*0.6,0,moon.x,moon.y,r);
  fill.addColorStop(0,a.meltdown?'#ffe7ac':'#d1dcff');
  fill.addColorStop(0.6,a.meltdown?'#dc5339':'#5a5781');
  fill.addColorStop(1,'#141839');
  circle(ctx,moon.x,moon.y,r,fill,true);
  for(let i=0;i<8;i++) circle(ctx,moon.x+r*0.56*Math.cos(i),moon.y+r*0.4*Math.sin(2*i),r*(0.05+i*0.013),'#11112866',true);
  if (a.beam?.life>0) beam(ctx,a.moon,a.beam,project,a.beam.color,11,true);
  if (a.ally) ellipse(ctx,a.ally,102,project,green);
  if (a.meltdown && !a.departed) {
    ellipse(ctx,a.exit,65,project,green,5);
    marker(ctx,project(a.exit.x,a.exit.y),width,height,green,'EXIT');
    ellipse(ctx,a.moon,52+35*(a.t%1),project,'#ff9a58',4);
  }
  ctx.globalAlpha=0.62;
  for (const f of a.fighters) {
    if (f.hp<=0) continue;
    const s=project(f.x,f.y);
    if (s.x<0||s.y<0||s.x>width||s.y>height) continue;
    const x=Math.cos(f.angle)*4,y=Math.sin(f.angle)*4;
    ctx.fillStyle=f.color;
    ctx.beginPath();
    ctx.moveTo(s.x+x,s.y+y);
    ctx.lineTo(s.x-x-y*0.5,s.y-y+x*0.5);
    ctx.lineTo(s.x-x+y*0.5,s.y-y-x*0.5);
    ctx.fill();
    if (f.ray?.life>0) {
      const end=project(f.ray.x,f.ray.y);
      ctx.strokeStyle=f.color+'aa';
      ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(end.x,end.y);ctx.stroke();
    }
  }
  ctx.restore();
}

function drawFrontier(ctx,w,project,width,height) {
  const p=w.player;
  const z=Math.max(0.27,Math.abs(project(p.x+100,p.y).x-project(p.x,p.y).x)/100);
  ctx.save();
  if (w.war) drawWar(ctx,w.war,project,z,width,height);
  for (const rock of w.rocks) {
    const v=project(rock.x,rock.y);
    ctx.beginPath();
    for(let i=0;i<9;i++) {
      const t=i*TAU/9+rock.x+w.time*0.3,r=z*(18+6*Math.cos(i*4));
      ctx.lineTo(v.x+Math.cos(t)*r,v.y+Math.sin(t)*r);
    }
    ctx.closePath();
    ctx.fillStyle='#635269';ctx.fill();
    ctx.strokeStyle='#e79a67';ctx.stroke();
  }
  for(const obj of [w.cache,w.turret]) {
    if (!obj) continue;
    const s=project(obj.x,obj.y),cache=obj===w.cache;
    const color=cache?'#ffc861':green;
    if (cache) marker(ctx,s,width,height,color,'LOOT');
    ellipse(ctx,obj,cache?57:36,project,color);
    ctx.save();
    ctx.translate(s.x,s.y);
    ctx.rotate(w.time);
    ctx.fillStyle=color;
    ctx.fillRect(-8,-8,16,16);
    ctx.fillStyle='#152345';
    ctx.fillRect(-5,-5,10,10);
    if (!cache) ctx.fillRect(-21,-2,42,4);
    ctx.restore();
  }
  if (w.cutter?.life>0) beam(ctx,w.cutter,w.cutter.end,project,'#fff07e',32,true);
  if (w.charge) ellipse(ctx,p,23+w.charge*3,project,'#fff07e88',2);
  for (const g of [...w.ghosts,...w.wing]) {
    if (g.hp<=0) continue;
    const s=project(g.x,g.y),hostile=w.ghosts.includes(g);
    if (g.ray?.life>0) beam(ctx,g,g.ray,project,'#ff82b7',3,true);
    if (w.ghostAction===2 && g===w.ghosts[0]) beam(ctx,p,g,project,green,4,true);
    drawHull(ctx,g.vessel,s.x,s.y,g.angle||0,Math.max(0.55,z),hostile?'#ff82b7':green);
  }
  if (w.boss?.origin) {
    drawEye(ctx,project(w.boss.x,w.boss.y),86*z,'#ffa4f6',w.time,false);
    if (w.boss.mech.mark) ellipse(ctx,w.boss.mech.mark,110,project,'#ff64c1',4);
  }
  for (const h of w.cosmos?.horrors || []) drawHorror(ctx,h,project,z,width,height);
  if (w.cosmos?.kind==='planet' && !w.cosmos.burst) ellipse(ctx,w.cosmos,175,project,green,2);
  ctx.restore();
}
