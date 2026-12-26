import {BastionGame} from './core.js';
import {MAPS,TOWERS,RESEARCH,ENEMIES,WAVE_COUNT,towerAvailable,towerStats,upgradeCost,towerInvestment,sellValue,wavePlan} from './catalog.js';
import {Battlefield} from './renderer.js';
import {bindBattleCamera} from './camera.js';
import {BastionAudio} from './audio.js';
import {artIcon as icon,enemyIcon} from './art-catalog.js';
import {researchTree,researchDetail} from './research-tree.js';
import {forecast,WORLD_RULES,WORLD_EVENTS,cacheGold} from './worlds.js';
import {createGameSaves,createGameScores,mountGameMenu} from './arcade-sdk.js';
import {createGameAnalytics} from './arcade-sdk.js';
import {createProgress,summary,formatBest} from './progress.js';
const $=id=>document.getElementById(id),format=n=>Math.round(n).toLocaleString();
const PREFS='aether-bastion:preferences:v1';let prefs={};try{prefs=JSON.parse(localStorage.getItem(PREFS))||{};}catch{}
export const game=new BastionGame();export const audio=new BastionAudio(prefs.sound!==false,{music:prefs.music??.6,effects:prefs.effects??.65});
let renderer=null,cameraControls=null,selected=null,hover=null,buildType=null,meteorAim=false,aimPoint=null,manualPaused=false,platformPaused=false,identityLoading=true,artLoading=true,resetting=false,focused=document.hasFocus(),speed=1,frame=0,last=0,accumulator=0,lastDraw=0,lastHUD=0,toastTimer,menu,pendingMap=null,towerFilter='all',paletteOpen=false,researchTrack='magic',researchSelected='arcana';
const identityLocked=()=>identityLoading||platformPaused||resetting;
const paused=()=>identityLocked()||artLoading||manualPaused||paletteOpen||document.hidden||!focused||!!document.querySelector('dialog[open]');
const canInteract=()=>!identityLocked()&&!artLoading&&!document.querySelector('dialog[open]')&&!manualPaused;
const analytics=createGameAnalytics({gameId:'aether-bastion',isPlaying:()=>!!game.run&&['build','battle'].includes(game.phase)&&!paused(),mode:()=>game.run?.map??'verdant'});
function preferences(){try{localStorage.setItem(PREFS,JSON.stringify({sound:audio.enabled,music:audio.musicVolume,effects:audio.effectsVolume}));}catch{}}
function toast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3500);}
function syncPause(){
  const stop=paused();if(stop)cameraControls?.cancel();const resultMusic=$('result-dialog').open&&!identityLocked()&&!manualPaused&&!document.hidden&&focused;audio.setActive((!stop||resultMusic)&&!!game.run);$('app').inert=identityLocked();
  $('paused-overlay').hidden=!game.run||!stop||artLoading||identityLocked()||paletteOpen||!!document.querySelector('dialog[open]');
  $('pause-reason').textContent=manualPaused?'Press Space or the play button to resume.':'Return to the battlefield when you’re ready.';
  $('pause-button').textContent=manualPaused?'▶':'Ⅱ';$('pause-button').setAttribute('aria-label',manualPaused?'Resume game':'Pause game');
  accumulator=0;last=performance.now();wake();
}
function setPalette(value){
  paletteOpen=value;$('build-panel').hidden=!value;$('build-button').setAttribute('aria-expanded',String(value));
  if(value){buildType=null;meteorAim=false;aimPoint=null;renderTowers();}
  renderUI();syncPause();
}
function dismissSelection(){selected=buildType=null;meteorAim=false;aimPoint=null;renderUI();}
function open(id){meteorAim=false;aimPoint=null;setPalette(false);for(const dialog of document.querySelectorAll('dialog[open]'))if(dialog.id!==id)dialog.close();if(!$(id).open)$(id).showModal();meteorAim=false;aimPoint=null;syncPause();}
function close(id){$(id).close();syncPause();}
function save(){if(identityLoading||resetting||!game.run)return;void saves.scores.checkpoint({immediate:game.phase!=='battle'});try{const pending=progress.checkpoint(game.snapshot());if(pending)void pending.catch(()=>{$('save-status').textContent='Save unavailable · keep this tab open';});}catch{$('save-status').textContent='Checkpoint unavailable · keep this tab open';}}
function apply(snapshot){
  $('battlefield').style.visibility='hidden';$('labels').style.visibility='hidden';
  for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
  game.restore(snapshot);paletteOpen=false;$('build-panel').hidden=true;$('build-button').setAttribute('aria-expanded','false');selected=hover=buildType=null;meteorAim=false;manualPaused=false;accumulator=0;
  renderer?.setMap(game.run?.map??'verdant');renderer?.resetView();cameraControls?.refresh();renderUI();
  if(!identityLoading&&!platformPaused&&!resetting&&!game.run)open('welcome-dialog');syncPause();
}
function status(state){const labels={loading:'Opening your save…',local:'Expedition saved on this device · Guest',synced:'Expedition saved to your account',queued:'Saved locally · waiting to sync',sending:'Saving to your account…',offline:'Offline · saved locally',unverified:'Verify your email to sync',choice:'Choose your expedition in Account',conflict:'Another save exists · open Account',unsupported:'Save needs a newer version · preserved',error:'Cloud unavailable · open Account','storage-error':'Storage unavailable · keep this tab open','session-only':'Session only · keep this tab open'};$('save-status').textContent=labels[state.kind]??'Opening your save…';}
export const progress=createProgress({createGameSaves,onIdentity(state){identityLoading=state.loading;apply(state.loading?null:state.snapshot);},onApply:apply,onStatus:status});
export const saves=progress.saves;
export const scores=createGameScores({saves,sample:()=>identityLoading||resetting||!game.run?null:{[game.run.map]:game.run.score},isPlaying:()=>!!game.run&&['build','battle'].includes(game.phase)&&!paused()});
function renderTowers(){
  const run=game.run;$('tower-cards').innerHTML=Object.entries(TOWERS).map(([id,t],i)=>{if(towerFilter!=='all'&&t.track!==towerFilter)return'';const unlocked=!!run&&towerAvailable(run,id);return `<button style="--tower-color:${t.color}" class="tower-card ${buildType===id?'selected':''} ${unlocked?'':'locked'}" data-tower="${id}" aria-pressed="${buildType===id}" title="${t.name} · ${t.text}${unlocked?'':' Research '+RESEARCH[t.requires]?.name+' to unlock.'}" aria-label="${t.name}${unlocked?', '+t.cost+' gold':', research '+RESEARCH[t.requires]?.name+' to unlock'}"><span class="shortcut">${(i+1)%10}</span>${icon(id)}<span class="tower-affinity ${t.track}">${t.track==='magic'?'✧':'⚙'}</span><strong>${t.short}</strong><small>${({sentry:'Rapid fire',ember:'Splash damage',frost:'Slow enemies',mortar:'Area damage',storm:'Chain lightning',rail:'Armor piercing',venom:'Poison damage',void:'Gravity control',flame:'Burn damage',relay:'Support aura'})[id]}</small>${unlocked?`<span class="cost">◈ ${t.cost}</span>`:`<span class="lock-note">${t.requires?'◇ Research':'Start'}</span>`}</button>`;}).join('');
}
function renderSelection(){
  const tower=game.run?.towers.find(t=>t.pad===selected),panel=$('selection');$('inspector').hidden=!tower||paletteOpen;
  if(tower){const t=game.stats(tower),can=game.canBuild();panel.innerHTML=`${icon(tower.type,'selection-portrait',tower.level)}<div class="selected-title"><strong>${t.name}</strong><small>LEVEL ${tower.level} / 3</small></div><p class="selection-description">${t.text}</p><div class="tower-stats"><span><strong>${tower.type==='relay'?Math.round((.15+(tower.level-1)*.05+(game.run.research.includes('capacitors')?.1:0))*100)+'%':Math.round(t.damage)}</strong><small>${tower.type==='relay'?'DAMAGE AURA':'DAMAGE'}</small></span><span><strong>${t.range.toFixed(1)}</strong><small>RANGE</small></span><span><strong>${tower.type==='relay'?Math.round((.12+(tower.level-1)*.04+(game.run.research.includes('capacitors')?.1:0))*100)+'%':(1/t.interval).toFixed(1)+'/s'}</strong><small>${tower.type==='relay'?'RATE AURA':'FIRE RATE'}</small></span></div><div class="selection-actions"><button class="primary" id="upgrade-button" ${!can||tower.level===3||game.run.gold<upgradeCost(tower)?'disabled':''}>${tower.level===3?'Fully upgraded':'Upgrade · ◈ '+upgradeCost(tower)}</button><button class="sell" id="sell-button" ${!can?'disabled':''}>Sell · ${sellValue(game.run,tower)}</button></div>${!can?'<p class="selection-description" style="margin-top:10px">Modify towers between waves.</p>':''}`;
  }else if(buildType){const t=TOWERS[buildType];panel.innerHTML=`${icon(buildType,'selection-portrait')}<div class="selected-title"><strong>${t.name}</strong><small>◈ ${t.cost}</small></div><p class="selection-description">${t.text}</p><p>Click a glowing, numbered site.<br>Range appears as you hover.</p><button class="quiet" id="cancel-build" style="width:100%;margin-top:12px">Cancel selection</button>`;}
  else panel.innerHTML='<span class="selection-icon">⌖</span><p><strong>Your next move, commander.</strong><br>Select a tower to inspect its strength,<br>or choose a defense from the foundry.</p>';
}
function renderResearch(){
  if(RESEARCH[researchSelected]?.track!==researchTrack)researchSelected=researchTrack==='magic'?'arcana':'engineering';
  const run=game.run;$('research-dialog').dataset.school=researchTrack;$('research-balance').textContent=run?.insight??0;$('research-warning').hidden=game.phase!=='battle';
  for(const button of $('research-tabs').querySelectorAll('button')){button.setAttribute('aria-pressed',String(button.dataset.track===researchTrack));button.querySelector('small').textContent=(run?.research.filter(id=>RESEARCH[id].track===button.dataset.track).length??0)+' / 12';}
  const scroll=$('research-tracks').scrollTop;
  $('research-tracks').innerHTML=researchTree(run,game.phase,researchTrack,researchSelected);
  $('research-tracks').scrollTop=scroll;
  $('research-detail').innerHTML=researchDetail(run,game.phase,researchSelected);
}

function renderMaps(){
  $('map-cards').innerHTML=Object.entries(MAPS).map(([id,m])=>{const rules=WORLD_RULES[id],points=m.path.map(([x,z])=>`${(x+7)*12},${(z+5)*10}`).join(' '),first=m.path[0],last=m.path.at(-1);return `<button class="map-card" data-map="${id}"><div class="map-art ${id}"><svg viewBox="0 0 168 100" aria-hidden="true"><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="${(first[0]+7)*12}" cy="${(first[1]+5)*10}" r="5" fill="#d3a0ef"/><circle cx="${(last[0]+7)*12}" cy="${(last[1]+5)*10}" r="5" fill="#95f2d5"/></svg><span>${m.difficulty.toUpperCase()}</span></div><div class="map-copy"><span class="map-index">EXPEDITION ${String(Object.keys(MAPS).indexOf(id)+1).padStart(2,'0')}</span><h3>${m.name}</h3><p>${m.description}</p><span class="world-badges">${rules?WORLD_EVENTS[rules.weather].icon+' '+WORLD_EVENTS[rules.weather].name+' · '+WORLD_EVENTS[rules.special].name:'Calm weather · Classic defense'}</span><small>${game.records[id]?'Personal best · '+format(game.records[id]):'An unwritten legend. Make it yours.'}</small></div></button>`;}).join('');
}
function renderBestiary(){
  const roles={crawler:'The advance guard. Reliable physical damage keeps their numbers down.',runner:'A fast, fragile hunter. Frost buys your towers time to react.',shell:'Heavy plating absorbs half of physical damage. Arcane fire breaks through.',wisp:'Spell wards absorb 55% of magic damage. Bring physical defenses.',brute:'A durable bruiser. Combine slowing effects with heavy damage.',boss:'Appears on waves 8 and 16. Save your abilities and concentrate fire.'};
  $('enemy-codex').innerHTML=Object.entries(ENEMIES).map(([id,e])=>`<article class="codex-enemy">${enemyIcon(id)}<div><span class="eyebrow">${id==='boss'?'BOSS · WAVES 08 / 16':'RIFT INVADER'}</span><h3>${e.name}</h3><p>${roles[id]}</p><small>${e.leak} citadel health if escaped</small></div></article>`).join('');
}
function renderForecast(){
  const fieldCache=$('field-cache-button');fieldCache.hidden=!game.cacheAvailable;fieldCache.disabled=!canInteract();if(game.run)fieldCache.textContent='Secure cache · +'+cacheGold(game.run.wave+1)+' gold';
  const map=game.run?.map,rules=WORLD_RULES[map],box=$('world-forecast');const active=game.world.active[0],eventButton=$('event-button');eventButton.hidden=!active||!['build','battle'].includes(game.phase);eventButton.textContent=active?WORLD_EVENTS[active.id].icon+' '+WORLD_EVENTS[active.id].name+' · Briefing':'';box.hidden=!rules||['won','lost'].includes(game.phase);if(box.hidden)return;
  const wave=Math.min(16,game.run.wave+1),time=game.phase==='battle'?game.elapsed:0,items=forecast(map,wave);
  const markup=items.length?items.map(e=>{const active=game.phase==='battle'&&time>=e.start&&time<e.end,done=time>=e.end||e.id==='cache'&&game.cacheClaimed,status=done?(e.id==='cache'&&game.cacheClaimed?'Secured':'Passed'):active?Math.ceil(e.end-time)+'s remaining':game.phase==='battle'?'In '+Math.ceil(e.start-time)+'s':e.start+'s into wave · '+e.duration+'s';return `<div class="forecast-event ${active?'active':''} ${done?'finished':''}" style="--event-color:${e.color}"><span class="forecast-icon">${e.icon}</span><div><strong>${e.name}</strong><small>${status}</small><p>${e.description}</p></div></div>`;}).join(''):`<div class="forecast-calm"><strong>Clear opening</strong><p>${rules.tagline} Weather affects waves 2–3 of each three-wave cycle; special events arrive every fourth wave.</p></div>`;
  if($('forecast-events').innerHTML!==markup)$('forecast-events').innerHTML=markup;
  const cache=$('cache-button');cache.hidden=!items.some(e=>e.id==='cache');cache.disabled=!game.cacheAvailable||identityLocked()||manualPaused;cache.textContent=game.cacheClaimed?'Cache secured':'Secure cache · +'+cacheGold(wave)+' gold';
}
function refreshHUD(){
  renderForecast();
  const r=game.run;$('health').innerHTML=(r?.health??20)+' <em>/ 20</em>';$('gold').textContent=format(r?.gold??240);$('insight').textContent=r?.insight??2;$('score').textContent=$('briefing-score').textContent=format(r?.score??0);$('research-count').textContent=r?.insight??2;
  $('enemy-count').textContent=game.phase==='battle'?`${game.enemies.length+game.queue.length} invaders remaining`:'Prepare your defenses';
  for(const kind of ['meteor','overdrive','stasis']){const unlocked=!!r?.research.includes(kind==='stasis'?'chronostasis':kind),cooldown=game.ability[kind],button=$(kind+'-button');button.disabled=!unlocked||game.phase!=='battle'||cooldown>0||paused();button.title=unlocked?(kind==='meteor'?'Select, then click the battlefield (M)':kind==='stasis'?'Slow every invader for 4 seconds (T)':'Double fire rate for 8 seconds (O)'):(kind==='meteor'?'Research Celestial fire to unlock':kind==='stasis'?'Research Stillness of time to unlock':'Research Reactor overdrive to unlock');$(kind+'-status').textContent=!unlocked?'Locked':cooldown>0?Math.ceil(cooldown)+'s':game.phase!=='battle'?'Next wave':'Ready';button.setAttribute('aria-label',kind[0].toUpperCase()+kind.slice(1)+' · '+$(kind+'-status').textContent);button.classList.toggle('selected',kind==='meteor'&&meteorAim||kind==='overdrive'&&game.ability.boost>0||kind==='stasis'&&game.ability.freeze>0);}
}
function renderUI(){
  const run=game.run,map=MAPS[run?.map??'verdant'];$('map-name').textContent=map.name;$('map-label').textContent=map.label.toUpperCase();$('phase-label').textContent={idle:'AWAITING COMMANDER',build:'PREPARATION',battle:'DEFENSE IN PROGRESS',won:'CITADEL SECURED',lost:'CITADEL FALLEN'}[game.phase];
  $('wave-label').textContent=run?`Wave ${Math.min(16,run.wave+1)} / 16`:'16 waves to hold';
  const next=Math.min(WAVE_COUNT,(run?.wave??0)+1),types=[...new Set(wavePlan(next,run?.map??'verdant'))];
  $('wave-eyebrow').textContent=game.phase==='battle'?'HOLD THE LINE':game.phase==='won'?'A LEGEND WRITTEN':game.phase==='lost'?'LEARN. ADAPT. RETURN.':next%8===0?'BOSS WAVE INCOMING':`NEXT · WAVE ${String(next).padStart(2,'0')}`;
  $('wave-description').textContent=game.phase==='battle'?'Your towers have the watch.':game.phase==='won'?'All sixteen waves repelled.':game.phase==='lost'?'The rift found a way through.':run?.towers.length?'Ready when you are, commander.':'Build at least one tower to begin.';
  $('wave-preview').textContent=game.phase==='battle'?'Use abilities, adjust speed, or pause to inspect.':game.phase==='won'||game.phase==='lost'?'Your map best is kept. Try a new research path or another frontier.':types.length===1?'A single enemy class approaches.':`${types.length} enemy classes · Adapt your defense.`;
  $('wave-roster').innerHTML=['won','lost'].includes(game.phase)?'':types.map(t=>`<span class="roster-enemy" title="${ENEMIES[t].name}">${enemyIcon(t)}<span>${ENEMIES[t].name}</span></span>`).join('');
  $('app').dataset.phase=game.phase;
  $('wave-button').disabled=identityLocked()||game.phase==='battle'||!run||game.phase==='build'&&!run.towers.some(t=>t.type!=='relay');
  $('wave-button').innerHTML=['won','lost'].includes(game.phase)?'New expedition <span>→</span>':game.phase==='battle'?'Wave in progress':'Send wave '+String(next).padStart(2,'0')+' <span>→</span>';
  $('field-hint').textContent=meteorAim?'Click the field to call a meteor. Esc cancels.':buildType?`Place ${TOWERS[buildType].name} on a numbered site.`:game.phase==='battle'?'Hold the line. Abilities can turn the tide.':'Open Build to choose a defense.';$('cancel-placement').hidden=!buildType&&!meteorAim;
  $('sound-button').innerHTML='♫ <span>Sound '+(audio.enabled?'on':'off')+'</span>';$('sound-button').setAttribute('aria-pressed',String(audio.enabled));$('speed-button').textContent=speed+'×';$('speed-button').setAttribute('aria-pressed',String(speed===2));
  renderTowers();renderSelection();refreshHUD();
}
function events(){
  for(const e of game.drain()){
    renderer?.effect(e);audio.effect(e);
    if(e.type==='build')analytics.track('tower_built',{tower:e.tower});
    if(e.type==='upgrade')analytics.track('tower_upgraded',{tower:game.run.towers.find(t=>t.pad===e.pad)?.type,level:game.run.towers.find(t=>t.pad===e.pad)?.level});
    if(['meteor','overdrive','stasis'].includes(e.type))analytics.track('ability_used',{ability:e.type});
    if(e.type==='world-warning')toast(WORLD_EVENTS[e.event].name+' in 3 seconds · check the forecast');
    if(e.type==='world-event'){analytics.track('world_event',{mode:game.run.map,event:e.event,wave:e.wave});toast(WORLD_EVENTS[e.event].name+' · '+WORLD_EVENTS[e.event].description);renderSelection();}
    if(e.type==='world-end')renderSelection();
    if(e.type==='cache-collected'){analytics.track('cache_collected',{mode:game.run.map,wave:game.run.wave+1});toast('Relic cache secured · +'+e.gold+' gold');}
    if(e.type==='research')analytics.track('research_unlocked',{track:e.track,research:e.id});
    if(e.type==='wave-end'){analytics.track('wave_complete',{mode:game.run.map,wave:e.wave});toast(`Wave ${e.wave} held · +${e.gold} gold · +${e.insight} insight`);save();renderUI();}
    if(e.type==='finish'){analytics.end(e.won?'won':'lost',e.score);save();renderUI();showResult(e.won);}
    if(e.type==='leak')toast(`Citadel hit · −${e.damage} health`);
  }
}
function showResult(won){$('result-eyebrow').textContent=won?'THE FRONTIER IS SAFE':'THE LINE WAS BROKEN';$('result-emblem').textContent=won?'✧':'◇';$('result-title').textContent=won?'The citadel stands.':'A lesson in the ashes.';$('result-detail').textContent=`${MAPS[game.run.map].name} · ${game.run.wave} of 16 waves cleared`;$('result-score').textContent=format(game.run.score);$('result-advice').textContent=won?'Your choices held back the rift. Nine worlds await: try a new route, weather forecast or research path.':'Mix damage types, cover the bends, and use frost to give your heavy towers time.';open('result-dialog');}
export function startExpedition(map){
  if(identityLocked())return false;if(!game.newRun(map))return false;
  for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();setPalette(false);selected=hover=buildType=null;manualPaused=false;meteorAim=false;renderer?.setMap(map);renderer?.resetView();cameraControls?.refresh();analytics.start(map);void audio.unlock();events();save();renderUI();syncPause();return true;
}
function chooseTower(type){
  if(!canInteract()||!game.run)return;
  if(!towerAvailable(game.run,type)){researchTrack=TOWERS[type].track;researchSelected=TOWERS[type].requires;renderResearch();open('research-dialog');return;}
  if(!game.canBuild()){toast('Build and upgrade between waves.');return;}
  if(game.run.gold<TOWERS[type].cost){toast(`You need ${TOWERS[type].cost} gold for ${TOWERS[type].name}.`);return;}
  setPalette(false);buildType=buildType===type?null:type;selected=null;meteorAim=false;renderUI();$('battlefield').focus({preventScroll:true});
}
function choosePad(pad){
  if(!canInteract()||pad===null||!game.run)return;
  if(paletteOpen)setPalette(false);
  if(game.run.towers.some(t=>t.pad===pad)){selected=pad;buildType=null;renderUI();return;}
  if(buildType){if(game.build(pad,buildType)){selected=pad;buildType=null;events();save();renderUI();}else toast('This tower cannot be built here right now.');}
  else{selected=pad;setPalette(true);}
}
function sendWave(){if(!canInteract())return;if(['won','lost'].includes(game.phase)){renderMaps();open('maps-dialog');return;}if(game.startWave()){setPalette(false);buildType=null;selected=null;events();save();renderUI();void audio.unlock();syncPause();}}
function togglePause(){if(identityLocked()||document.querySelector('dialog[open]'))return;manualPaused=!manualPaused;syncPause();}
function meteor(){if(paletteOpen)setPalette(false);if(!canInteract()||!game.run?.research.includes('meteor')||game.phase!=='battle'||game.ability.meteor>0)return;meteorAim=!meteorAim;buildType=null;aimPoint=null;renderUI();}
function castOverdrive(){if(!canInteract())return;if(game.cast('overdrive')){events();toast('Overdrive · double fire rate for 8 seconds');refreshHUD();}}
function wake(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);}
function tick(now){
  frame=0;const dt=Math.min(.1,(now-(last||now))/1000);last=now;
  if(!paused()){accumulator+=dt*speed;let steps=0;while(accumulator>=1/60&&steps++<15){game.step(1/60);accumulator-=1/60;}events();}
  if(now-lastDraw>=1000/40){renderer?.render(game,Math.min(.08,(now-lastDraw)/1000),{selected,hover,buildType,aim:meteorAim?aimPoint:null,paused:paused()});if(!identityLoading){$('battlefield').style.visibility='';$('labels').style.visibility='';}lastDraw=now;}
  if(now-lastHUD>150){refreshHUD();audio.update({phase:game.phase,wave:(game.run?.wave??0)+1,map:game.run?.map??'verdant',magic:game.run?.towers.filter(t=>TOWERS[t.type].track==='magic').length??0,tech:game.run?.towers.filter(t=>TOWERS[t.type].track==='tech').length??0,boost:game.ability.boost>0,weather:game.world.active.find(e=>e.kind==='weather')?.id??null,bloodmoon:game.world.active.some(e=>e.id==='bloodmoon')});lastHUD=now;}
  wake();
}
$('tower-filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(!b)return;towerFilter=b.dataset.filter;for(const x of $('tower-filters').querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));renderTowers();};
$('audio-settings').onclick=()=>{$('music-volume').value=audio.musicVolume;$('effects-volume').value=audio.effectsVolume;open('audio-dialog');};
for(const id of ['music-volume','effects-volume'])$(id).oninput=()=>{audio.setMix(Number($('music-volume').value),Number($('effects-volume').value));preferences();};
$('tower-cards').onclick=e=>{const button=e.target.closest('[data-tower]');if(button)chooseTower(button.dataset.tower);};
$('selection').onclick=e=>{if(!canInteract())return;let done=false;if(e.target.closest('#upgrade-button'))done=game.upgrade(selected);if(e.target.closest('#sell-button')){done=game.sell(selected);if(done)selected=null;}if(e.target.closest('#cancel-build')){buildType=null;renderUI();}if(done){events();save();renderUI();}};
$('research-tracks').onclick=e=>{const button=e.target.closest('[data-research]');if(identityLocked()||!button)return;researchSelected=button.dataset.research;renderResearch();$('research-tracks').querySelector(`[data-research="${researchSelected}"]`)?.focus({preventScroll:true});};
$('research-detail').onclick=e=>{
  if(identityLocked())return;
  const inspect=e.target.closest('[data-inspect]');if(inspect){researchSelected=inspect.dataset.inspect;researchTrack=RESEARCH[researchSelected].track;renderResearch();$('research-tracks').querySelector(`[data-research="${researchSelected}"]`)?.focus({preventScroll:true});return;}
  const button=e.target.closest('[data-unlock]');if(button&&game.research(button.dataset.unlock)){events();save();renderResearch();renderUI();$('research-tracks').querySelector(`[data-research="${researchSelected}"]`)?.focus({preventScroll:true});}
};
$('research-tabs').onclick=e=>{const button=e.target.closest('[data-track]');if(button){researchTrack=button.dataset.track;renderResearch();}};
$('research-button').onclick=()=>{if(identityLocked()||!game.run)return;renderResearch();open('research-dialog');};
$('map-cards').onclick=e=>{const button=e.target.closest('[data-map]');if(identityLocked()||!button)return;pendingMap=button.dataset.map;close('maps-dialog');if(game.run&&['build','battle'].includes(game.phase))open('confirm-dialog');else startExpedition(pendingMap);};
$('confirm-new').onclick=()=>startExpedition(pendingMap);
$('maps-button').onclick=()=>{renderMaps();open('maps-dialog');};$('result-new').onclick=()=>{close('result-dialog');renderMaps();open('maps-dialog');};
$('help-button').onclick=()=>{renderBestiary();open('help-dialog');};$('begin-button').onclick=()=>startExpedition('verdant');
$('wave-button').onclick=sendWave;$('pause-button').onclick=togglePause;
$('speed-button').onclick=()=>{if(!canInteract())return;speed=speed===1?2:1;renderUI();analytics.track('feature_used',{feature:'settings'});};
$('sound-button').onclick=()=>{audio.setEnabled(!audio.enabled);if(audio.enabled)void audio.unlock();preferences();renderUI();syncPause();analytics.track('feature_used',{feature:'settings'});};
$('cache-button').onclick=()=>{if($('intel-dialog').open)close('intel-dialog');if(canInteract()&&game.claimCache()){events();refreshHUD();}};
$('field-cache-button').onclick=$('cache-button').onclick;
$('stasis-button').onclick=()=>{if(canInteract()&&game.cast('stasis')){events();toast('Stasis · the invasion slows for 4 seconds');refreshHUD();}};
$('meteor-button').onclick=meteor;$('overdrive-button').onclick=castOverdrive;
$('battlefield').onkeydown=e=>{if(!canInteract())return;if(e.key.startsWith('Arrow')){e.preventDefault();selected=((selected??-1)+(e.key==='ArrowLeft'||e.key==='ArrowUp'?11:1))%12;hover=selected;const[x,z]=MAPS[game.run?.map??'verdant'].pads[selected];renderer?.navigation.reveal(x,z);renderSelection();}else if(e.key==='Enter'){e.preventDefault();choosePad(selected??0);}};
document.addEventListener('keydown',e=>{
  if(e.repeat||identityLocked()||document.querySelector('dialog[open]'))return;
  if(e.key==='Escape'){e.preventDefault();setPalette(false);dismissSelection();$('battlefield').focus({preventScroll:true});return;}
  if(['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.tagName==='BUTTON'&&(e.code==='Space'||e.key==='Enter'))return;
  if(e.code==='Space'){e.preventDefault();if(game.phase==='build'&&!manualPaused)sendWave();else togglePause();}
  else if(e.key.toLowerCase()==='b'){if(canInteract())setPalette(!paletteOpen);}
  else if(e.key.toLowerCase()==='r')$('research-button').click();
  else if(e.key.toLowerCase()==='m')meteor();else if(e.key.toLowerCase()==='o')castOverdrive();
  else if(e.key.toLowerCase()==='t')$('stasis-button').click();else if(e.key.toLowerCase()==='c')$('cache-button').click();
  else if(/^[0-9]$/.test(e.key))chooseTower(Object.keys(TOWERS)[(Number(e.key)+9)%10]);
});
$('build-button').onclick=()=>{if(canInteract()&&game.run){setPalette(!paletteOpen);if(paletteOpen)$('tower-cards').querySelector('button')?.focus({preventScroll:true});}};
$('close-build').onclick=()=>{setPalette(false);$('build-button').focus({preventScroll:true});};
$('close-inspector').onclick=()=>{dismissSelection();$('battlefield').focus({preventScroll:true});};
$('cancel-placement').onclick=()=>{dismissSelection();$('battlefield').focus({preventScroll:true});};
$('menu-button').onclick=()=>open('command-dialog');
$('intel-button').onclick=$('event-button').onclick=()=>open('intel-dialog');
$('fullscreen-button').hidden=!document.fullscreenEnabled;
$('fullscreen-button').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();close('command-dialog');}
  catch{close('command-dialog');toast('Fullscreen is unavailable in this browser. The game already fits this window.');}
};
document.addEventListener('fullscreenchange',()=>{
  const full=!!document.fullscreenElement;$('fullscreen-button').setAttribute('aria-pressed',String(full));
  $('fullscreen-button').innerHTML=(full?'Exit fullscreen':'Enter fullscreen')+' <span>More room to command</span>';
  analytics.track('feature_used',{feature:'settings'});
});
for(const button of document.querySelectorAll('[data-close]'))button.onclick=()=>close(button.dataset.close);
for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('close',syncPause);
$('welcome-dialog').addEventListener('cancel',e=>{if(!game.run)e.preventDefault();});
window.addEventListener('blur',()=>{focused=false;syncPause();});window.addEventListener('focus',()=>{focused=true;syncPause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;save();}syncPause();});
window.addEventListener('pagehide',()=>{audio.setActive(false);save();});
try{
  renderer=new Battlefield($('battlefield'),$('labels'));
  $('begin-button').disabled=true;
  renderer.art.ready.then(()=>{
    if(renderer.art.failures.length){$('art-status').hidden=false;$('art-status').textContent='Battlefield artwork could not load. Reload to try again.';$('begin-button').textContent='Artwork unavailable · reload to retry';}
    else{artLoading=false;$('art-status').hidden=true;$('begin-button').disabled=false;}
    syncPause();
  });
  cameraControls=bindBattleCamera({canvas:$('battlefield'),controls:$('camera-controls'),view:renderer,allowed:canInteract,
    engage(){void audio.unlock();},
    hover(point){hover=point?renderer.padAt(point.x,point.y):null;aimPoint=point?renderer.pointAt(point.x,point.y):null;$('battlefield').style.cursor=meteorAim?'crosshair':hover!==null?'pointer':renderer.navigation.zoom>1?'grab':'default';},
    activate(point){if(!canInteract())return;if(meteorAim){const target=renderer.pointAt(point.x,point.y);if(game.cast('meteor',target)){meteorAim=false;events();renderUI();}}else choosePad(renderer.padAt(point.x,point.y));},
    onChange(){hover=null;aimPoint=null;},
    // One existing bounded settings event per completed zoom/pan action, never per frame.
    onCommit(){analytics.track('feature_used',{feature:'settings'});},
  });
}catch(error){$('begin-button').disabled=true;$('begin-button').textContent='Graphics unavailable · reload to retry';$('art-status').hidden=true;$('graphics-error').hidden=false;console.error('Battlefield initialization failed:',error);}
menu=mountGameMenu({gameId:'aether-bastion',title:'Aether Bastion',accountApi:saves.auth,saves,progress:{async reset(){await scores.checkpoint({immediate:true});resetting=true;syncPause();await progress.reset();}},
  saveSummary:summary,formatAllTime:formatBest,
  saveDetails:'Research, towers, gold and completed waves sync. A wave in progress resumes from its preparation checkpoint.',
  resetDescription:'Clear this game’s expedition, towers, research and resettable map records. Your signed-in account’s all-time map bests remain.',
  saveHint:'Sign in with a verified arcade account to defend across devices.',
  resetScope:()=>saves.uid?'Aether Bastion progress and resettable records in my account':'Aether Bastion guest progress on this device',
  resetContext:()=>saves.uid?'Your expedition and research will be cleared. Your username’s all-time map bests and other games stay intact.':'Only this game’s guest progress and records are cleared. Other games and device preferences stay intact.',
  hasActiveRun:()=>!!game.run&&['build','battle'].includes(game.phase),async beforeNavigate(){save();await progress.flush();},
  onOpenChange(open){platformPaused=open;if(!open&&!identityLoading&&!resetting&&!game.run)queueMicrotask(()=>{if(!platformPaused&&!game.run)openWelcome();});syncPause();},
});
function openWelcome(){open('welcome-dialog');}
$('save-status').onclick=()=>{close('command-dialog');menu.open();};$('welcome-account').onclick=()=>{close('welcome-dialog');menu.open();};
renderUI();syncPause();
try{await progress.open();}catch{identityLoading=false;saves.blocked=true;apply(null);status({kind:'storage-error'});}
analytics.loaded();wake();
export const view=()=>renderer;
