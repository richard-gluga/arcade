import {arenaBeacon} from './combat-art.js';
import {paintedBoss,paintedBossHazard} from './illustrated-bosses.js';
// Illustrated poses and material effects follow the simulation, with Canvas fallbacks.
export function drawBoss(r,game) {
  const b=game.boss,c=r.ctx;
  if(!r.visible((b.left+b.right)/2,1200))return;
  const active=!['dormant','defeated'].includes(b.phase),open=b.phase==='recovery';
  // Inlaid arena floor and pylons remain visible before and after the encounter.
  r.line([[b.left,b.floor+10],[b.right,b.floor+10]],'#102f49',15);
  r.line([[b.left,b.floor+5],[b.right,b.floor+5]],b.color,3);
  for(const x of [b.left,b.right]){
    if(arenaBeacon(r,b,x))continue;
    r.metal(x-13,b.floor-120,26,120);
    r.ellipse(x,b.floor-126,17,17,active?'#ff8d79':b.phase==='defeated'?'#afffb9':b.color);
    if(active){c.save();c.globalAlpha=.25;r.line([[x,b.floor-145],[x,b.floor-410]],b.color,8);c.globalAlpha=.8;r.line([[x,b.floor-145],[x,b.floor-410]],'#fff0d2',2);c.restore();}
  }
  for(const ring of b.supplies)if(!ring.taken&&b.phase!=='defeated'){
    r.ellipse(ring.x,ring.y,30,30,r.gradient(ring.x,ring.y,30,[[0,'#ffe18d55'],[1,'#ffe18d00']]));
    r.ring(ring.x,ring.y,0);c.textAlign='center';c.font='800 12px "Game Sans",sans-serif';c.fillStyle='#fff4be';c.fillText('×3',ring.x,ring.y+31);
  }
  if(b.phase==='defeated'){
    if(paintedBoss(r,game))return;
    r.ellipse(b.x,b.floor-8,68,14,'#102b4455');
    for(let i=0;i<5;i++){const x=b.x+(i-2)*24;r.path([[x-12,b.floor-4],[x-7,b.floor-25-i%2*10],[x+16,b.floor-17],[x+13,b.floor-4]],i%2?b.color:'#3b5363','#142b42',2);}
    return;
  }
  if(b.phase==='warning'||b.phase==='attack'){
    if(b.id==='prism-warden'){
      for(const h of b.hazards){
        c.save();c.globalAlpha=b.phase==='warning'?.23:.12;c.fillStyle='#e6b6ff';c.fillRect(h.x-35,b.floor-420,70,420);c.restore();
        r.ellipse(h.x,b.floor-5,36,8,'#f6b5ff99');r.line([[h.x-18,b.floor-12],[h.x+18,b.floor-12]],'#fff4ff',3);
        if(b.phase==='warning'){r.path([[h.x-10,b.floor-180],[h.x+10,b.floor-180],[h.x,b.floor-162]],'#ffe4ff');}
        else if(!h.landed&&!paintedBossHazard(r,b,h)){r.path([[h.x,h.y-32],[h.x+18,h.y-9],[h.x+10,h.y+12],[h.x,h.y+34],[h.x-18,h.y-9]],'#a7d9ff','#f5ebff',2);r.line([[h.x,h.y-26],[h.x,h.y+22]],'#e8ffff',3);}
      }
    }else if(b.id==='frosthorn'){
      if(b.phase==='warning'){r.ellipse(b.target,b.floor-6,92,15,'#a4fff077');r.path([[b.target-14,b.floor-120],[b.target+14,b.floor-120],[b.target,b.floor-98]],'#d5fff6');}
      for(const h of b.hazards){if(paintedBossHazard(r,b,h))continue;r.path([[h.x-27,b.floor],[h.x-15,b.floor-37],[h.x,b.floor-57],[h.x+12,b.floor-25],[h.x+27,b.floor]],'#8adbe5','#edffff',2);}
    }else if(b.id==='furnace-hydra'){
      for(const h of b.hazards){r.ellipse(h.x,b.floor-4,49,10,'#ffae6399');if(b.phase==='warning'){r.line([[h.x-28,b.floor-15],[h.x+28,b.floor-15]],'#fff1a9',4);r.path([[h.x-10,b.floor-95],[h.x+10,b.floor-95],[h.x,b.floor-75]],'#ffdf97');}else if(!paintedBossHazard(r,b,h)){c.save();c.globalAlpha=.85;r.path([[h.x-43,b.floor],[h.x-36,b.floor-190],[h.x-16,b.floor-300],[h.x,b.floor-250],[h.x+20,b.floor-320],[h.x+38,b.floor-180],[h.x+43,b.floor]],'#f96d47');r.path([[h.x-22,b.floor],[h.x-15,b.floor-160],[h.x,b.floor-250],[h.x+18,b.floor-140],[h.x+25,b.floor]],'#ffe5a1');c.restore();}}
    }else if(b.id==='orbit-lotus'){
      c.save();c.strokeStyle='#ffc0ef55';c.lineWidth=3;c.setLineDash([8,12]);c.beginPath();c.ellipse(b.x,b.floor-165,325,120,0,0,Math.PI*2);c.stroke();c.restore();
      for(const h of b.hazards){if(paintedBossHazard(r,b,h))continue;r.ellipse(h.x,h.y,29,29,r.gradient(h.x,h.y,30,[[0,'#fff2ff'],[.4,'#ff9de4'],[1,'#a774ff22']]));r.star(h.x,h.y,20,'#ffeaff',r.time*2);}
    }else if(b.phase==='warning'){
      c.save();c.globalAlpha=.17;c.fillStyle='#ffb979';c.fillRect(b.left+35,b.floor-90,b.right-b.left-70,85);c.restore();
      for(let x=b.left+100;x<b.right-60;x+=130)r.path([[x-b.direction*15,b.floor-29],[x+b.direction*15,b.floor-45],[x-b.direction*15,b.floor-61]],'#ffdc9b');
    }
  }
  r.ellipse(b.x,b.floor-4,100,14,'#102b4455');
  if(paintedBoss(r,game))return;
  c.save();c.translate(b.x,b.y);
  if(b.phase==='hurt'&&!r.reduced.matches)c.rotate(Math.sin(b.timer*23)*.08);
  if(b.hitTimer>0)c.globalAlpha=.65;
  const t=r.time,glow=open?'#baffbc':b.phase==='warning'?'#ff977f':b.color;
  if(b.id==='tidebreaker'){
    // Broad copper shell, articulated legs, hydraulic pincers and a glass reactor.
    for(const side of [-1,1])for(let i=0;i<3;i++){
      const wiggle=b.phase==='attack'?Math.sin(t*22+i*2)*10:Math.sin(t*3+i)*3;
      r.line([[side*(25+i*13),13],[side*(52+i*16),24+wiggle],[side*(68+i*14),52]],'#183648',13);
      r.line([[side*(25+i*13),10],[side*(52+i*16),21+wiggle],[side*(68+i*14),48]],'#d89455',7);
    }
    for(const side of [-1,1]){
      const lift=b.phase==='warning'?-27:open?23:0;
      r.line([[side*46,-3],[side*91,-16+lift]],'#233c4c',17);r.ellipse(side*94,-17+lift,13,13,'#e9c07d');
      c.save();c.translate(side*112,-23+lift);c.scale(side,1);
      r.path([[-12,14],[-16,-12],[10,-31],[35,-23],[15,-3],[35,12],[10,26]],'#e18b55','#253b4d',4);
      r.line([[-6,-10],[10,-21],[23,-20]],'#ffd199',4);c.restore();
    }
    r.ellipse(0,0,61,43,r.gradient(0,-10,67,[[0,'#ffda9a'],[.55,'#d57744'],[1,'#713e3e']]));
    for(const x of [-37,37]){r.line([[x,-19],[x,-57]],'#345365',8);r.ellipse(x,-57,14,12,'#243b4c');r.ellipse(x-2,-58,7,5,'#fff8be');}
    r.path([[-26,-32],[0,-47],[26,-32],[18,7],[-18,7]],open?'#1b4c4b':'#496271','#ffcd8a',3);
    for(const x of [-43,43])r.ellipse(x,14,5,5,'#ffdea4');
  }else if(b.id==='prism-warden'){
    // Floating faceted crown, stone shoulders and a split crystal chest.
    for(const side of [-1,1]){
      r.path([[side*22,-30],[side*64,-68],[side*87,-20],[side*64,28],[side*33,12]],'#796aaf','#c8c4ff',3);
      r.path([[side*59,-53],[side*69,-23],[side*60,6],[side*43,-4]],'#a9e8f3');
      r.path([[side*26,25],[side*52,39],[side*56,58],[side*10,58]],'#4f557f','#b1b7ef',3);
    }
    r.path([[-42,-25],[-27,-65],[0,-81],[27,-65],[42,-25],[30,36],[0,48],[-30,36]],'#424e79','#c6ebff',3);
    for(const side of [-1,1])r.path([[side*3,-26],[side*(open?49:30),-41],[side*(open?57:36),12],[side*13,28]],'#9486d1','#d4ccff',2);
    for(let i=-1;i<=1;i++){const x=i*26,y=-86+Math.abs(i)*12;r.path([[x-13,y+13],[x-10,y-13],[x,y-35],[x+12,y-10],[x+13,y+13]],i?'#acb7f0':'#b7f5ff','#f3eeff',2);}
    r.line([[-18,-49],[-8,-45]],'#f1e4ff',4);r.line([[8,-45],[18,-49]],'#f1e4ff',4);
  }else if(b.id==='sunsteel-roc'){
    // Gilded mechanical bird: sunburst wings, hooked beak and a crimson tail.
    const spread=b.phase==='attack'?1.15:open?.45:.85;
    for(const side of [-1,1]){
      c.save();c.scale(side,1);c.rotate(-spread*.3);
      r.path([[18,-22],[65,-54],[139,-39],[105,-12],[137,3],[81,22],[111,37],[42,39],[20,13]],'#bb7547','#ffe5a5',3);
      for(let i=0;i<4;i++)r.line([[43,-25+i*14],[106-i*6,-30+i*17]],i%2?'#f7cc7e':'#ffe9af',5);
      c.restore();
    }
    r.path([[-20,22],[-43,65],[-9,51],[1,72],[19,48],[35,62],[24,14]],'#a84154','#f2b17b',2);
    r.ellipse(0,-2,37,45,r.gradient(0,-12,47,[[0,'#fff2b4'],[.6,'#dba15c'],[1,'#7b4d4a']]));
    r.path([[-24,-31],[-18,-68],[0,-84],[22,-64],[29,-30],[0,-15]],'#e8bc72','#fff1c3',3);
    r.path([[10,-44],[42,-30],[16,-20]],'#b56446','#ffe19d',2);
    r.line([[-13,-49],[0,-45]],'#693747',5);r.ellipse(-4,-47,4,3,'#fff5bc');
    for(const side of [-1,1])r.line([[side*16,28],[side*25,48],[side*42,49]],'#ffdfa0',6);
  }
  if(b.id==='frosthorn'){
    for(const side of [-1,1]){
      r.line([[side*32,16],[side*60,45],[side*73,48]],'#6ba7c0',18);
      r.path([[side*36,-35],[side*82,-38],[side*94,-83],[side*60,-106],[side*67,-68],[side*38,-60]],'#c0fff0','#f3ffff',3);
    }
    r.ellipse(0,-3,64,48,r.gradient(-10,-20,75,[[0,'#f5ffff'],[.5,'#94cbd8'],[1,'#427297']]));
    r.path([[-38,-32],[-26,-67],[0,-88],[26,-67],[38,-32],[0,-13]],'#e2fff7','#7cb9d5',3);
    for(const side of [-1,1]){r.line([[side*12,-44],[side*25,-50]],'#235773',5);r.path([[side*42,5],[side*68,-4],[side*59,25]],'#c6fff7');}
  }
  if(b.id==='furnace-hydra'){
    for(let i=-1;i<=1;i++){
      const x=i*68,y=-78-Math.sin(t*2+i)*8;
      r.line([[i*25,14],[x,-25],[x,y]],'#222f40',24);r.line([[i*25,14],[x,-25],[x,y]],'#b75d49',15);
      r.path([[x-25,y+10],[x-29,y-20],[x+12,y-33],[x+37,y-12],[x+28,y+14]],'#d88955','#ffcc7e',3);
      r.ellipse(x+9,y-9,6,5,'#fff3a3');r.line([[x+16,y+9],[x+33,y+6]],'#422f3c',4);
    }
    r.path([[-65,5],[-45,-20],[45,-20],[65,5],[59,45],[-59,45]],'#4a4c5c','#e1a260',4);
    for(const x of [-43,43]){r.ellipse(x,38,22,22,'#1b2d3b');r.ellipse(x,38,11,11,'#dc915b');}
    for(const x of [-33,33])r.line([[x,-8],[x,26]],'#ffca71',4);
  }
  if(b.id==='orbit-lotus'){
    c.save();c.rotate(open?0:t*.4);for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4);r.path([[0,-20],[-29,-53],[-19,-91],[0,-112],[19,-91],[29,-53]],i%2?'#b9fff0':'#f5b2df','#f4eaff',2);r.line([[0,-35],[0,-88]],'#ffffff88',2);c.restore();}c.restore();
    r.ellipse(0,0,42,42,'#57517e');r.ellipse(0,0,34,34,'#d2cee9');
  }
  // Every machine exposes the same readable target during recovery.
  r.ellipse(0,0,open?34:24,open?34:24,r.gradient(0,0,open?34:24,[[0,glow],[.4,glow+'bb'],[1,glow+'00']]));
  r.ellipse(0,0,19,19,'#183949');r.ellipse(0,0,open?14:9,open?14:9,glow);
  if(!open)r.line([[-14,-14],[14,14]],'#e1d3a3',5);
  else r.star(0,0,9,'#ffffff',0);
  c.restore();
}
