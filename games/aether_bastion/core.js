import {MAPS,TOWERS,RESEARCH,ENEMIES,WAVE_COUNT,towerAvailable,towerStats,upgradeCost,towerInvestment,sellValue,wavePlan} from './catalog.js';
import {worldAt,weatherStats,cacheGold} from './worlds.js';
export const emptyRecords=()=>Object.fromEntries([...Object.keys(MAPS),'wave'].map(k=>[k,0]));
const copy=value=>structuredClone(value);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function routeFor(map){const points=MAPS[map].path.map(([x,z])=>({x,z}));let length=0;const segments=[];for(let i=1;i<points.length;i++){const from=points[i-1],to=points[i],size=distance(from,to);segments.push({from,to,start:length,size});length+=size;}return{segments,length};}
export function routePoint(route,travel){const s=route.segments.find(s=>travel<=s.start+s.size)||route.segments.at(-1),t=Math.max(0,Math.min(1,(travel-s.start)/s.size));return{x:s.from.x+(s.to.x-s.from.x)*t,z:s.from.z+(s.to.z-s.from.z)*t,angle:Math.atan2(s.to.x-s.from.x,s.to.z-s.from.z)};}
export class BastionGame{
  constructor(snapshot=null){this.events=[];this.restore(snapshot);}
  restore(snapshot){this.run=copy(snapshot?.run??null);this.records={...emptyRecords(),...snapshot?.records};this.phase=this.run?.status??'idle';this.enemies=[];this.cooldowns=new Map();this.queue=[];this.elapsed=0;this.spawnClock=0;this.serial=0;this.ability={meteor:0,overdrive:0,boost:0,stasis:0,freeze:0};this.events=[];this.route=routeFor(this.run?.map??'verdant');this.safe=null;this.resetWorld();}
  resetWorld(){this.world=worldAt(this.run?.map??'verdant',(this.run?.wave??0)+1,0);this.cacheClaimed=false;this.strike=null;this.nextStrike=8;}
  stats(tower){return weatherStats(towerStats(this.run,tower),tower,this.world);}
  get cacheAvailable(){return this.phase==='battle'&&!this.cacheClaimed&&this.world.active.some(e=>e.id==='cache');}
  claimCache(){if(!this.cacheAvailable)return false;this.cacheClaimed=true;const gold=cacheGold(this.run.wave+1);this.run.gold+=gold;this.emit('cache-collected',{gold});return true;}
  updateWorld(before){
    this.world=worldAt(this.run.map,this.run.wave+1,this.elapsed);
    for(const event of this.world.schedule){
      if(before<event.start-3&&this.elapsed>=event.start-3)this.emit('world-warning',{event:event.id});
      if(before<event.start&&this.elapsed>=event.start)this.emit('world-event',{event:event.id,wave:this.run.wave+1});
      if(before<event.end&&this.elapsed>=event.end)this.emit('world-end',{event:event.id});
    }
    if(this.strike&&this.elapsed>=this.strike.at){const point=this.strike;this.strike=null;this.enemies.filter(e=>!e.dead&&distance(e,point)<=1.5).forEach(e=>this.hurt(e,80+(this.run.wave+1)*12,'magic',true));this.emit('world-strike',point);}
    if(this.world.active.some(e=>e.id==='lightning')&&this.elapsed>=this.nextStrike){
      this.nextStrike+=5;const target=this.enemies.filter(e=>!e.dead).sort((a,b)=>b.travel-a.travel)[0];
      if(target){this.strike={x:target.x,z:target.z,at:this.elapsed+1};this.emit('strike-warning',this.strike);}
    }
  }
  emit(type,data={}){if(this.events.length<180)this.events.push({type,...data});}
  drain(){return this.events.splice(0);}
  snapshot(){return this.phase==='battle'?copy(this.safe):{version:1,run:copy(this.run),records:copy(this.records)};}
  newRun(map='verdant'){
    if(!Object.hasOwn(MAPS,map))return false;
    this.restore({run:{map,wave:0,health:20,gold:240,insight:2,research:[],towers:[],score:0,status:'build'},records:this.records});this.emit('new');return true;
  }
  canBuild(){return !!this.run&&this.phase==='build';}
  build(pad,type){
    if(!this.canBuild()||!Number.isInteger(pad)||!MAPS[this.run.map].pads[pad]||!towerAvailable(this.run,type)||this.run.towers.some(t=>t.pad===pad)||this.run.gold<TOWERS[type].cost)return false;
    this.run.gold-=TOWERS[type].cost;this.run.towers.push({pad,type,level:1});this.emit('build',{pad,tower:type});return true;
  }
  upgrade(pad){const t=this.run?.towers.find(t=>t.pad===pad);if(!this.canBuild()||!t||t.level>=3||this.run.gold<upgradeCost(t))return false;this.run.gold-=upgradeCost(t);t.level++;this.emit('upgrade',{pad});return true;}
  sell(pad){const t=this.run?.towers.find(t=>t.pad===pad);if(!this.canBuild()||!t)return false;this.run.gold+=sellValue(this.run,t);this.run.towers=this.run.towers.filter(other=>other!==t);this.emit('sell',{pad});return true;}
  research(id){const r=Object.hasOwn(RESEARCH,id)?RESEARCH[id]:null;if(!this.canBuild()||!r||this.run.research.includes(id)||this.run.insight<r.cost||!r.requires.every(id=>this.run.research.includes(id)))return false;this.run.insight-=r.cost;this.run.research.push(id);this.emit('research',{id,track:r.track});return true;}
  startWave(){
    if(!this.canBuild()||this.run.wave>=WAVE_COUNT||!this.run.towers.some(t=>t.type!=='relay'))return false;
    this.safe=this.snapshot();this.phase='battle';this.queue=wavePlan(this.run.wave+1,this.run.map);this.spawnClock=.45;this.elapsed=0;this.ability={meteor:0,overdrive:0,boost:0,stasis:0,freeze:0};this.cooldowns.clear();this.resetWorld();this.emit('wave-start',{wave:this.run.wave+1});return true;
  }
  spawn(type){
    const wave=this.run.wave+1,definition=ENEMIES[type],hp=Math.round((32+wave*5)*1.115**(wave-1)*definition.hp*MAPS[this.run.map].hp);
    const e={id:++this.serial,type,hp,maxHp:hp,travel:0,...routePoint(this.route,0),slow:0,gravity:0,poison:0,poisonDps:0,burn:0,burnDps:0,speed:(.9+wave*.012)*definition.speed,dead:false};this.enemies.push(e);this.emit('spawn',{id:e.id});
  }
  hurt(enemy,damage,kind='magic',pierce=false){
    if(enemy.dead)return;const def=ENEMIES[enemy.type],has=id=>this.run.research.includes(id);
    const resistance=kind==='magic'?def.ward:Math.max(0,def.armor-(enemy.poison>0&&has('corrosion')?.25:0));
    const exposed=enemy.gravity>0?1.2:1,brittle=kind==='magic'&&enemy.slow>0&&has('permafrost')?1.2:1;
    enemy.hp-=damage*(pierce?1:1-resistance)*exposed*brittle;
    if(enemy.hp<=0){enemy.dead=true;const wave=this.run.wave+1,gold=Math.floor((6+Math.floor(wave/3))*(enemy.type==='boss'?6:1)*(this.run.research.includes('automation')?1.2:1)*this.world.bounty);this.run.gold+=gold;this.run.score+=Math.round((enemy.type==='boss'?500:25+wave*4)*MAPS[this.run.map].reward);this.emit('kill',{x:enemy.x,z:enemy.z,gold,boss:enemy.type==='boss'});}
  }
  fire(tower){
    if(tower.type==='relay')return false;
    const stats=this.stats(tower),[x,z]=MAPS[this.run.map].pads[tower.pad],origin={x,z};
    const inRange=this.enemies.filter(e=>!e.dead&&distance(origin,e)<=stats.range).sort((a,b)=>b.travel-a.travel),target=inRange[0];if(!target)return false;
    const hits=[target];
    if(tower.type==='storm'){let last=target;for(let i=0;i<(this.run.research.includes('conductivity')?5:3);i++){const next=this.enemies.filter(e=>!e.dead&&!hits.includes(e)&&distance(last,e)<2.2).sort((a,b)=>distance(last,a)-distance(last,b))[0];if(!next)break;hits.push(next);last=next;}}
    else if(['mortar','ember','venom','void'].includes(tower.type)){const radius=tower.type==='mortar'?(this.run.research.includes('shrapnel')?1.8:1.35):tower.type==='ember'?.65:tower.type==='venom'?.8:1.15;hits.push(...this.enemies.filter(e=>!e.dead&&e!==target&&distance(e,target)<=radius));}
    else if(tower.type==='rail'){const dx=target.x-x,dz=target.z-z,length=Math.hypot(dx,dz)||1;hits.push(...this.enemies.filter(e=>{const px=e.x-x,pz=e.z-z,along=(px*dx+pz*dz)/length;return!e.dead&&e!==target&&along>=0&&along<=stats.range&&Math.abs(px*dz-pz*dx)/length<.42;}));}
    else if(tower.type==='flame'){const dx=target.x-x,dz=target.z-z,len=Math.hypot(dx,dz)||1;hits.push(...inRange.filter(e=>e!==target&&((e.x-x)*dx+(e.z-z)*dz)/(Math.max(.001,distance(origin,e))*len)>.72));}
    this.emit('shot',{pad:tower.pad,tower:tower.type,level:tower.level,from:origin,to:{x:target.x,z:target.z},hits:hits.map(e=>({x:e.x,z:e.z}))});
    hits.forEach((e,i)=>{
      this.hurt(e,stats.damage*(tower.type==='storm'?(this.run.research.includes('conductivity')?.9:.83)**i:1),stats.track==='magic'?'magic':'physical',tower.type==='rail');
      if(e.dead)return;
      if(tower.type==='frost')e.slow=this.run.research.includes('archmage')?3.6:2.3;
      if(tower.type==='void')e.gravity=2;
      if(tower.type==='venom'){e.poison=this.run.research.includes('corrosion')?6:4;e.poisonDps=Math.max(e.poisonDps,stats.damage/this.world.magicDamage*1.75);}
      // Store undampened burn strength; live tides affect each damage tick once.
      if(tower.type==='flame'){e.burn=this.run.research.includes('napalm')?5:3;e.burnDps=Math.max(e.burnDps,stats.damage/this.world.flameDamage*.35*(this.run.research.includes('napalm')?1.5:1));}
    });
    return true;
  }
  cast(kind,point){
    if(this.phase!=='battle'||!['meteor','overdrive','stasis'].includes(kind)||!this.run.research.includes(kind==='stasis'?'chronostasis':kind)||this.ability[kind]>0)return false;
    if(kind==='meteor'){
      if(!point||![point.x,point.z].every(Number.isFinite)||Math.abs(point.x)>7||Math.abs(point.z)>5)return false;
      this.enemies.filter(e=>distance(e,point)<=2.5).forEach(e=>this.hurt(e,300+(this.run.wave+1)*32,'magic',true));this.ability.meteor=32;this.emit('meteor',point);
    }else if(kind==='stasis'){this.ability.stasis=40;this.ability.freeze=4;this.emit('stasis');
    }else{this.ability.overdrive=36;this.ability.boost=8;this.emit('overdrive');}
    return true;
  }
  remember(){const r=this.run;this.records[r.map]=Math.max(this.records[r.map],r.score);this.records.wave=Math.max(this.records.wave,r.wave);}
  finish(won){
    this.phase=won?'won':'lost';this.run.status=this.phase;this.run.health=Math.max(0,this.run.health);this.remember();this.enemies=[];this.queue=[];this.resetWorld();this.emit('finish',{won,score:this.run.score});
  }
  step(dt){
    if(this.phase!=='battle'||!(dt>0)||dt>.1)return;
    const before=this.elapsed;this.elapsed+=dt;this.updateWorld(before);for(const key of ['meteor','overdrive','boost','stasis','freeze'])this.ability[key]=Math.max(0,this.ability[key]-dt*(['boost','freeze'].includes(key)?1:this.world.cooldownRate));
    this.spawnClock-=dt;if(this.queue.length&&this.spawnClock<=0){this.spawn(this.queue.shift());this.spawnClock+=Math.max(.34,.9-this.run.wave*.022);}
    for(const e of this.enemies){
      if(e.dead)continue;
      if(this.world.regeneration)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*this.world.regeneration*dt);
      if(e.poison>0){this.hurt(e,e.poisonDps*this.world.poisonDamage*Math.min(dt,e.poison),'magic');e.poison=Math.max(0,e.poison-dt);if(!e.poison)e.poisonDps=0;}
      if(e.burn>0){this.hurt(e,e.burnDps*this.world.flameDamage*Math.min(dt,e.burn),'physical');e.burn=Math.max(0,e.burn-dt);if(!e.burn)e.burnDps=0;}
      if(e.dead)continue;
      e.slow=Math.max(0,e.slow-dt);e.gravity=Math.max(0,e.gravity-dt);
      const speed=Math.min(e.slow>0?.5:1,e.gravity>0?.45:1,this.ability.freeze>0?.2:1);
      e.travel+=dt*e.speed*speed*this.world.enemySpeed;Object.assign(e,routePoint(this.route,e.travel));
      if(e.travel>=this.route.length){e.dead=true;this.run.health-=ENEMIES[e.type].leak;this.emit('leak',{damage:ENEMIES[e.type].leak});}
    }
    if(this.run.health<=0){this.finish(false);return;}
    for(const tower of this.run.towers){const remaining=(this.cooldowns.get(tower.pad)??0)-dt*(this.ability.boost>0?2:1);if(remaining<=0&&this.fire(tower))this.cooldowns.set(tower.pad,this.stats(tower).interval);else this.cooldowns.set(tower.pad,Math.max(0,remaining));}
    this.enemies=this.enemies.filter(e=>!e.dead);
    if(!this.queue.length&&!this.enemies.length){
      this.run.wave++;const reward=45+this.run.wave*4;this.run.gold+=reward;this.run.insight+=this.run.wave%8===0?3:1;this.run.score+=Math.round((120+this.run.health*8+this.run.wave*20+Math.max(0,Math.floor((55-this.elapsed)*4)))*MAPS[this.run.map].reward);this.remember();
      this.emit('wave-end',{wave:this.run.wave,gold:reward,insight:this.run.wave%8===0?3:1});
      if(this.run.wave===WAVE_COUNT)this.finish(true);else{this.phase='build';this.run.status='build';this.resetWorld();}
    }
  }
}
