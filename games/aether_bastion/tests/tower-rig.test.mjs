import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../vendor/three.module.min.js';
import {BastionGame} from '../core.js';
import {TOWERS,MAPS} from '../catalog.js';
import {turnTower,aimAtShot,muzzlePoint} from '../tower-rig.js';
const entry=()=>{const group=new THREE.Group(),head=new THREE.Group(),muzzle=new THREE.Object3D();group.add(head);head.add(muzzle);muzzle.position.set(.1,.4,.7);return{group,head,muzzle,aimYaw:0,aimHold:0};};
test('attack heads continuously follow the leading in-range enemy without changing combat or saves',()=>{
 for(const type of Object.keys(TOWERS).filter(x=>x!=='relay')){
  const game=new BastionGame();game.newRun('verdant');const tower={type,pad:3,level:1},[x,z]=MAPS.verdant.pads[3];game.run.towers=[tower];game.enemies=[{x:x-1,z,travel:4},{x:x+1,z,travel:9},{x:x+20,z,travel:99}];
  const before=JSON.stringify({save:game.snapshot(),enemies:game.enemies}),rig=entry();
  turnTower(rig,tower,game,.05);assert(rig.head.rotation.y>0&&rig.head.rotation.y<Math.PI/2,'smooth slew toward the leading enemy');
  for(let i=0;i<30;i++)turnTower(rig,tower,game,.05);assert(Math.abs(rig.head.rotation.y-Math.PI/2)<1e-8);
  game.enemies[1].z=z+1;const changed=JSON.stringify({save:game.snapshot(),enemies:game.enemies});turnTower(rig,tower,game,.05);assert(rig.head.rotation.y<Math.PI/2,'tracks movement between firing events');assert.equal(JSON.stringify({save:game.snapshot(),enemies:game.enemies}),changed);game.enemies[1].z=z;assert.equal(JSON.stringify({save:game.snapshot(),enemies:game.enemies}),before);
 }
});
test('pause freezes slew and shot hold; turning takes the short arc across the angle seam',()=>{
 const game=new BastionGame();game.newRun('verdant');const rig=entry(),tower={type:'sentry',pad:3,level:1};rig.head.rotation.y=Math.PI-.05;rig.aimYaw=-Math.PI+.05;rig.aimHold=.2;
 const before=[rig.head.rotation.y,rig.aimHold];turnTower(rig,tower,game,0);assert.deepEqual([rig.head.rotation.y,rig.aimHold],before);turnTower(rig,tower,game,.01);assert(Math.abs(rig.head.rotation.y-before[0])<=.061);assert(rig.head.rotation.y>before[0]);
});
test('shot muzzle is transformed by the real rig, including yaw, recoil, height and level scale',()=>{
 const rig=entry();rig.group.position.set(3,0,-2);rig.head.position.y=.8;rig.head.scale.setScalar(1.18);
 aimAtShot(rig,{from:{x:3,z:-2},to:{x:7,z:-2}});assert.equal(rig.head.rotation.y,Math.PI/2);const p=muzzlePoint(rig);assert(Math.abs(p.x-(3+.7*1.18))<1e-9);assert(Math.abs(p.y-(.8+.4*1.18))<1e-9);assert(Math.abs(p.z-(-2-.1*1.18))<1e-9);
});
test('reduced motion retains meaningful facing while disabling decorative support rotation',()=>{
 const game=new BastionGame();game.newRun('verdant');const tower={type:'sentry',pad:3,level:1},rig=entry();rig.aimYaw=2;rig.aimHold=.5;turnTower(rig,tower,game,.01,true);assert.equal(rig.head.rotation.y,2);turnTower(rig,{...tower,type:'relay'},game,.1,true);assert.equal(rig.head.rotation.y,2);
});
