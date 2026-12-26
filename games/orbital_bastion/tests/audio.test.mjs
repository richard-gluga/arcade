import test from 'node:test';
import assert from 'node:assert/strict';
import {THEMES,sceneFor,scoreStep} from '../audio-score.js';
import {WEAPON_CUES,effectNotes} from '../audio-effects.js';
import {Battle,newRun,WEAPONS} from '../core.js';
test('eight original sector scores vary harmonies, rhythm and four longer arrangements without combat randomness',()=>{
 assert.equal(THEMES.length,8);const scores=new Set();
 for(let sector=0;sector<8;sector++){
  const scene=sceneFor({wave:sector*5+1,mode:'combat'});assert.equal(scene.sector,sector);const sections=new Set(),frames=[];
  for(let step=0;step<512;step++){const frame=scoreStep(scene,step);sections.add(frame.section);assert(frame.seconds>.1&&frame.seconds<.25);assert(frame.notes.length<=14);for(const n of frame.notes){assert(n.length>0&&n.length<=4);assert(n.gain>0&&n.gain<=.7);assert(n.noise||n.freq>=20&&n.freq<10000);}frames.push(frame);}
  scores.add(JSON.stringify(frames));assert.equal(sections.size,4);assert.notDeepEqual(scoreStep(scene,0),scoreStep(scene,128));
 }
 assert.equal(scores.size,8);assert.equal(sceneFor({wave:41,mode:'combat'}).sector,0);
});
test('quiet story and dock arrangements differ from combat, with bounded boss and danger layers',()=>{
 const frame=mode=>scoreStep(sceneFor({mode,wave:27}),0);assert.notDeepEqual(frame('story'),frame('dock'));assert.notDeepEqual(frame('dock'),frame('combat'));
 const normal=frame('combat'),boss=scoreStep(sceneFor({mode:'combat',wave:27,boss:true,danger:true}),0);assert(boss.notes.length>normal.notes.length);assert(boss.seconds<normal.seconds);assert.equal(sceneFor({mode:'story',boss:true}).boss,false);
});
test('all twenty-one weapons have distinct layered cues and bounded variation; unknown effects stay silent',()=>{
 assert.deepEqual(Object.keys(WEAPON_CUES).sort(),Object.keys(WEAPONS).sort());const signatures=new Set();
 for(const type of Object.keys(WEAPONS)){const name='weapon_'+type,a=effectNotes(name),b=effectNotes(name,1);assert(a.length>=2&&a.length<=4);assert.notDeepEqual(a,b);assert.deepEqual(a,effectNotes(name,4));signatures.add(JSON.stringify(a));}
 assert.equal(signatures.size,21);for(const name of ['unknown','__proto__','weapon___proto__','constructor'])assert.deepEqual(effectNotes(name),[]);
});
test('combat emits actual weapon identity and world position for stereo effects',()=>{
 for(const type of Object.keys(WEAPONS).filter(t=>WEAPONS[t].damage>0)){
  const r=newRun(9);for(const m of r.modules)if(m.type==='pulse'){m.type=null;m.level=0;}Object.assign(r.modules[3],{type,level:1});const b=new Battle(r);b.plan=[{time:99999,type:'drone',x:40}];const e=b.spawn('armor',360,420);e.hp=e.maxHp=1e6;e.speed=0;for(let i=0;i<80;i++)b.update(.05);
  assert(b.events.some(e=>e.name==='weapon_'+type&&Number.isFinite(e.x)),type+' has its own firing sound');
 }
});
