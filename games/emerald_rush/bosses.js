// Fixed-step encounters. No browser APIs, persistence, or network side effects.
export const BOSS_TYPES = Object.freeze({
  coast: {id:'tidebreaker', name:'Tidebreaker', title:'THE BREAKWATER MACHINE', hp:4, color:'#ffb86c', hint:'Jump over the charge. Strike when its core opens.'},
  crystal: {id:'prism-warden', name:'Prism Warden', title:'KEEPER OF THE HOLLOW', hp:5, color:'#a8edff', hint:'Move out of the marked columns. Strike the exposed core.'},
  citadel: {id:'sunsteel-roc', name:'Sunsteel Roc', title:'SOVEREIGN OF THE SKY', hp:6, color:'#ffe297', hint:'Jump over the low dive. Strike when it lands.'},
  aurora: {id:'frosthorn', name:'Frosthorn', title:'GUARDIAN OF THE AURORA', hp:5, color:'#b6fff0', hint:'Dodge the marked landing, then jump the ice waves.'},
  cinder: {id:'furnace-hydra', name:'Furnace Hydra', title:'HEART OF THE FOUNDRY', hp:6, color:'#ffb073', hint:'Find a gap between the furnace vents. Strike as it cools.'},
  orbit: {id:'orbit-lotus', name:'Orbit Lotus', title:'THE CELESTIAL GARDENER', hp:6, color:'#ffc0ef', hint:'Keep clear of its orbiting satellites. Strike when it descends.'},
});
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function makeBoss(level) {
  const spec=level.BOSS;
  return {...spec, hp:spec.hp, maxHp:spec.hp, phase:'dormant', timer:0, duration:0, cycle:0,
    x:(spec.left+spec.right)/2, y:spec.floor-60, from:0, target:0, direction:-1,
    hitTimer:0, hazards:[], supplies:[150,450,750].map(dx=>({x:spec.left+dx,y:spec.floor-55,taken:false}))};
}
export const bossActive=b=>b.phase!=='dormant'&&b.phase!=='defeated';
export function bossHint(b) {
  if(b.phase==='defeated')return 'BOSS DEFEATED · Finish gate open →';
  if(b.phase==='intro')return b.hint;
  if(b.phase==='recovery')return 'CORE OPEN · Jump or roll into the glowing core!';
  if(b.phase==='hurt')return 'Direct hit! Get ready for the next attack.';
  if(b.id==='frosthorn')return 'ICE STOMP · Dodge the landing. Jump the spreading waves!';
  if(b.id==='furnace-hydra')return 'VENT BURST · Stand between the marked furnace jets!';
  if(b.id==='orbit-lotus')return 'SATELLITE SWEEP · Stay near an arena edge until it lands!';
  return b.id==='prism-warden'?'SHARD RAIN · Keep clear of the marked columns!':b.id==='sunsteel-roc'?'LOW DIVE · Jump over its wings!':'CHARGE · Jump over the armored claws!';
}
function phase(b,name,duration){b.phase=name;b.timer=0;b.duration=duration;}
function warn(game) {
  const b=game.boss,p=game.player;
  b.cycle++;b.direction=b.cycle%2?-1:1;
  b.from=b.direction<0?b.right-140:b.left+140;b.target=b.direction<0?b.left+140:b.right-140;
  b.x=b.id==='prism-warden'?(b.left+b.right)/2:b.from;
  b.y=b.floor-(b.id==='sunsteel-roc'?230:60);
  b.hazards=b.id==='prism-warden'?[-180,0,180].map(dx=>({x:clamp(p.x+dx,b.left+65,b.right-65),y:b.floor-390,age:0,landed:false})):[];
  if(b.id==='frosthorn')b.target=clamp(p.x,b.left+220,b.right-220);
  if(b.id==='furnace-hydra'){b.x=(b.left+b.right)/2;b.hazards=[140,440,740].map(dx=>({x:b.left+dx+(b.cycle%2?0:60),y:b.floor}));}
  if(b.id==='orbit-lotus'){b.x=(b.left+b.right)/2;b.y=b.floor-210;}
  phase(b,'warning',b.hp<=2?.85:1.15);game.event('boss_warning');
}
function strike(game) {
  const b=game.boss,p=game.player;
  b.hp--;b.hitTimer=.3;b.hazards=[];
  p.vy=-560;p.vx=(p.x<b.x?-1:1)*290;p.grounded=false;p.support=null;p.coyote=0;p.jumpCut=false;p.invincible=Math.max(p.invincible,.9);
  game.burst(b.x,b.y,b.color,28,240);game.event('boss_hit');
  if(b.hp===0){phase(b,'defeated',0);game.score+=2500;game.popup(b.x,b.y-100,'BOSS DOWN! +2500',b.color);game.burst(b.x,b.y,'#fff3a4',44,330);game.event('boss_defeated');}
  else phase(b,'hurt',.9);
}
export function updateBoss(game,dt) {
  const b=game.boss,p=game.player;
  if(b.phase==='defeated')return;
  if(b.phase==='dormant'){
    if(p.x<b.left)return;
    phase(b,'intro',1.6);game.cameraSnap=true;game.event('boss_start');
  }
  // Solid arena walls also stop airborne/high-speed attempts to skip the fight.
  const nextX=clamp(p.x,b.left+24,b.right-24);
  if(nextX!==p.x){p.x=nextX;p.vx=0;}
  b.timer+=dt;b.hitTimer=Math.max(0,b.hitTimer-dt);
  for(const ring of b.supplies)if(!ring.taken&&Math.abs(p.x-ring.x)<32&&Math.abs(p.y-ring.y)<45){
    ring.taken=true;game.rings+=3;game.event('ring');game.popup(ring.x,ring.y-30,'+3 SHIELD RINGS');
  }
  // Supply rings protect retries but never increase the score or collected-ring record.
  if(b.phase==='intro'||b.phase==='hurt'){if(b.timer>=b.duration)warn(game);return;}
  if(b.phase==='warning'){
    if(b.timer>=b.duration)phase(b,'attack',({'prism-warden':1.3,'sunsteel-roc':1.4,frosthorn:2.2,'furnace-hydra':1.6,'orbit-lotus':2.8})[b.id]||1.2);
    return;
  }
  if(b.phase==='attack'){
    const t=clamp(b.timer/b.duration,0,1);
    if(b.id==='prism-warden'){
      for(const h of b.hazards){h.age+=dt;h.y+=470*dt;if(h.y>=b.floor-16){if(!h.landed)game.burst(h.x,b.floor-15,b.color,8,100);h.landed=true;}
        if(!h.landed&&Math.abs(p.x-h.x)<36&&Math.abs(p.y-h.y)<50)game.hurt(h.x);}
    }else if(b.id==='frosthorn'){
      const leap=clamp(b.timer/.9,0,1);b.x=b.from+(b.target-b.from)*leap;b.y=b.floor-60-Math.sin(leap*Math.PI)*280;
      if(b.timer>=.9){
        if(!b.hazards.length){b.hazards=[-1,1].map(direction=>({x:b.target,y:b.floor-23,direction}));game.burst(b.x,b.floor-10,b.color,20,180);}
        for(const h of b.hazards){h.x+=h.direction*560*dt;if(Math.abs(p.x-h.x)<32&&Math.abs(p.y-h.y)<39)game.hurt(h.x);}
      }
    }else if(b.id==='furnace-hydra'){
      for(const h of b.hazards)if(Math.abs(p.x-h.x)<48&&p.y>b.floor-310)game.hurt(h.x);
    }else if(b.id==='orbit-lotus'){
      b.y=b.floor-210;b.hazards=[0,1,2].map(i=>{const a=b.timer*2.3+i*Math.PI*2/3;return{x:b.x+Math.cos(a)*325,y:b.floor-165+Math.sin(a)*120};});
      for(const h of b.hazards)if(Math.abs(p.x-h.x)<40&&Math.abs(p.y-h.y)<40)game.hurt(h.x);
    }else{
      b.x=b.from+(b.target-b.from)*t;
      b.y=b.floor-(b.id==='sunsteel-roc'?60+170*Math.max(0,1-t*5):60);
    }
    if(b.timer>=b.duration){b.hazards=[];b.y=b.floor-60;phase(b,'recovery',3.2);}
  }else if(b.phase==='recovery'&&b.timer>=b.duration){warn(game);return;}
  if(game.respawnTimer)return;
  const touching=Math.abs(p.x-b.x)<68&&Math.abs(p.y-b.y)<56;
  if(touching){
    if(b.phase==='recovery'&&p.rolling&&(!p.grounded||Math.abs(p.vx)>170))strike(game);
    else game.hurt(b.x);
  }
}
