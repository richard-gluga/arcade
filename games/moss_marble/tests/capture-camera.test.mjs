import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from '../vendor/three.module.min.js';
import {captureFrame} from '../capture-camera.js';
import {ChessRenderer} from '../renderer.js';
const animation=()=>({age:1,duration:2,attacker:{root:{position:new Vector3(2,.18,1)}},defender:{},impactPosition:{x:2.7,z:1.3},fast:false});
function camera(){const r=Object.create(ChessRenderer.prototype);Object.assign(r,{camera:new PerspectiveCamera(39,1.5,.1,100),cameraFocus:new Vector3(0,.1,0),captureZoom:1,captureTilt:0,yaw:.9,targetYaw:.9,elevation:1.2,targetElevation:1.2,zoom:1.17,targetZoom:1.17,time:0,cameraKick:0,reduced:false,effects:[]});r.cameraPosition(true);return r;}
test('cinematic starts and ends at the chosen view and skips quiet or reduced-motion moves',()=>{
 const a=animation();a.age=0;assert.equal(captureFrame(a).blend,0);a.age=2;assert.equal(captureFrame(a).blend,0);a.age=1;assert.equal(captureFrame(a).blend,1);
 assert.equal(captureFrame(null),null);assert.equal(captureFrame({...a,defender:null}),null);assert.equal(captureFrame({...a,fast:true}),null);assert.equal(captureFrame(a,{reduced:true}),null);
});
test('camera frames both combatants, including the actual en passant victim square',()=>{
 const a=animation();a.to={x:3,z:4};const near=captureFrame(a);assert.equal(near.x,2.35);assert.equal(near.z,1.15);assert.equal(near.distance,7.2);
 a.attacker.root.position.set(-4,.18,-4);assert(captureFrame(a).distance>near.distance,'long approaches start wide enough for both pieces');
});
test('capture zoom preserves user orbit and returns to the original camera after settlement',()=>{
 const r=camera(),before=r.camera.position.clone(),normalDistance=r.camera.position.distanceTo(r.cameraFocus);r.animation=animation();r.cameraPosition(true);
 assert(r.camera.position.distanceTo(r.cameraFocus)<normalDistance*.5);assert(r.cameraFocus.x>2);assert(r.captureZoom<.5);assert.deepEqual([r.targetYaw,r.targetElevation,r.targetZoom],[.9,1.2,1.17]);
 r.animation=null;for(let i=0;i<120;i++)r.cameraPosition(false,1/60);assert(r.camera.position.distanceTo(before)<.001);assert(Math.abs(r.captureZoom-1)<.00001);
});
test('cancellation and reduced motion clear cinematic offsets without leaving a zoomed camera',()=>{
 for(const reduced of [false,true]){const r=camera(),before=r.camera.position.clone();let settled;r.animation={...animation(),resolve:value=>{settled=value;}};r.cameraPosition(true);assert(r.captureZoom<.5);
  if(reduced){r.setReduced(true);assert(r.animation.fast);}else{r.cancelAnimation();assert.equal(settled,false);}
  assert.equal(r.captureZoom,1);assert(r.camera.position.distanceTo(before)<.001);
 }
});
