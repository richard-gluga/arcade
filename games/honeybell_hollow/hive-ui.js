import {HIVE_ROOMS,hiveRoom,hiveGoal,hivePrompt,hivePopulation,canEnterHive} from './hive-interior.js';
export function hiveMapPage(s){return `<p class="journal-lead">A little room for every kind of bee.</p><div class="hive-room-grid">${HIVE_ROOMS.map(r=>`<button data-hive-room="${r.id}"><span>${r.icon}</span><b>${r.name}</b><small>${r.id==='rest'?'Heal & recharge':r.id==='door'?'Back outside':r.id==='nursery'?s.life.buildings.nursery?'Nursery thriving':'Meet Nella':r.id==='kitchen'?s.life.buildings.kitchen?'Cakes are baking':'Meet Bumble':r.id==='queen'?hivePopulation(s).bees+' happy bees':'Swap a story'}</small></button>`).join('')}</div><button class="menu-return" id="hive-map-done">Keep exploring ↗</button>`;}
export function drawHiveMap(canvas,v){
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,px=x=>w/2+x*w/32,pz=z=>h/2+z*h/30;
  c.clearRect(0,0,w,h);c.fillStyle='#e7c585';c.fillRect(0,0,w,h);c.strokeStyle='#be935c';c.lineWidth=9;
  for(const r of HIVE_ROOMS){c.beginPath();c.moveTo(px(0),pz(0));c.lineTo(px(r.x),pz(r.z));c.stroke();}
  for(const r of HIVE_ROOMS){c.fillStyle=r.id===v.goal?'#f9f0c9':'#d4ad70';c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;c.lineTo(px(r.x)+17*Math.cos(a),pz(r.z)+17*Math.sin(a));}c.closePath();c.fill();c.fillStyle='#684c36';c.font='19px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(r.icon,px(r.x),pz(r.z));}
  c.fillStyle='#40c8ec';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(px(v.x),pz(v.z),5,0,Math.PI*2);c.fill();c.stroke();
}
export function updateHiveHud(s,v,$){
  $('shell').classList.toggle('inside-hive',!!v);
  $('return-home').textContent=v?'↗ Meadow door':canEnterHive(s)?'⌂ Enter hive':'⌂ Fly home';$('return-home').title=v?'Fly to the meadow door':canEnterHive(s)?'Go inside your hive (H)':'Fly home';
  $('open-atlas').setAttribute('aria-label',v?'Explore your hive':'Open world atlas');$('open-atlas').querySelector('span').textContent=v?'HIVE ROOMS ↗':'OPEN ATLAS ↗';
  if(!v){if(s.run&&s.run.bag===0&&$('action-label').textContent==='Rest at the hive'){$('action-label').textContent='Go inside your hive';$('action-hint').textContent='Rest, recharge and meet your neighbours';}return;}
  const p=hivePrompt(s,v),colony=hivePopulation(s),room=hiveRoom(v),goal=hiveGoal(v);
  $('shell').classList.remove('is-night','on-expedition','is-hidden');$('shell').dataset.threat='';
  for(const id of ['danger','shelter','gather-rhythm','ability','snack','life-status'])$(id).hidden=true;
  $('weather-label').textContent='⌂ Safe & cozy · Rooms';$('weather-label').title='Explore your hive (J)';$('location-name').textContent=room.name;
  $('quest-title').textContent=v.resting?v.restComplete?'Bright wings, full hearts':'Resting your wings':colony.name;
  $('quest-detail').textContent=v.resting?'A little honey, a soft leaf, a deep breath.':'Visit your neighbours. Make yourself at home.';
  $('quest-progress').textContent=v.resting?Math.round(s.run.energy)+'% energy':colony.bees+' happy bees';
  $('quest-reward').textContent=v.resting?'♥ '+s.run.health+' hearts':'Outside timers paused';
  document.querySelector('.quest-track').hidden=!v.resting;$('quest-fill').style.width=s.run.energy+'%';
  $('action-wrap').hidden=!p;if(p){$('action-label').textContent=p.label;$('action-hint').textContent=p.hint;}
  $('destination-label').textContent=goal.name;$('destination-distance').textContent=Math.round(Math.hypot(goal.x-v.x,goal.z-v.z))+' m';
  drawHiveMap($('map'),v);
}
