import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from '../vendor/three.module.min.js';
import {ATTACKS,AttackDirector} from '../attacks.js';
import {ChessRenderer} from '../renderer.js';
import {disposePiece} from '../pieces.js';
const piece=(type,square,color='w')=>({type,square,color});
function stage(type,theme='woodland'){
 const r=Object.create(ChessRenderer.prototype);Object.assign(r,{scene:new Scene(),canvas:{style:{}},pieces:new Map(),effects:[],animation:null,time:0,reduced:false,theme,onBattle:()=>{},paused:false});
 r.setPosition([piece(type,'d4'),piece('p','e5','b')]);return r;
}
function clean(r){r.setPosition([]);}
test('every role gets three cycling ordinary attacks and one spaced, rare super',()=>{
 assert.equal(Object.values(ATTACKS).flat().length,24);assert.equal(new Set(Object.values(ATTACKS).flat().map(a=>a.id)).size,24);
 for(const type of 'pnbrqk'){
  assert.equal(ATTACKS[type].filter(a=>!a.super).length,3);assert.equal(ATTACKS[type].filter(a=>a.super).length,1);
  const regular=new AttackDirector(()=>.5),first=Array.from({length:9},()=>regular.next(type));
  for(let i=0;i<9;i+=3)assert.equal(new Set(first.slice(i,i+3).map(a=>a.id)).size,3);
  for(let i=1;i<first.length;i++)assert.notEqual(first[i].id,first[i-1].id);
 }
 let seed=8;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647;},director=new AttackDirector(random);let supers=0,last=-100;
 for(let i=0;i<20000;i++){const a=director.next('p');if(a.super){assert(i-last>=4);last=i;supers++;}}
 assert(supers>1000&&supers<1700,'supers remain infrequent over a deterministic long run');
});
test('all 24 attacks in all four worlds stay finite, settle identically and release their transient spell geometry',async()=>{
 for(const theme of ['woodland','frost','ember','clockwork'])for(const [type,attacks]of Object.entries(ATTACKS))for(const attack of attacks){
  const r=stage(type,theme),events=[];r.onBattle=(a,phase,index)=>events.push([a.id,phase,index]);
  const pending=r.animateMove({from:'d4',to:'e5',piece:type,captured:'p',flags:'c'},[piece(type,'e5')],{attack});
  const duration=r.animation.duration;let fx,disposed=0,geometries=0,instances=0,disposedInstances=0;
  for(let frame=0;frame<30;frame++){
   r.updateAnimation(duration/30);
   if(r.animation?.fx&&!fx){fx=r.animation.fx;geometries=fx.nodes.length;assert(geometries<=30,'effects use a bounded number of meshes');for(const m of fx.nodes){m.geometry.addEventListener('dispose',()=>disposed++);if(m.isInstancedMesh){instances++;m.addEventListener('dispose',()=>disposedInstances++);}}}
   r.scene.updateMatrixWorld(true);r.scene.traverse(o=>{assert(o.matrixWorld.elements.every(Number.isFinite),attack.id+' transforms');if(o.geometry?.attributes.position)assert(o.geometry.attributes.position.array.every(Number.isFinite),attack.id+' geometry');});
   for(const p of r.pieces.values()){p.skeleton.update();assert(p.skeleton.boneMatrices.every(Number.isFinite));}
  }
  r.updateAnimation(duration);assert.equal(await pending,true);assert.equal(r.pieces.size,1);assert.equal(r.pieces.get('e5').type,type);
  assert.equal(events.filter(e=>e[1]==='windup').length,1);assert.equal(events.filter(e=>e[1]==='impact').length,attack.hits.length);assert(fx);assert.equal(fx.group.parent,null);assert.equal(disposed,geometries);assert.equal(disposedInstances,instances);clean(r);
 }
});
test('pause freezes battle timing; replacement cancels effects and cannot emit a stale impact',async()=>{
 const r=stage('k'),events=[];r.onBattle=(...e)=>events.push(e);
 const pending=r.animateMove({from:'d4',to:'e5',piece:'k',captured:'p',flags:'c'},[piece('k','e5')],{attack:ATTACKS.k[3]});
 r.updateAnimation(r.animation.duration*.45);const age=r.animation.age,fx=r.animation.fx;
 r.setPaused(true);r.updateAnimation(8);assert.equal(r.animation.age,age);assert.equal(events.length,1);
 r.setPosition([piece('p','a2')]);assert.equal(await pending,false);assert.equal(fx.group.parent,null);r.updateAnimation(10);assert.equal(events.length,1);assert.equal(r.pieces.get('a2').type,'p');clean(r);
});
test('fast and reduced captures suppress spell effects and supers while retaining exact settlement',async()=>{
 for(const reduced of [true,false]){
  const r=stage('q');r.reduced=reduced;const hits=[];r.onBattle=(...e)=>hits.push(e);
  const pending=r.animateMove({from:'d4',to:'e5',piece:'q',captured:'p',flags:'c'},[piece('q','e5')],{attack:ATTACKS.q[3],fast:!reduced});
  assert.equal(r.animation.duration,.2);r.updateAnimation(.12);assert.equal(r.animation.fx,undefined);assert.equal(r.effects.length,0);assert.equal(hits.length,1);assert.equal(hits[0][1],'impact');r.updateAnimation(.1);assert(await pending);clean(r);
 }
});

test('enabling reduced motion during a paused super removes its effects immediately and shortens the remaining move',async()=>{
 const r=stage('q'),pending=r.animateMove({from:'d4',to:'e5',piece:'q',captured:'p',flags:'c'},[piece('q','e5')],{attack:ATTACKS.q[3]});
 r.updateAnimation(r.animation.duration*.6);const fx=r.animation.fx;assert(r.effects.length>0);r.setPaused(true);r.setReduced(true);
 assert.equal(fx.group.parent,null);assert.equal(r.effects.length,0);assert.equal(r.animation.duration,.2);assert.equal(r.cameraKick,0);
 r.setPaused(false);r.updateAnimation(.2);assert(await pending);assert.equal(r.pieces.get('e5').type,'q');clean(r);
});
