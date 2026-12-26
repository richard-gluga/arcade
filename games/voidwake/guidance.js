import {guided,lesson,unlocked} from './tutorial.js';
import {art} from './art.js';
export class Guidance {
 constructor({act,scene,renderer,home}){
  this.act=act;this.scene=scene;this.renderer=renderer;this.home=home;this.root=document.getElementById('flight-guide');
  this.root.innerHTML=`${art('drone:repair','guide-portrait')}<div class="guide-copy"><small id="guide-count"></small><h2 id="guide-title"></h2><p id="guide-text"></p></div><div class="guide-actions"><button id="guide-action" class="primary"></button><span id="guide-wait">Crew working…</span><button id="guide-skip">Skip guide</button></div><div id="guide-progress" aria-hidden="true"></div>`;
  document.getElementById('guide-action').onclick=()=>this.activate();document.getElementById('guide-skip').onclick=()=>act('tutorial','skip');
 }
 activate(){
  const s=this.state;if(!s?.tutorial)return;const action=lesson(s).action;this.home();this.scene.state=s;
  if(action==='routes')this.scene.setMode('routes');
  if(action==='salvage')this.act('drone',{task:'salvage',target:0});
  if(action==='repair'){this.renderer.cutaway=true;this.act('dispatch',{room:'workshop'});}
  if(action==='power'){this.scene.setMode('power');this.scene.selection={type:'power',id:'weapons'};}
  if(action==='research')this.scene.setMode('build');
  if(action==='build'){this.scene.setMode('build');this.scene.selectToken('blueprint:alloy');}
  if(action==='scan')this.act('ability','pulse');
  if(action==='intercept')this.act('intercept');
  if(action==='finish')this.act('tutorial','finish');
 }
 render(s,visible){
  this.state=s;const active=guided(s),step=s?.tutorial?.step;
  if(step!==this.previousStep){this.previousStep=step;this.scene.mode='';this.scene.selection=null;this.scene.focusHazard=null;this.renderer.commandMode='';}
  document.getElementById('app').dataset.tutorial=active?String(step):'';
  this.root.hidden=!s?.tutorial||!visible;
  for(const el of document.querySelectorAll('#sector-chart,#systems-toggle,#chart-toggle,.power-strip,[data-order-action="full-tree"],[data-order-action="roster"],[data-open-trade],[data-tactics],[data-speed="2"],[data-speed="4"]'))el.classList.toggle('guide-locked',active);
  for(const button of document.querySelectorAll('[data-ability]'))button.classList.toggle('guide-locked',active&&!(step===6&&button.dataset.ability==='pulse'));
  for(const [selector,feature] of [['.resource.shield','combat'],['.resource.oxygen','crew'],['.resource:has(#alloy-value)','drones'],['.resource:has(#data-value)','power']])document.querySelector(selector)?.classList.toggle('guide-locked',!unlocked(s,feature));
  for(const el of document.querySelectorAll('.guide-focus'))el.classList.remove('guide-focus');
  if(!s?.tutorial)return;
  const l=lesson(s);document.getElementById('guide-count').textContent=step<8?'FIRST VOYAGE · '+(step+1)+' / 8':'FIRST VOYAGE COMPLETE';
  const title=document.getElementById('guide-title');if(title.textContent!==l.title){title.textContent=l.title;document.getElementById('guide-announcement').textContent=l.title+'. '+l.text;}
  document.getElementById('guide-text').textContent=l.text;
  const button=document.getElementById('guide-action');button.hidden=!l.action;button.textContent=l.label||'';
  document.getElementById('guide-wait').hidden=!l.wait;document.getElementById('guide-skip').hidden=step===8;
  document.getElementById('guide-progress').style.width=(step+1)/9*100+'%';
  if(l.focus&&visible)document.querySelector(l.focus)?.classList.add('guide-focus');
 }
}
