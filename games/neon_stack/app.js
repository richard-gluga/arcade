import {createGameAnalytics} from './arcade-sdk.js';
import {mountGameMenu,createProgressStorage,createGameSaves,createGameScores} from './arcade-sdk.js';
import {adapter,captureRun,restoreRun,normalizeBests,emptyState} from './cloud-state.js';
import { Game, COLORS, SHAPES, COLS, ROWS } from './game.js';
import { ArcadeAudio } from './audio.js?v=journey-1';
import {LEVELS,levelFor,journeyGoals} from './levels.js';
import { ClearRewards } from './rewards.js';
import { Flow } from './flow.js';
import { Atmosphere } from './atmosphere.js';
import { DepthScene } from './depth.js';

const $=id=>document.getElementById(id);
let saves=null,arcadeMenu=null,cloudLoading=true,resetting=false,checkpointQueued=false;
const arcadeProgress=createProgressStorage({gameId:'neon-stack',keys:['neon-stack-bests','neon-stack-run']});
const storageFor=key=>['neon-stack-bests','neon-stack-run'].includes(key)?arcadeProgress:localStorage;
const safeRead=(key,fallback)=>{try{return JSON.parse(storageFor(key).getItem(key))??fallback;}catch{return fallback;}};
const safeWrite=(key,value)=>{if(saves&&key==='neon-stack-bests')return;try{storageFor(key).setItem(key,JSON.stringify(value));}catch{}};
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion=motionPreference.matches;
motionPreference.addEventListener('change',event=>{reducedMotion=event.matches;});
const stored=safeRead('neon-stack-settings',{});
const settings={music:stored.music!==false,sound:stored.sound!==false,effects:typeof stored.effects==='boolean'?stored.effects:!reducedMotion,volume:Number.isFinite(stored.volume)?Math.max(0,Math.min(1,stored.volume)):.55};
const savedBests=safeRead('neon-stack-bests',{}),bests=savedBests&&typeof savedBests==='object'?savedBests:{};
const audio=new ArcadeAudio();audio.musicEnabled=settings.music;audio.sfxEnabled=settings.sound;audio.volume=settings.volume;
const game=new Game(),flow=new Flow();
const analytics=createGameAnalytics({gameId:'neon-stack',isPlaying:()=>game.status==='playing'&&!cloudLoading&&!resetting,mode:()=>game.mode});
const board=$('board'),ctx=board.getContext('2d'),fctx=$('effects').getContext('2d');
const holdCtx=$('hold').getContext('2d'),nextCtx=$('next').getContext('2d');
const atmosphere=new Atmosphere($('ambient'));
const depthScene=new DepthScene($('depth-scene'));
const rewards=new ClearRewards({layer:$('score-rewards'),frame:$('board-frame'),hud:$('boost-hud'),label:$('boost-label'),timer:$('boost-timer'),meter:$('boost-meter'),score:$('score')});
let selectedMode='journey',particles=[],trails=[],lastUI='',lastAbilities='',lastPreviews='',pendingAction=null,resumeAfterMenu=false;
let ambientClock=0,lastFlowUI=0,audioClock=0;
const suppressedClose=new Set(),pressed=new Set();
let horizontal=0,repeatClock=0,repeating=false;
const scoreText=n=>Math.max(0,Number(n)||0).toString().padStart(6,'0');
const timeText=ms=>{const n=Math.max(0,Math.floor(ms/1000));return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;};
const hue=()=>(game.mode==='journey'?levelFor(game).hue:170)+flow.intensity*(game.journey?.stage===3?32:game.journey?.stage===2?52:128);
const focusBoard=()=>board.focus({preventScroll:true});

function syncWorld(){
  const theme=game.mode==='journey'?levelFor(game).id:'circuit';
  document.body.dataset.world=theme;document.body.classList.toggle('journey-mode',game.mode==='journey');
  audio.setTheme(theme);atmosphere.setTheme(theme);depthScene.setTheme(theme);
  $('track-caption').textContent=(game.mode==='journey'?levelFor(game):LEVELS[0]).track;
  requestAnimationFrame(()=>{atmosphere.resize();depthScene.resize();});
}
function renderJourney(){
  const enabled=game.mode==='journey';$('journey-panel').hidden=!enabled;if(!enabled)return;
  const world=levelFor(game),j=game.journey??{stage:1,completed:false};
  $('world-eyebrow').textContent=world.eyebrow;$('world-name').textContent=world.name;$('world-description').textContent=world.description;
  $('journey-steps').innerHTML=LEVELS.map((l,i)=>{const done=i+1>=j.entryStage&&i+1<j.stage;return `<li class="${done?'done':i+1===j.stage?'current':''}" ${i+1===j.stage?'aria-current="step"':''}><button type="button" data-world="${i+1}" aria-label="Start ${l.name}" title="Start ${l.name}"><span>${done?'✓':i+1}</span>${l.name}</button></li>`;}).join('');
  const goals=game.journey?journeyGoals(game):[{metric:'score',value:0,target:3000},{metric:'lines',value:0,target:10}];
  $('mission-goals').innerHTML=goals.map((g,i)=>`<div class="mission-goal ${g.value>=g.target?'done':''}"><div><span>${i?world.metric:'Level score'}</span><strong>${g.value.toLocaleString()} / ${g.target.toLocaleString()}</strong></div><progress aria-label="${i?world.metric:'Level score'}" value="${Math.min(g.target,g.value)}" max="${g.target}"></progress></div>`).join('');
  $('mission-hint').textContent=j.completed?'Mission complete. Keep the score climbing, or move on.':'All worlds are open. Complete both targets to finish this mission.';
  const next=$('next-level-inline'),hidden=!j.completed||['cleared','won','over'].includes(game.status),changed=next.hidden!==hidden;next.hidden=hidden;next.textContent=j.stage<3?'Next level →':'Finish journey';if(changed)requestAnimationFrame(()=>{atmosphere.resize();depthScene.resize();});
}
function levelAction(){
  if(cloudLoading||resetting||arcadeMenu?.isOpen||document.querySelector('dialog[open]'))return;
  if(game.journey?.stage<3){if(game.advanceLevel())analytics.track('level_choice',{level:game.journey.stage-1,choice:'next'});}
  else if(game.finishJourney())analytics.track('level_choice',{level:3,choice:'finish'});
  clearInput();focusBoard();if(game.status==='playing')unlockAudio();
}
function playAction(){
  if(cloudLoading||resetting)return;
  if(game.status==='cleared'){if(game.keepPlaying())analytics.track('level_choice',{level:game.journey.stage,choice:'continue'});unlockAudio();focusBoard();}
  else if(game.status==='over'&&game.mode==='journey'){if(game.retryLevel())analytics.track('level_choice',{level:game.journey.stage,choice:'retry'});unlockAudio();focusBoard();}
  else if(game.status==='paused'){game.resume();unlockAudio();focusBoard();}else startGame();
}
const blockSprites=new Map();
function blockSprite(size,type){
  const energy=settings.effects?Math.round(flow.intensity*8)/8:0;
  const key=`${size}:${type}:${settings.effects}:${energy}`;
  if(blockSprites.has(key))return blockSprites.get(key);
  const padding=Math.ceil(size*.65),sprite=document.createElement('canvas');
  sprite.width=sprite.height=Math.ceil(size+padding*2);
  const c=sprite.getContext('2d'),color=COLORS[type];c.translate(padding,padding);
  const inset=size*.065,x=inset,y=inset,w=size-inset*2,depth=size*.105,face=w-depth,bevel=size*.085;
  const polygon=(points,fill)=>{c.fillStyle=fill;c.beginPath();points.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.closePath();c.fill();};
  // Contact shadow and darker side faces give every tile actual thickness.
  c.shadowColor='#000a';c.shadowBlur=size*.13;c.shadowOffsetX=size*.07;c.shadowOffsetY=size*.1;
  c.fillStyle='#020611';c.fillRect(x,y,w,w);c.shadowOffsetX=0;c.shadowOffsetY=0;c.shadowBlur=0;
  if(settings.effects){c.shadowColor=color;c.shadowBlur=size*(.18+energy*.38);c.fillStyle=color+'50';c.fillRect(x,y,w,w);c.shadowBlur=0;}
  polygon([[x+face,y],[x+w,y+depth],[x+w,y+w],[x+face,y+face]],color+'73');
  polygon([[x,y+face],[x+face,y+face],[x+w,y+w],[x+depth,y+w]],color+'40');
  const g=c.createLinearGradient(x,y,x+face,y+face);g.addColorStop(0,color+'ff');g.addColorStop(.4,color+'d0');g.addColorStop(1,color+'86');
  c.fillStyle=g;c.fillRect(x,y,face,face);
  polygon([[x,y],[x+face,y],[x+face-bevel,y+bevel],[x+bevel,y+bevel]],'#edffff70');
  polygon([[x,y],[x+bevel,y+bevel],[x+bevel,y+face-bevel],[x,y+face]],'#d8faff30');
  polygon([[x+face,y],[x+face,y+face],[x+face-bevel,y+face-bevel],[x+face-bevel,y+bevel]],'#08122c45');
  polygon([[x,y+face],[x+face,y+face],[x+face-bevel,y+face-bevel],[x+bevel,y+face-bevel]],'#03092065');
  const sheen=c.createRadialGradient(x+face*.28,y+face*.2,0,x+face*.38,y+face*.32,face*.7);sheen.addColorStop(0,'#f2ffff30');sheen.addColorStop(1,'#ffffff00');
  c.fillStyle=sheen;c.fillRect(x+bevel,y+bevel,face-bevel*2,face-bevel*2);
  c.strokeStyle=color;c.lineWidth=Math.max(.5,size*.018);c.strokeRect(x+.5,y+.5,face-1,face-1);
  c.strokeStyle='#e6ffffb0';c.lineWidth=Math.max(.6,size*.019);c.beginPath();c.moveTo(x,y+face);c.lineTo(x,y);c.lineTo(x+face,y);c.stroke();
  c.strokeStyle=color+'95';c.beginPath();c.moveTo(x+face,y+face);c.lineTo(x+w,y+w);c.lineTo(x+w,y+depth);c.stroke();
  const result={sprite,padding};if(blockSprites.size>90)blockSprites.clear();blockSprites.set(key,result);return result;
}
function block(context,x,y,size,type,alpha=1,ghost=false){
  const color=COLORS[type];if(!color)return;context.save();context.globalAlpha=alpha;
  const inset=size*.065,bx=x+inset,by=y+inset,w=size-inset*2;
  if(ghost){
    context.fillStyle=color+'09';context.fillRect(bx,by,w,w);context.strokeStyle=color+'78';context.lineWidth=Math.max(1,size*.023);context.strokeRect(bx+.5,by+.5,w-1,w-1);
    context.fillStyle=color+'50';context.fillRect(x+size/2-1.5,y+size/2-1.5,3,3);
  }else{
    const {sprite,padding}=blockSprite(size,type);context.drawImage(sprite,x-padding,y-padding);
    if(settings.effects){
      // One slow highlight sweeps across the stack; no synchronized blinking.
      const face=w-size*.105,phase=(atmosphere.time*.13+(x+y)*.0008)%1,lightX=bx-size+phase*size*3;
      context.beginPath();context.rect(bx+size*.08,by+size*.08,face-size*.16,face-size*.16);context.clip();
      const light=context.createLinearGradient(lightX,by,lightX+size*.55,by+face);light.addColorStop(0,'#ffffff00');light.addColorStop(.5,`rgba(224,250,255,${.025+flow.intensity*.065})`);light.addColorStop(1,'#ffffff00');context.fillStyle=light;context.fillRect(bx,by,face,face);
    }
  }context.restore();
}
function drawPiece(context,p,size,yOverride=p.y,ghost=false,alpha=1){p.matrix.forEach((row,y)=>row.forEach((cell,x)=>{if(cell)block(context,(p.x+x)*size,(yOverride+y)*size,size,p.type,alpha,ghost);}));}
const demoBoard=Array.from({length:ROWS},()=>Array(COLS).fill(null));
const demoRows=[['J',null,null,null,null,null,null,null,null,null],['J',null,null,null,null,null,null,'O','O',null],['J','J','S','S',null,null,null,'O','O','L'],['I','I','I','I',null,null,'T','T','T','L'],['Z','Z','S','S',null,'T','T','T','L','L']];
demoRows.forEach((r,i)=>demoBoard[ROWS-demoRows.length+i]=r);
function drawBoard(){
  const cell=60,e=flow.intensity;ctx.clearRect(0,0,600,1200);
  ctx.fillStyle='#060d18f5';ctx.fillRect(0,0,600,1200);
  const well=ctx.createLinearGradient(0,0,600,1200);well.addColorStop(0,'#00081180');well.addColorStop(.55,'#080f1a00');well.addColorStop(1,'#122a3b30');ctx.fillStyle=well;ctx.fillRect(0,0,600,1200);
  ctx.fillStyle='#00050c99';ctx.fillRect(0,0,5,1200);ctx.fillRect(0,0,600,5);ctx.fillStyle='#b1e7ff10';ctx.fillRect(596,0,4,1200);ctx.fillRect(0,1196,600,4);
  if(settings.effects){const light=ctx.createRadialGradient(300,1080,10,300,1080,800);light.addColorStop(0,`hsla(${hue()},80%,42%,${.045+e*.07+flow.pulse*.025})`);light.addColorStop(1,'#00000000');ctx.fillStyle=light;ctx.fillRect(0,0,600,1200);}
  ctx.strokeStyle='#82c5c808';ctx.lineWidth=1;ctx.beginPath();for(let x=1;x<COLS;x++){ctx.moveTo(x*cell,0);ctx.lineTo(x*cell,1200);}for(let y=1;y<ROWS;y++){ctx.moveTo(0,y*cell);ctx.lineTo(600,y*cell);}ctx.stroke();
  const cells=game.status==='idle'?demoBoard:game.board;
  cells.forEach((row,y)=>row.forEach((type,x)=>{if(type)block(ctx,x*cell,y*cell,cell,type,game.status==='idle'?.42:1);}));
  if(game.active&&['playing','paused'].includes(game.status)){
    const ghost=game.ghostY();if(ghost!==game.active.y)drawPiece(ctx,game.active,cell,ghost,true,.9);
    if(settings.effects){const p=game.active;ctx.save();const g=ctx.createRadialGradient((p.x+1.5)*cell,(p.y+1)*cell,5,(p.x+1.5)*cell,(p.y+1)*cell,180);g.addColorStop(0,COLORS[p.type]+'13');g.addColorStop(1,COLORS[p.type]+'00');ctx.fillStyle=g;ctx.fillRect(0,0,600,1200);ctx.restore();}
    drawPiece(ctx,game.active,cell);
  }
  for(const y of game.clearing){ctx.fillStyle=`rgba(205,255,241,${settings.effects?Math.max(0,1-game.clearClock/260)*.65:.2})`;ctx.fillRect(0,y*cell,600,cell);}
}
function drawPreview(context,type,centerY,size,alpha=1){
  if(!type)return;const cells=[];SHAPES[type].forEach((r,y)=>r.forEach((v,x)=>{if(v)cells.push([x,y]);}));
  const xs=cells.map(c=>c[0]),ys=cells.map(c=>c[1]),minX=Math.min(...xs),minY=Math.min(...ys);
  const ox=(context.canvas.width-(Math.max(...xs)-minX+1)*size)/2,oy=centerY-(Math.max(...ys)-minY+1)*size/2;
  for(const [x,y]of cells)block(context,ox+(x-minX)*size,oy+(y-minY)*size,size,type,alpha);
}
function drawPreviews(){
  const key=JSON.stringify([game.held,game.canHold,game.queue.slice(0,3),settings.effects,Math.round(flow.intensity*10)]);if(key===lastPreviews)return;lastPreviews=key;
  holdCtx.clearRect(0,0,120,80);if(game.held)drawPreview(holdCtx,game.held,37,26,game.canHold?1:.3);
  else{holdCtx.fillStyle='#779da87a';holdCtx.font='24px sans-serif';holdCtx.textAlign='center';holdCtx.fillText('—',60,45);}
  nextCtx.clearRect(0,0,120,246);game.queue.slice(0,3).forEach((type,i)=>drawPreview(nextCtx,type,38+i*75,25,i===0?1:.5));
  $('hold').setAttribute('aria-label',`Held piece: ${game.held??'none'}${game.canHold?'':', already used this turn'}`);$('next').setAttribute('aria-label',`Next pieces: ${game.queue.slice(0,3).join(', ')}`);
}
function burst(x,y,color,count){
  if(!settings.effects||reducedMotion)return;
  for(let i=0;i<count;i++){const angle=Math.random()*Math.PI*2,speed=40+Math.random()*(160+flow.intensity*250);particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-40,age:0,life:.6+Math.random()*(.6+flow.intensity),size:1.5+Math.random()*3,color,angle:Math.random()*Math.PI,spin:(Math.random()-.5)*7,depth:.6+Math.random(),shard:i%3===0});}
  particles=particles.slice(-550);
}
function drawEffects(dt){
  fctx.clearRect(0,0,600,1200);if(!settings.effects||reducedMotion){particles=[];trails=[];return;}
  const seconds=game.status==='playing'||game.status==='won'||game.status==='over'?dt/1000:0;
  fctx.globalCompositeOperation='lighter';
  for(const p of particles){
    p.age+=seconds;const px=p.x,py=p.y;p.x+=p.vx*seconds*p.depth;p.y+=p.vy*seconds*p.depth;p.vy+=seconds*45;p.angle+=p.spin*seconds;
    fctx.globalAlpha=Math.max(0,1-p.age/p.life);fctx.strokeStyle=p.color;fctx.lineWidth=p.size;
    if(p.shard){const size=p.size*(1+p.age*.6)*p.depth;fctx.save();fctx.translate(p.x,p.y);fctx.rotate(p.angle);fctx.fillStyle=p.color;fctx.beginPath();fctx.moveTo(0,-size*1.7);fctx.lineTo(size,0);fctx.lineTo(0,size);fctx.lineTo(-size,0);fctx.closePath();fctx.fill();fctx.fillStyle='#edffffaa';fctx.beginPath();fctx.moveTo(0,-size*1.7);fctx.lineTo(size,0);fctx.lineTo(0,0);fctx.closePath();fctx.fill();fctx.restore();}
    else{fctx.beginPath();fctx.moveTo(px,py);fctx.lineTo(p.x-p.vx*.018,p.y-p.vy*.018);fctx.stroke();}
  }
  particles=particles.filter(p=>p.age<p.life);
  for(const trail of trails){trail.life-=seconds*2.7;const g=fctx.createLinearGradient(0,trail.from,0,trail.to);g.addColorStop(0,trail.color+'00');g.addColorStop(1,trail.color+'55');fctx.globalAlpha=Math.max(0,trail.life);fctx.fillStyle=g;fctx.fillRect(trail.x,trail.from,trail.width,trail.to-trail.from);}
  trails=trails.filter(t=>t.life>0);fctx.globalAlpha=1;fctx.globalCompositeOperation='source-over';
}
function onGameEvent(event){
  if(['level','level-complete','bonus-end','end'].includes(event.type))void saves?.scores?.checkpoint({immediate:true});
  if(!['start','level-start','level-retry'].includes(event.type))audio.play(event.type,event);
  if(event.type==='start'){syncWorld();analytics.start(game.mode);if(game.journey)analytics.track('level_start',{level:game.journey.stage});flow.reset();rewards.reset();particles=[];trails=[];atmosphere.resetEffects();depthScene.resetEffects();audio.start(true);}
  if(['level-start','level-retry'].includes(event.type)){
    if(event.type==='level-retry')analytics.start('journey');analytics.track('level_start',{level:event.stage});
    clearInput();flow.reset();rewards.reset(game.score);particles=[];trails=[];atmosphere.resetEffects();depthScene.resetEffects();syncWorld();audio.start(true);audio.level=game.level;
  }
  if(event.type==='level-continue')audio.start();
  if(event.type==='undo'){
    clearInput();flow.reset();rewards.reset(game.score);particles=[];trails=[];atmosphere.resetEffects();depthScene.resetEffects();
    audio.level=game.level;if(game.status==='playing')audio.start();
    $('announcer').textContent='Last turn undone. Undo recharges after three placed pieces.';
  }
  if(['level-complete','bonus-end'].includes(event.type)){
    audio.pause();clearInput();bests.journey=Math.max(bests.journey??0,game.score);
    if(event.type==='level-complete')analytics.track('level_complete',{level:event.stage});
    $('announcer').textContent=`${levelFor(game).name} mission complete. ${game.active?'Continue for more points or move on.':'The board is full. The next step is ready.'}`;
  }
  if(event.type==='drop'){
    flow.drop();const p=event.piece;p.matrix.forEach((r,y)=>r.forEach((v,x)=>{if(v){burst((p.x+x+.5)*60,(p.y+y+1)*60,COLORS[p.type],Math.round(4+flow.intensity*8));if(p.y>event.from)trails.push({x:(p.x+x)*60,from:(event.from+y)*60,to:(p.y+y+1)*60,width:60,life:1,color:COLORS[p.type]});}}));
  }
  if(event.type==='lock')flow.lock(game.board.some(row=>row.every(Boolean)));
  if(event.type==='bullet-time')$('announcer').textContent='Bullet time. Move or rotate to line up your piece. Tap Down to advance one row. Press Space or Drop to place it now.';
  if(event.type==='clear'){
    flow.clear(event);
    event.rows.forEach(y=>{for(let x=0;x<COLS;x++)burst((x+.5)*60,(y+.5)*60,COLORS[game.board[y][x]],Math.round(5+flow.energy*12));});
    if(settings.effects&&!reducedMotion){atmosphere.clear(event.rows,flow.energy,hue());depthScene.clear(event.count);}
    rewards.clear(event,{motion:!reducedMotion,effects:settings.effects});
    $('announcer').textContent=`${event.count} lines cleared. ${event.points} points${event.multiplier>1?` at ${event.multiplier} times score`:''}. Score ${game.score}.${event.boostEarned?` Earned ${event.boost.multiplier} times score for the next ${event.boost.remainingMs/1000} seconds.`:''}`;
  }
  if(event.type==='level')audio.level=event.level;
  if(event.type==='pause'){audio.pause();clearInput();}
  if(event.type==='resume')audio.start();
  if(event.type==='end'){
    analytics.end(event.won?'won':'lost',game.score);
    audio.pause();clearInput();if(game.score>(Number(bests[game.mode])||0)){bests[game.mode]=game.score;safeWrite('neon-stack-bests',bests);}
    $('announcer').textContent=`${event.won?'Challenge complete':'Game over'}. ${game.score} points. ${game.lines} lines.`;
  }
  if(['undo','start','pause','resume','end','level-start','level-retry','level-complete','level-continue','bonus-end'].includes(event.type))updateOverlay();updateUI();
  if(['undo','bullet-time','start','pause','end','lock','clear','hold','level-start','level-retry','level-complete','level-continue','bonus-end'].includes(event.type))queueCheckpoint();
}
game.onEvent=onGameEvent;
function updateUI(){
  const bulletTime=Boolean(game.isPlayable()&&game.bulletTime);
  document.body.classList.toggle('bullet-time-visuals',bulletTime&&settings.effects);
  document.body.classList.toggle('visual-motion',settings.effects&&!reducedMotion);
  $('board-frame').classList.toggle('bullet-time',bulletTime);
  $('flow-stage').textContent=bulletTime?'BULLET TIME':flow.stage;
  $('flow-stage').classList.toggle('bullet-time',bulletTime);
  $('streak').hidden=bulletTime;
  const turns=n=>`${n} turn${n===1?'':'s'}`;
  const undoStatus=game.undoCooldown?turns(game.undoCooldown):game.canUndo?'Ready':game.status==='won'?'Run finished':'Place a piece';
  const slowStatus=game.bulletTime?'Active · ↓ step':game.slowCooldown?turns(game.slowCooldown):'Ready';
  const abilityKey=[undoStatus,slowStatus,bulletTime,game.canUndo,cloudLoading,resetting].join('|');
  if(abilityKey!==lastAbilities){
    lastAbilities=abilityKey;$('undo-status').textContent=undoStatus;$('slow-status').textContent=slowStatus;
    $('undo-button').disabled=!game.canUndo||cloudLoading||resetting;
    $('undo-button').setAttribute('aria-label',`Undo last turn (Z): ${undoStatus}`);
    $('slow-indicator').dataset.active=String(bulletTime);
    $('slow-indicator').setAttribute('aria-label',`Bullet time (Down): ${slowStatus}`);
  }
  const remaining=game.mode==='ultra'?120000-game.elapsed:game.elapsed;
  const key=[game.score,game.lines,game.level,Math.floor(remaining/1000),game.status,selectedMode,bests[selectedMode],JSON.stringify(game.journey)].join('|');
  if(key!==lastUI){lastUI=key;$('score').setAttribute('aria-label',`Score ${game.score}`);$('best').textContent=scoreText(bests[selectedMode]);$('level').textContent=String(game.level).padStart(2,'0');$('lines').textContent=String(game.lines);$('time').textContent=timeText(remaining);
    $('run-progress').textContent=game.mode==='journey'?`LEVEL ${game.journey?.stage??1} / 3`:game.mode==='ultra'?timeText(remaining):game.mode==='sprint'?`${Math.min(40,game.lines)} / 40`:`LV ${String(game.level).padStart(2,'0')}`;
    $('pause-button').disabled=!['playing','paused'].includes(game.status);$('pause-button').textContent=game.status==='paused'?'▷':'Ⅱ';$('pause-button').setAttribute('aria-label',game.status==='paused'?'Resume game':'Pause game');document.body.classList.toggle('is-playing',game.status==='playing');renderJourney();
  }drawPreviews();
}
function updateOverlay(){
  $('overlay').classList.toggle('hidden',game.status==='playing');if(game.status==='playing')return;
  const title=$('overlay-title'),description=$('overlay-description'),button=$('play-button'),advance=$('advance-button');
  advance.hidden=true;button.hidden=false;button.classList.add('primary-button');button.classList.remove('secondary-button');$('start-hint').hidden=false;
  if(game.status==='idle'){title.textContent='Neon Stack';description.textContent=selectedMode==='journey'?'All three worlds are open. Choose a world above or in the game menu.':'Find your flow.';button.textContent=selectedMode==='journey'?'Start journey':'Play';}
  if(game.status==='paused'){title.textContent='Paused';description.textContent=game.journey?`${levelFor(game).name} · Your mission is waiting.`:'Take your time.';button.textContent='Resume';}
  if(game.status==='over'||game.status==='won'){title.textContent=game.status==='won'?(game.journey?'Journey complete.':'Beautiful run.'):'One more?';description.textContent=`${game.score.toLocaleString()} points · ${game.lines} lines`;button.textContent=game.status==='over'&&game.journey?'Retry this level':'Play again';if(game.status==='over'&&game.journey)description.textContent+=` · ${game.journey.startScore.toLocaleString()} banked points carry into the retry.`;}
  if(game.status==='cleared'){
    title.textContent=game.active||!game.journey.extended?'Level complete.':'Bonus run complete.';description.textContent=`${levelFor(game).name} · ${game.score.toLocaleString()} total points. ${game.journey.stage<3?'Next level: fresh board, same journey score.':'Final world complete. Finish or chase your high score.'}`;
    advance.hidden=false;advance.textContent=game.journey.stage<3?`Next: ${LEVELS[game.journey.stage].name} →`:'Finish journey';button.hidden=!game.active;button.textContent='Keep playing';button.classList.remove('primary-button');button.classList.add('secondary-button');$('start-hint').hidden=true;
  }
}
function clearInput(){pressed.clear();horizontal=0;repeatClock=0;repeating=false;}
function unlockAudio(){void audio.unlock().then(ok=>{if(ok&&game.status==='playing')audio.start();if(!ok)$('announcer').textContent='Audio is unavailable in this browser.';});}
function startGame(mode=selectedMode,stage=mode==='journey'?(game.journey?.entryStage??1):1){
  if(cloudLoading||resetting)return;
  if(game.status!=='idle'){
    void saves?.scores?.checkpoint({immediate:true});
    bests[game.mode]=Math.max(bests[game.mode]??0,game.score);safeWrite('neon-stack-bests',bests);
    if(['playing','paused','cleared'].includes(game.status))analytics.end('quit',game.score);
  }
  selectedMode=mode;clearInput();game.reset(mode,stage);selectMode(mode);focusBoard();updateOverlay();updateUI();unlockAudio();
}
function togglePause(){if(cloudLoading||resetting)return;if(game.status==='playing')game.pause();else if(game.status==='paused'){game.resume();unlockAudio();}focusBoard();}
function selectMode(mode){selectedMode=mode;document.querySelectorAll('[data-mode]').forEach(b=>{const active=b.dataset.mode===mode;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});updateUI();}
function closeDialog(id,suppress=false){if(suppress)suppressedClose.add(id);$(id).close();}
function resumeFromMenu(){if(resumeAfterMenu&&game.status==='paused'){game.resume();unlockAudio();}resumeAfterMenu=false;focusBoard();}
function askFreshStart(action,title){
  if($('settings-dialog').open)closeDialog('settings-dialog',true);
  if(['playing','paused','cleared'].includes(game.status)){const wasPlaying=game.status==='playing'||resumeAfterMenu;game.pause();pendingAction={action,wasPlaying};$('confirm-title').textContent=title;$('confirm-dialog').showModal();}
  else{resumeAfterMenu=false;action();}
}
function cancelFreshStart(){const resume=pendingAction?.wasPlaying;pendingAction=null;resumeAfterMenu=false;$('confirm-dialog').close();if(resume){game.resume();unlockAudio();}focusBoard();}
$('play-button').addEventListener('click',playAction);
$('advance-button').addEventListener('click',levelAction);
$('next-level-inline').addEventListener('click',levelAction);
$('pause-button').addEventListener('click',togglePause);
$('settings-button').addEventListener('click',()=>{resumeAfterMenu=game.status==='playing';if(resumeAfterMenu)game.pause();$('settings-dialog').showModal();});
for(const id of ['close-settings','resume-button'])$(id).addEventListener('click',()=>closeDialog('settings-dialog'));
$('settings-dialog').addEventListener('close',()=>{if(!suppressedClose.delete('settings-dialog'))resumeFromMenu();});
$('restart-button').addEventListener('click',()=>askFreshStart(()=>startGame(),'Restart this run?'));
for(const b of document.querySelectorAll('[data-mode]'))b.addEventListener('click',()=>{if(b.dataset.mode===selectedMode)return;askFreshStart(()=>startGame(b.dataset.mode,1),`Switch to ${b.dataset.mode}?`);});
$('world-options').innerHTML=LEVELS.map((world,i)=>`<button type="button" class="world-option" data-world="${i+1}" data-theme="${world.id}" aria-label="Start ${world.name}"><span class="world-number">0${i+1}</span><span><strong>${world.name}</strong><small>${world.goal}</small></span><span aria-hidden="true">→</span></button>`).join('');
for(const container of [$('world-options'),$('journey-steps')])container.addEventListener('click',event=>{
  const button=event.target.closest('[data-world]');if(!button||cloudLoading||resetting||arcadeMenu?.isOpen)return;
  const stage=Number(button.dataset.world);if(!Number.isInteger(stage)||!LEVELS[stage-1])return;
  askFreshStart(()=>startGame('journey',stage),`Start ${LEVELS[stage-1].name}?`);
});
$('confirm-cancel').addEventListener('click',cancelFreshStart);
$('confirm-dialog').addEventListener('cancel',event=>{event.preventDefault();cancelFreshStart();});
$('confirm-accept').addEventListener('click',()=>{const action=pendingAction?.action;pendingAction=null;resumeAfterMenu=false;$('confirm-dialog').close();action?.();});
$('help-button').addEventListener('click',()=>{closeDialog('settings-dialog',true);$('help-dialog').showModal();});
for(const id of ['close-help','help-done'])$(id).addEventListener('click',()=>closeDialog('help-dialog'));
$('help-dialog').addEventListener('close',resumeFromMenu);
$('fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();focusBoard();}catch{$('announcer').textContent='Fullscreen is unavailable in this browser.';}});
if(!document.fullscreenEnabled)$('fullscreen').hidden=true;
function renderSettings(){for(const [id,key]of [['music-button','music'],['sound-button','sound'],['effects-button','effects']]){const b=$(id);b.setAttribute('aria-pressed',String(settings[key]));b.textContent=settings[key]?'On':'Off';}$('volume').value=settings.volume*100;}
for(const [id,key]of [['music-button','music'],['sound-button','sound'],['effects-button','effects']])$(id).addEventListener('click',()=>{settings[key]=!settings[key];audio.setMusic(settings.music);audio.setSfx(settings.sound);renderSettings();safeWrite('neon-stack-settings',settings);if(key!=='effects')unlockAudio();else{atmosphere.resetEffects();depthScene.resetEffects();}});
$('volume').addEventListener('input',event=>{settings.volume=Number(event.target.value)/100;audio.setVolume(settings.volume);safeWrite('neon-stack-settings',settings);});
function undoTurn(){
  if(!game.canUndo)return;
  void saves?.scores?.checkpoint({immediate:true});
  bests[game.mode]=Math.max(bests[game.mode]??0,game.score);safeWrite('neon-stack-bests',bests);
  game.undo();focusBoard();
}
const actions={undo:undoTurn,left:()=>game.move(-1),right:()=>game.move(1),down:()=>game.controlledDrop(),rotate:()=>game.rotate(-1),rotateCW:()=>game.rotate(1),drop:()=>game.hardDrop(),hold:()=>game.hold()};
const keys={ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',ArrowUp:'rotateCW',KeyX:'rotateCW',KeyZ:'undo',KeyA:'rotate',Space:'drop',KeyC:'hold',ShiftLeft:'hold',ShiftRight:'hold'};
function beginControl(action){if((game.status!=='playing'&&action!=='undo')||cloudLoading||resetting||arcadeMenu?.isOpen||document.querySelector('dialog[open]'))return;actions[action]?.();if(action==='left'||action==='right'){horizontal=action==='left'?-1:1;repeatClock=0;repeating=false;pressed.add(action);}}
function endControl(action){pressed.delete(action);if(action==='left'||action==='right'){const fallback=pressed.has('left')?-1:pressed.has('right')?1:0;if(fallback!==horizontal){horizontal=fallback;repeatClock=0;repeating=false;}}}
window.addEventListener('keydown',event=>{
  if(arcadeMenu?.isOpen||cloudLoading||resetting)return;
  if(document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;
  if(event.code==='Enter'&&!event.repeat&&event.target.tagName!=='BUTTON'){event.preventDefault();if(game.status!=='playing')playAction();return;}
  if((event.code==='KeyP'||event.code==='Escape')&&!event.repeat){event.preventDefault();togglePause();return;}
  if(event.code==='KeyM'&&!event.repeat){$('music-button').click();return;}
  const action=keys[event.code];if(!action)return;if(event.target.tagName==='BUTTON'&&event.code==='Space')return;event.preventDefault();if(!event.repeat)beginControl(action);
});
window.addEventListener('keyup',event=>{const action=keys[event.code];if(action)endControl(action);});
for(const b of document.querySelectorAll('[data-action]')){
  b.addEventListener('pointerdown',event=>{event.preventDefault();b.setPointerCapture(event.pointerId);beginControl(b.dataset.action);});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>endControl(b.dataset.action));
  b.addEventListener('click',event=>{if(event.detail===0){beginControl(b.dataset.action);endControl(b.dataset.action);}});
}
const pauseWhenHidden=()=>{clearInput();if(game.status==='playing')game.pause();};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseWhenHidden();});window.addEventListener('blur',pauseWhenHidden);
window.addEventListener('resize',()=>{atmosphere.resize();depthScene.resize();});
let lastTime=performance.now();
function frame(now){
  const dt=Math.min(100,Math.max(0,now-lastTime));lastTime=now;
  depthScene.trackFrame(dt,settings.effects&&game.status==='playing');
  if(game.status==='playing'&&horizontal){repeatClock+=dt;let threshold=repeating?42:155;while(repeatClock>=threshold){repeatClock-=threshold;repeating=true;game.move(horizontal);threshold=42;}}
  game.tick(dt);flow.tick(dt,game.status==='playing');
  rewards.tick(dt,game,{motion:!reducedMotion,effects:settings.effects});
  drawBoard();drawEffects(dt);ambientClock+=dt;audioClock+=dt;
  if(ambientClock>=33){const visuals={enabled:settings.effects,motion:!reducedMotion,playing:game.status==='playing',idle:game.status==='idle',depthAvailable:depthScene.available};const musicalFlow={...flow,pulse:Math.max(flow.pulse,audio.beat*(.12+flow.intensity*.2))};atmosphere.draw(ambientClock,musicalFlow,visuals);depthScene.draw(atmosphere.time,musicalFlow,visuals);ambientClock=0;}
  if(audioClock>=100){audio.setIntensity(flow.intensity);audioClock=0;}
  if(now-lastFlowUI>100){lastFlowUI=now;const visual=settings.effects?flow.intensity:0;document.documentElement.style.setProperty('--intensity',visual.toFixed(3));document.documentElement.style.setProperty('--pulse',settings.effects?flow.pulse.toFixed(3):0);document.documentElement.style.setProperty('--hue',hue().toFixed(1));$('flow-fill').style.width=`${Math.round(flow.intensity*100)}%`;$('streak').textContent=flow.streak>1?`${flow.streak}× STREAK`:'';document.querySelector('.flow-track').setAttribute('aria-valuenow',String(Math.round(flow.intensity*100)));}
  updateUI();requestAnimationFrame(frame);
}
renderSettings();updateUI();updateOverlay();requestAnimationFrame(frame);

const modelContext=document.modelContext;
if(modelContext?.registerTool){
  const lifecycle=new AbortController();window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});
  const tools=[
    {name:'read_game_state',title:'Read game state',description:'Read the current Neon Stack mode, score, progress, and piece queue.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true,untrustedContentHint:false},execute(input){if(!input||Object.keys(input).length)throw new Error('Expected an empty object.');return game.snapshot();}},
    {name:'set_game_paused',title:'Pause or resume game',description:'Pause or resume the current active Neon Stack run. Does not start or restart a game.',inputSchema:{type:'object',properties:{paused:{type:'boolean'}},required:['paused'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){if(!input||typeof input.paused!=='boolean'||Object.keys(input).some(k=>k!=='paused'))throw new Error('Expected { paused: boolean }.');if(!['playing','paused'].includes(game.status))throw new Error('Start a game using the Play button first.');if(input.paused)game.pause();else{if(arcadeMenu.isOpen||document.querySelector('dialog[open]'))throw new Error('Close the game menu before resuming.');game.resume();unlockAudio();}return game.snapshot();}}
  ];for(const tool of tools){try{Promise.resolve(modelContext.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{});}catch{}}
}

function checkpoint(){
  if(cloudLoading||resetting||game.status==='idle')return;
  try{const state={version:1,bests:normalizeBests(bests),run:captureRun(game)};
    if(saves)void saves.stage(state).catch(()=>{$('announcer').textContent='Progress could not be saved. Keep this tab open.';});
    else{safeWrite('neon-stack-bests',state.bests);safeWrite('neon-stack-run',state.run);}
  }catch{$('announcer').textContent='This board could not be saved yet.';}
}
function queueCheckpoint(){if(checkpointQueued)return;checkpointQueued=true;queueMicrotask(()=>{checkpointQueued=false;checkpoint();});}
function applyCloud(state){
  const next=state??emptyState();clearInput();audio.pause();
  for(const key of Object.keys(bests))delete bests[key];Object.assign(bests,next.bests);
  restoreRun(game,next.run);selectMode(next.run?.mode??'journey');syncWorld();atmosphere.resetEffects();depthScene.resetEffects();flow.reset();rewards.reset(game.score);audio.reset();audio.level=game.level;particles=[];trails=[];lastUI='';lastPreviews='';updateUI();updateOverlay();
}
async function openCloud(){
  try{
    const seed={version:1,bests:normalizeBests(savedBests),run:safeRead('neon-stack-run',null)};
    saves=createGameSaves({gameId:'neon-stack',schemaVersion:1,validate:adapter.validate,merge:adapter.mergeRecords,
      onIdentity({loading,snapshot}){cloudLoading=loading;if(loading){clearInput();game.pause();audio.pause();}else applyCloud(snapshot);},
      onApply:applyCloud,
    });
    createGameScores({saves,sample:()=>cloudLoading||resetting||game.status==='idle'?null:{[game.mode]:game.score},isPlaying:()=>game.status==='playing'&&!cloudLoading&&!resetting});
    await saves.open(adapter.hasProgress(seed)?seed:null);
  }catch{if(saves)saves.dispose();saves=null;cloudLoading=false;$('announcer').textContent='Cloud saves unavailable. Playing with device progress.';}
  arcadeMenu=mountGameMenu({
    gameId:'neon-stack',title:'Neon Stack',saves,accountApi:saves?.auth,
    progress:{async reset(){checkpoint();resetting=true;if(saves)await saves.reset();if(!saves?.uid)arcadeProgress.reset();}},
    hasActiveRun:()=>['playing','paused','cleared'].includes(game.status),
    resetDescription:'End this run and clear current progress and scores for every mode. Keep device preferences and your signed-in username’s all-time best scores.',
    resetScope:()=>saves?.uid?'this account’s Neon Stack progress and current scores, retaining all-time bests':'Neon Stack guest progress and scores on this device',
    resetContext:()=>saves?.uid?'This reset syncs across devices. Your username’s highest score in each mode is retained. Other games and your account stay intact.':'This clears guest progress and scores on this device. Other games and signed-in account records stay intact.',
    saveHint:saves?'Progress syncs for verified accounts. All-time account bests survive a progress reset.':'Cloud saves unavailable. Guest progress is saved on this device.',
    saveSummary:adapter.summarize,saveDetails:'Your board, last-turn undo and ability cooldowns sync together. Active boards resume paused. Account best scores appear automatically on public leaderboards. Sound and display preferences stay on this device.',
    formatAllTime:records=>['journey','marathon','sprint','ultra'].filter(m=>records[m]>0).map(m=>`${m} ${records[m].toLocaleString()}`).join(' · '),
    beforeNavigate:async()=>{checkpoint();await saves?.serial;await saves?.flush();},
    onOpenChange(open){if(open){clearInput();if(game.status==='playing')game.pause();audio.pause();}},
  });
}
void openCloud();
if(new URLSearchParams(location.search).has('test'))window.__STACK__={game,audio,atmosphere,depthScene,checkpoint,get saves(){return saves;}};
setInterval(()=>{if(game.status==='playing')checkpoint();},5000);
window.addEventListener('pagehide',checkpoint);

analytics.loaded();
