import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../vendor/three.module.min.js';
import {BattleCamera} from '../camera.js';
import {SpriteArt} from '../sprite-art.js';
import {ATLASES} from '../art-catalog.js';
import {ENEMIES} from '../catalog.js';
function view(){const camera=new THREE.OrthographicCamera(-8.5,8.5,6,-6,.1,100),ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),-.08);const v={camera,pointAt(x,y){ray.setFromCamera(new THREE.Vector2(x/850*2-1,1-y/600*2),camera);const p=ray.ray.intersectPlane(plane,new THREE.Vector3());return p?{x:p.x,z:p.z}:null;}};v.navigation=new BattleCamera(v);v.navigation.apply();return v;}
test('zoom anchors the actual isometric ground point and rejects unsafe bounds',()=>{const v=view(),a={x:510,y:300},before=v.pointAt(a.x,a.y);assert(v.navigation.setZoom(2,a));const after=v.pointAt(a.x,a.y);assert(Math.hypot(after.x-before.x,after.z-before.z)<1e-8);v.navigation.setZoom(100);assert.equal(v.navigation.zoom,2.6);assert.equal(v.navigation.setZoom(NaN),false);v.navigation.setZoom(-100);assert.equal(v.navigation.zoom,1);assert.equal(v.navigation.x,0);assert.equal(v.navigation.z,0);});
test('panning stays within the island and reset restores precise default projection',()=>{const v=view(),before=v.camera.matrixWorld.toArray();assert(!v.navigation.pan({x:400,y:300},{x:440,y:300}));v.navigation.setZoom(2.6);assert(v.navigation.pan({x:400,y:300},{x:470,y:340}));assert.notEqual(v.navigation.x,0);v.navigation.pan({x:0,y:0},{x:100000,y:-100000});assert(Math.abs(v.navigation.x)<=6*(1-1/2.6));assert(Math.abs(v.navigation.z)<=4*(1-1/2.6));v.navigation.reset();assert.deepEqual(v.camera.matrixWorld.toArray(),before);assert(!v.navigation.reset());});
function sprites(){const art=Object.create(SpriteArt.prototype);art.sources=Object.fromEntries(Object.keys(ATLASES).map(id=>[id,new THREE.Texture()]));art.textures=new Map();return art;}
test('six sprite characters preserve simulation state and suppress decorative motion when requested',()=>{
 const art=sprites();for(const type of Object.keys(ENEMIES)){
  const sprite=art.enemy(type),enemy={id:1,type,travel:3,x:2,z:-1,angle:.6,slow:0,poison:0,burn:0},before=structuredClone(enemy);
  art.animateEnemy(sprite,enemy,1,false,false);assert([...sprite.position.toArray(),...sprite.scale.toArray()].every(Number.isFinite));assert.deepEqual(enemy,before);
  art.animateEnemy(sprite,enemy,1,true,false);const pose=[sprite.position.toArray(),sprite.scale.toArray(),sprite.material.rotation,sprite.userData.frame];
  art.animateEnemy(sprite,enemy,9,true,false);assert.deepEqual([sprite.position.toArray(),sprite.scale.toArray(),sprite.material.rotation,sprite.userData.frame],pose);
 }
});
test('walking frames follow distance travelled and stop when travel stops',()=>{
 const art=sprites(),sprite=art.enemy('crawler'),enemy={id:2,type:'crawler',travel:3,x:0,z:1,angle:0};
 art.animateEnemy(sprite,enemy,1,false,false);const frame=sprite.userData.frame,pose=sprite.position.toArray();art.animateEnemy(sprite,enemy,9,false,false);assert.equal(sprite.userData.frame,frame);assert.deepEqual(sprite.position.toArray(),pose);
 art.animateEnemy(sprite,{...enemy,travel:3.3},9,false,false);assert.notEqual(sprite.userData.frame,frame);
 art.animateEnemy(sprite,enemy,10,false,true);assert.equal(sprite.userData.frame,0);
});
test('portrait overview rotates presentation while preserving anchored zoom and reset',()=>{
 const v=view();v.portrait=true;v.navigation.apply();assert(v.camera.position.x>v.camera.position.z*5);
 const initial=v.camera.matrixWorld.toArray(),anchor={x:470,y:320},before=v.pointAt(anchor.x,anchor.y);
 v.navigation.setZoom(1.8,anchor);const after=v.pointAt(anchor.x,anchor.y);assert(Math.hypot(after.x-before.x,after.z-before.z)<1e-8);
 v.navigation.reset();assert.deepEqual(v.camera.matrixWorld.toArray(),initial);
});
test('sprite facing follows the portrait camera without changing enemy movement',()=>{
 const art=sprites(),sprite=art.enemy('crawler'),enemy={id:3,type:'crawler',travel:1,x:0,z:0,angle:Math.PI/4},before=structuredClone(enemy);
 art.animateEnemy(sprite,enemy,0,false,false);assert(sprite.material.map.repeat.x>0);
 art.animateEnemy(sprite,enemy,0,false,false,[.116,-.993]);assert(sprite.material.map.repeat.x<0);assert.deepEqual(enemy,before);
});
