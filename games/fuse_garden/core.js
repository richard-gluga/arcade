import {SIZE,STAGES,WORLDS,ENEMIES,DIRECTIONS,POWERUPS} from './catalog.js';
import {stoneLayout,initWorld,tickWorld,bossAttack,warnCells} from './world-systems.js';
export const key=(x,y)=>`${x},${y}`;
export function random(seed){let n=seed>>>0;return()=>{n+=0x6D2B79F5;let t=n;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
export const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
export class GardenGame{
  constructor(){this.phase='idle';this.events=[];this.id=0;}
  emit(type,data={}){this.events.push({...data,type});}
  drain(){return this.events.splice(0);}
  start({stage=0,mode='solo',characters=['sprout','ember'],score=0,seed=STAGES[stage]?.seed,weatherSeed=seed^0x51a7}={}){
    if(!STAGES[stage]||!['solo','coop','versus'].includes(mode))return false;
    this.stage=stage;this.mode=mode;this.characters=[...characters];this.score=score;this.elapsed=0;this.time=mode==='versus'?150:STAGES[stage].time;this.phase='playing';this.events=[];this.rng=random(seed);this.id=0;
    this.bombs=[];this.flames=[];this.items=[];this.enemies=[];this.damageTaken=0;this.result=null;this.collapseRing=0;
    this.players=[this.player(0,1,1,characters[0])];if(mode!=='solo')this.players.push(this.player(1,mode==='versus'?11:1,9,characters[1]));
    const safe=new Set();for(const p of this.players)for(let x=1;x<SIZE.w-1;x++)for(let y=1;y<SIZE.h-1;y++)if(Math.abs(x-p.x)+Math.abs(y-p.y)<=2)safe.add(key(x,y));
    this.grid=stoneLayout(stage,mode==='versus');
    for(let y=1;y<10;y++)for(let x=1;x<12;x++)if(this.grid[y][x]===0&&!safe.has(key(x,y))&&this.rng()<STAGES[stage].density)this.grid[y][x]=2;
    if(mode==='versus')for(let y=1;y<10;y++)for(let x=1;x<12;x++)if(y*13+x<(10-y)*13+12-x)this.grid[10-y][12-x]=this.grid[y][x];
    this.exit={x:11,y:9};if(mode!=='versus')this.grid[9][11]=2;
    if(mode!=='versus'){
      const cells=[];for(let y=1;y<10;y++)for(let x=1;x<12;x++)if(this.grid[y][x]!==1&&this.players.every(p=>distance(p,{x,y})>=6)&&!(x===11&&y===9))cells.push({x,y});
      for(let n=0;n<STAGES[stage].enemies;n++){
        const i=Math.floor(this.rng()*cells.length),c=cells.splice(i,1)[0];if(!c)break;this.grid[c.y][c.x]=0;
        const world=WORLDS[STAGES[stage].world],kind=STAGES[stage].boss&&n===0?'guardian':world.enemies[n%world.enemies.length];
        const hp=kind==='guardian'?world.bossHp:ENEMIES[kind].hp;
        this.enemies.push({id:'e'+n,...c,fromX:c.x,fromY:c.y,cooldown:1+n*.12,duration:.6,kind,hp,maxHp:hp,invincible:0,bombTimer:4+n,attackTimer:4+n,attackCount:0,rooted:0,enraged:false});
      }
    }else{for(const c of [{x:3,y:1},{x:9,y:9},{x:1,y:7},{x:11,y:3}]){this.grid[c.y][c.x]=0;this.items.push({...c,type:'bomb',born:0});}}
    // First soft block in each spawn lane always offers a useful upgrade.
    this.drops=new Map();let n=0;for(let y=1;y<10;y++)for(let x=1;x<12;x++)if(this.grid[y][x]===2)this.drops.set(key(x,y),n++<3?['bomb','flame','shield'][n-1]:this.rng()<.56?Object.keys(POWERUPS)[Math.floor(this.rng()*8)]:null);
    if(mode==='versus')for(const [cell,drop] of this.drops){const [x,y]=cell.split(',').map(Number);if(y*13+x<(10-y)*13+12-x)this.drops.set(key(12-x,10-y),drop);}
    if(mode!=='versus'&&STAGES[stage].boss){for(const p of this.players){p.capacity=2;p.range=3;p.shield=1;}for(const [x,y,type] of [[2,1,'remote'],[2,9,'heart'],[10,5,'flame']]){this.grid[y][x]=0;this.items.push({x,y,type,born:0});}}
    initWorld(this,random(weatherSeed));this.emit('start');return true;
  }
  player(id,x,y,character){return{id,x,y,fromX:x,fromY:y,character,hp:3,capacity:1,range:2,speed:0,shield:0,kick:false,remote:false,pierce:false,cooldown:0,duration:.17,invincible:2,alive:true,facing:1,slow:0,flowCooldown:0};}
  tile(x,y){return this.grid[y]?.[x]??1;}
  bombAt(x,y){return this.bombs.find(b=>b.x===x&&b.y===y);}
  move(p,dir){
    if(this.phase!=='playing'||!p?.alive||p.cooldown>0||!DIRECTIONS[dir])return false;
    const [dx,dy]=DIRECTIONS[dir],x=p.x+dx,y=p.y+dy;p.facing=dir;
    if(this.tile(x,y)!==0)return false;
    const bomb=this.bombAt(x,y);if(bomb){if(!p.kick||!this.slide(bomb,dx,dy))return false;bomb.slide=[dx,dy];bomb.slideTime=.11;this.emit('kick',{x,y});}
    p.fromX=p.x;p.fromY=p.y;p.x=x;p.y=y;p.duration=(.17-p.speed*.025)*(p.slow>0?1.65:1);p.cooldown=p.duration;
    this.collect(p);return true;
  }
  slide(b,dx,dy){const x=b.x+dx,y=b.y+dy;if(this.tile(x,y)!==0||this.bombAt(x,y)||this.players.some(p=>p.alive&&p.x===x&&p.y===y)||this.enemies.some(e=>e.x===x&&e.y===y))return false;b.x=x;b.y=y;return true;}
  place(index){
    const p=this.players[index];if(this.phase!=='playing'||!p?.alive||this.bombAt(p.x,p.y)||this.bombs.filter(b=>b.owner===index).length>=p.capacity)return false;
    this.bombs.push({id:++this.id,x:p.x,y:p.y,owner:index,range:p.range,pierce:p.pierce,remote:p.remote,fuse:p.remote?7:2.5,age:0,slide:null});this.emit('plant',{x:p.x,y:p.y,player:index});return true;
  }
  detonate(index){let success=false;for(const b of this.bombs)if(b.owner===index&&b.remote&&b.age>=.2){b.fuse=0;success=true;}return success;}
  blastCells(b){const cells=[{x:b.x,y:b.y}];for(const [dx,dy] of DIRECTIONS)for(let i=1;i<=b.range;i++){const x=b.x+dx*i,y=b.y+dy*i,tile=this.tile(x,y);if(tile===1)break;cells.push({x,y});if(tile===2&&!b.pierce)break;}return cells;}
  explode(b){
    if(!this.bombs.includes(b))return;this.bombs.splice(this.bombs.indexOf(b),1);const cells=this.blastCells(b);
    for(const c of cells){this.flames.push({...c,ttl:.58,owner:b.owner});if(this.tile(c.x,c.y)===2){this.grid[c.y][c.x]=0;this.score+=this.mode==='versus'?0:20;const drop=this.drops.get(key(c.x,c.y));if(drop)this.items.push({...c,type:drop,born:this.elapsed+.65});this.emit('crate',c);}const next=this.bombAt(c.x,c.y);if(next)next.fuse=0;}
    this.emit('blast',{x:b.x,y:b.y,cells,enemy:b.owner<0});
  }
  collect(p){
    if(!p.alive)return;
    const i=this.items.findIndex(it=>it.x===p.x&&it.y===p.y&&it.born<=this.elapsed);if(i<0)return;const item=this.items.splice(i,1)[0];
    if(item.type==='bomb')p.capacity=Math.min(5,p.capacity+1);if(item.type==='flame')p.range=Math.min(6,p.range+1);if(item.type==='speed')p.speed=Math.min(3,p.speed+1);if(item.type==='shield')p.shield=1;if(item.type==='heart')p.hp=Math.min(3,p.hp+1);if(['kick','remote','pierce'].includes(item.type))p[item.type]=true;
    if(this.mode!=='versus')this.score+=50;this.emit('pickup',{x:item.x,y:item.y,powerup:item.type,player:p.id});
  }
  danger(){const s=new Set(this.flames.map(f=>key(f.x,f.y)));for(const b of this.bombs)if(b.fuse<1.6)for(const c of this.blastCells(b))s.add(key(c.x,c.y));return s;}
  step(dt,inputs=[]){
    if(this.phase!=='playing')return;dt=Math.max(0,Math.min(.05,dt));this.elapsed+=dt;this.time=Math.max(0,this.time-dt);
    for(const p of this.players){p.cooldown=Math.max(0,p.cooldown-dt);p.invincible=Math.max(0,p.invincible-dt);p.slow=Math.max(0,p.slow-dt);p.flowCooldown=Math.max(0,p.flowCooldown-dt);if(inputs[p.id]!==undefined&&inputs[p.id]!==null)this.move(p,inputs[p.id]);this.collect(p);}
    for(const f of this.flames)f.ttl-=dt;this.flames=this.flames.filter(f=>f.ttl>0);
    for(const b of this.bombs){b.fuse-=dt;b.age+=dt;if(b.slide){b.slideTime-=dt;if(b.slideTime<=0){if(!this.slide(b,...b.slide))b.slide=null;b.slideTime=.11;}}if(this.flames.some(f=>f.x===b.x&&f.y===b.y))b.fuse=0;}
    let due;while((due=this.bombs.find(b=>b.fuse<=0)))this.explode(due);
    tickWorld(this,dt);
    const danger=this.danger();for(const h of this.hazards)if(h.damage)danger.add(key(h.x,h.y));
    for(const e of this.enemies){
      e.invincible=Math.max(0,e.invincible-dt);e.cooldown-=dt;e.bombTimer-=dt;e.attackTimer-=dt;e.rooted=Math.max(0,(e.rooted||0)-dt);
      if(e.kind==='guardian'){
        if(!e.enraged&&e.hp<=e.maxHp/2){e.enraged=true;this.emit('boss-phase',{x:e.x,y:e.y,world:WORLDS[STAGES[this.stage].world].id});}
        if(e.attackTimer<=0)bossAttack(this,e);
      }else if(e.attackTimer<=0)this.enemySpecial(e);
      if(e.cooldown<=0&&e.rooted<=0)this.moveEnemy(e,danger);
      if(['bomber','beetle'].includes(e.kind)&&e.bombTimer<=0&&!this.bombAt(e.x,e.y)){this.bombs.push({id:++this.id,x:e.x,y:e.y,owner:-1,range:e.kind==='beetle'?3:2,pierce:false,fuse:3.2,age:0});e.bombTimer=6;}
    }
    for(const e of [...this.enemies])if(e.invincible<=0&&this.flames.some(f=>f.x===e.x&&f.y===e.y)){e.hp--;e.invincible=.85;this.emit('hit',{x:e.x,y:e.y});if(e.hp<=0){this.enemies.splice(this.enemies.indexOf(e),1);this.score+=e.kind==='guardian'?1500:250;this.emit('enemy-down',{x:e.x,y:e.y});if(e.kind==='guardian')this.emit('boss-defeated',{world:WORLDS[STAGES[this.stage].world].id,stage:this.stage+1});}}
    for(const p of this.players)if(p.alive&&p.invincible<=0&&(this.flames.some(f=>f.x===p.x&&f.y===p.y)||this.enemies.some(e=>e.x===p.x&&e.y===p.y)))this.hit(p);
    if(this.mode==='versus'){
      // Final thirty seconds close one ring every six seconds, with a visible warning.
      const ring=this.time<=30?Math.min(4,1+Math.floor((30-this.time)/6)):0;
      if(ring>this.collapseRing){this.collapseRing=ring;this.emit('collapse',{ring});}
      for(const p of this.players)if(p.alive&&ring>0&&(p.x<=ring||p.x>=12-ring||p.y<=ring||p.y>=10-ring)){p.hp=0;p.alive=false;this.emit('hurt',{player:p.id,x:p.x,y:p.y});}
      const alive=this.players.filter(p=>p.alive);if(alive.length<2||this.time===0)this.finish(alive.length===1?'won':'draw',alive.length===1?alive[0].id:null);
    }else if(!this.players.some(p=>p.alive)||this.time===0)this.finish('lost');
    else if(!this.enemies.length&&this.tile(this.exit.x,this.exit.y)===0&&this.players.some(p=>p.alive&&p.x===this.exit.x&&p.y===this.exit.y))this.finish('won');
    this.score=Math.min(10_000_000,this.score);
  }
  moveEnemy(e,danger){
    const choices=DIRECTIONS.map(([dx,dy],dir)=>({x:e.x+dx,y:e.y+dy,dir})).filter(c=>(this.tile(c.x,c.y)===0||ENEMIES[e.kind]?.phase&&this.tile(c.x,c.y)===2)&&!this.bombAt(c.x,c.y));
    const safe=choices.filter(c=>!danger.has(key(c.x,c.y)));let pool=e.kind!=='slime'&&safe.length?safe:choices;
    if(pool.length){if(e.kind!=='slime'&&this.rng()<.65){const targets=this.players.filter(p=>p.alive);pool.sort((a,b)=>Math.min(...targets.map(p=>distance(p,a)))-Math.min(...targets.map(p=>distance(p,b))));pool=pool.slice(0,1);}let c=pool[Math.floor(this.rng()*pool.length)];if(['frostling','falcon'].includes(e.kind)&&this.rng()<.45){const [dx,dy]=DIRECTIONS[c.dir],far={x:c.x+dx,y:c.y+dy,dir:c.dir};if(this.tile(far.x,far.y)===0&&!this.bombAt(far.x,far.y)&&!danger.has(key(far.x,far.y)))c=far;}if(e.kind==='cinder'&&this.rng()<.35)warnCells(this,[{x:e.x,y:e.y}],'lava',{delay:1.5,ttl:1,source:e.id});e.fromX=e.x;e.fromY=e.y;e.x=c.x;e.y=c.y;e.facing=c.dir;}
    e.duration=e.kind==='guardian'?(e.enraged?.52:.72):(ENEMIES[e.kind]?.speed??.64);e.cooldown=e.duration+this.rng()*.12;
  }
  enemySpecial(e){
    const targets=this.players.filter(p=>p.alive);if(!targets.length)return;const p=targets.reduce((a,b)=>distance(e,a)<distance(e,b)?a:b);e.attackTimer=5+this.rng()*2;
    if(distance(e,p)>7)return;
    if(e.kind==='warden')warnCells(this,[{x:p.x,y:p.y}],'ice',{delay:1.8,ttl:.8,source:e.id});
    if(e.kind==='dancer')warnCells(this,[{x:p.x,y:p.y}],'current',{delay:1.8,ttl:1,damage:false,dx:p.x>6?-1:1,source:e.id});
    if(e.kind==='crab'&&distance(e,p)<4)warnCells(this,DIRECTIONS.map(([dx,dy])=>({x:e.x+dx,y:e.y+dy})),'water',{delay:1.5,ttl:.7,source:e.id});
    if(e.kind==='wisp')warnCells(this,[{x:p.x,y:p.y},{x:p.x-1,y:p.y},{x:p.x+1,y:p.y}],'electric',{delay:1.8,ttl:.65,source:e.id});
  }
  hit(p){if(p.shield){p.shield=0;p.invincible=1.8;this.emit('shield',{x:p.x,y:p.y});return;}p.hp--;this.damageTaken++;p.invincible=1.8;if(p.hp<=0)p.alive=false;this.emit('hurt',{player:p.id,x:p.x,y:p.y});}
  finish(outcome,winner=null){if(this.phase!=='playing')return false;this.phase='result';if(outcome==='won'&&this.mode!=='versus')this.score=Math.min(10_000_000,this.score+1000+Math.floor(this.time)*10+this.players.filter(p=>p.alive).reduce((n,p)=>n+p.hp*100,0));this.result={outcome,winner,score:this.score,stars:outcome==='won'?1+(this.damageTaken===0?1:0)+(this.time>STAGES[this.stage].time*.35?1:0):0};this.emit('finish',this.result);return true;}
}
