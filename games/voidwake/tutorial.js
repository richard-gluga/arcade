// The guide is part of the campaign archive, not a device preference. Older
// voyages migrate with no guide so restoring a veteran's ship never locks it.
export const guided=s=>!!s?.tutorial&&s.tutorial.step<8;
export const unlocked=(s,feature)=>!guided(s)||s.tutorial.step>=({routes:0,drones:1,crew:2,power:3,build:4,scan:6,combat:7,advanced:8}[feature]??8);
export function tutorialReason(s,action,value){
 if(!guided(s)||action==='tutorial')return '';
 const step=s.tutorial.step;
 if(action==='course'&&step===0&&value===3)return '';
 if(action==='site'||action==='recall'||action==='rebuild')return '';
 if(action==='investigate'&&step===1)return '';
 if(action==='drone'&&((step===1&&value?.task==='salvage'&&value.target===0)||(step===2&&value?.task==='repair'&&value.room==='workshop')||(step===7&&value?.task==='intercept')))return '';
 if(action==='dispatch'&&step===2&&value?.room==='workshop')return '';
 if(action==='redirect'&&step===3&&value?.[0]==='weapons'&&value?.[1]==='lab')return '';
 if(action==='research'&&step===4&&value==='alloy')return '';
 if(action==='construct'&&step===5&&value?.id==='alloy'&&value?.room==='workshop')return '';
 if(action==='ability'&&step===6&&value==='pulse')return '';
 if(step===7&&['encounter','target','intercept'].includes(action))return '';
 return 'Follow the highlighted order, or skip the guide to unlock everything.';
}
export function advanceTutorial(s,emit,api,action,value){
 if(!guided(s))return;
 const step=s.tutorial.step;
 const done=[!s.travel&&s.location===3,!!(s.deck.salvaged[3]&1),!s.deck.hazards.length&&s.systems.workshop.health>=99.9,action==='redirect',s.deck.blueprints.includes('alloy'),s.tech.includes('alloy')&&!s.deck.drones.some(d=>d.task==='build'),s.nodes[3].searched&&s.ops.cooldowns.pulse<=13,!s.encounter][step];
 if(!done)return;
 s.tutorial.step++;
 if(step===1){s.systems.workshop.health=80;api.addHazard(s,'fire','workshop',emit);}
 if(step===6){api.contact(s,'raider',emit);Object.assign(s.encounter,{hp:58,maxHp:58,shield:10,maxShield:10,enemyClock:5});s.systems.weapons.power=2;s.systems.lab.power=2;}
 if(step===7)s.director.clock=30;
 emit('tutorial-step',{step:s.tutorial.step});emit('checkpoint');
}
export function lesson(s){
 const step=s.tutorial?.step;
 if(step===0)return s.travel?{title:'Your crew has the helm',text:'Watch the engines carry you to the wreck. No steering needed.',wait:true}:{title:'Choose your first destination',text:'Tap Travel, then the highlighted wreck. Your crew handles the flight.',action:'routes',label:'Choose a destination',focus:'[data-world="route:3"]'};
 if(step===1)return s.deck.drones.some(d=>d.task==='salvage')?{title:'Your drone is working',text:'It surveys the wreck, collects supplies and returns to the ship.',wait:true}:{title:'Recover the wreck',text:'Tap the survey core to launch a drone. Supplies arrive when it returns.',action:'salvage',label:'Send survey drone',focus:'[data-world="salvage:0"]'};
 if(step===2)return s.deck.orders.length||s.deck.drones.some(d=>d.task==='repair')?{title:'Engineer on the way',text:'Watch the crew contain the fire and repair Engineering.',wait:true}:{title:'A small fire aboard',text:'Tap the glowing room to send an engineer. This exercise cannot spread.',action:'repair',label:'Send engineer',focus:'[data-world^="hazard:"]'};
 if(step===3)return {title:'Give science more power',text:'Select Weapons, then Laboratory to move one power cell.',action:'power',label:'Route power',focus:'[data-world="room:lab"]'};
 if(step===4)return s.research?{title:'Blueprint in progress',text:'The powered laboratory is designing stronger hull plating.',wait:true}:{title:'Design your first upgrade',text:'Open Build and choose Composite hull. Research uses data.',action:'research',label:'Open first blueprint',focus:'[data-order-token="project:alloy"]'};
 if(step===5)return s.deck.build||s.tech.includes('alloy')?{title:'Watch your ship grow',text:'A construction drone is fitting the armor. Hull capacity increases when it finishes.',wait:true}:{title:'Fit the new armor',text:'Select the blueprint, then tap the glowing Engineering hardpoint.',action:'build',label:'Place hull blueprint',focus:'[data-world="room:workshop"]'};
 if(step===6)return s.nodes[3].searched?{title:'Probe sweep in progress',text:'Watch the sensor rings sweep the wreck. Your probe is bringing its findings home.',wait:true}:{title:'Look beneath the surface',text:'Launch a probe to find hidden supplies or a treasure. Scanning costs 8 data.',action:'scan',label:'Launch scan probe',focus:'[data-ability="pulse"]'};
 if(step===7)return s.encounter?.phase==='decision'?{title:'First contact. Your call.',text:'Engage or escape using the buttons beside the raider. Take your time.',focus:'[data-world="contact:fight"]'}:s.encounter?.fleeing?{title:'Bring everyone home',text:'Engines charge the escape jump while the drones return.',wait:true}:{title:'Defend your ship',text:'Batteries fire automatically. Press X or tap Intercept to send drones at incoming threats. No aiming needed.',action:s.deck.projectiles.some(p=>!s.deck.drones.some(d=>d.task==='intercept'&&d.target===p.id&&d.phase!=='returning'&&d.health>0))?'intercept':null,label:'Intercept · X',focus:'#guide-action'};
 return {title:'You have the command',text:s.victories?'Your victory earned crew XP and a recovered blueprint. All tools are now unlocked.':'All tools are unlocked. Explore freely, discover alien science and grow your ship.',action:'finish',label:'Explore freely'};
}
