import test from 'node:test';
import assert from 'node:assert/strict';
import {collection,continuousPlay,nextLevel,CelebrationClock} from '../rewards.js';
import {emptyState,dimensions} from '../contract.js';
import {newRun,mazeForRun,route,step,move,settle,collectStar} from '../maze.js';
test('stickers and ribbons derive once from real saved rewards, survive reload and reset with progress',()=>{
 const state=emptyState();state.run=newRun('tiny');const maze=mazeForRun(state.run);
 for(const cell of route(maze).slice(1)){move(state.run,maze,[0,1,2,3].find(d=>step(maze,state.run.position,d)===cell));collectStar(state);}
 assert.equal(settle(state,maze),true);const book=collection(state.records);assert.equal(book.picnics,1);assert.equal(book.stickers.filter(s=>s.count).length,1);
 assert.equal(settle(state,maze),false);assert.deepEqual(collection(JSON.parse(JSON.stringify(state)).records),book);assert.equal(collection(emptyState().records).picnics,0);
 const full=collection({tiny:12,stroll:1,tricky:0,expert:0,points:525});assert.equal(full.stickers[0].count,2);assert.equal(full.stickers.slice(1).every(s=>s.count===1),true);assert.equal(full.ribbons,2);assert.equal(full.ribbonProgress,25);
 assert.equal(collection({tiny:999999,stroll:999999,tricky:999999,expert:999999,points:1e9}).stickers.length,12);
});
test('continuous play is limited to easy trails and Tiny paws stays at most 6 by 6',()=>{
 for(const mode of ['tiny','stroll','tricky','expert']){assert.equal(continuousPlay({mode},{continuous:true}),['tiny','stroll'].includes(mode));assert.equal(continuousPlay({mode},{continuous:false}),false);}
 for(let level=1;level<40;level++){const next=nextLevel({mode:'tiny',level},{continuous:true});const size=dimensions('tiny',next);assert.ok(size.cols<=6&&size.rows<=6);assert.equal(next,Math.min(level+1,17));}
 assert.equal(nextLevel({mode:'tiny',level:17},{continuous:false}),18);assert.equal(nextLevel({mode:'expert',level:17},{continuous:true}),18);
});
test('celebration waits for foreground time, freezes across interruptions and clears across runs',()=>{
 const clock=new CelebrationClock(),run={completed:true};clock.start(run);assert.equal(clock.tick(0,true),false);clock.tick(100,true);assert.equal(clock.remaining,3700);
 clock.tick(500,false);clock.tick(20000,true);assert.equal(clock.remaining,3700);assert.equal(clock.tick(20100,true),false);
 for(let i=0;i<36;i++)clock.tick(20200+i*100,true);assert.equal(clock.remaining,0);assert.equal(clock.tick(24000,true),true);
 clock.clear();assert.equal(clock.run,null);assert.equal(clock.tick(25000,true),false);clock.start({});assert.equal(clock.remaining,3800);
});
