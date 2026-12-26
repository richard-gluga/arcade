/* Combat and supply pacing. Difficulty rewards skill; permanent saves are unchanged. */
(() => {
  'use strict';
  const modes={
    easy:{bullets:.76,fire:.85,hull:2,armor:.9,boss:3600,credits:.8},
    normal:{bullets:1.05,fire:1.08,hull:0,armor:1,boss:5600,credits:1},
    hard:{bullets:1.25,fire:1.25,hull:0,armor:1.18,boss:7200,credits:1.2}
  };
  function settings(mode,depth){
    const base=modes[mode]||modes.normal,d=Math.max(0,Math.min(7,depth-1));
    return{...base,armor:base.armor*(1+d*.3+d*d*.012),bullets:base.bullets*(1+d*.05),fire:base.fire*(1+d*.065),credits:base.credits*(1+d*.12)};
  }
  function pressure(time){const ramp=Math.max(0,Math.min(1,(time-18)/62));return{fire:1+ramp*.3,bullets:1+ramp*.12,armor:1+ramp*.12};}
  function titanWeapon(level){
    const i=Math.max(0,Math.min(4,Math.floor(level)-1));
    return{damage:[10,10,11,12,14][i],range:[350,420,500,610,740][i],lock:[240,280,340,420,500][i]};
  }
  const bounties={scout:2,striker:5,gunship:12,cargo:8,boss:120};
  function clearBonus(mode,depth){return Math.round((100+(depth-1)*30)*(modes[mode]||modes.normal).credits);}
  // Cargo yields one useful item. Ordinary drops are finite kill milestones,
  // so a dense wave or repeated explosions cannot flood the battlefield.
  function supplyForKill(g,type){
    if(type==='boss')return null;
    const pending=kind=>g.pickups.filter(p=>p.life>0&&p.type===kind).length;
    const power=()=>g.level+pending('power')<5;
    const heal=()=>g.player.hp<g.player.maxHp&&pending('heal')===0;
    const bomb=()=>g.bombs+pending('bomb')<g.bombMax;
    if(type==='cargo')return power()?'power':heal()?'heal':bomb()?'bomb':null;
    const kills=++g.supplyKills;
    if([28,65].includes(kills))return power()?'power':null;
    if(kills===40)return heal()?'heal':null;
    if(kills===75)return bomb()?'bomb':null;
    return null;
  }
  globalThis.StrikeBalance={modes,settings,pressure,bounties,clearBonus,supplyForKill,titanWeapon};
})();
