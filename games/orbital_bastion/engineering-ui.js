// Presentation only: dialogs, catalog filters and a device-local, skippable tour.
// Purchases, research, wave checkpoints and account ownership remain in app/core.
import {WEAPONS,footprintSize,mountCost,HULL_TYPES,expansionCost,maxHull} from './core.js';
const $=id=>document.getElementById(id),preferenceKey='orbital-bastion:guided-start:v1';
const glyphs={
 build:'M5 22h22v6H5zM11 22V12h10v10M14 12V4h4v8M7 16h4m10 0h4',
 hull:'M4 4h10v10H4zM18 4h10v10H18zM4 18h10v10H4zM23 18v10m-5-5h10',
 research:'M12 3h8m-6 0v9L5 25q-1 4 3 4h16q4 0 2-4l-8-13V3M9 21h14M12 26h1m5-9h1',
 repair:'m21 4 7 7-5 5-7-1L6 27l-4-4 12-10-1-7 4-4v7l5 1z',
 intel:'m16 3 14 25H2zM16 12v7m0 4v1',
 map:'M29 16a13 13 0 1 1-13-13M4 23 26 7M8 5l17 22M11 16a5 5 0 1 0 10 0 5 5 0 1 0-10 0M26 2v8m-4-4h8'
};
const steps=[
 {title:'Your ship. Your blueprint.',text:'Turrets aim and fire automatically. Open Build to choose your next weapon.',target:'#weapons-tab',event:'open:weapons'},
 {title:'Choose, then place.',text:'Choose an unlocked turret, then tap an empty deck on the ship. Done leaves placement mode. You can place several before leaving.',target:'#weapon-list .weapon-card:not(.locked)',event:'mount'},
 {title:'Make every turret count.',text:'Tap an installed turret to see its damage, upgrade it or change its target priority. Upgrades cost credits; Next lets you save them.',target:'#upgrade-button',event:'upgrade'},
 {title:'Give your station room.',text:'Close this panel, then open Hull. Pick a section and tap Place Hull. Add it at a + socket. Cheap scaffolding connects wings; decks support weapons.',target:'#hull-tab',event:'expand'},
 {title:'Explore the technology atlas.',text:'Open Research to find new weapons, support abilities and station upgrades across four branches.',target:'#research-button',event:'open:research'},
 {title:'Research while you fight.',text:'Choose a technology to see its cost, timer and prerequisites. Research advances during active combat; completed upgrades apply next wave.',target:'#modal .research-detail',event:'research'},
 {title:'Ready to defend Aegis.',text:'Return to your station. Repair restores hull and shields; Intel previews the enemy. Launch when ready: use EMP in trouble, and switch Overdrive off before guns overheat.',target:'#launch-button',event:'launch'}
];
export function createEngineeringUI({state,changed,cancelPlacement}){
 const dialog=$('engineering-modal');let view='',filter='ready',returnFocus=null,restoreFocus=true,tour=-1;
 try{$('guided-start').checked=localStorage.getItem(preferenceKey)!=='off';}catch{}
 $('guided-start').onchange=()=>{try{localStorage.setItem(preferenceKey,$('guided-start').checked?'on':'off');}catch{}};
 for(const button of document.querySelectorAll('[data-command]'))button.querySelector('i').innerHTML=`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[button.dataset.command]}"/></svg>`;
 const coach=document.createElement('section');coach.id='guided-coach';coach.hidden=true;coach.setAttribute('aria-label','Guided start');
 coach.innerHTML='<div class="coach-top"><span id="coach-step"></span><button id="coach-skip">Skip tour ×</button></div><div class="coach-copy" aria-live="polite"><h3 id="coach-title"></h3><p id="coach-text"></p></div><div class="coach-bottom"><span id="coach-dots" aria-hidden="true"></span><button id="coach-next">Next →</button></div>';
 document.querySelector('.battlefield').append(coach);
 function saveFinished(){try{localStorage.setItem(preferenceKey,'off');}catch{}$('guided-start').checked=false;}
 function stopTour(remember=false){tour=-1;if(remember)saveFinished();syncTour();}
 function next(){if(tour<0)return;if(tour===steps.length-1)stopTour(true);else{tour++;syncTour();}}
 $('coach-skip').onclick=()=>stopTour(true);$('coach-next').onclick=next;
 function event(name){if(tour<0)return;if(name==='launch'){stopTour(true);return;}if(steps[tour].event===name)next();}
 function syncTour(){
  document.querySelectorAll('.tour-highlight').forEach(el=>el.classList.remove('tour-highlight'));
  coach.hidden=tour<0;for(const node of [dialog,$('modal')])node.classList.remove('with-coach');
  if(tour<0)return;
  const host=dialog.open?dialog:$('modal').open?$('modal'):document.querySelector(innerWidth<=720?'.workspace':'.battlefield');
  if(coach.parentElement!==host)host.append(coach);
  if(host.tagName==='DIALOG')host.classList.add('with-coach');
  const step=steps[tour];$('coach-step').textContent=`GUIDED START · ${tour+1} / ${steps.length}`;
  $('coach-title').textContent=step.title;$('coach-text').textContent=step.text;
  $('coach-next').textContent=tour===steps.length-1?'Finish tour ✓':'Next →';
  $('coach-dots').innerHTML=steps.map((_,i)=>`<i class="${i===tour?'current':i<tour?'done':''}"></i>`).join('');
  const target=document.querySelector(step.target);if(target&&target.getClientRects().length)target.classList.add('tour-highlight');
 }
 window.addEventListener('resize',syncTour);
 function close(focus=true){if(!dialog.open)return;restoreFocus=focus;view='';dialog.close();syncTour();}
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 dialog.addEventListener('close',()=>{if(dialog.open)return;if(!$('modal').open){if(restoreFocus&&returnFocus?.isConnected&&!returnFocus.disabled)returnFocus.focus({preventScroll:true});else if(state().playing)$('field').focus({preventScroll:true});}changed();});
 $('engineering-close').onclick=()=>close();
 for(const button of document.querySelectorAll('[data-filter]'))button.onclick=()=>{filter=button.dataset.filter;sync();};
 function open(kind){
  const s=state();if(!s.playing||s.blocked||$('modal').open||s.run.status!=='dock'&&kind!=='intel')return;
  cancelPlacement();view=kind;if(!dialog.open){returnFocus=document.activeElement;dialog.showModal();}
  dialog.querySelector('.engineering-body').scrollTop=0;event('open:'+kind);changed();
 }
 function sync(){
  const s=state(),r=s.run,live=r?.status==='battle';
  $('game').classList.toggle('station-open',s.playing);document.querySelector('.engineering').hidden=!s.playing;
  for(const [id,kind] of [['weapons-panel','weapons'],['hull-panel','hull'],['selection-panel','inspect'],['repair-panel','repair'],['intel-panel','intel']])$(id).hidden=view!==kind;
  $('engineering-title').textContent={weapons:'Build turrets',hull:'Build & refit hull',inspect:'Selected hardpoint',repair:'Repair & restore',intel:'Wave intelligence'}[view]||'Engineering';
  $('engineering-credits').textContent='◈ '+Math.floor(r?.credits||0).toLocaleString('en');
  for(const [id,kind] of [['weapons-tab','weapons'],['hull-tab','hull'],['repair-tab','repair'],['intel-tab','intel']]){const button=$(id);button.disabled=!s.playing||s.blocked||live&&kind!=='intel';button.setAttribute('aria-expanded',String(dialog.open&&view===kind));button.classList.toggle('selected',dialog.open&&view===kind);}
  $('repair-dot').hidden=!r||r.hull>=maxHull(r)&&r.planet===100;
  for(const button of document.querySelectorAll('[data-filter]'))button.setAttribute('aria-pressed',String(button.dataset.filter===filter));
  let count=0;
  for(const card of $('weapon-list').children){const id=card.dataset.weapon,w=WEAPONS[id];const visible=filter==='all'||filter==='ready'&&r?.unlocked.includes(id)||filter==='capital'&&footprintSize(id)>1||filter==='support'&&(w.repair||w.cooling||w.intercept);card.hidden=!visible;if(visible)count++;}
  $('catalog-note').textContent=filter==='ready'?`${count} unlocked blueprints · Choose one to place on your ship.`:filter==='capital'?'Large weapons need a complete square of empty decks. Select a locked blueprint to find its research.':filter==='support'?'Keep the station fighting with repair, cooling and interception.':'Select a locked blueprint to find its research in the atlas.';
  $('placement-bar').hidden=!s.playing||!s.placing&&!s.expand||live;
  if(r&&(s.placing||s.expand)){
   const size=footprintSize(s.tool),cost=s.expand?expansionCost(r,s.hullTool):mountCost(r,s.tool);
   $('placement-title').textContent=(s.expand?HULL_TYPES[s.hullTool].name:WEAPONS[s.tool].name)+' · ◈ '+cost;
   $('placement-note').textContent=r.credits<cost?'Not enough credits. Done returns to inspection.':s.expand?'Tap a connected + socket. Drag to pan.':size>1?`Tap the top-left of ${size}×${size} empty decks.`:'Tap an empty deck to build. Tap a turret to inspect.';
  }
  $('pulse-button').hidden=!s.playing||!live;
  $('research-button').title=$('research-status').textContent;
  $('campaign-button').title=$('campaign-level').textContent+' · '+$('campaign-name').textContent;
  syncTour();
 }
 return {open,close,sync,event,refreshTour:syncTour,stopTour,startTour(){tour=0;syncTour();},get isOpen(){return dialog.open;},get view(){return view;},get tour(){return tour;},get guided(){return $('guided-start').checked;}};
}
