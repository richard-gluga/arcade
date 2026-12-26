import test from 'node:test';
import assert from 'node:assert/strict';
import {CITY_BUILDINGS,URBAN_BLOCKS,urbanBlock} from '../urban-plan.js';
import {SPOTS,WORLD} from '../data.js';

test('city massing stays inside buildable lots and leaves every road and food pitch clear',()=>{
 for(const b of CITY_BUILDINGS){
  // Balconies and entrances project up to 26 units beyond the building body.
  for(const x of WORLD.xs)assert(Math.abs(b.x-x)>b.w/2+26+79);
  for(const z of WORLD.ys)assert(Math.abs(b.z-z)>b.d/2+26+79);
  for(const p of SPOTS){const separated=b.x+b.w/2+26<p.x-80||b.x-b.w/2-26>p.x+205||b.z+b.d/2+26<p.y-45||b.z-b.d/2-26>p.y+55;assert(separated,`${p.name} has an open vendor apron`);}
 }
});
test('density has recognisable clusters, four-sided architectural variety and a low coastal edge',()=>{
 assert(CITY_BUILDINGS.filter(b=>b.floors>=12).length>=20);
 assert.equal(Math.max(...CITY_BUILDINGS.map(b=>b.floors)),23);
 assert.equal(new Set(CITY_BUILDINGS.map(b=>b.style)).size,4);
 assert(urbanBlock(1,0).buildings.some(b=>b.floors>20),'Financial Quarter anchors the skyline');
 assert(urbanBlock(2,1).buildings.some(b=>b.floors>=12),'Central Station has a dense adjacent block');
 assert(URBAN_BLOCKS.every(b=>b.row<6),'rural southern venues keep their open landscape');
 for(const p of SPOTS.filter(p=>!['office','campus','arts'].includes(p.kind)))assert.equal(urbanBlock(Math.floor((p.x-300)/800),Math.floor((p.y-850)/720)),null,p.name+' retains its landmark');
});
