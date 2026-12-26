import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Box3,Vector3} from '../vendor/three.module.min.js';
import {createPiece,animatePiece,disposePiece} from '../pieces.js';
import {THEME_IDS,themeFor} from '../themes.js';
import {readSettings} from '../settings.js';

test('old preferences migrate without changing sound or motion; malformed theme values stay bounded',()=>{
 assert.deepEqual(readSettings('{"sound":false,"reduced":true,"battles":false}'),{sound:false,reduced:true,battles:false,symbols:true,theme:'woodland',music:true,effects:true,volume:.55});
 for(const value of [null,{},'__proto__','toString','unregistered'])assert.equal(themeFor(value).id,'woodland');
 for(const raw of ['null','[]','{','{"sound":"false","theme":{"toString":{}}}'])assert.equal(readSettings(raw).theme,'woodland');
 assert.equal(readSettings('{"theme":"frost","symbols":false}').symbols,false);
 assert.equal(THEME_IDS.length,4);
});
test('all 48 character rigs fit a square and animate finite bones; roles retain distinct proportions',()=>{
 for(const theme of THEME_IDS)for(const color of ['w','b']){
  const sizes={};
  for(const type of 'pnbrqk'){
   const p=createPiece(type,color,theme);p.root.updateMatrixWorld(true);p.skeleton.update();const size=new Box3().setFromObject(p.root).getSize(new Vector3());sizes[type]=size;
   assert(size.x<=1.15&&size.z<=1.15&&size.y>.7&&size.y<1.9,theme+' '+color+' '+type+' stays readable inside its square');
   for(const time of [.1,.35,.75]){animatePiece(p,time,{moving:1,attack:.7,selected:true,hit:.5});p.root.updateMatrixWorld(true);p.skeleton.update();assert(p.skeleton.boneMatrices.every(Number.isFinite));}
   let draws=0;p.root.traverse(o=>{if(o.isMesh)draws++;});assert(draws<=8,'fine details stay batched');disposePiece(p);
  }
  assert(sizes.p.y<.95&&sizes.b.y>sizes.p.y+.4&&sizes.q.y>sizes.p.y+.4&&sizes.k.y>sizes.q.y+.1);
  assert(sizes.r.x>sizes.p.x+.3&&sizes.n.z>.95,'tower and mounted silhouettes remain distinct');
 }
});
test('every role has genuinely different geometry in each world, independently of paint colors',()=>{
 for(const type of 'pnbrqk'){
  const hashes=THEME_IDS.map(theme=>{const p=createPiece(type,'w',theme),hash=createHash('sha256');p.root.traverse(o=>{if(o.isSkinnedMesh)hash.update(Buffer.from(o.geometry.attributes.position.array.buffer));});disposePiece(p);return hash.digest('hex');});
  assert.equal(new Set(hashes).size,4,type+' has four distinct models');
 }
});
