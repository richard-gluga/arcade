import {interceptAssigned} from './operations.js';
import {crewRoute,alongRoute,crewFigure} from './interior.js';
import {encounterLoot} from './combat-rewards.js';
import {machine,workBeam,emergency} from './flight-effects.js';
import {guided,unlocked,lesson} from './tutorial.js';
import {SYSTEMS,CREW,TECH,TECHS,ENEMIES,EVENTS,SPECIALS} from './content.js';
import {art,paintArt,paintScene,paintSprite,destinationArt} from './art.js';
import {environmentFor,incidentPresentation} from './cosmos.js';
import {freeDrones,defaultBay,constructReason,droneReason,buildCost,crisisOptions,courseReason,jumpCost,researchStatus,efficiency} from './core.js';
import {nearby,nextTech} from './bridge.js';
const TAU=Math.PI*2,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const symbols={fire:'♨',breach:'◌',boarding:'⚔',growth:'❋'};
const labels={fire:'Fire',breach:'Hull breach',boarding:'Boarders',growth:'Infestation'};
const actionNames={shield:'Shield',vent:'Vent',burn:'Boost',salvage:'Salvage',cool:'Coolant',shutdown:'Cut power',supply:'Aid',board:'Board',pass:'Pass',decode:'Decode',record:'Scan',anchor:'Anchor',ride:'Ride wave',fight:'Engage',silent:'Evade',flee:'Escape',seal:'Seal',brace:'Brace',jam:'Jam',dodge:'Evade',clear:'Fire flak',buy:'Trade',ammo:'Ammo',nurture:'Cultivate',quarantine:'Isolate',welcome:'Welcome',translate:'Translate',send:'Shuttle',sync:'Sync',catch:'Recover',scrap:'Scrap'};
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});

// World buttons mirror the painted targets. Every drag operation also has a
// tap-select/tap-target path and an ordinary keyboard-focusable button.
export class CommandScene {
 constructor(renderer,{act,notice,canAct,openView}){
  this.openView=openView;this.renderer=renderer;this.act=act;this.notice=notice;this.canAct=canAct;this.mode='';this.selection=null;this.targets=new Map();this.buttons=new Map();this.actors=new Map();this.lastTime=0;this.focusHazard=null;this.root=document.getElementById('world-controls');this.tray=document.getElementById('order-tray');this.tools=document.getElementById('scene-modes');this.hint=document.getElementById('order-hint');this.drag=null;this.suppressClick=0;
  this.root.addEventListener('click',e=>{const button=e.target.closest('[data-world]');if(button&&performance.now()>this.suppressClick)this.activate(this.targets.get(button.dataset.world));});
  this.tools.innerHTML=[['routes','◎','Travel'],['crew','♟','Crew'],['drones','◇','Drones'],['power','ϟ','Power'],['build','⬡','Build']].map(([id,glyph,label])=>`<button data-tool="${id}" aria-pressed="false"><b>${glyph}</b><span>${label}</span></button>`).join('');
  this.tools.onclick=e=>{const b=e.target.closest('[data-tool]');if(b)this.setMode(this.mode===b.dataset.tool?'':b.dataset.tool);};
  this.tray.onclick=e=>{if(performance.now()<this.suppressClick)return;const b=e.target.closest('[data-order-token]');if(b)this.selectToken(b.dataset.orderToken);const a=e.target.closest('[data-order-action]');if(a)this.contextAction(a.dataset.orderAction);};
  for(const el of [this.root,this.tray])el.addEventListener('pointerdown',e=>this.pointerDown(e));
  window.addEventListener('pointermove',e=>this.pointerMove(e));window.addEventListener('pointerup',e=>this.pointerUp(e));window.addEventListener('pointercancel',()=>this.cancelDrag());
 }
 setMode(mode){if(!this.canAct()||mode&&!unlocked(this.state,mode))return;this.mode=mode;this.selection=null;this.focusHazard=null;this.renderer.commandMode=mode;if(['crew','power'].includes(mode))this.renderer.cutaway=true;this.updateTools();}
 updateTools(){document.getElementById('app').dataset.command=this.mode;for(const b of this.tools.querySelectorAll('button')){b.hidden=!unlocked(this.state,b.dataset.tool)||(guided(this.state)&&b.dataset.tool==='routes'&&this.state.tutorial.step>0);b.setAttribute('aria-pressed',String(b.dataset.tool===this.mode));const ready=b.dataset.tool==='build'&&(this.state?.deck.blueprints.filter(id=>id!==this.state.deck.build?.id).length||0);b.classList.toggle('blueprints-ready',!!ready);b.setAttribute('aria-label',b.dataset.tool==='build'&&ready?'Build · '+ready+' blueprints ready':b.textContent);}}
 selectToken(token){if(!this.canAct())return;const [type,id]=token.split(':');if(type==='project'){if(!this.act('research',id))this.notice(researchStatus(this.state,id));return;}this.selection={type,id:['crew','drone'].includes(type)?Number(id):id};if(type==='blueprint'){this.mode='build';this.renderer.commandMode='build';}this.updateTools();}
 contextAction(action){if(!this.canAct())return;const s=this.state,h=s.deck.hazards.find(h=>h.id===this.focusHazard);
  if(action==='full-tree')this.openView('research');if(action==='roster')this.openView('crew');
  if(action==='recall')this.act('recall','all');if(action==='close'){this.mode='';this.selection=null;this.focusHazard=null;this.renderer.commandMode='';this.updateTools();}
  if(action==='seal'&&h)this.act('seal',h.room);if(action==='repair-drone'&&h&&!this.act('drone',{task:'repair',room:h.room}))this.notice('All drones are deployed. Recall one first.');
  if(action.startsWith('rebuild:'))this.act('rebuild',Number(action.split(':')[1]));
 }
 activate(target){if(!target||!this.canAct())return;
  const s=this.state,selected=this.selection;
  if(target.kind==='room'){
   const room=target.room;
   if(selected?.type==='power'&&selected.id!==room){if(this.act('redirect',[selected.id,room]))this.selection=null;return;}
   if(selected?.type==='crew'){const damaged=s.systems[room].health<100||s.deck.hazards.some(h=>h.room===room);if(!this.act(damaged?'dispatch':'crew',damaged?{crew:selected.id,room}:[selected.id,room]))this.notice('Open the bulkhead before dispatching a team.');this.selection=null;}
   else if(selected?.type==='drone'){if(!this.act('drone',{id:selected.id,task:'repair',room}))this.notice('Select a damaged room or a salvage target.');this.selection=null;}
   else if(selected?.type==='blueprint'){const reason=constructReason(s,selected.id,room);if(reason)this.notice(reason);else{this.act('construct',{id:selected.id,room});this.selection=null;this.mode='';this.renderer.commandMode='';}}
   else if(this.mode==='power'){if(!this.selection)this.selection={type:'power',id:room};else if(this.selection.id===room)this.selection=null;}
   else this.notice('Select a crew member or drone, then a room.');
  }else if(target.kind==='damage'){
   if(this.act('dispatch',{room:target.room})){this.renderer.cutaway=true;this.notice('Engineer dispatched');}
  }else if(target.kind==='hazard'){
   this.focusHazard=target.id;
   if(selected?.type==='drone'){this.act('drone',{id:selected.id,task:'repair',room:target.room});this.selection=null;}
   else{if(!this.act('dispatch',{room:target.room,...(selected?.type==='crew'?{crew:selected.id}:{})}))this.notice(s.deck.sealed[target.room]?'Open the room to send a team.':'All crew are already responding.');this.selection=null;this.renderer.cutaway=true;}
  }else if(target.kind==='salvage'){
   const reason=droneReason(s,'salvage',target.id);if(reason)this.notice(reason);else this.act('drone',{task:'salvage',target:target.id,...(selected?.type==='drone'?{id:selected.id}:{})});this.selection=null;
  }else if(target.kind==='projectile'){
   if(!this.act('drone',{task:'intercept',target:target.id,...(selected?.type==='drone'?{id:selected.id}:{})}))this.notice(droneReason(s,'intercept',target.id)||'Choose an available drone.');this.selection=null;
  }else if(target.kind==='route'){if(this.act('course',target.id))this.setMode('');else this.notice(courseReason(s,target.id));}
  else if(target.kind==='power-target'){if(this.selection?.type==='power'&&this.act('redirect',[this.selection.id,target.room]))this.selection=null;else this.notice('Choose a powered source and a destination with room.');}
  else if(target.kind==='sealed'){this.act('seal',target.room);}
  else if(target.action)this.act(target.action,target.value);
  this.updateTools();
 }
 pointerDown(e){const token=e.target.closest('[data-order-token]'),world=e.target.closest('[data-world]');let selection=token?.dataset.orderToken;
  if(world&&this.mode==='power'){const t=this.targets.get(world.dataset.world);if(t?.room)selection='power:'+t.room;}
  if(!selection||selection.startsWith('project:')||!this.canAct())return;this.drag={pointer:e.pointerId,token:selection,x:e.clientX,y:e.clientY,toX:e.clientX,toY:e.clientY,moved:false};
 }
 pointerMove(e){const d=this.drag;if(!d||d.pointer!==e.pointerId)return;d.toX=e.clientX;d.toY=e.clientY;if(Math.hypot(d.toX-d.x,d.toY-d.y)>7){if(!d.moved)this.selectToken(d.token);d.moved=true;e.preventDefault();}}
 pointerUp(e){const d=this.drag;if(!d||d.pointer!==e.pointerId)return;if(d.moved){this.suppressClick=performance.now()+300;const button=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-world]');if(button)this.activate(this.targets.get(button.dataset.world));}this.cancelDrag();}
 cancelDrag(){this.drag=null;}
 sync(targets){const wanted=new Set();this.targets.clear();for(const t of targets){wanted.add(t.key);this.targets.set(t.key,t);let b=this.buttons.get(t.key);if(!b){b=document.createElement('button');b.dataset.world=t.key;this.root.append(b);this.buttons.set(t.key,b);}b.className='world-target '+(t.className||'');b.style.left=t.x+'px';b.style.top=t.y+'px';if(t.w)b.style.width=t.w+'px';else b.style.removeProperty('width');b.disabled=!!t.disabled;b.setAttribute('aria-label',t.label);b.title=t.title||t.label;if(b.__html!==t.html){b.innerHTML=t.html;b.__html=t.html;}b.style.setProperty('--target',t.color||'#a1e8d7');}
  for(const [key,b]of this.buttons)if(!wanted.has(key)){b.remove();this.buttons.delete(key);}
 }
 setTray(html){this.tray.hidden=!html;if(this.tray.__html!==html){const key=document.activeElement?.dataset.orderToken;this.tray.innerHTML=html;this.tray.__html=html;if(key)this.tray.querySelector(`[data-order-token="${key}"]`)?.focus({preventScroll:true});}}
 draw(s,visible=true){
  this.state=s;const g=this.renderer.geometry;if(!g||!s?.deck)return;const c=this.renderer.ctx,t=this.renderer.reduced?0:this.renderer.universe.time,dt=Math.min(.1,Math.max(0,this.renderer.universe.time-this.lastTime));this.lastTime=this.renderer.universe.time;this.root.hidden=this.tools.hidden=!visible;this.tray.hidden=!visible;this.hint.hidden=true;if(!visible)this.cancelDrag();
  this.renderer.commandMode=this.mode;this.updateTools();const targets=[],{w,h,rooms,player,object,scale,portrait,short}=g;
  const objects=s.deck.site?.objects.map((o,i)=>s.encounter?(short?{x:35,y:h*(.25+i*.22)}:{x:w*((portrait?.18:.65)+i*(portrait?.28:.14)),y:portrait?Math.min(h*.60,h-262):h*.66}):({x:short?w*(.60+i*.15):w*(portrait?.82:.79)+(i===1?-1:1)*Math.min(w*.065,70),y:short?h*.30:guided(s)&&portrait?Math.max(180,h*.29)+i*h*.13:h*((portrait?.26:.29)+i*(portrait?.13:.18))}))||[];
  this.paintCrew(c,s,g,dt,t);this.paintHazards(c,s,g,t);this.paintBuild(c,s,g,t);
  const roomMode=['crew','power','build'].includes(this.mode)||this.selection;
  if(roomMode){for(const [room,p]of Object.entries(rooms)){
   if(guided(s)&&this.mode==='power'&&!['weapons','lab'].includes(room))continue;
   if(this.mode==='build'&&(!this.selection||this.selection.type!=='blueprint'||room!==defaultBay(this.selection.id)))continue;
   const power=this.mode==='power',source=this.selection?.type==='power',selected=source&&this.selection.id===room;
   targets.push({key:'room:'+room,kind:power&&source&&!selected?'power-target':'room',room,x:p.x,y:p.y,className:'room-order '+(selected?'selected':''),color:SYSTEMS[room].color,label:power?(source?'Transfer one power cell to ':'Select power source ')+SYSTEMS[room].name:'Order '+SYSTEMS[room].name,html:`<b>${this.mode==='build'?'＋':power?s.systems[room].power:'⌖'}</b><small>${SYSTEMS[room].short}</small>`});
  }}
  for(const hazard of s.deck.hazards){const p=rooms[hazard.room];targets.push({key:'hazard:'+hazard.id,kind:'hazard',id:hazard.id,room:hazard.room,x:p.x,y:p.y,className:'hazard-target',color:'#ffab7c',label:labels[hazard.kind]+' in '+SYSTEMS[hazard.room].name+'. Dispatch crew.',html:`<b class="emergency-icon">${symbols[hazard.kind]}</b><small>${labels[hazard.kind]} · ${Math.round(hazard.work)}%</small>`});}
  if(!roomMode)for(const [room,system]of Object.entries(s.systems))if(system.health<=40&&!s.deck.sealed[room]&&!s.deck.hazards.some(h=>h.room===room)){const p=rooms[room];targets.push({key:'damage:'+room,kind:'damage',room,x:p.x,y:p.y,className:'hazard-target damaged-room',color:'#ffbf8c',label:'Repair '+SYSTEMS[room].name+'. '+Math.ceil(system.health)+' percent integrity.',html:'<b>✚</b><small>'+Math.ceil(system.health)+'%</small>'});}
  if(!roomMode)for(const [room,sealed]of Object.entries(s.deck.sealed))if(sealed&&!s.deck.hazards.some(h=>h.room===room)){const p=rooms[room];targets.push({key:'sealed:'+room,kind:'sealed',room,x:p.x,y:p.y,className:'room-order sealed',label:'Reopen '+SYSTEMS[room].name,html:'<b>▣</b><small>OPEN</small>'});}
  if(this.mode==='routes')this.paintRoutes(c,s,g,targets,t);
  else if(s.deck.site&&!s.travel&&!roomMode)this.paintSite(c,s,g,objects,targets,t);
  this.paintDrones(c,s,g,objects,t);
  this.paintProjectiles(c,s,g,targets,t);
  if(s.encounter)this.paintCombat(c,s,g,targets,t);
  if(s.director.crisis)this.paintEvent(c,s,g,targets,t);
  if(!visible)return;this.sync(targets);this.renderTray(s);if(guided(s)){const focus=lesson(s).focus;if(focus)this.root.querySelector(focus)?.classList.add('guide-focus');}
  if(this.drag?.moved){const box=this.renderer.canvas.getBoundingClientRect();c.save();c.strokeStyle='#b9f7e8';c.setLineDash([6,5]);c.lineWidth=2;c.beginPath();c.moveTo(this.drag.x-box.left,this.drag.y-box.top);c.lineTo(this.drag.toX-box.left,this.drag.toY-box.top);c.stroke();c.fillStyle='#d8fff3';c.beginPath();c.arc(this.drag.toX-box.left,this.drag.toY-box.top,10,0,TAU);c.fill();c.restore();}
 }
 paintCrew(c,s,g,dt,t){
  if(this.crewOwner!==s){this.crewOwner=s;this.actors.clear();}if(!this.renderer.cutaway){this.actors.clear();return;}
  for(const member of s.crew){
   const order=s.deck.orders.find(o=>o.crew===member.id);let actor=this.actors.get(member.id);
   if(!actor){actor={room:member.room,from:member.room,progress:1};this.actors.set(member.id,actor);}
   if(actor.room!==member.room){actor.from=actor.room;actor.room=member.room;actor.progress=0;}
   actor.progress=this.renderer.reduced?1:Math.min(1,actor.progress+dt/2.2);
   const progress=order?order.travel:actor.progress,from=order?order.home:actor.from,route=crewRoute(from,member.room),p=alongRoute(route,progress);
   const walking=progress<1,working=!!order&&!walking;
   const offset=walking?0:(member.id%3-1)*6;
   const x=g.ox+(p.x+offset)*g.scale,y=g.oy+p.y*g.scale;
   crewFigure(c,x,y,Math.max(9,16*g.scale),CREW[member.id][3],t,walking,working,p.angle);
  }
 }
 paintHazards(c,s,g,t){
  for(const hazard of s.deck.hazards)emergency(c,hazard,g.rooms[hazard.room],Math.max(20,57*g.scale),t,s.deck.sealed[hazard.room]);
  for(const [room,closed]of Object.entries(s.deck.sealed))if(closed&&!this.renderer.cutaway){const p=g.rooms[room];c.save();c.fillStyle='#06101cc9';c.fillRect(p.x-24,p.y-21,48,42);c.strokeStyle='#ffe29a';c.lineWidth=2;for(let i=-18;i<=18;i+=9){c.beginPath();c.moveTo(p.x+i,p.y-18);c.lineTo(p.x+i,p.y+18);c.stroke();}c.restore();}
 }
 paintDrones(c,s,g,objects,t){
  for(const d of s.deck.drones){const home=g.rooms.workshop;
   if(d.task==='idle'){if(d.health>0&&!g.short)machine(c,'drone:repair',{x:home.x-23+d.id*15,y:home.y+30},18,0,t,{working:true,health:d.health});continue;}
   let target=d.task==='salvage'?objects[d.target]:d.task==='repair'||d.task==='build'?g.rooms[d.room]:this.projectilePoint(s.deck.projectiles.find(p=>p.id===d.target),g);if(!target)target=home;
   const progress=d.phase==='outbound'?d.progress:d.phase==='returning'?1-d.progress:1,p=mix(home,target,progress),working=d.phase==='working';
   if(!this.renderer.reduced){p.y-=Math.sin(progress*Math.PI)*(17+d.id*7);if(working){p.x+=Math.cos(t*1.2+d.id)*26;p.y+=20+Math.sin(t*1.2+d.id)*12;}}
   const angle=working?Math.sin(t+d.id)*.12:Math.atan2(target.y-home.y,target.x-home.x)+(d.phase==='returning'?Math.PI:0);
   c.save();c.strokeStyle=d.task==='intercept'?'#ffcf91':'#9bf1df';c.globalAlpha=.15;c.setLineDash([3,9]);c.beginPath();c.moveTo(home.x,home.y);c.quadraticCurveTo((home.x+target.x)/2,(home.y+target.y)/2-35,target.x,target.y);c.stroke();c.restore();
   const key=d.task==='salvage'&&d.target===0?'probe:survey':'drone:'+d.task,size=g.portrait?35:g.short?30:44;
   if(working)workBeam(c,p,target,t,d.task);machine(c,key,p,size,angle,t,{working,health:d.health});
   if(d.phase==='returning'&&(d.cargo.survey||d.cargo.relic||d.cargo.alloy)){c.save();c.strokeStyle='#bce8d477';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-9,p.y+16);c.stroke();c.fillStyle=d.cargo.relic?'#ffe294':'#8ce6db';c.fillRect(p.x-13,p.y+13,9,7);c.strokeStyle='#fff2b2';c.strokeRect(p.x-13,p.y+13,9,7);c.restore();}
  }
 }
 paintBuild(c,s,g,t){for(const m of this.renderer.cutaway?[]:s.deck.installed){const p=g.rooms[m.room],index=s.deck.installed.filter(v=>v.room===m.room).indexOf(m);if(index>2)continue;c.save();c.globalAlpha=.8;paintArt(c,'tech:'+m.id,p.x-20+index*15,p.y-36,30,30);c.restore();}const b=s.deck.build;if(!b)return;const p=g.rooms[b.room],size=Math.max(48,95*g.scale);c.save();c.strokeStyle='#9fecd9';c.fillStyle='#7cd9d314';c.setLineDash([5,4]);c.lineWidth=1.5;c.strokeRect(p.x-size/2,p.y-size/2,size,size);c.fillRect(p.x-size/2,p.y-size/2,size,size);c.setLineDash([]);c.globalAlpha=.2+b.progress*.7;paintArt(c,'tech:'+b.id,p.x-size/2,p.y-size/2,size);c.globalAlpha=1;c.strokeStyle='#f9df9c';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,size*.62,-Math.PI/2,-Math.PI/2+TAU*b.progress);c.stroke();if(!this.renderer.reduced&&s.deck.drones.some(d=>d.task==='build'&&d.phase==='working')){for(let i=0;i<8;i++){const a=t*3+i*.7;c.fillStyle='#ffeab4';c.fillRect(p.x+Math.cos(a)*size*.4,p.y+Math.sin(a)*size*.4,2,2);}}c.restore();}
 paintRoutes(c,s,g,targets,t){const list=nearby(s).slice(0,6),{w,h,short,portrait}=g;for(const [i,n]of list.entries()){const p=short?{x:w*(.57+(i%3)*.15),y:h*(.29+Math.floor(i/3)*.32)}:portrait?{x:w*(.60+(i%2)*.26),y:h*(.30+Math.floor(i/2)*.18)}:{x:w*(.68+(i%2)*.21),y:h*(.24+Math.floor(i/2)*.23)};const env=environmentFor(s,n),size=portrait?62:short?56:110;c.save();c.globalAlpha=.9;paintScene(c,'cosmos:'+env.art,p.x,p.y,size);c.strokeStyle=env.color+'60';c.lineWidth=1;c.beginPath();c.arc(p.x,p.y,size*.47,0,TAU);c.stroke();c.restore();targets.push({key:'route:'+n.id,kind:'route',id:n.id,x:p.x,y:p.y,className:'route-order',color:env.color,label:'Travel to '+n.name+'. '+env.name+'. '+jumpCost(s,n.id)+' fuel. '+env.counter,title:env.counter,html:`<b>↗</b><small>${escape(n.name.split(' ')[0])} · ${jumpCost(s,n.id)}ϟ</small><em>${env.name}</em>`});}}
 paintSite(c,s,g,points,targets,t){const site=s.deck.site;for(const o of site.objects){if(guided(s)&&(s.tutorial.step!==1||o.id!==0))continue;const p=points[o.id];if(['recovered','lost'].includes(o.state))continue;const key=o.kind==='core'?destinationArt(s.nodes[site.node]):o.kind==='relic'?'node:vault':'cosmos:asteroids',size=g.short?46:g.portrait?57:94;c.save();c.globalAlpha=o.state==='available'?.95:.55;paintScene(c,key,p.x,p.y,size);c.strokeStyle=o.kind==='relic'?'#ffdc8d77':'#b8deed66';c.setLineDash([4,7]);c.beginPath();c.arc(p.x,p.y,size*.49,t*.08,t*.08+TAU);c.stroke();c.setLineDash([]);if(o.progress>0){c.strokeStyle='#9ff3de';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,size*.54,-Math.PI/2,-Math.PI/2+TAU*o.progress);c.stroke();}c.restore();const name=o.kind==='core'?'Survey core':o.kind==='relic'?'Rare cache':'Supply wreck';targets.push({key:'salvage:'+o.id,kind:'salvage',id:o.id,x:p.x,y:p.y,className:'salvage-order '+(o.state==='available'?'ready':'working'),color:o.kind==='relic'?'#ffdc8d':'#9cebd8',label:name+'. '+(o.state==='available'?'Send a drone':o.state==='returning'?'Cargo returning':Math.round(o.progress*100)+' percent recovered'),disabled:o.state!=='available',html:`<b>${o.state==='available'?'◇':o.state==='returning'?'↙':Math.round(o.progress*100)+'%'}</b><small>${name}</small>`});}
  const away=s.deck.drones.some(d=>d.task==='salvage');if(away||site.heat>10){const x=g.short?g.w*.48:g.w*(g.portrait?.78:.87),y=g.short?g.h*.14:g.h*(g.portrait?.21:.14);c.save();c.fillStyle=site.heat>=30?'#ffb481':'#b1c9d5';c.font=(g.portrait?9:11)+'px system-ui';c.textAlign='center';c.fillText(site.alerted?'PATROL CONTACT':site.heat>=30?'PATROL CLOSING':'SALVAGE SIGNAL',x,y);c.fillStyle='#172a3a';c.fillRect(x-43,y+6,86,4);c.fillStyle=site.heat>=30?'#ffb481':'#8ad6cb';c.fillRect(x-43,y+6,86*Math.min(1,site.heat/50),4);c.restore();}
 }
 projectilePoint(p,g){if(!p)return null;const from=g.object,to=g.rooms[p.room]||g.player,q=1-p.remaining/p.total;return mix(from,to,q);}
 paintProjectiles(c,s,g,targets,t){for(const p of s.deck.projectiles){const covered=interceptAssigned(s,p.id),point=this.projectilePoint(p,g),from=g.object,to=g.rooms[p.room];c.save();c.globalAlpha=.28;c.strokeStyle=p.kind==='beam'?'#b9a5ff':'#ffbd82';c.setLineDash([4,7]);c.beginPath();c.moveTo(from.x,from.y);c.lineTo(to.x,to.y);c.stroke();c.setLineDash([]);c.globalAlpha=1;c.shadowColor='#ffb87b';c.shadowBlur=12;c.fillStyle=p.kind==='pod'?'#a9e89e':'#ffe3ab';c.translate(point.x,point.y);c.rotate(Math.atan2(to.y-from.y,to.x-from.x));if(p.kind==='beam'){c.fillRect(-16,-2,32,4);c.fillStyle='#fff';c.fillRect(-11,-.8,22,1.6);}else paintSprite(c,p.kind==='pod'?'ordnance:pod':'ordnance:missile',0,0,p.kind==='pod'?40:38);c.restore();targets.push({key:'projectile:'+p.id,kind:'projectile',id:p.id,x:clamp(point.x,28,g.w-28),y:clamp(point.y,28,g.h-28),className:'incoming-order'+(covered?' intercepted':''),disabled:covered,color:covered?'#9ff3d9':'#ffc383',label:covered?'Interceptor assigned to '+p.kind:'Intercept incoming '+p.kind+'. '+Math.ceil(p.remaining)+' seconds to impact. Or press X to cover incoming threats.',html:`<b>${covered?'✓':'⌖'}</b><small>${covered?'COVERED':p.remaining.toFixed(1)+'s'}</small>`});}}
 paintCombat(c,s,g,targets,t){const e=s.encounter,p=g.object,short=g.short,portrait=g.portrait;let y=clamp(p.y+(short?42:portrait?55:130),50,g.h-(short?115:portrait?200:160));if(short&&!guided(s)&&e.phase==='combat')y=Math.min(y,Math.max(50,g.h-(this.bridgeHeight||0)-36));
  if(e.phase==='decision'){
   const loot=encounterLoot(s,e.kind);if(!guided(s)){c.save();c.font=(portrait?9:10)+'px system-ui';c.textAlign='center';c.fillStyle='#ffe0a1';c.fillText('VICTORY · +'+loot.xp+' XP'+(loot.blueprint?' · BLUEPRINT':loot.relic?' · RELIC':' · DATA CACHE'),clamp(p.x,105,g.w-105),y+(short?29:40));c.restore();}
   for(const [i,[value,label]]of [['fight','Engage'],['flee','Escape'],...(s.tech.includes('diplomacy')?[['parley','Talk']]:[])].entries())targets.push({key:'contact:'+value,action:'encounter',value,x:clamp(p.x-(s.tech.includes('diplomacy')?76:38),42,g.w-(s.tech.includes('diplomacy')?194:118))+i*76,y,className:'choice-order',w:70,label:label+' with '+ENEMIES[e.kind].name+(value==='fight'?'. Victory awards '+loot.xp+' crew experience and '+(loot.blueprint?TECH[loot.blueprint].name+' blueprint':'salvage supplies'):''),html:`<b>${label}</b><small>${guided(s)?'YOUR CALL':Math.ceil(s.deck.contact)+'s'}</small>`});return;}
  for(const [i,part]of ['weapons','shields','engines'].entries()){const x=clamp(p.x+(i-1)*(portrait?43:short?50:76),25,g.w-25);targets.push({key:'enemy:'+part,action:'target',value:part,x,y,className:'enemy-order '+(s.target===part?'selected':''),color:ENEMIES[e.kind].color,label:'Suppress enemy '+part,html:`<b>${part==='weapons'?'⌖':part==='shields'?'◈':'ϟ'}</b><small>${part==='weapons'?'GUNS':part==='shields'?'SHIELD':'DRIVE'}</small>`});}
 }
 paintEvent(c,s,g,targets,t){const crisis=s.director.crisis,spec={...EVENTS[crisis.kind],...incidentPresentation(s)},options=crisisOptions(s),progress=1-crisis.remaining/crisis.total;
  const center={x:g.short?g.w*.47:g.w*(g.portrait?.66:.82),y:g.short?g.h*.25:g.h*(g.portrait?.24:.25)},r=g.short?33:g.portrait?42:80;
  c.save();c.globalAlpha=.9;if(crisis.kind==='volley')paintScene(c,'enemy:'+s.encounter.kind,center.x,center.y,r*1.5);else paintScene(c,spec.art,center.x,center.y,r*2.3);c.strokeStyle=crisis.remaining<=3?'#ff8d79':'#ffd091';c.lineWidth=3;c.beginPath();c.arc(center.x,center.y,r,-Math.PI/2,-Math.PI/2+TAU*(1-progress));c.stroke();
  if(['flare','rift','storm','debris'].includes(crisis.kind)){c.globalAlpha=.22;c.strokeStyle=crisis.kind==='flare'?'#ffbd7f':'#a9dfff';for(let i=0;i<3;i++){c.beginPath();c.ellipse(g.w*(1-progress*.5)+i*22,g.h*.35,g.w*.12,g.h*.5,-.3,0,TAU);c.stroke();}}
  c.restore();const start=clamp(center.x-(options.length-1)*37,38,g.w-options.length*74+36),y=center.y+r+32;
  for(const [i,o]of options.entries())targets.push({key:'response:'+o.id,action:'respond',value:o.id,x:start+i*74,y,className:'choice-order',w:70,color:'#ffd091',label:(SPECIALS[s.encounter?.kind]?.[0]&&crisis.kind==='volley'?SPECIALS[s.encounter.kind][0]:spec.name)+': '+o.label+'. '+(o.reason||o.detail),title:o.reason||o.detail,disabled:!!o.reason,html:`<b>${actionNames[o.id]||o.label}</b><small>${o.reason?'⚠ '+o.reason.split(' ').slice(0,2).join(' '):(o.detail.match(/\d+ (fuel|alloy|data)/)?.[0]||'READY')}</small>`});
 }
 renderTray(s){const selected=this.selection,h=s.deck.hazards.find(h=>h.id===this.focusHazard);let html='',hint='';
  if(this.mode==='crew'){html=s.crew.map(m=>`<button data-order-token="crew:${m.id}" aria-pressed="${selected?.type==='crew'&&selected.id===m.id}" aria-label="Select ${CREW[m.id][0]} to assign a room"><b style="color:${CREW[m.id][3]}">♟</b><span>${escape(CREW[m.id][0].split(' ')[1])}</span><small>${s.deck.orders.some(o=>o.crew===m.id)?'REPAIRING':SYSTEMS[m.room].short}</small></button>`).join('');html+='<button data-order-action="roster"><b>☷</b><span>Roster</span></button>';hint=selected?'Tap a room to give the order':'Select or drag a crew member';}
  else if(this.mode==='drones'){html=s.deck.drones.map(d=>d.health<=0?`<button data-order-action="rebuild:${d.id}" ${s.alloy<10?'disabled':''}><b>✚</b><span>Rebuild ${d.id+1}</span><small>10 alloy</small></button>`:`<button data-order-token="drone:${d.id}" ${d.task!=='idle'?'disabled':''} aria-pressed="${selected?.type==='drone'&&selected.id===d.id}" aria-label="Select drone ${d.id+1}">${art('drone:'+(d.task==='idle'?'repair':d.task),'drone-portrait')}<span>${d.id+1} · ${Math.ceil(d.health)}%</span><small>${d.task==='idle'?'READY':d.phase==='returning'?'RETURNING':d.task.toUpperCase()}</small></button>`).join('')+'<button data-order-action="recall"><b>↙</b><span>Recall all</span></button>';hint=selected?'Tap cargo, an incoming missile, or a damaged room':'Four drones. Repairs, salvage and defense share them.';}
  else if(this.mode==='power'){hint=selected?.type==='power'?'Tap another system to move one power cell':'Tap a power source, then its destination';html='<button data-order-action="close"><b>✓</b><span>Power set</span></button>';}
  else if(this.mode==='build'){
   const projects=[...s.deck.blueprints.filter(id=>id!==s.deck.build?.id).map(id=>({id,ready:true})),...nextTech(s).filter(t=>t.id!==s.research?.id&&!s.deck.blueprints.includes(t.id)).slice(0,3).map(t=>({id:t.id,ready:false}))].slice(0,3);
   html=projects.map(({id,ready})=>`<button class="blueprint-token" data-order-token="${ready?'blueprint':'project'}:${id}" aria-pressed="${selected?.id===id}" ${!ready&&researchStatus(s,id)?'disabled':''} aria-label="${ready?'Place blueprint':'Research'} ${TECH[id].name}">${art('tech:'+id)}<span>${TECH[id].name}</span><small>${ready?'PLACE · '+buildCost(id)+' alloy':TECH[id].cost+' data'}</small></button>`).join('');
   if(s.research)html+=`<div class="build-progress"><strong>${TECH[s.research.id].name}</strong><span>Research ${Math.floor(s.research.progress/TECH[s.research.id].time*100)}%</span></div>`;
   if(s.deck.build)html+=`<div class="build-progress"><strong>${TECH[s.deck.build.id].name}</strong><span>Building ${Math.floor(s.deck.build.progress*100)}%</span></div>`;
   html+='<button data-order-action="full-tree"><b>⌘</b><span>Full tree</span></button>';hint=selected?.type==='blueprint'?'Place it on the glowing '+SYSTEMS[defaultBay(selected.id)].name+' hardpoint':'Research a blueprint, then build it on the hull';
  }else if(h){html=`<strong class="incident-label">${labels[h.kind]} · ${SYSTEMS[h.room].name}</strong><button data-order-action="repair-drone"><b>◇</b><span>Send drone</span></button><button data-order-action="seal"><b>▣</b><span>${s.deck.sealed[h.room]?'Open room':'Seal room'}</span></button><button data-order-action="close" aria-label="Close incident tools">×</button>`;}
  else if(s.deck.drones.some(d=>d.task==='salvage'))html=`<span class="fleet-label">◇ ${freeDrones(s).length}/4 ready ${s.deck.site?.heat>=30?'· Patrol closing':''}</span><button data-order-action="recall"><b>↙</b><span>Recall drones</span></button>`;
  this.setTray(html);this.hint.hidden=!hint;if(hint&&this.hint.textContent!==hint)this.hint.textContent=hint;
 }
}
