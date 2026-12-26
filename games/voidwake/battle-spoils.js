import {TECH,TREASURE,ENEMIES,BRANCHES} from './content.js';
import {art} from './art.js';
import {veterancy} from './combat-rewards.js';
export class BattleSpoils{
 constructor({fit}){
  this.root=document.getElementById('battle-spoils');this.fit=fit;
  this.root.addEventListener('click',e=>{if(e.target.closest('[data-spoils-close]'))this.clear();if(e.target.closest('[data-spoils-fit]')){const id=this.receipt?.blueprint;this.clear();if(id)fit(id);}});
 }
 clear(){this.owner=null;this.receipt=null;this.root.hidden=true;}
 show(s,receipt){
  this.owner=s;this.receipt=receipt;this.until=s.time+18;
  const v=veterancy(s),blueprint=receipt.blueprint?TECH[receipt.blueprint]:null,relic=receipt.relic?TREASURE[receipt.relic]:null;
  const branch=receipt.discovery?BRANCHES.find(b=>b.hidden===receipt.discovery):null;
  this.root.innerHTML=`<div class="spoils-heading"><span>VICTORY · SALVAGE SECURED</span><button data-spoils-close aria-label="Dismiss battle rewards">×</button></div><div class="spoils-prize">${art(blueprint?'tech:'+blueprint.id:relic?'treasure:'+relic.id:'enemy:'+receipt.kind)}<div><small>${blueprint?'BLUEPRINT RECOVERED':relic?'RELIC RECOVERED':'SUPPLIES RECOVERED'}</small><strong>${blueprint?.name||relic?.name||ENEMIES[receipt.kind].name}</strong><span>${blueprint?'Ready to fit · no research cost':relic?.description||'The ship is ready for its next challenge.'}</span></div></div><div class="spoils-resources"><span>◈ +${receipt.alloy}<small>alloy</small></span><span>✧ +${receipt.data}<small>data</small></span><span>ϟ +${receipt.fuel}<small>fuel</small></span><span>✦ +${receipt.xp}<small>crew XP</small></span></div><div class="spoils-rank"><strong>${receipt.promoted?'CREW PROMOTED · ':''}${v.name}</strong><span>${v.xp.toLocaleString()}${v.next?' / '+v.next.toLocaleString():''} XP</span><i><b style="width:${v.progress*100}%"></b></i><small>Battery +${v.level*4}% · repairs +${v.level*5}% · research +${v.level*3}%</small></div>${branch?`<div class="spoils-secret">${branch.name} research unlocked</div>`:''}${relic&&blueprint?`<div class="spoils-relic">${art('treasure:'+relic.id)}<span>Also recovered: <strong>${relic.name}</strong></span></div>`:''}${blueprint?'<button class="primary" data-spoils-fit>Fit recovered blueprint ↗</button>':''}`;
  document.getElementById('battle-announcement').textContent=`Victory. ${receipt.alloy} alloy, ${receipt.data} data, ${receipt.fuel} fuel and ${receipt.xp} crew experience received.${blueprint?' '+blueprint.name+' blueprint recovered.':''}${receipt.promoted?' Crew promoted to '+v.name+'.':''}`;
 }
 render(s,visible){
  if(this.owner!==s||s&&s.time>=this.until){this.clear();return;}
  this.root.hidden=!this.receipt||!visible||!!s?.tutorial||!!s?.encounter||!!s?.director.crisis||!!s?.deck.projectiles.length;
 }
}
