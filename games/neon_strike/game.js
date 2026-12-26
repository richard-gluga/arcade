(async () => {
  'use strict';
  // File URLs cannot import the account module in browsers; keep local arcade play available.
  const sdk=location.protocol==='file:'?{
    mountGameMenu:()=>({isOpen:false}),
    createProgressStorage:()=>{try{return localStorage;}catch{return undefined;}}
  }:await import('./arcade-sdk.js');
  const {mountGameMenu,createProgressStorage}=sdk;
  const analytics=location.protocol==='file:'?{start(){},end(){},loaded(){},track(){}}:(await import('./arcade-sdk.js')).createGameAnalytics({gameId:'neon-strike',isPlaying:()=>state==='playing'&&!identityLoading,mode:()=>game?.difficulty});
  const $ = id => document.getElementById(id);
  const W = 600, H = 880, TAU = Math.PI * 2;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const rand = (a, b) => a + Math.random() * (b - a);
  const dist2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  const fmt = n => Math.floor(n).toString().padStart(6, '0');
  const audio = window.strikeAudio;
  const progression = window.StrikeProgression;
  const balance = window.StrikeBalance;
  const scoring=window.StrikeScoring;
  const legacyStorage=createProgressStorage({gameId:'neon-strike',keys:[progression.KEY,'neonstrike-best',scoring.KEY]});
  const storage=StrikeCloud.bridge(legacyStorage);
  let saves=null,applyNamespace=()=>{},suspendNamespace=()=>{},saveState={kind:'local'},identityLoading=false,legacyUnsupported=false;
  let guestSeed;
  try{guestSeed=StrikeCloud.readLegacy(legacyStorage);}catch{legacyUnsupported=true;guestSeed=StrikeCloud.fresh();}
  storage.apply(guestSeed);
  if(sdk.createGameSaves){
    saves=sdk.createGameSaves({gameId:'neon-strike',schemaVersion:1,validate:sdk.validateNeonStrikeSave,merge:sdk.mergeNeonStrikeRecords,
      onIdentity({loading,snapshot,uid}){
        identityLoading=loading;
        if(loading){storage.suspend();suspendNamespace();}
        else{storage.apply(snapshot);storage.resume();applyNamespace(snapshot??StrikeCloud.fresh());}
      },
      onApply(snapshot){storage.apply(snapshot);storage.resume();applyNamespace(snapshot??StrikeCloud.fresh());},
      onStatus(status){saveState=status;renderSaveStatus();}
    });
    storage.attach(saves);
    try{await saves.open(!legacyUnsupported&&StrikeCloud.hasProgress(guestSeed)?guestSeed:null);}
    catch{saveState={kind:'error'};identityLoading=false;storage.apply(guestSeed);storage.resume();}
    if(legacyUnsupported&&!saves.uid){saves.blocked=true;saveState={kind:'unsupported'};storage.suspend();}
  }
  function renderSaveStatus(){
    const labels={local:'Saved on this device · Guest',synced:'Saved to your account',queued:'Saved locally · sync queued',sending:'Syncing your personal save…',offline:'Offline · saved on this device',unverified:'Verify email to enable cloud saves',conflict:'Two campaigns · choose a save',choice:'Cloud save · choose your campaign',unsupported:'Newer save format · update required',error:'Cloud unavailable · local play continues','storage-error':'Storage unavailable · keep this tab open','session-only':'Session only · storage unavailable'};
    const text=labels[saveState.kind]||'Opening your personal save…';
    $('cloud-status').textContent=text;$('cloud-status-button').dataset.kind=saveState.kind;
    $('cloud-detail').textContent=text+(saveState.sessionOnly?' · Session-only login: unsynced progress stays in this tab until the session ends.':'');
    if(saveState.durable===false&&saveState.kind!=='session-only')$('cloud-detail').textContent+=' Device storage is unavailable; keep this tab open until the cloud acknowledges your save.';
    const choice=saveState.choice;$('cloud-choices').hidden=!choice;
    $('sync-now').disabled=!saves?.uid||!!choice||identityLoading||saveState.kind==='unsupported';
    if(choice){
      const device=choice.type==='import'?choice.guest:choice.local;
      $('device-save-title').textContent=choice.type==='import'?'GUEST PROGRESS ON THIS DEVICE':'THIS DEVICE';
      $('device-save-summary').textContent=StrikeCloud.summary(device);
      $('remote-save-title').textContent=choice.type==='tab'?'OTHER TAB':'YOUR CLOUD SAVE';
      $('remote-save-summary').textContent=choice.cloud?.deleted?'Progress was explicitly erased on another device.':StrikeCloud.summary(choice.cloud?.state??choice.remote);
      $('keep-device-save').textContent=choice.type==='import'?'IMPORT GUEST CAMPAIGN':'KEEP DEVICE CAMPAIGN';
      $('use-cloud-save').textContent=choice.type==='tab'?'LOAD OTHER TAB':choice.cloud?.state?'USE CLOUD CAMPAIGN':'START FRESH FOR THIS ACCOUNT';
      $('cloud-choice-note').textContent=choice.cloud?.deleted?'Accepting the cloud reset also clears resettable scores. Your account’s all-time best is retained. Keeping this device deliberately restores its progress.':'Choose one campaign for credits, upgrades, drones and unlocks. Higher compatible personal scores are kept from both copies. A device recovery copy is retained.';
    }
  }
  renderSaveStatus();
  const store = new progression.Store(storage);
  const records=new scoring.Records(storage);
  let shopCategory = 'weapons', depth = 1, previewModule = 'reactor';

  const canvas = $('game-canvas');
  const renderer = new StrikeRenderer(canvas, { forceCanvas: new URLSearchParams(location.search).has('canvas2d'), forceWebgl: new URLSearchParams(location.search).has('webgl') });
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fighters=StrikeFighters,ships=fighters.ships;
  // One catalogue owns the deck cards, workshop selector, flight stats and previews.
  $('fighter-cards').innerHTML=ships.map((s,i)=>`<button class="ship-card ${i===0?'selected':''}" data-ship="${i}" aria-pressed="${i===0}" style="--ship-color:${s.color}"><div class="ship-card-head"><span class="ship-code">${s.code}</span><span class="ship-class">${s.role}</span><span class="selection-indicator">✓</span></div><div class="ship-card-main"><canvas class="ship-portrait" data-portrait="${i}" width="480" height="320" aria-hidden="true"></canvas><div class="ship-info"><h3>${s.name}</h3><p>${s.brief}</p><span class="weapon-label">${s.weapon}</span><div class="ship-stat"><span>SPEED</span><span class="stat-meter" style="--stat:${Math.round(s.speed/360*100)}%"></span></div><div class="ship-stat"><span>HULL</span><span class="stat-meter" style="--stat:${Math.round(s.hull/7*100)}%"></span></div></div></div><div class="ship-card-foot"><span>UPGRADE</span> ${s.upgrades[0]} <span>→</span> ${s.upgrades[4]}</div></button>`).join('');
  $('workshop-fighters').innerHTML=ships.map((s,i)=>`<button data-workshop-ship="${i}" aria-pressed="${i===0}">${String(i+1).padStart(2,'0')} <b>${s.name}</b></button>`).join('');
  const tuning = balance.modes;
  let selected = 0, state = 'hangar', game = null, last = 0, uid = 0, bulletTimeToggle = false;
  const keys = new Set();
  const fireInputs = new Set();
  // Entering ships must clear the top HUD before player weapons can lock or hit.
  const targetVisible = e => !e.dead && e.y>=100 && e.y<H && e.x>=0 && e.x<=W;
  function updateFireHud() {
    $('fire-button').setAttribute('aria-pressed',String(fireInputs.size>0));
  }
  function cancelFire() { fireInputs.clear();updateFireHud(); }
  function tryFire() {
    if(state!=='playing'||game.victoryAt||game.shotTimer>0)return;
    firePlayer();
    game.shotTimer=game.ship.rate/(game.stats.rate*(hasMod('overclock')?1.25:1)*(hasMod('rally')&&game.player.hp<=game.player.maxHp/2?1.2:1));
  }
  function setFireInput(source,held) {
    if(!held)fireInputs.delete(source);
    else if(state==='playing'&&!game.victoryAt){fireInputs.add(source);tryFire();}
    updateFireHud();
  }
  const pointer = { active: false, id: null, lastX: 0, lastY: 0, target: null };
  let best = 0;
  try { best = Number(storage.getItem('neonstrike-best')) || 0; audio.enabled = localStorage.getItem('neonstrike-sound') !== 'off'; } catch { /* Private mode can disable storage. */ }
  $('best-score').textContent = fmt(best);
  function renderPortraits(time = 0) {
    if(!renderer.ready)return;
    const scene=(canvas,options)=>StrikeHangar.draw(canvas,renderer,{ship:selected,time,...options});
    if(state==='refit'){
      scene($('refit-aircraft'),{ship:game.shipIndex,level:game.level});
      document.querySelectorAll('#refit-options .module-art').forEach(el=>scene(el,{ship:game.shipIndex,mode:'module',id:el.dataset.module,color:el.dataset.color}));
    }else if($('workshop-dialog').open){
      scene($('bay-aircraft'),{mode:'module',id:previewModule});
      document.querySelectorAll('#upgrade-shop .module-art').forEach(el=>{const bounds=el.getBoundingClientRect();if(bounds.bottom>0&&bounds.top<innerHeight)scene(el,{mode:'module',id:el.dataset.module,color:el.dataset.color});});
    }else{
      scene($('hero-aircraft'),{mode:'hero',level:currentStats().level});
      document.querySelectorAll('.ship-portrait').forEach(el=>scene(el,{ship:Number(el.dataset.portrait),level:progression.stats(store.profile,Number(el.dataset.portrait)).level}));
    }
  }
  function previewUpgrade(id) {
    const upgrade=progression.upgrades.find(u=>u.id===id),drone=progression.droneTypes.find(d=>d.id===id);
    if(!upgrade&&!drone)return;
    previewModule=id;
    const item=id==='signature'?progression.signatures[selected]:upgrade||drone,rank=upgrade?(store.profile.ships[selected][id]||0):store.profile.drones[id];
    $('bay-module-name').textContent=item.name;
    $('bay-module-effect').textContent=upgrade?item.effect(Math.min(rank+1,upgrade.costs.length)):drone.tiers[Math.min(rank,2)];
    renderPortraits(reducedMotion?0:performance.now()/1000);
  }
  function selectShip(index) {
    if (!Number.isInteger(index) || !ships[index]) throw new Error('Choose a fighter from the flight deck.');
    if(index!==selected)analytics.track('fighter_selected',{fighter:ships[index].id});
    selected = index;
    document.querySelectorAll('.ship-card').forEach((card, i) => { card.classList.toggle('selected', i === index); card.setAttribute('aria-pressed', String(i === index)); });
    $('hero-ship-name').textContent = ships[index].code + ' / ' + ships[index].name;
    audio.play('select'); updateHangar();
    renderPortraits(reducedMotion?0:performance.now()/1000);
  }
  function currentStats() { return progression.stats(store.profile,selected); }
  function activeSynergies() { return game ? progression.synergies.filter(s=>s.ids.every(id=>game.mods.includes(id))) : []; }
  function updateHangar() {
    const profile=store.profile,ranks=profile.ships[selected],total=Object.values(ranks).reduce((a,b)=>a+b,0);
    $('hangar-credits').textContent=profile.credits.toLocaleString();
    $('hangar-build').textContent=total?ships[selected].name+' // '+total+' ENGINEERING RANKS':'STOCK '+ships[selected].name;
    const companion=progression.droneTypes.find(d=>d.id===profile.droneLoadouts[selected]);
    if(companion)$('hangar-build').textContent+=' + '+companion.name.toUpperCase()+' MK '+profile.drones[companion.id];
    $('incursion').innerHTML=Array.from({length:8},(_,i)=>`<option value="${i+1}" ${i+1>profile.highest?'disabled':''}>${String(i+1).padStart(2,'0')} · ${StrikeFoundry.info(i+1).name}${i+1>profile.highest?' · LOCKED':''}</option>`).join('');
    depth=clamp(depth,1,profile.highest);$('incursion').value=String(depth);
    const scale=balance.settings('normal',depth),route=StrikeFoundry.info(depth);
    $('route-art').src=route.art;$('route-name').textContent=route.name;$('route-boss').textContent=route.id==='foundry'?'CRYOLOCK ARRAY / DESTRUCTIBLE SIEGE ENGINE':'COASTAL OFFENSIVE / COMMAND CARRIER';
    $('route-description').textContent=route.id==='foundry'?'Thread the laser shutters. Break the shield reactors. Dismantle Borealis.':'Fight through the living harbor. Bring down Iron Seraph to open the frozen route.';
    const routeRecord=records.get(selected,$('difficulty').value,depth);
    $('route-record').textContent=routeRecord?`YOUR ROUTE BEST // ${fmt(routeRecord.score)} · RANK ${routeRecord.rank} · ${routeRecord.chain} CHAIN`:'YOUR ROUTE BEST // SET YOUR FIRST SCORE';
    const level=currentStats().level,color=ships[selected].color;
    document.querySelector('.flight-deck').style.setProperty('--loadout-color',color);$('workshop-dialog').style.setProperty('--loadout-color',color);
    $('hero-weapon-note').textContent=ships[selected].weapon+' · WEAPON LEVEL '+level;
    $('hero-role').textContent=selected===2?'HEAVY ARMOR / '+(level<3?'CLOSE RANGE':level<5?'MEDIUM RANGE':'LONG RANGE'):ships[selected].specialty;
    $('campaign-hint').textContent=depth===1?'Clear Iron Seraph to unlock Frostline Foundry. Supplies are scarce.':`Enemy hull +${Math.round((scale.armor-1)*100)}% · firing +${Math.round((depth-1)*6.5)}% · bounties +${Math.round((scale.credits-1)*100)}%`;
  }
  function renderShop() {
    const profile=store.profile,ranks=profile.ships[selected],stats=currentStats();
    $('shop-credits').textContent=profile.credits.toLocaleString();
    document.querySelectorAll('[data-workshop-ship]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.workshopShip)===selected)));
    document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===shopCategory)));
    $('engineering-stats').innerHTML=[['DAMAGE',Math.round(stats.damage*100)+'%'],['HULL',ships[selected].hull+stats.hull],['SHIELD',stats.shield+(stats.shield===1?' CHARGE':' CHARGES')],['FIRE RATE',Math.round(stats.rate*100)+'%'],['CREDIT BONUS','+'+Math.round((stats.bounty-1)*100)+'%']].map(([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`).join('');
    $('drone-loadout').hidden=shopCategory!=='drones';
    $('engineering-stats').hidden=shopCategory==='drones';
    $('bay-ship-name').textContent=ships[selected].name;$('bay-weapon-name').textContent=ships[selected].weapon+' / LV '+stats.level;
    $('upgrade-shop').classList.toggle('drone-shop',shopCategory==='drones');
    if(shopCategory==='drones')renderDroneShop();
    else $('upgrade-shop').innerHTML=progression.upgrades.filter(u=>u.category===shopCategory).map(u=>{
      const item=u.id==='signature'?{...u,...progression.signatures[selected]}:u,rank=ranks[u.id]||0,cost=u.costs[rank],maxed=rank===u.costs.length,locked=u.requires&&!ranks[u.requires],afford=profile.credits>=cost;
      const label=maxed?'MAXED':locked?'NEEDS AEGIS':afford?'INSTALL':'NEED '+(cost-profile.credits);
      return `<article class="upgrade-card ${rank?'installed':''}" data-upgrade="${u.id}" data-preview="${u.id}" tabindex="0"><div class="upgrade-card-top"><span class="upgrade-icon" aria-hidden="true">${u.icon}</span><span class="upgrade-rank">${rank} / ${u.costs.length}</span></div><canvas class="module-art" data-module="${u.id}" width="480" height="260" aria-hidden="true"></canvas><h3>${item.name}</h3><p>${item.description}</p><div class="upgrade-levels" aria-hidden="true">${u.costs.map((_,i)=>`<i class="${i<rank?'active':''}"></i>`).join('')}</div><div class="upgrade-effect">${maxed?'INSTALLED': 'NEXT'} // ${item.effect(maxed?rank:rank+1)}</div><button class="upgrade-buy" data-buy="${u.id}" ${maxed||locked||!afford?'disabled':''} aria-label="${maxed?item.name+' fully upgraded':'Install '+item.name+' rank '+(rank+1)+' for '+cost+' credits'}"><span>${label}</span><span class="upgrade-cost">${maxed?'✓':locked?'◇':'¤ '+cost}</span></button></article>`;
    }).join('');
    $('save-status').textContent=saves?.uid?$('cloud-status').textContent:store.persistent?'Saved on this device. Credits are earned in play. No real-money purchases.':'Browser storage is unavailable. Upgrades and credits will last for this session only.';
    const first=shopCategory==='drones'?progression.droneTypes[0].id:progression.upgrades.find(u=>u.category===shopCategory).id;
    previewUpgrade(document.querySelector(`[data-preview="${previewModule}"]`)?previewModule:first);
  }
  function renderDroneShop(){
    const p=store.profile,equipped=p.droneLoadouts[selected],type=progression.droneTypes.find(d=>d.id===equipped);
    $('drone-loadout').innerHTML=`<div><span>COMPANION BAY / ${ships[selected].name}</span><strong>${type?type.name.toUpperCase()+' · MK '+p.drones[equipped]:'NO DRONE EQUIPPED'}</strong><p>One companion per fighter. Unlocks and tiers are shared across all six fighters. Swap freely before a flight; drones act automatically using their own weapon upgrades.</p></div><button class="drone-equip" data-equip="" ${equipped?'':'disabled'}>FLY SOLO</button>`;
    $('upgrade-shop').innerHTML=progression.droneTypes.map(d=>{
      const rank=p.drones[d.id]||0,cost=d.costs[rank],maxed=rank===3,afford=p.credits>=cost,active=equipped===d.id;
      return `<article class="upgrade-card drone-card ${active?'equipped':rank?'installed':''}" style="--drone-color:${d.color}" data-preview="${d.id}" tabindex="0"><div class="upgrade-card-top"><span class="drone-role">${d.role}</span><span class="upgrade-rank">MK ${rank} / 3</span></div><canvas class="drone-portrait" data-drone="${d.id}" width="200" height="120" aria-label="${d.name} companion drone"></canvas><h3>${d.name}<small>${active?'EQUIPPED':rank?'IN YOUR FLEET':'AWAITING UNLOCK'}</small></h3><p>${d.description}</p><ol class="drone-tiers" aria-label="Upgrade tiers">${d.tiers.map((tier,i)=>`<li class="${rank>i?'owned':''}"><b>${['I','II','III'][i]}</b><span>${tier}</span></li>`).join('')}</ol><button class="upgrade-buy" data-buy-drone="${d.id}" ${maxed||!afford?'disabled':''} aria-label="${maxed?d.name+' fully upgraded':(rank?'Upgrade ':'Unlock ')+d.name+' tier '+(rank+1)+' for '+cost+' credits'}"><span>${maxed?'MAX TIER':!afford?'NEED '+(cost-p.credits):rank?'UPGRADE':'UNLOCK'}</span><span class="upgrade-cost">${maxed?'✓':'¤ '+cost}</span></button><button class="drone-equip" data-equip="${d.id}" aria-pressed="${active}" ${!rank||active?'disabled':''}>${active?'EQUIPPED TO '+ships[selected].name:rank?'EQUIP TO '+ships[selected].name:'UNLOCK TO EQUIP'}</button></article>`;
    }).join('');
    document.querySelectorAll('[data-drone]').forEach(canvas=>{const c=canvas.getContext('2d');c.drawImage(StrikeDrones.texture(canvas.dataset.drone),40,0,120,120);});
  }
  function purchaseDrone(id){
    if(state!=='hangar')return false;
    const result=store.purchaseDrone(selected,id);
    if(!result.ok){$('shop-message').textContent=result.reason;return false;}
    audio.init();audio.play('purchase');renderShop();updateHangar();
    const name=progression.droneTypes.find(d=>d.id===id).name;
    $('shop-message').textContent=`${name} MK ${result.rank} added to your shared fleet. ${store.profile.droneLoadouts[selected]===id?'Equipped to '+ships[selected].name+'.':'Select EQUIP to take it into battle.'}`;
    ($('upgrade-shop').querySelector(`[data-equip="${id}"]:not(:disabled),[data-buy-drone="${id}"]:not(:disabled)`)||$('shop-done')).focus({preventScroll:true});return true;
  }
  function equipDrone(id){
    if(state!=='hangar'||!store.equipDrone(selected,id))return false;
    audio.play('select');renderShop();updateHangar();
    $('shop-message').textContent=id?`${progression.droneTypes.find(d=>d.id===id).name} will fly with ${ships[selected].name}.`:`${ships[selected].name} will fly solo.`;
    $('drone-loadout').focus({preventScroll:true});return true;
  }
  function openWorkshop() {
    if(state!=='hangar')returnToHangar();
    renderShop();$('shop-message').textContent=store.profile.lifetime===0?'Earn your first upgrade in combat. Credits survive defeat.':'Shared credits. Ship-specific engineering. Choose your next advantage.';
    $('workshop-dialog').showModal();renderPortraits(reducedMotion?0:performance.now()/1000);audio.init();audio.play('select');
  }
  function purchaseUpgrade(id) {
    if(state!=='hangar')return false;
    const result=store.purchase(selected,id);
    if(result.ok){audio.init();audio.play('purchase');renderShop();updateHangar();const item=progression.upgrades.find(u=>u.id===id);$('shop-message').textContent=(id==='signature'?progression.signatures[selected].name:item.name)+' installed · rank '+result.rank+'. '+ships[selected].name+' is ready.';const target=$('upgrade-shop').querySelector(`[data-buy="${id}"]:not(:disabled)`)||$('shop-done');target.focus({preventScroll:true});}
    else $('shop-message').textContent=result.reason;
    return result.ok;
  }
  function earnCredits(amount) {
    if(!game||game.settled)return;
    void saves?.scores?.checkpoint({immediate:true});
    game.earned+=store.earn(amount);
  }
  function settleRun(won=false) {
    if(!game||game.settled)return;
    void saves?.scores?.checkpoint({immediate:true});
    if(won)earnCredits(balance.clearBonus(game.difficulty,game.depth));
    game.settled=true;store.finish(won,game.depth);
  }
  function updateBuild() {
    const combos=activeSynergies();
    $('run-build').innerHTML=game.mods.map(id=>{const m=progression.refits.find(m=>m.id===id);return `<span>${m.icon} ${m.name}</span>`;}).join('')+combos.map(s=>`<span class="synergy">✦ ${s.name}</span>`).join('')||(game.refitIndex?'<span>Choose your field upgrade to continue.</span>':'<span>First field refit at 0:24</span>');
    if(game.companion){const d=game.companion,type=progression.droneTypes.find(t=>t.id===d.id);$('run-build').innerHTML+=`<span class="synergy">⟡ ${type.name} MK ${d.rank} · ${d.timer>0?Math.ceil(d.timer)+'s recharge':'READY'}</span>`;}
  }
  function openRefit() {
    if(state!=='playing'||game.victoryAt||game.refitIndex>=3)return;
    void saves?.scores?.checkpoint({immediate:true});
    cancelBulletTime();cancelFire();state='refit';game.refitIndex++;keys.clear();pointer.active=false;pointer.target=null;audio.stop();audio.play('refit');
    game.offers=progression.offers(game.mods,game.rng);
    const healed=Math.min(game.stats.repair,game.player.maxHp-game.player.hp);game.player.hp+=healed;
    $('refit-kicker').textContent=`FIELD REFIT // ${String(game.refitIndex).padStart(2,'0')} OF 03 · INCURSION ${String(game.depth).padStart(2,'0')}`;
    $('refit-current').textContent=(game.mods.length?'CURRENT BUILD: '+game.mods.map(id=>progression.refits.find(r=>r.id===id).name).join(' + '):'A new flight. A new combination.')+(healed?' · Dockside nanites repaired '+healed+' hull.':'');
    $('refit-options').innerHTML=game.offers.map((r,i)=>`<button class="refit-card" data-refit="${r.id}" style="--refit-color:${r.color}"><small>${String(i+1).padStart(2,'0')} / ${r.category}</small><canvas class="module-art" data-module="${r.id}" data-color="${r.color}" width="480" height="280" aria-hidden="true"></canvas><span class="refit-icon" aria-hidden="true">${r.icon}</span><strong>${r.name}</strong><span class="refit-description">${r.description}</span><span class="refit-pair">${r.pair}</span><span class="refit-install">INSTALL FOR THIS FLIGHT ↗</span></button>`).join('');
    $('refit-ship-name').textContent=game.ship.name+' / '+game.ship.weapon;
    $('refit-flight-status').textContent='HULL '+game.player.hp+'/'+game.player.maxHp+' · WEAPON LV '+game.level+' · '+game.mods.length+' REFITS INSTALLED';
    updateHud();draw();$('refit-dialog').showModal();renderPortraits(reducedMotion?0:performance.now()/1000);
  }
  function chooseRefit(id) {
    if(state!=='refit'||!game.offers.some(r=>r.id===id))return false;
    const g=game,p=g.player;g.mods.push(id);store.discover(id);g.offers=[];
    StrikeWeather.clear(g,3);StrikeFoundry.clear(g,3);
    if(id==='glass'){p.maxHp=Math.max(1,p.maxHp-2);p.hp=Math.min(p.hp,p.maxHp);}
    const charges=id==='aegis'?2:['retaliation','graze'].includes(id)?1:0;
    if(charges){p.maxShield+=charges;p.shield=Math.min(p.maxShield,p.shield+charges);}
    if(id==='nova'){g.bombMax+=2;g.bombs=Math.min(g.bombMax,g.bombs+2);}
    if(id==='repair')g.repairKills=g.kills;
    g.bullets=[];p.invuln=Math.max(p.invuln,1.8);g.barrierTimer=9;
    $('refit-dialog').close();last=performance.now();state='playing';audio.start();audio.play('purchase');updateHud();updateBuild();
    const refit=progression.refits.find(r=>r.id===id);toast('INSTALLED // '+refit.name.toUpperCase(),refit.color);
    const combo=activeSynergies().find(s=>s.ids.includes(id));if(combo)announce('BUILD SYNERGY',combo.name.toUpperCase(),combo.description,2.8);
    $('playfield').focus({preventScroll:true});if(renderer.lost)pauseGame();return true;
  }
  function hasMod(id){return game.mods.includes(id);}
  function damageFactor(){return game.stats.damage*(hasMod('glass')?1.45:1)*(hasMod('rally')&&game.player.hp<=game.player.maxHp/2?1.35:1);}
  function addShot(x,y,vx,vy,damage,kind='shot',width=4,pierce=false,options=null) {
    if(game.shots.length>=300)return;
    const companion=options?.source==='companion',critical=!companion&&hasMod('crit')&&Math.random()<.25;
    game.shots.push({x,y,py:y,vx,vy,damage:damage*(companion?1:damageFactor())*(critical?2.2:1),critical,kind,r:width,color:game.ship.color,life:2.4,hit:new Set(),trail:[],pierce,...options});game.shotsFired++;
  }
  function damageEnemy(e,amount,source=null) {
    if(e.dead||!StrikeFoundry.canDamage(e))return false;
    e.hp-=amount;e.hit=.1;if(e.relay)e.precisionHit=!!(source&&source.source!=='companion'&&game.focus.active);
    if(e.hp<=0)killEnemy(e);return true;
  }
  function foundryApi(previousPlayer){return{previousPlayer,score:(category,points)=>scoring.award(game,category,points),enemy:makeEnemy,bullet:fireBullet,damage:damagePlayer,announce,toast,sound:(name)=>audio.play(name)};}
  function discharge(source,damage,count,range) {
    const candidates=game.enemies.filter(e=>targetVisible(e)&&e!==source&&dist2(e,source)<range**2).sort((a,b)=>dist2(a,source)-dist2(b,source)).slice(0,count);
    let previous=source;
    for(const target of candidates){if(!damageEnemy(target,damage))continue;if(hasMod('chrono'))target.slow=.8;game.arcs.push({x:previous.x,y:previous.y,tx:target.x,ty:target.y,life:.18});if(target.hp<=0)killEnemy(target);previous=target;}
  }
  function impactUpgrade(shot,enemy) {
    const g=game;
    if(shot.source==='companion'){StrikeDrones.impact(g,shot,enemy,killEnemy,damageEnemy);return;}
    if(hasMod('burn')){enemy.burn=1.8;enemy.burnDps=Math.max(enemy.burnDps||0,shot.critical?40:20);}
    if(shot.kind!=='lightning'&&(hasMod('arc')||(g.shipIndex===1&&g.stats.signature))&&g.arcTimer<=0){
      const count=Math.max(hasMod('arc')?2:0,g.shipIndex===1?g.stats.signature:0);discharge(enemy,shot.damage*.35,count,hasMod('chrono')?200:140);g.arcTimer=.12;
    }
    if(shot.kind==='missile'&&g.shipIndex===2&&g.stats.signature){
      const radius=34+g.stats.signature*14;
      g.rings.push({x:enemy.x,y:enemy.y,r:5,max:radius,life:.22,maxLife:.22,color:'#ffbc70'});
      for(const other of g.enemies){if(other!==enemy&&targetVisible(other)&&dist2(other,enemy)<(radius+other.r*.3)**2){damageEnemy(other,shot.damage*.55);}}
    }
  }
  function tickSystems(dt) {
    const g=game,p=g.player;g.arcTimer=Math.max(0,g.arcTimer-dt);p.shieldFlash=Math.max(0,p.shieldFlash-dt);
    if(p.shield<p.maxShield){p.shieldTimer-=dt;if(p.shieldTimer<=0){p.shield++;p.shieldTimer=g.stats.recharge;p.shieldFlash=.5;audio.play('shield');}}
    for(const arc of g.arcs)arc.life-=dt;g.arcs=g.arcs.filter(a=>a.life>0).slice(-80);
    for(const beam of g.beams)beam.life-=dt;g.beams=g.beams.filter(b=>b.life>0).slice(-8);
    g.drones=hasMod('drone')?[-1,1].map(side=>({x:p.x+Math.cos(g.time*2.4+side*Math.PI/2)*57,y:p.y+Math.sin(g.time*2.4+side*Math.PI/2)*25})):[];
    g.droneTimer-=dt;
    if(g.drones.length&&g.droneTimer<=0&&!g.victoryAt){g.droneTimer=hasMod('overclock')?.24:.48;for(const d of g.drones){const target=g.enemies.find(e=>!e.dead&&e.y>0&&e.y<p.y);const a=target?Math.atan2(target.y-d.y,target.x-d.x):-Math.PI/2;addShot(d.x,d.y,Math.cos(a)*700,Math.sin(a)*700,9);}}
    StrikeDrones.tick(g,dt,{shoot:addShot,sound:name=>audio.play(name)});
    if(hasMod('barrier')&&!g.victoryAt){g.barrierTimer-=dt;if(g.barrierTimer<=0){g.barrierTimer=9;g.bullets=g.bullets.filter(b=>dist2(b,p)>160**2);g.rings.push({x:p.x,y:p.y,r:5,max:160,life:.55,maxLife:.55,color:'#b69bff'});audio.play('shield');}}
  }
  function updateBulletTimeHud() {
    if(!game)return;
    const focus=game.focus,percent=Math.round(focus.charge/StrikeBulletTime.DURATION*100);
    const set=(id,name,value)=>{const el=$(id);if(el.getAttribute(name)!==value)el.setAttribute(name,value);};
    $('playfield').classList.toggle('bullet-time',focus.active);
    set('time-button','aria-pressed',String(focus.active));
    set('time-button','aria-label',`Bullet time: ${focus.charge.toFixed(1)} seconds available. Tap to toggle, or hold Shift.`);
    set('time-meter','aria-valuenow',String(percent));
    set('time-meter','aria-valuetext',focus.charge.toFixed(1)+' seconds available');
    if($('time-fill').style.width!==percent+'%')$('time-fill').style.width=percent+'%';
    const status=focus.active?'ACTIVE':focus.charge<StrikeBulletTime.MIN_CHARGE?'RECHARGING':focus.blocked?'RELEASE SHIFT':focus.charge<StrikeBulletTime.DURATION?'CHARGING':'READY';
    if($('time-status').textContent!==status)$('time-status').textContent=status;
    audio.setBulletTime(focus.active);
  }
  function cancelBulletTime() {
    bulletTimeToggle=false;
    if(game){game.focus.cancel();updateBulletTimeHud();}
    else{$('playfield').classList.remove('bullet-time');audio.setBulletTime(false);}
  }
  function toggleBulletTime() {
    if(state!=='playing'||game.victoryAt)return false;
    if(!bulletTimeToggle&&game.focus.charge<StrikeBulletTime.MIN_CHARGE)return false;
    bulletTimeToggle=!bulletTimeToggle;
    return true;
  }
  function updateSoundButtons() {
    document.querySelectorAll('.sound-toggle').forEach(b => {
      const label = b.querySelector('span');
      if (label) label.textContent = audio.enabled ? 'SOUND ON' : 'SOUND OFF'; else b.textContent = audio.enabled ? '♫ SOUND ON' : '♫ SOUND OFF';
      b.setAttribute('aria-label', audio.enabled ? 'Mute audio' : 'Enable audio');
      b.setAttribute('aria-pressed', String(audio.enabled));
    });
  }
  function toggleSound() {
    audio.toggle(); updateSoundButtons();
    try { localStorage.setItem('neonstrike-sound', audio.enabled ? 'on' : 'off'); } catch {}
  }
  function announce(kicker, title, subtitle, duration = 3, warning = false) {
    $('stage-kicker').textContent = kicker; $('stage-title').textContent = title; $('stage-subtitle').textContent = subtitle;
    $('stage-banner').classList.add('visible'); $('stage-banner').classList.toggle('warning', warning);
    game.bannerUntil = game.time + duration;
  }
  function toast(text, color = '#6ee7d5') {
    $('pickup-toast').textContent = text; $('pickup-toast').style.color = color; $('pickup-toast').classList.add('visible');
    game.toastUntil = game.time + 2.1;
  }
  function createMission(rng,incursion,difficulty) {
    if(StrikeFoundry.info(incursion).id==='foundry')return StrikeFoundry.mission(rng,difficulty);
    const events = [];
    const add = (at, type, pattern, count = 1) => events.push({ at, type, pattern, count });
    add(2, 'scout', 'vee', 5); add(6, 'scout', 'left', 5); add(9, 'scout', 'right', 5);
    add(18, 'cargo', 'center'); add(15, 'scout', 'vee', 7); add(19, 'striker', 'pair', 2);
    add(23, 'scout', 'left', 6); add(26, 'scout', 'right', 6); add(29, 'gunship', 'pair', 2);
    add(36, 'striker', 'line', 4); add(40, 'scout', 'vee', 7);
    add(44, 'gunship', 'pair', 2); add(47, 'striker', 'left', 4); add(50, 'scout', 'right', 7);
    add(48, 'cargo', 'center'); add(55, 'gunship', 'center'); add(57, 'striker', 'line', 4);
    add(61, 'scout', 'vee', 7); add(65, 'gunship', 'pair', 2); add(68, 'striker', 'line', 5);
    add(72, 'cargo', 'center'); add(74, 'scout', 'left', 7); add(77, 'scout', 'right', 7);
    add(84, 'boss', 'center');
    if(difficulty!=='easy'){add(41,'striker','line',2);add(64,'striker','pair',2);add(79,'gunship','center',1);}
    events.sort((a,b)=>a.at-b.at);
    for(const event of events){
      if(event.type==='boss'||event.type==='cargo')continue;
      if(event.at>5)event.pattern=['vee','left','right','line'][Math.floor(rng()*4)];
      if(event.at>18&&event.type==='scout'&&rng()<.22){event.type='striker';event.count=Math.max(3,event.count-2);}
      if(incursion>2&&event.type==='gunship')event.count=Math.min(3,event.count+Math.floor((incursion-1)/3));
    }
    return events;
  }
  function startGame() {
    if (identityLoading || !renderer.ready || renderer.lost || $('workshop-dialog').open || $('new-game-dialog').open || $('cloud-dialog').open || state==='refit') return;
    settleRun(false);cancelBulletTime();cancelFire();
    const ship = ships[selected], difficulty = Object.hasOwn(tuning,$('difficulty').value)?$('difficulty').value:'normal';
    const stats=currentStats(),incursion=clamp(Number($('incursion').value)||1,1,store.profile.highest);
    const settings=balance.settings(difficulty,incursion);
    const seed=(Date.now()^Math.floor(Math.random()*4294967295))>>>0,rng=progression.random(seed);
    const hull=ship.hull+settings.hull+stats.hull;

    game = { beams:[],focus:new StrikeBulletTime(), time: 0, scroll: 0, ship, shipIndex: selected, difficulty, settings, stats, depth:incursion, seed,rng,
      scoring:scoring.create(),earned:0,settled:false,supplyKills:0,mods:[],offers:[],refitIndex:0,volley:0,arcTimer:0,arcs:[],drones:[],droneTimer:0,barrierTimer:9,repairKills:0,grazeCharge:0,bombMax:stats.bombMax,

      player: { x: W / 2, y: H - 140, hp:hull,maxHp:hull,shield:stats.shield,maxShield:stats.shield,shieldTimer:stats.recharge,shieldFlash:0,r:6,invuln:2,bank:0 },
      enemies: [], shots: [], bullets: [], particles: [], rings: [], pickups: [], floats: [],
      fx: [], debris: [], contrails: [], muzzle: 0, trailTimer: 0, visualTimer: 0,
      level: stats.level, bombs: stats.bombs, kills: 0, score: 0, chain: 0, bestChain: 0, chainTimer: 0, multiplier: 1,
      shotTimer: 0, waveIndex: 0, events: createMission(rng,incursion,difficulty), shake: 0, flash: 0, bombFlash: 0, hudTimer: 0,
      bannerUntil: 0, toastUntil: 0, sector: 0, boss: null, victoryAt: 0, shotsFired: 0, hits: 0, grazes: 0,
      stars: Array.from({length: 30}, () => ({x: rand(0,W), y: rand(0,H), speed: rand(15,45), size: rand(.5,1.4)}))
    };
    game.stage=StrikeFoundry.info(incursion);game.foundry=game.stage.id==='foundry'?StrikeFoundry.create():null;
    audio.setScene(game.stage.id);
    $('operation-number').textContent='INCURSION '+String(incursion).padStart(2,'0');$('operation-name').textContent=game.stage.name;$('operation-note').textContent=game.foundry?'Shut down the frozen war machine.':'The coast is counting on you.';
    game.companion=StrikeDrones.create(store.profile,selected,game.player);
    game.weather=StrikeWeather.create(seed);
    last=performance.now();state = 'playing';analytics.start(difficulty);analytics.track('fighter_launched',{fighter:ship.id,level:game.level}); keys.clear(); pointer.active = false; pointer.target = null;
    $('hangar').hidden = true; $('game-screen').hidden = false; document.body.classList.add('playing');window.scrollTo(0,0);
    $('pause-overlay').hidden = true; $('results-overlay').hidden = true; $('boss-hud').hidden = true;
    $('active-ship').textContent = ship.name; $('active-weapon').textContent = ship.weapon;
    $('sector-name').textContent = game.stage.sector; $('mission-status').textContent = 'Clear the enemy squadrons.';
    $('stage-name').textContent = '01 / '+game.stage.sector;$('encounter-intel').hidden=true;$('boss-parts').hidden=true;
    document.documentElement.style.setProperty('--cyan', ship.color);
    announce('INCURSION '+String(incursion).padStart(2,'0'),game.stage.name,game.foundry?'BREACH THE ARRAY. DISMANTLE THE SIEGE ENGINE.':'HOLD Z / J, LEFT MOUSE, OR FIRE TO SHOOT.',3.2);
    updateBuild(); updateHud(); updateUpgrades(); draw();audio.start(); $('playfield').focus({preventScroll:true});
  }
  function returnToHangar() {
    settleRun(false);cancelBulletTime();cancelFire();if($('refit-dialog').open)$('refit-dialog').close();
    state = 'hangar'; game = null; audio.stop(); keys.clear(); pointer.active = false; pointer.target = null;
    $('hangar').hidden = false; $('game-screen').hidden = true; document.body.classList.remove('playing');
    document.documentElement.style.setProperty('--cyan', '#6ee7d5');
    updateHangar();$('launch-button').focus({preventScroll:true});
  }
  function pauseGame() {
    if (state !== 'playing') return;
    cancelBulletTime();cancelFire();draw();state = 'paused'; audio.stop(); keys.clear(); pointer.active = false; pointer.target = null;
    updateBuild();$('pause-overlay').hidden = false; $('resume-button').focus({preventScroll:true});
  }
  function resumeGame() {
    if(identityLoading||arcadeMenu?.isOpen||$('new-game-dialog').open||$('cloud-dialog').open)return;
    if (state !== 'paused'||renderer.lost) return;
    last=performance.now();state = 'playing'; $('pause-overlay').hidden = true; audio.start(); $('playfield').focus({preventScroll:true});
  }
  function finish(won) {
    if (state !== 'playing') return;
    cancelBulletTime();cancelFire();state = won ? 'victory' : 'gameover'; audio.stop(); audio.play(won ? 'win' : 'lose'); keys.clear();
    analytics.end(won?'won':'lost',Math.round(game.score));
    const evaluation=scoring.finish(game,won);
    const routeRecord=records.submit(scoring.candidate(game,won,evaluation));
    settleRun(won);
    const record = game.score > best;
    if (record) { best = Math.floor(game.score); try { storage.setItem('neonstrike-best', String(best)); } catch {} }
    $('best-score').textContent = fmt(best); $('results-overlay').hidden = false;
    $('result-kicker').textContent = won ? game.stage.name+' IS CLEAR' : 'SIGNAL LOST // FLIGHT REPORT';
    $('result-title').innerHTML = won ? 'MISSION<br>COMPLETE<span>.</span>' : 'FLIGHT<br>ENDED<span>.</span>';
    $('result-rank').textContent=evaluation.rank;
    $('result-rank').dataset.rank=evaluation.rank;$('rank-reason').textContent=evaluation.reason;
    $('result-grazes').textContent=String(game.grazes);$('result-hits').textContent=game.scoring.hullHits+' / '+game.scoring.shieldHits;
    $('result-medals').replaceChildren(...evaluation.medals.map(m=>{const card=document.createElement('div');card.className='flight-medal';const icon=document.createElement('b'),name=document.createElement('strong'),detail=document.createElement('span');icon.textContent=m.icon;name.textContent=m.name;detail.textContent=m.detail;card.append(icon,name,detail);return card;}));
    $('result-medals').hidden=!evaluation.medals.length;
    $('score-ledger').replaceChildren(...Object.entries(scoring.categories).map(([key,label])=>{const row=document.createElement('div'),name=document.createElement('span'),value=document.createElement('b');name.textContent=label;value.textContent=game.scoring.ledger[key].toLocaleString();row.append(name,value);return row;}));
    $('route-comparison').textContent=routeRecord?(routeRecord.isBest?(routeRecord.previous?'NEW ROUTE BEST · +'+routeRecord.delta.toLocaleString():'FIRST ROUTE SCORE RECORDED'):routeRecord.delta===0?'ROUTE BEST MATCHED':Math.abs(routeRecord.delta).toLocaleString()+' POINTS TO YOUR ROUTE BEST'):'FINISH A SCORING FLIGHT TO SET A RECORD';
    $('record-scope').textContent=game.ship.name+' / '+({easy:'ROOKIE',normal:'ARCADE',hard:'ACE'}[game.difficulty])+' / INCURSION '+game.depth+' · '+(saves?.uid?'PERSONAL ACCOUNT RECORD':records.persistent?'SAVED ON THIS DEVICE':'THIS SESSION ONLY');
    $('results-overlay').scrollTop=0;
    $('result-message').textContent = won ? (game.depth<8?'Incursion '+(game.depth+1)+' unlocked. '+StrikeFoundry.info(game.depth+1).name+' awaits.':'Apex incursion cleared. Try another fighter or a new build.') : 'Your credits are safe. Engineer your next breakthrough.';
    $('result-credits').textContent='+'+game.earned.toLocaleString();$('result-bank').textContent='Bank: '+store.profile.credits.toLocaleString();
    $('result-build').textContent=game.mods.length?'FIELD BUILD // '+game.mods.map(id=>progression.refits.find(r=>r.id===id).name).join(' + '):'Visit the workshop to build your next advantage.';
    if(won){depth=Math.min(8,game.depth+1);updateHangar();}
    $('retry-button').textContent=won&&game.depth<8?'NEXT INCURSION ↗':'FLY AGAIN ↗';

    $('result-score').textContent = fmt(game.score); $('result-kills').textContent = String(game.kills); $('result-chain').textContent = game.bestChain + ' KILLS';
    $('result-time').textContent = Math.floor(game.time / 60) + ':' + String(Math.floor(game.time % 60)).padStart(2,'0');
    $('new-record').hidden = !record; $('retry-button').focus({preventScroll:true}); updateHud();
  }
  function updateHud() {
    if (!game) return;
    updateBulletTimeHud();
    const score=fmt(game.score),combo=game.multiplier > 1 ? '×' + game.multiplier : '';
    if($('score').textContent!==score)$('score').textContent=score;
    if($('combo-label').textContent!==combo)$('combo-label').textContent=combo;
    $('chain-count').textContent=game.chain+' CHAIN';$('graze-count').textContent=game.grazes+' GRAZES';
    const chainPercent=Math.round(game.chainTimer/scoring.WINDOW*100);$('chain-fill').style.width=chainPercent+'%';$('chain-meter').setAttribute('aria-valuenow',String(chainPercent));
    $('chain-meter').setAttribute('aria-valuetext',game.chain?game.chainTimer.toFixed(1)+' seconds remaining at '+game.multiplier+' times score':'Takedowns start a chain');
    $('chain-hud').classList.toggle('graze-pulse',game.scoring.grazeFlash>0);$('chain-hud').classList.toggle('chain-urgent',game.chain>0&&game.chainTimer<1.2);
    const hull=game.player.hp + ' of ' + game.player.maxHp + ' hull';
    if($('health').getAttribute('aria-label')!==hull){
      $('health').innerHTML = Array.from({length:game.player.maxHp}, (_,i) => '<i' + (i >= game.player.hp ? ' class="empty"' : '') + '></i>').join('');
      $('health').setAttribute('aria-label',hull);
    }
    if($('bomb-count').textContent!==String(game.bombs))$('bomb-count').textContent=String(game.bombs);
    $('bomb-button').disabled = game.bombs <= 0;
    $('run-credits').textContent=game.earned.toLocaleString();$('run-depth').textContent='I–'+String(game.depth).padStart(2,'0');$('refit-status').textContent='REFITS '+game.mods.length+' / 3';
    const p=game.player;const shield=p.maxShield?`SHIELD ${p.shield}/${p.maxShield}${p.shield<p.maxShield?' · '+Math.ceil(p.shieldTimer)+'s':''}`:'SHIELD OFFLINE';
    $('shield-status').textContent=shield;$('shield-status').classList.toggle('charged',p.shield>0);
    const weather=StrikeWeather.fronts[game.weather.front],weatherLabel=$('weather-status');
    if(weatherLabel.textContent!==weather.short){weatherLabel.textContent=weather.short;weatherLabel.title=weather.name+'. '+weather.hint;weatherLabel.setAttribute('aria-label',weatherLabel.title);weatherLabel.style.color=weather.color;$('weather-name').textContent=weather.name;$('weather-hint').textContent=weather.hint;}

    const intel=StrikeFoundry.status(game);$('encounter-intel').hidden=!intel;
    if(intel){
      $('encounter-title').textContent=intel.title;$('encounter-hint').textContent=intel.hint;
      const point=renderer.worldToScreen(p.x,p.y),field=canvas.getBoundingClientRect(),box=$('encounter-intel').getBoundingClientRect();
      const pilotX=field.left+point.x/W*field.width,pilotY=field.top+point.y/H*field.height;
      $('encounter-intel').classList.toggle('near-pilot',pilotX>box.left-30&&pilotX<box.right+30&&pilotY>box.top-40&&pilotY<box.bottom+40);
    }
    $('stage-progress').style.width = Math.min(100, game.time / game.stage.bossAt * 100) + '%';
    if (game.boss && !game.boss.dead) {
      const b=game.boss,h=b.foundryBoss?StrikeFoundry.health(b):{hp:b.hp,max:b.maxHp};
      const percent = Math.max(0, Math.ceil(h.hp / h.max * 100));
      $('boss-parts').hidden=!b.foundryBoss;
      if(b.foundryBoss)$('boss-parts').textContent=b.parts.map(p=>(p.dead?'× ':'● ')+(p.side<0?'L ':'R ')+(p.partKind==='pod'?'POD':'REACTOR')).join('  /  ');
      $('boss-health').style.width = percent + '%'; $('boss-percent').textContent = percent + '%';
    }
  }
  function updateUpgrades() {
    $('upgrade-track').innerHTML = Array.from({length:5},(_,i) => '<i' + (i < game.level ? ' class="active"' : '') + '></i>').join('');
    $('upgrade-desc').textContent = 'LV ' + game.level + ' / ' + game.ship.upgrades[game.level - 1]+(game.shipIndex===2?' · '+(game.level<3?'SHORT':game.level<5?'MEDIUM':'LONG')+' REACH':'');
  }
  function spawnWave(event) {
    if(event.type==='relay'){StrikeFoundry.spawnRelay(game,foundryApi());return;}
    if (event.type === 'boss') {
      StrikeWeather.clear(game,4);
      game.bullets.length = 0;
      if(game.foundry){
        StrikeFoundry.spawnBoss(game,foundryApi());$('boss-hud').hidden=false;$('boss-name').textContent=game.stage.boss;$('sector-name').textContent=game.stage.boss;
        $('mission-status').textContent='Destroy the cyan shield reactors. Weapon pods can be dismantled independently.';$('stage-name').textContent='03 / BOREALIS';audio.setScene('siege');return;
      }
      $('boss-name').textContent='IRON SERAPH';
      const boss = makeEnemy('boss', W / 2, -140); game.boss = boss; game.enemies.push(boss);
      $('boss-hud').hidden = false; $('sector-name').textContent = 'IRON SERAPH'; $('mission-status').textContent = 'Destroy the command carrier.';
      $('stage-name').textContent = '03 / IRON SERAPH'; audio.play('warning'); return;
    }
    for (let i = 0; i < event.count; i++) {
      let x = W / 2, y = -70;
      if (event.pattern === 'vee') { x = W / 2 + (i - (event.count-1)/2) * 62; y -= Math.abs(i - (event.count-1)/2) * 38; }
      if (event.pattern === 'line') { x = 80 + i * (W-160) / Math.max(1,event.count-1); y -= i%2 * 60; }
      if (event.pattern === 'pair') x = i === 0 ? 135 : W-135;
      if (event.pattern === 'left' || event.pattern === 'right') { x = event.pattern === 'left' ? 65 : W-65; y -= i*70; }
      const e = makeEnemy(event.type, x, y);
      e.pattern = event.pattern; e.index = i; e.baseX = x;
      game.enemies.push(e);
    }
  }
  function makeEnemy(type, x, y) {
    const config = {
      scout: {hp: 18, r: 20, speed: 135, score: 100}, striker: {hp: 62, r: 28, speed: 88, score: 250},
      gunship: {hp: 185, r: 42, speed: 55, score: 650}, cargo: {hp: 70, r: 29, speed: 95, score: 350},
      boss: {hp: game.settings.boss, r: 94, speed: 65, score: 10000}
    }[type];
    const hp=config.hp*game.settings.armor*(type==='boss'?1:balance.pressure(game.time).armor);
    return { id: ++uid, type, x, y, baseX: x, age: 0, hp, maxHp:hp,slow:0,burn:0,burnDps:0, r: config.r, speed: config.speed,
      score: config.score, fire: rand(1, 1.8), volley: 0, hit: 0, dead: false, phase: 0, angle: 0 };
  }
  function fireBeam() {
    const g=game,p=g.player,spec=fighters.laser(g.level,g.stats.signature),critical=hasMod('crit')&&Math.random()<.25;
    const shot={kind:'beam',damage:spec.damage*damageFactor()*(critical?2.2:1),critical},origin={x:p.x,y:p.y-34};
    const path=fighters.beamPath(origin,spec,g.enemies,e=>targetVisible(e)&&StrikeFoundry.canDamage(e));
    const hits=g.enemies.filter(e=>targetVisible(e)&&path.slice(1).some((point,i)=>fighters.segmentDistance(e,path[i],point)<(e.type==='boss'&&!e.foundryBoss?88:e.r)+spec.width/2)).sort((a,b)=>b.y-a.y||a.id-b.id);
    let count=0,end=path[path.length-1];const impacts=[];
    for(const e of hits){
      if(!StrikeFoundry.canDamage(e)){end={x:path.reduce((best,p)=>Math.abs(p.y-e.y)<Math.abs(best.y-e.y)?p:best,path[0]).x,y:e.y+e.r};break;}
      const impact={...shot,damage:shot.damage*Math.pow(.82,count)};
      if(damageEnemy(e,impact.damage,impact)){g.hits++;impactUpgrade(impact,e);impacts.push({x:e.x,y:e.y});g.rings.push({x:e.x,y:e.y,r:3,max:18+spec.width,life:.2,maxLife:.2,color:g.ship.color});}
      if(++count>=spec.pierce){end={x:path.reduce((best,p)=>Math.abs(p.y-e.y)<Math.abs(best.y-e.y)?p:best,path[0]).x,y:e.y};break;}
    }
    const visiblePath=path.filter(point=>point.y>end.y);visiblePath.push(end);
    g.beams.push({path:visiblePath,impacts,width:spec.width,color:g.ship.color,life:.15,maxLife:.15});g.shotsFired++;
  }
  function chainLightning(shot,source) {
    const spec={...shot.chain,damage:shot.damage,hops:shot.chain.hops+(hasMod('arc')?2:0),range:shot.chain.range+(hasMod('chrono')?40:0)};
    const links=fighters.chain(source,game.enemies,spec,e=>targetVisible(e)&&StrikeFoundry.canDamage(e));
    for(const {from,to,damage} of links){
      if(!damageEnemy(to,damage,shot))continue;game.hits++;
      if(hasMod('chrono'))to.slow=.8;
      if(hasMod('burn')){to.burn=1.8;to.burnDps=Math.max(to.burnDps||0,shot.critical?40:20);}
      game.arcs.push({x:from.x,y:from.y,tx:to.x,ty:to.y,life:.24,maxLife:.24,color:game.ship.color,width:4+game.level*.35});
    }
  }
  function updateBlade(s,dt) {
    const g=game,segments=fighters.advanceBlade(s,g.player,dt);
    for(const segment of segments){
      const hit=segment.phase?s.returnHits:s.outHits;
      for(const e of g.enemies){
        if(!targetVisible(e)||hit.has(e.id)||fighters.segmentDistance(e,segment.from,segment.to)>e.r+s.r)continue;
        hit.add(e.id);const impact={...s,damage:s.damage*(segment.phase?s.spec.returnFactor:1)};
        if(damageEnemy(e,impact.damage,impact)){g.hits++;impactUpgrade(impact,e);if(g.fx.length<100)g.fx.push({kind:'impact',x:e.x,y:e.y,age:0,duration:.18,size:s.r*1.6,rotation:s.rotation,color:s.color});}
      }
    }
  }
  function firePlayer() {
    const p = game.player, level = game.level, type = game.shipIndex;
    const add=addShot;game.volley++;
    if (type === 0) {
      const count = [2,3,5,5,7][level-1];
      for (let i=0;i<count;i++) {
        const angle = (i-(count-1)/2) * (level === 1 ? 0 : .115);
        add(p.x + (level === 1 ? (i===0?-12:12) : Math.sin(angle)*20), p.y-26, Math.sin(angle)*760, -Math.cos(angle)*760, level>=4?8:6, 'shot', 4);
      }
    } else if (type === 1) {
      const offsets = level>=5 ? [-23,0,23] : level>=3 ? [-13,13] : [0];
      offsets.forEach(off => add(p.x+off,p.y-31,0,-1050,level>=4?17:level>=2?14:12,'laser',level>=4?7:5));
    } else if(type === 2) {
      const count = [2,3,4,4,6][level-1];
      const missile=balance.titanWeapon(level);
      for (let i=0;i<count;i++) {
        const side = i-(count-1)/2;
        add(p.x+side*11,p.y-10,side*90,-350,missile.damage,'missile',5,false,{seekRange:missile.lock,rangeLeft:missile.range});
      }
      add(p.x-8,p.y-30,0,-750,4,'shot',3); add(p.x+8,p.y-30,0,-750,4,'shot',3);
    } else if(type===3){fireBeam();
    } else if(type===4){
      const spec=fighters.lightning(level,game.stats.signature);
      add(p.x,p.y-34,0,-820,spec.damage,'lightning',6,false,{chain:spec});
    } else if(type===5){
      const spec=fighters.blade(level,game.stats.signature);
      for(let i=0;i<spec.count;i++){
        if(game.shots.length>=300)break;
        const lane=spec.count===1?.65:(i-(spec.count-1)/2)/((spec.count-1)/2),shot=fighters.createBlade({x:p.x+lane*12,y:p.y-30},lane,spec);
        shot.color=game.ship.color;shot.critical=hasMod('crit')&&Math.random()<.25;shot.damage*=damageFactor()*(shot.critical?2.2:1);game.shots.push(shot);game.shotsFired++;
      }
    }
    if(hasMod('splitter'))for(const side of[-1,1])add(p.x+side*22,p.y-18,side*240,-720,7,'shot',4,true);
    if(hasMod('echo')&&game.volley%5===0)for(let i=-3;i<=3;i++)add(p.x,p.y-25,Math.sin(i*.18)*700,-Math.cos(i*.18)*700,10,'shot',4,true);
    if(type===0&&game.stats.signature&&game.volley%(5-game.stats.signature)===0)for(const side of[-1,1])add(p.x+side*32,p.y-5,side*95,-800,10,'shot',5,true);
    game.muzzle = 1;
    audio.play('shot', type);
  }
  function fireBullet(x,y,angle,speed=170,r=5,color='#ff8297',kind='orb') {
    if (game.bullets.length > 400) return;
    const velocity=speed*game.settings.bullets*balance.pressure(game.time).bullets;
    game.bullets.push({x,y,vx:Math.sin(angle)*velocity,vy:Math.cos(angle)*velocity,r,color,kind,life:9,grazed:false});
  }
  function enemyFire(e) {
    const aim = Math.atan2(game.player.x-e.x,game.player.y-e.y);
    if (e.type === 'scout') { fireBullet(e.x,e.y+16,aim,155,4.5,'#ffc279'); e.fire = 2.5; }
    if (e.type === 'striker') { for (let i=-1;i<=1;i++) fireBullet(e.x,e.y+20,aim+i*.2,175,5); e.fire = 1.7; }
    if (e.type === 'gunship') {
      for (let i=-2;i<=2;i++) fireBullet(e.x,e.y+24,aim+i*.19,150,6,'#ffc279');
      e.fire = 1.7; if (game.difficulty==='hard') for(let i=0;i<8;i++) fireBullet(e.x,e.y,TAU*i/8,110,4.5);
    }
    if (e.type === 'boss') {
      const phase = e.hp / e.maxHp < .48 ? 1 : 0;
      if (phase && !e.phase) { e.phase=1; announce('ARMOR BREACHED','OVERDRIVE','KEEP MOVING. WATCH THE CORE.',2.2,true); audio.play('warning'); }
      e.volley++;
      if (e.volley%3===0) {
        const n = phase?24:18;
        for(let i=0;i<n;i++) fireBullet(e.x,e.y+35,TAU*i/n+e.age*.12,phase?150:120,5,'#ff8bb5');
      } else {
        for(const side of [-1,1]) {
          const originX=e.x+side*71, a=Math.atan2(game.player.x-originX,game.player.y-e.y);
          for(let i=-2;i<=2;i++) fireBullet(originX,e.y+40,a+i*.16,phase?205:170,5.5,'#ffd17b');
        }
      }
      if(phase) for(let i=-2;i<=2;i++) fireBullet(e.x,e.y+64,Math.sin(e.age)*.5+i*.22,180,5,'#ff667f');
      e.fire = phase?.68:.92;
    }
  }
  function burst(x,y,color,count=20,big=false) {
    for(let i=0;i<count;i++) {
      if(game.particles.length>=700) break;
      const a=rand(0,TAU),speed=rand(big?70:30,big?330:200),life=rand(.25,big?1.2:.65);
      game.particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life,maxLife:life,size:rand(1,big?6:4),color:i%4===0?'#ffffff':i%3===0?'#ffce77':color});
    }
    if(count>=12)game.rings.push({x,y,r:3,max:big?130:55,life:.4,maxLife:.4,color});
  }
  function addExplosion(x,y,size=85,duration=1,age=0) {
    if(game.fx.length>90)game.fx.splice(0,8);
    game.fx.push({kind:'explosion',x,y,size,duration,age,rotation:rand(0,TAU)});
    game.fx.push({kind:'smoke',x,y,size:size*1.35,duration:duration+1.2,age:age-.12,rotation:rand(0,TAU)});
  }
  function floatText(text,x,y,color='#fff',size=15) { game.floats.push({text,x,y,color,size,life:1.1}); }
  function scoreTakedown(base){
    const previous=game.multiplier,points=scoring.kill(game,base);
    if(game.multiplier>previous){floatText('CHAIN X'+game.multiplier,game.player.x,game.player.y-65,'#ffe1a5',18);audio.play('chain-up',game.multiplier);}
    return points;
  }
  function killEnemy(e) {
    if(e.dead) return;
    if(e.mounted||e.relay){
      e.dead=true;scoreTakedown(e.score);earnCredits(Math.round((e.relay?6:12)*game.settings.credits));
      addExplosion(e.x,e.y,e.mounted?125:85,1);burst(e.x,e.y,'#a1eaff',24,true);game.shake=Math.max(game.shake,5);
      const sprite=e.partKind==='pod'?'borealisPod':'borealisReactor';
      for(let i=0;i<4;i++)if(game.debris.length<40)game.debris.push({x:e.x,y:e.y,vx:rand(-80,80),vy:rand(50,130),size:38,rotation:0,spin:rand(-2,2),age:0,duration:2.2,sprite,part:i});
      StrikeFoundry.destroy(game,e,foundryApi());return;
    }
    addExplosion(e.x,e.y,e.type==='boss'?240:e.type==='gunship'?135:80,e.type==='boss'?2:1);
    const sprite=e.foundryBoss?'borealisHull':{scout:'enemy0',striker:'enemy1',gunship:'enemy2',boss:'enemy3',cargo:'cargo'}[e.type];
    for(let i=0;i<4;i++)if(game.debris.length<40)game.debris.push({x:e.x,y:e.y,vx:rand(-110,110),vy:rand(-90,100),size:e.type==='boss'?50:22,rotation:rand(0,TAU),spin:rand(-3,3),age:0,duration:1.2,sprite,part:i});
    e.dead=true;const earned=scoreTakedown(e.score);
    const bounty=balance.bounties[e.type];
    earnCredits(Math.round(bounty*game.stats.bounty*(hasMod('salvager')?1.35:1)*game.settings.credits));
    if(hasMod('repair')&&game.kills-game.repairKills>=28){game.repairKills=game.kills;game.player.hp=Math.min(game.player.maxHp,game.player.hp+1);floatText('+1 HULL',game.player.x,game.player.y-40,'#6ee7d5');}

    burst(e.x,e.y,e.type==='cargo'?'#b69bff':'#ff9674',e.type==='boss'?110:e.type==='gunship'?42:22,e.type==='boss'||e.type==='gunship');
    floatText('+'+earned,e.x,e.y,'#ffe9c9'); audio.play('explosion');
    game.shake=Math.max(game.shake,e.type==='boss'?15:e.type==='gunship'?5:2);
    if(e.type==='boss') {
      cancelBulletTime();game.victoryAt=game.time+2.8; game.bullets.length=0; game.flash=.55;
      $('boss-hud').hidden=true;StrikeFoundry.clear(game);announce(e.foundryBoss?'SIEGE ENGINE DESTROYED':'COMMAND CARRIER DESTROYED',e.foundryBoss?'FOUNDRY LIBERATED':'SKY SECURED','BRING IT HOME, PILOT.',2.7);
      for(let i=0;i<8;i++) { const x=e.x+rand(-105,105),y=e.y+rand(-65,65); burst(x,y,'#ffab7a',24,true); addExplosion(x,y,rand(90,170),1.2,-i*.11); }
      game.enemies.forEach(other=>{if(other!==e){other.dead=true;burst(other.x,other.y,'#ffa06e',12);}});
    } else {
      const supply=balance.supplyForKill(game,e.type);
      if(supply)dropPickup(e.x,e.y,supply);
    }
  }
  function dropPickup(x,y,type) { game.pickups.push({x:clamp(x,25,W-25),y,type,r:16,age:0,life:11}); }
  function collectPickup(p) {
    if(p.life===0)return;
    p.life=0; audio.play('pickup'); burst(p.x,p.y,game.ship.color,12);
    if(p.type==='power') {
      if(hasMod('magnet'))game.player.hp=Math.min(game.player.maxHp,game.player.hp+1);
      if(hasMod('magnet')&&hasMod('salvager'))earnCredits(8);

      if(game.level<5) { game.level++;analytics.track('weapon_upgraded',{fighter:game.ship.id,level:game.level}); toast('POWER UP // '+game.ship.upgrades[game.level-1],game.ship.color); updateUpgrades(); }
      else { scoring.award(game,'supplies',1000); toast('MAX POWER // +1000',game.ship.color); }
    }
    if(p.type==='heal') { game.player.hp=Math.min(game.player.maxHp,game.player.hp+1); scoring.award(game,'supplies',150); toast('HULL REPAIRED +1'); }
    if(p.type==='bomb') { game.bombs=Math.min(game.bombMax,game.bombs+1); scoring.award(game,'supplies',200); toast('NOVA CHARGE +1','#ffbc70'); }
    updateHud();
  }
  function damagePlayer(source) {
    const p=game.player;
    if(state!=='playing'||p.invuln>0 || game.victoryAt) return;
    p.shieldTimer=game.stats.recharge;scoring.hit(game,p.shield>0);
    if(p.shield>0){
      p.shield--;p.shieldFlash=.55;p.invuln=1.1;game.shake=3;game.bullets=game.bullets.filter(b=>dist2(b,p)>90**2);
      burst(p.x,p.y,'#89e5ff',18);audio.play('shield');toast('AEGIS // IMPACT ABSORBED','#89e5ff');
      if(hasMod('retaliation'))for(let i=0;i<8;i++){const a=TAU*i/8;addShot(p.x,p.y,Math.sin(a)*640,Math.cos(a)*640,hasMod('aegis')?36:18,'shot',5,true);}
      updateHud();return;
    }

    p.hp--; p.invuln=2.3; game.shake=10; game.flash=.2;
    burst(p.x,p.y,'#ff726f',26); audio.play('hit');
    game.bullets=game.bullets.filter(b=>dist2(b,p)>125**2);
    if(p.hp<=0){burst(p.x,p.y,'#ff8b66',65,true);addExplosion(p.x,p.y,130,1.2);finish(false);} else toast(source==='lightning'?'LIGHTNING HIT // LEAVE THE MARKED ZONE':source==='meteor'?'METEOR HIT // DODGE THE IMPACT ZONE':source==='cyclone'?'CYCLONE CORE // PULL AWAY':source==='shutter'?'SHUTTER HIT // FLY THROUGH THE GAP':source==='siege-laser'?'SIEGE LASER // LEAVE THE MARKED LINE':'HULL HIT // STAY WITH IT','#ff9c87');
    updateHud();
  }
  function useBomb() {
    if(state!=='playing'||game.bombs<=0||game.victoryAt) return false;
    game.bombs--; game.scoring.bombsUsed++;game.bombFlash=1; game.shake=12; game.player.invuln=Math.max(game.player.invuln,1.5);
    StrikeWeather.clear(game,4);StrikeFoundry.clear(game,4);
    scoring.award(game,'nova',game.bullets.filter(b=>b.life>0).length*5);
    for(const b of game.bullets.slice(0,60)) burst(b.x,b.y,'#9deaff',3);
    game.bullets.length=0;
    for(const e of game.enemies){if(e.y>-80&&!e.dead){damageEnemy(e,(e.type==='boss'?520:250)*(hasMod('nova')?1.6:1));}}
    game.rings.push({x:game.player.x,y:game.player.y,r:10,max:1100,life:.9,maxLife:.9,color:'#b2ffff'});
    audio.play('bomb'); toast('NOVA DETONATED','#b2ffff'); updateHud(); return true;
  }
  function update(dt,realDt=dt) {
    const g=game,p=g.player;
    if(!g.victoryAt&&g.refitIndex<3&&g.time>=[24,50,78][g.refitIndex]){openRefit();return;}
    const clocks=g.focus.advance(realDt,!g.victoryAt&&(keys.has('shift')||bulletTimeToggle),reducedMotion);
    if(g.focus.blocked)bulletTimeToggle=false;
    updateBulletTimeHud();
    // Physics remains bounded on slow frames; the battery still follows elapsed real time.
    let pilotDt=realDt>0?dt*clocks.pilot/realDt:0;dt=realDt>0?dt*clocks.world/realDt:0;
    g.time+=dt;tickSystems(dt); g.muzzle=Math.max(0,g.muzzle-dt*14); g.scroll+=dt*(g.boss?34:64);
    pilotDt*=StrikeFoundry.quietWeather(g)?1:StrikeWeather.steering(g);
    g.shake=Math.max(0,g.shake-dt*22); g.flash=Math.max(0,g.flash-dt); g.bombFlash=Math.max(0,g.bombFlash-dt*1.6);
    p.invuln=Math.max(0,p.invuln-dt);scoring.tick(g,dt);
    if(g.time>g.bannerUntil)$('stage-banner').classList.remove('visible');
    if(g.time>g.toastUntil)$('pickup-toast').classList.remove('visible');
    if(g.time>=(g.foundry?48:35)&&g.sector===0){g.sector=1;const name=g.foundry?'REACTOR TRENCH':'NEON CANALS';announce('SECTOR 02',name,'HEAVY RESISTANCE AHEAD.',2.4);$('stage-name').textContent='02 / '+name;$('sector-name').textContent=name;$('mission-status').textContent=g.foundry?'Push through the foundry defenses.':'Push through the industrial district.';}
    if(g.time>=g.stage.bossAt-4&&g.sector===1){g.sector=2;announce('HOSTILE SIGNATURE DETECTED',g.stage.boss,g.foundry?'DESTROY THE CYAN REACTORS TO EXPOSE ITS CORE.':'COMMAND CARRIER INBOUND.',3.8,true);audio.play('warning');}
    while(g.waveIndex<g.events.length&&g.time>=g.events[g.waveIndex].at)spawnWave(g.events[g.waveIndex++]);
    const previousPlayer={x:p.x,y:p.y};
    let dx=0,dy=0;
    if(keys.has('arrowleft')||keys.has('a'))dx--;
    if(keys.has('arrowright')||keys.has('d'))dx++;
    if(keys.has('arrowup')||keys.has('w'))dy--;
    if(keys.has('arrowdown')||keys.has('s'))dy++;
    if(dx||dy){const length=Math.hypot(dx,dy),speed=g.ship.speed*g.stats.speed;p.x+=dx/length*speed*pilotDt;p.y+=dy/length*speed*pilotDt;pointer.target=null;}
    else if(pointer.target){const tx=pointer.target.x-p.x,ty=pointer.target.y-p.y;const maxMove=g.ship.speed*g.stats.speed*1.8*pilotDt,length=Math.hypot(tx,ty);if(length>1){p.x+=tx/length*Math.min(length,maxMove);p.y+=ty/length*Math.min(length,maxMove);dx=clamp(tx/15,-1,1);}}
    p.x=clamp(p.x,24,W-24);p.y=clamp(p.y,105,H-62);p.bank+=(dx*.16-p.bank)*Math.min(1,pilotDt*10);
    StrikeFoundry.update(g,dt,foundryApi(previousPlayer));
    if(state!=='playing')return;
    if(StrikeFoundry.quietWeather(g)){StrikeWeather.clear(g,2);g.weather.front='clear';g.weather.snow=g.weather.wind=0;}
    else StrikeWeather.update(g,dt,{damage:damagePlayer,kill:killEnemy,hitEnemy:damageEnemy,sound:(name,variant)=>audio.play(name,variant)});
    if(state!=='playing')return;
    g.shotTimer=Math.max(0,g.shotTimer-dt);
    if(fireInputs.size)tryFire();
    const pressure=balance.pressure(g.time);
    for(const e of g.enemies){
      if(e.dead)continue;e.age+=dt;e.hit=Math.max(0,e.hit-dt);const oldX=e.x;
      if(e.burn>0){e.burn-=dt;damageEnemy(e,e.burnDps*dt);if(e.dead)continue;}else e.burnDps=0;
      e.slow=Math.max(0,e.slow-dt);

      if(e.mounted||e.relay||e.foundryBoss){
        if(!g.victoryAt&&dist2(e,p)<(e.r*.7+p.r)**2)damagePlayer();
        continue;
      }
      if(e.type==='boss'){
        if(e.y<155)e.y+=70*dt;
        else {e.x=W/2+Math.sin(e.age*.58)*150;e.y=155+Math.sin(e.age*.8)*25;}
      }else{
        e.y+=e.speed*dt*(e.slow>0?.55:1);
        if(e.pattern==='left')e.x=e.baseX+Math.sin(e.age*1.05)*95+e.age*19;
        else if(e.pattern==='right')e.x=e.baseX-Math.sin(e.age*1.05)*95-e.age*19;
        else if(e.type==='striker')e.x=e.baseX+Math.sin(e.age*1.7)*45;
        else if(e.type==='cargo')e.x=W/2+Math.sin(e.age*.8)*130;
        else if(e.type==='gunship')e.x=e.baseX+Math.sin(e.age*.7)*40;
      }
      e.bank=clamp((e.x-oldX)/Math.max(dt,.001)*-.0015,-.2,.2);
      e.fire-=dt*g.settings.fire*pressure.fire*(e.slow>0?.65:1);
      if(e.fire<=0&&e.y>20&&e.y<H-100&&e.type!=='cargo'&&(e.type!=='boss'||e.y>=140))enemyFire(e);
      if(e.y>H+100)e.dead=true;
      if(!g.victoryAt&&dist2(e,p)<(e.r*.7+p.r)**2)damagePlayer();
    }
    for(const s of g.shots){
      if(s.kind==='blade'){updateBlade(s,dt);continue;}
      s.life-=dt;s.py=s.y;
      if(s.kind==='missile'){
        let target=null,bestDist=Infinity;
        for(const e of g.enemies){if(targetVisible(e)&&!e.shielded&&e.y<s.y+30){const d=dist2(s,e);if(d<bestDist&&d<=(s.seekRange??Infinity)**2){bestDist=d;target=e;}}}
        if(target){const a=Math.atan2(target.y-s.y,target.x-s.x),speed=570;s.vx+=(Math.cos(a)*speed-s.vx)*Math.min(1,dt*5);s.vy+=(Math.sin(a)*speed-s.vy)*Math.min(1,dt*5);}
        s.trail.unshift({x:s.x,y:s.y});if(s.trail.length>13)s.trail.pop();
      }
      // Fuel measures the actual curved flight path, including slow-motion travel.
      const travel=Math.hypot(s.vx,s.vy)*dt,remaining=s.rangeLeft??Infinity;
      const move=travel>0?Math.min(1,remaining/travel):1;
      s.x+=s.vx*dt*move;s.y+=s.vy*dt*move;
      if(s.rangeLeft!==undefined)s.rangeLeft=Math.max(0,remaining-travel);
      for(const e of g.enemies){
        if(!targetVisible(e)||s.life<=0||s.hit.has(e.id))continue;
        const radius=e.foundryBoss?e.r:e.type==='boss'?88:e.r;
        if(Math.abs(s.x-e.x)<radius+s.r&&Math.min(s.y,s.py)<e.y+radius&&Math.max(s.y,s.py)>e.y-radius){
          const dealt=damageEnemy(e,s.damage,s);if(dealt)g.hits++;s.hit.add(e.id);
          if(g.fx.length<100)g.fx.push({kind:'impact',x:s.x,y:clamp(s.y,e.y-e.r,e.y+e.r),age:0,duration:.18,size:s.kind==='missile'?26:15,rotation:rand(0,TAU),color:s.color});
          if(dealt){impactUpgrade(s,e);if(s.kind==='lightning')chainLightning(s,e);}if((s.kind!=='laser'&&!s.pierce)||(s.maxHits&&s.hit.size>=s.maxHits))s.life=0;
          if(Math.random()<.4)g.particles.push({x:s.x,y:e.y+radius*.5,vx:rand(-60,60),vy:rand(40,140),life:.16,maxLife:.16,size:2,color:g.ship.color});
          if(e.hp<=0)killEnemy(e);
        }
      }
      if(s.rangeLeft===0){
        if(s.life>0&&g.fx.length<100)g.fx.push({kind:'impact',x:s.x,y:s.y,age:0,duration:.16,size:10,rotation:0,color:'#ffbc70'});
        s.life=0;
      }
    }
    for(const b of g.bullets){
      const timeScale=hasMod('chrono')&&dist2(b,p)<135**2?.68:1;
      b.x+=b.vx*dt*timeScale;b.y+=b.vy*dt*timeScale;b.life-=dt;
      const d=dist2(b,p);
      if(d<(b.r+p.r)**2&&p.invuln<=0){b.life=0;damagePlayer();}
      else if(d>=(b.r+p.r)**2&&d<(b.r+25)**2&&scoring.graze(g,b)){
        if(g.time>=g.scoring.nextGrazeSound){audio.play('graze',g.multiplier);g.scoring.nextGrazeSound=g.time+.16;g.rings.push({x:p.x,y:p.y,r:12,max:32,life:.24,maxLife:.24,color:'#e4ffff'});}
        if(hasMod('graze')){g.grazeCharge++;if(g.grazeCharge>=12){g.grazeCharge=0;p.shield=Math.min(p.maxShield,p.shield+1);p.shieldFlash=.4;}}g.particles.push({x:p.x,y:p.y,vx:rand(-60,60),vy:50,life:.25,maxLife:.25,size:2,color:'#e4ffff'});}
    }
    for(const item of g.pickups){
      item.age+=dt;item.life-=dt;item.y+=57*dt;
      const d=dist2(item,p);
      if(d<(g.stats.magnet+(hasMod('magnet')?130:0))**2){const a=Math.atan2(p.y-item.y,p.x-item.x);item.x+=Math.cos(a)*250*dt;item.y+=Math.sin(a)*250*dt;}
      if(d<32**2&&item.life>0)collectPickup(item);
    }
    g.trailTimer-=dt;if(g.trailTimer<=0){g.trailTimer=.026;for(const side of[-1,1])g.contrails.push({x:p.x+side*24,y:p.y+24,age:0,duration:.45,size:15});}
    for(const a of g.contrails){a.y+=90*dt;a.age+=dt;}g.contrails=g.contrails.filter(a=>a.age<a.duration);
    for(const fx of g.fx){fx.age+=dt;if(fx.kind==='smoke')fx.y+=22*dt;}g.fx=g.fx.filter(a=>a.age<a.duration);
    for(const d of g.debris){d.age+=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.rotation+=d.spin*dt;d.vy+=30*dt;}g.debris=g.debris.filter(a=>a.age<a.duration);
    for(const a of g.particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vx*=1-dt*1.5;a.vy*=1-dt*1.5;a.life-=dt;}
    for(const r of g.rings){r.life-=dt;r.r+=(r.max-r.r)*dt*7;}
    for(const f of g.floats){f.y-=36*dt;f.life-=dt;}
    g.enemies=g.enemies.filter(e=>!e.dead);g.shots=g.shots.filter(s=>s.life>0&&s.y>-90&&s.y<H+50&&s.x>-70&&s.x<W+70);
    g.bullets=g.bullets.filter(b=>b.life>0&&b.x>-30&&b.x<W+30&&b.y>-50&&b.y<H+30);
    g.pickups=g.pickups.filter(i=>i.life>0&&i.y<H+30);g.particles=g.particles.filter(a=>a.life>0);g.rings=g.rings.filter(r=>r.life>0);g.floats=g.floats.filter(f=>f.life>0);
    if(g.victoryAt&&g.time>=g.victoryAt)finish(true);
    g.hudTimer-=dt;if(g.hudTimer<=0){updateHud();g.hudTimer=.1;}
  }

  function draw() { if (game) renderer.draw(game); }
  let portraitTime = 0, lastWallFrame = 0;
  function loop(timestamp) {
    const frameMs=timestamp-last,realDt=Math.max(0,frameMs/1000||0),dt=Math.min(realDt,.05);last=timestamp;
    const now=performance.now(),presentMs=lastWallFrame?now-lastWallFrame:16.7;lastWallFrame=now;
    if (state==='playing') { update(dt,realDt); renderer.adapt(presentMs); draw(); }
    else if ((state==='hangar'||state==='refit') && !document.hidden && timestamp-portraitTime>50) { renderPortraits(reducedMotion?0:timestamp/1000);portraitTime=timestamp; }
    requestAnimationFrame(loop);
  }
  document.querySelectorAll('.ship-card').forEach(card=>card.addEventListener('click',()=>selectShip(Number(card.dataset.ship))));
  document.querySelectorAll('.sound-toggle').forEach(b=>b.addEventListener('click',toggleSound));
  $('launch-button').addEventListener('click',startGame);$('resume-button').addEventListener('click',resumeGame);
  $('pause-button').addEventListener('click',pauseGame);$('restart-button').addEventListener('click',startGame);
  $('retry-button').addEventListener('click',startGame);$('quit-button').addEventListener('click',returnToHangar);$('hangar-button').addEventListener('click',returnToHangar);
  $('time-button').addEventListener('click',toggleBulletTime);
  $('fire-button').addEventListener('pointerdown',event=>{
    if(event.button!==0||state!=='playing')return;
    event.preventDefault();event.stopPropagation();
    $('fire-button').setPointerCapture(event.pointerId);setFireInput('pointer:'+event.pointerId,true);
  });
  const releaseFire=event=>setFireInput('pointer:'+event.pointerId,false);
  window.addEventListener('pointerup',releaseFire);window.addEventListener('pointercancel',releaseFire);
  $('fire-button').addEventListener('lostpointercapture',releaseFire);
  $('fire-button').addEventListener('blur',()=>{setFireInput('button: ',false);setFireInput('button:enter',false);});
  $('fire-button').addEventListener('click',event=>{if(event.detail===0){setFireInput('activation',true);setFireInput('activation',false);}});
  $('bomb-button').addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();useBomb();});
  $('bomb-button').addEventListener('click',event=>{if(event.detail===0)useBomb();});
  $('help-button').addEventListener('click',()=>$('help-dialog').showModal());
  $('close-help').addEventListener('click',()=>$('help-dialog').close());$('help-done').addEventListener('click',()=>$('help-dialog').close());
  $('help-dialog').addEventListener('click',e=>{if(e.target===$('help-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
  for(const event of ['pointerover','focusin','click'])$('upgrade-shop').addEventListener(event,e=>{const card=e.target.closest('[data-preview]');if(card&&card.dataset.preview!==previewModule)previewUpgrade(card.dataset.preview);});
  $('difficulty').addEventListener('change',updateHangar);
  $('workshop-button').addEventListener('click',openWorkshop);$('result-workshop').addEventListener('click',openWorkshop);
  for(const id of ['close-workshop','shop-done'])$(id).addEventListener('click',()=>$('workshop-dialog').close());
  $('workshop-dialog').addEventListener('close',()=>{$('workshop-button').focus({preventScroll:true});});
  document.querySelectorAll('[data-workshop-ship]').forEach(b=>b.addEventListener('click',()=>{selectShip(Number(b.dataset.workshopShip));renderShop();}));
  document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{shopCategory=b.dataset.category;renderShop();}));
  $('upgrade-shop').addEventListener('click',e=>{
    const button=e.target.closest('button');if(!button||button.disabled)return;
    if(button.hasAttribute('data-buy'))purchaseUpgrade(button.dataset.buy);
    else if(button.hasAttribute('data-buy-drone'))purchaseDrone(button.dataset.buyDrone);
    else if(button.hasAttribute('data-equip'))equipDrone(button.dataset.equip);
  });
  $('drone-loadout').addEventListener('click',e=>{const button=e.target.closest('[data-equip]');if(button&&!button.disabled)equipDrone(null);});
  $('incursion').addEventListener('change',()=>{depth=Number($('incursion').value);updateHangar();});
  $('refit-options').addEventListener('click',e=>{const button=e.target.closest('[data-refit]');if(button)chooseRefit(button.dataset.refit);});
  $('refit-dialog').addEventListener('cancel',event=>event.preventDefault());
  window.addEventListener('keydown',event=>{
    if(identityLoading||arcadeMenu.isOpen||$('new-game-dialog').open||$('cloud-dialog').open)return;
    if($('workshop-dialog').open)return;
    if(state==='refit'){if(['1','2','3'].includes(event.key)){event.preventDefault();const choice=game.offers[Number(event.key)-1];if(choice)chooseRefit(choice.id);}return;}
    if(event.target instanceof HTMLSelectElement||$('help-dialog').open)return;
    const key=event.key.toLowerCase();
    if(key==='z'||key==='j'||(event.target===$('fire-button')&&(key===' '||key==='enter'))){
      if(state==='playing'){event.preventDefault();if(!event.repeat)setFireInput((key==='z'||key==='j'?'key:':'button:')+key,true);}return;
    }
    if(event.target===$('time-button')&&(key===' '||key==='enter'))return;
    if(['arrowup','arrowdown','arrowleft','arrowright',' ','shift'].includes(key)&&state!=='hangar')event.preventDefault();
    if(event.repeat){if(state==='playing')keys.add(key);return;}
    if(key==='m'){toggleSound();return;}
    if(key==='escape'||key==='p'){if(state==='playing')pauseGame();else if(state==='paused')resumeGame();return;}
    if((key===' '||key==='x')&&state==='playing'){useBomb();return;}
    if(state==='playing')keys.add(key);
    if(state==='hangar'&&['1','2','3','4','5','6'].includes(key))selectShip(Number(key)-1);
  });
  window.addEventListener('keyup',event=>{const key=event.key.toLowerCase();keys.delete(key);setFireInput('key:'+key,false);setFireInput('button:'+key,false);});
  window.addEventListener('blur',()=>{keys.clear();cancelFire();pauseGame();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelFire();pauseGame();}});
  const toView=event=>{const r=canvas.getBoundingClientRect();return{x:(event.clientX-r.left)*W/r.width,y:(event.clientY-r.top)*H/r.height};};
  canvas.addEventListener('pointerdown',event=>{
    if(state!=='playing'||event.button!==0||(pointer.active&&event.pointerId!==pointer.id))return;
    event.preventDefault();const p=toView(event);pointer.active=true;pointer.id=event.pointerId;pointer.lastX=p.x;pointer.lastY=p.y;
    canvas.setPointerCapture(event.pointerId);$('playfield').focus({preventScroll:true});
    if(event.pointerType==='mouse'){pointer.target=renderer.screenToWorld(p.x,p.y);setFireInput('pointer:'+event.pointerId,true);}else pointer.target={x:game.player.x,y:game.player.y};
  });
  canvas.addEventListener('pointermove',event=>{
    if(state!=='playing')return;
    const p=toView(event);
    if(event.pointerType==='mouse'){pointer.target=renderer.screenToWorld(p.x,p.y);return;}
    if(!pointer.active||event.pointerId!==pointer.id)return;
    event.preventDefault();
    // Touch deltas stay in screen space: camera movement must never steer the ship.
    const target=pointer.target||game.player,zoom=renderer.camera.zoom;
    pointer.target={x:clamp(target.x+(p.x-pointer.lastX)*1.15/zoom,24,W-24),y:clamp(target.y+(p.y-pointer.lastY)*1.15/zoom,105,H-62)};
    pointer.lastX=p.x;pointer.lastY=p.y;
  });
  const release=event=>{releaseFire(event);if(event.pointerId===pointer.id){pointer.active=false;pointer.id=null;pointer.target=null;}};
  canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
  canvas.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'&&!pointer.active)pointer.target=null;});
  canvas.addEventListener('contextmenu',event=>event.preventDefault());
  $('launch-button').disabled=true;
  renderer.readyPromise.then(()=>{renderPortraits();$('launch-button').disabled=false;}).catch(error=>{
    $('launch-button').textContent='RELOAD TO RETRY';$('launch-button').disabled=false;
    $('launch-button').addEventListener('click',()=>location.reload(),{once:true});
    document.querySelector('.flight-tip p').textContent='Flight textures could not load. Reload to try again.';
    console.error(error);
  });
  window.addEventListener('strike-renderer-lost',pauseGame);
  if(saves)sdk.createGameScores({saves,sample:()=>identityLoading||!game?null:{best:Math.floor(game.score)},isPlaying:()=>state==='playing'&&!identityLoading});
  const arcadeMenu=mountGameMenu({
    gameId:'neon-strike',title:'Neon Strike',progress:storage,accountApi:saves?.auth,saves,
    saveSummary:StrikeCloud.summary,saveDetails:'Campaign, workshop and settled scores sync. Active combat stays on this device.',
    formatAllTime:records=>records.best>0?`${records.best.toLocaleString()} points`:'',
    hasActiveRun:()=>['playing','paused','refit'].includes(state),
  resetDescription:'End the flight and clear workshop credits, upgrades, drones, unlocked incursions, route records and the best score. Keep sound preferences.',
    onOpenChange(open){if(open){cancelFire();keys.clear();pauseGame();}},
    async beforeNavigate(){if(game)settleRun(false);await storage.flush();},
    saveHint:'Verified accounts sync campaign progress and personal scores. Use the save status on the flight deck for imports, conflicts and export.',
    resetScope:()=>saves?.uid?'this game’s campaign and resettable scores in my account':'this game’s device progress',
    resetContext:()=>saves?.uid?'Clear this game’s campaign and resettable records from your account and this device. Your username’s all-time highest score is retained. Other games stay intact. Restart / New Game keeps every route record.':'Clear this game’s guest campaign AND personal records on this device. Other games stay intact. Use Restart / New Game to keep your top scores.',
  });
  suspendNamespace=()=>{cancelFire();keys.clear();pauseGame();storage.apply(StrikeCloud.fresh());applyNamespace(StrikeCloud.fresh());};
  applyNamespace=snapshot=>{
    game=null;cancelBulletTime();cancelFire();audio.stop();keys.clear();pointer.active=false;pointer.target=null;
    for(const id of ['refit-dialog','workshop-dialog','new-game-dialog'])if($(id).open)$(id).close();
    store.profile=progression.sanitize(snapshot.profile);store.persistent=true;records.data=scoring.sanitize(snapshot.records);records.persistent=true;best=snapshot.best;
    state='hangar';depth=1;$('hangar').hidden=false;$('game-screen').hidden=true;document.body.classList.remove('playing');document.documentElement.style.setProperty('--cyan','#6ee7d5');$('best-score').textContent=fmt(best);updateHangar();
  };
  function openNewGame(){
    if(identityLoading)return;pauseGame();cancelFire();keys.clear();
    $('new-game-best').textContent=fmt(best);$('new-game-notice').textContent=saves?.blocked?'Update the game or reconnect your account before starting a new campaign.':'';$('confirm-new-game').disabled=!!saves?.blocked||!!saves?.row.conflict;if(saves?.row.conflict)$('new-game-notice').textContent='Choose a campaign in your save panel first, then start a new game.';
    $('new-game-scope').textContent=saves?.uid?'This fresh campaign will sync to your signed-in account. All personal records are kept.':'This resets the guest campaign on this device. All personal records are kept.';
    $('new-game-dialog').showModal();
  }
  async function newCampaign(){
    if(identityLoading||saves?.blocked||saves?.row.conflict)return;
    $('confirm-new-game').disabled=true;
    try{
      // Preserve the previous settled score and every per-mode record. An
      // unfinished flight is abandoned, so it cannot manufacture a new record.
      const epoch=saves?.epoch,snapshot=storage.serialize();snapshot.profile=progression.sanitize(progression.fresh());
      await storage.flush();if(saves?.epoch!==epoch)return;
      if(saves&&!await saves.stage(snapshot,{immediate:true}))throw new Error('Save not ready.');
      if(saves?.epoch!==epoch)return;
      game=null;storage.apply(snapshot);applyNamespace(snapshot);store.save();
      await storage.flush();$('new-game-dialog').close();audio.play('select');$('launch-button').focus();
    }catch{$('new-game-notice').textContent='The device save could not finish. Keep this tab open and try again.';}
    finally{$('confirm-new-game').disabled=false;}
  }
  for(const id of ['new-game-button','pause-new-game','result-new-game'])$(id).addEventListener('click',openNewGame);
  for(const id of ['close-new-game','cancel-new-game'])$(id).addEventListener('click',()=>$('new-game-dialog').close());
  $('confirm-new-game').addEventListener('click',newCampaign);
  $('cloud-status-button').addEventListener('click',()=>{pauseGame();cancelFire();$('cloud-notice').textContent='';renderSaveStatus();$('cloud-dialog').showModal();});
  $('close-cloud').addEventListener('click',()=>$('cloud-dialog').close());
  async function resolveSave(choice){
    const epoch=saves?.epoch;$('keep-device-save').disabled=true;$('use-cloud-save').disabled=true;
    try{await storage.flush();if(epoch!==saves.epoch)return;await saves.resolve(choice);renderSaveStatus();}
    catch{$('cloud-notice').textContent='Your save could not be applied. Both copies are kept. Reconnect and try again.';}
    finally{$('keep-device-save').disabled=false;$('use-cloud-save').disabled=false;}
  }
  $('keep-device-save').addEventListener('click',()=>resolveSave(saveState.choice?.type==='import'?'guest':'local'));
  $('use-cloud-save').addEventListener('click',()=>resolveSave('cloud'));
  $('sync-now').addEventListener('click',()=>void storage.flush());
  $('export-save').addEventListener('click',async()=>{
    try{const data={local:storage.serialize(),...(saves?.uid?{cloud:await saves.export()}:{})},url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='neon-strike-personal-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
    catch{$('cloud-notice').textContent='Export could not reach your account. Reconnect and try again.';}
  });
  for(const id of ['new-game-dialog','cloud-dialog'])for(const type of ['keydown','keyup','pointerdown','pointerup'])$(id).addEventListener(type,event=>event.stopPropagation());
  // Frame updates never wait on networking. Writes coalesce into one local
  // snapshot per synchronous action; the shared SDK throttles cloud requests.
  if(!legacyUnsupported||saves?.uid)storage.enable();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)void storage.flush();});
  window.addEventListener('pagehide',()=>{void storage.flush();});
  updateHangar();updateSoundButtons();renderSaveStatus();requestAnimationFrame(loop);

  // Optional browser agent controls share exactly the same user-facing actions.
  const publicState=()=>({state,ship:ships[selected].name,credits:store.profile.credits,unlockedIncursion:store.profile.highest,difficulty:$('difficulty').value,...(game?{score:Math.floor(game.score),hull:game.player.hp,weaponLevel:game.level,bombs:game.bombs,sector:game.sector+1,incursion:game.depth,stage:game.stage.name,precisionBreaks:game.foundry?.precisionKills||0,fieldRefits:[...game.mods],earned:game.earned,bulletTime:game.focus.active,focusSeconds:Number(game.focus.charge.toFixed(1))}:{} )});
  if(document.modelContext?.registerTool){
    const lifecycle=new AbortController();
    const register=tool=>{try{Promise.resolve(document.modelContext.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{});}catch{}};
    register({name:'get_flight_status',description:'Read the current Neon Strike flight and selected fighter.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true},execute:publicState});
    register({name:'configure_fighter',description:'Choose a fighter and difficulty on the flight deck, without launching.',inputSchema:{type:'object',properties:{ship:{type:'integer',minimum:0,maximum:5},difficulty:{type:'string',enum:['easy','normal','hard']}},required:['ship','difficulty'],additionalProperties:false},execute:input=>{if(state!=='hangar')throw new Error('Return to the flight deck first.');if(!input||!Number.isInteger(input.ship)||!ships[input.ship]||!Object.hasOwn(tuning,input.difficulty))throw new Error('Invalid fighter or difficulty.');selectShip(input.ship);$('difficulty').value=input.difficulty;return publicState();}});
    register({name:'start_mission',description:'Launch the selected fighter into a new real-time arcade mission.',inputSchema:{type:'object',properties:{},additionalProperties:false},execute:()=>{if(state!=='hangar')throw new Error('A mission is already active.');startGame();return publicState();}});
    window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});
  }
  // Explicit opt-in instrumentation for deterministic browser play tests.
  analytics.loaded();
  if(new URLSearchParams(location.search).has('qa'))window.__strike={renderer,get game(){return game;},get state(){return state;},step:(dt,render=true,realDt=dt)=>{if(state==='playing')update(dt,realDt);if(render)draw();},selectShip,startGame,pauseGame,resumeGame,useBomb,returnToHangar,dropPickup,damagePlayer,collectPickup,spawnWave,finish,store,openWorkshop,purchaseUpgrade,purchaseDrone,equipDrone,openRefit,chooseRefit,firePlayer,makeEnemy,killEnemy,damageEnemy,impactUpgrade,records,saves,storage,newCampaign,openNewGame,tickSystems,damageFactor,updateHangar,toggleBulletTime,setFireInput};
})();
