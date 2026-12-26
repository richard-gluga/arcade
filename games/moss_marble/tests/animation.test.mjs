import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Box3,Vector3} from '../vendor/three.module.min.js';
import {ChessRenderer} from '../renderer.js';
import {createPiece,animatePiece,disposePiece} from '../pieces.js';
import {ATTACKS} from '../attacks.js';
import {squarePosition} from '../catalog.js';
function stage(board){
 const r=Object.create(ChessRenderer.prototype);
 Object.assign(r,{scene:new Scene(),canvas:{style:{}},pieces:new Map(),effects:[],animation:null,time:0,reduced:false,onBattle:()=>{}});
 r.nextAttack=type=>ATTACKS[type][0];r.setPosition(board);return r;
}
const piece=(type,square,color='w')=>({type,square,color});
function cleanup(r){r.cancelAnimation();for(const p of r.pieces.values())disposePiece(p);for(const e of r.effects){e.mesh.geometry.dispose();e.mesh.material.dispose();}}
test('all twelve character rigs fit their squares and have finite animated skinning',()=>{
 for(const color of ['w','b'])for(const type of ['p','n','b','r','q','k']){
  const p=createPiece(type,color);p.root.updateMatrixWorld(true);p.skeleton.update();
  const size=new Box3().setFromObject(p.root).getSize(new Vector3());
  assert(size.x<=1.15&&size.z<=1.15&&size.y>.8&&size.y<1.8,`${color} ${type} footprint`);
  const before=p.skeleton.boneMatrices.slice();animatePiece(p,.35,{moving:1,attack:.7});p.root.updateMatrixWorld(true);p.skeleton.update();
  assert(p.skeleton.boneMatrices.every(Number.isFinite));assert.notDeepEqual(p.skeleton.boneMatrices,before,`${type} animates its rig`);disposePiece(p);
 }
});
test('knights leap above the board; scouts march and sages float',async()=>{
 const heights={};
 for(const type of ['p','n','b','q','r','k']){
  const r=stage([piece(type,'b1')]),pending=r.animateMove({from:'b1',to:'c3',piece:type,flags:'n'},[piece(type,'c3')]);
  r.updateAnimation(r.animation.duration*.5);heights[type]=r.animation.attacker.root.position.y;
  r.updateAnimation(r.animation.duration);assert.equal(await pending,true);assert(r.pieces.has('c3'));assert(!r.pieces.has('b1'));cleanup(r);
 }
 assert(heights.n>1);assert(heights.b>.3&&heights.q>.3);assert.equal(heights.p,.18);assert.equal(heights.r,.18);
});
test('long captures approach the defender before the attack and settle on the correct square',async()=>{
 for(const type of ['p','n','b','q','r','k']){
  const r=stage([piece(type,'a1'),piece('p','a8','b')]);let impacts=0;r.onBattle=(attack,phase)=>{if(phase==='impact')impacts++;};
  const pending=r.animateMove({from:'a1',to:'a8',piece:type,captured:'p',flags:'c'},[piece(type,'a8')]);
  const duration=r.animation.duration;r.updateAnimation(duration*.35);
  const position=r.animation.attacker.root.position,target=squarePosition('a8'),gap=Math.hypot(position.x-target.x,position.z-target.z);
  assert(Math.abs(gap-(['b','q'].includes(type)?1.05:.65))<.001,`${type} reaches attack range`);
  r.updateAnimation(duration*.25);assert.equal(impacts,ATTACKS[type][0].hits.filter(t=>t<=.60).length);r.updateAnimation(duration);assert.equal(await pending,true);
  assert.equal(impacts,ATTACKS[type][0].hits.length);assert.equal(r.pieces.size,1);assert.equal(r.pieces.get('a8').color,'w');cleanup(r);
 }
});
test('en passant effects use the captured square while the scout finishes on its legal destination',async()=>{
 const r=stage([piece('p','e5'),piece('p','d5','b')]),target=squarePosition('d5');let impact;
 r.particles=(x,y,z)=>{impact={x,z};};r.pulse=()=>{};
 const pending=r.animateMove({from:'e5',to:'d6',piece:'p',captured:'p',flags:'e'},[piece('p','d6')]);
 r.updateAnimation(r.animation.duration*.6);assert.deepEqual(impact,target);r.updateAnimation(r.animation.duration);assert(await pending);assert(r.pieces.has('d6'));assert(!r.pieces.has('d5'));cleanup(r);
});
test('castling moves both rigs and promotion replaces the pawn with the selected hero',async()=>{
 const r=stage([piece('k','e1'),piece('r','h1')]);
 let pending=r.animateMove({from:'e1',to:'g1',piece:'k',flags:'k'},[piece('k','g1'),piece('r','f1')]);
 r.updateAnimation(r.animation.duration*.5);assert(r.pieces.get('h1').root.position.x<squarePosition('h1').x);
 r.updateAnimation(r.animation.duration);assert(await pending);assert.equal(r.pieces.get('f1').type,'r');
 r.setPosition([piece('p','a7')]);pending=r.animateMove({from:'a7',to:'a8',piece:'p',promotion:'n',flags:'np'},[piece('n','a8')]);r.updateAnimation(r.animation.duration);assert(await pending);assert.equal(r.pieces.get('a8').type,'n');cleanup(r);
});
test('replacing a match removes pending spells and particles without settling its abandoned animation',async()=>{
 const r=stage([piece('b','c1'),piece('p','h6','b')]);
 const pending=r.animateMove({from:'c1',to:'h6',piece:'b',captured:'p',flags:'c'},[piece('b','h6')]);
 r.updateAnimation(r.animation.duration*.6);const spell=r.animation.fx?.group;assert(spell&&r.effects.length);
 r.setPosition([piece('k','e1')]);assert.equal(await pending,false);assert.equal(spell.parent,null);assert.equal(r.effects.length,0);assert.equal(r.canvas.style.visibility,'hidden');assert.equal(r.pieces.size,1);cleanup(r);
});
