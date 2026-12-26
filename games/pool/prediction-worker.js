import {simulate} from './physics.js';
self.onmessage=({data})=>{
  const {revision,balls,angle,power,side,roll}=data;
  const result=simulate(balls,angle,power,side,roll);
  // Only the two displayed paths need to cross the worker boundary.
  const first=result.events.find(e=>e.type==='hit'&&(e.a===0||e.b===0));
  const object=first?(first.a===0?first.b:first.a):-1;
  const paths=new Map([[0,result.paths.get(0)||[]]]);
  if(object>=0)paths.set(object,result.paths.get(object)||[]);
  self.postMessage({revision,result:{events:first?[first]:[],paths}});
};
