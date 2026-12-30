import test from 'node:test';
import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {rooms, tasks, tour, places, numbers, visit, advance, praise, helpNeeded, household, forPlace, newGame, choose, putAway, destination, restore, finished, layout} from '../game.mjs';

function* orderings(ids) {
  if (ids.length === 0) yield [];
  for (const id of ids) {
    for (const rest of orderings(ids.filter(n => n !== id))) yield [id, ...rest];
  }
}

const answers = [
  ['books', 'toys', 'toys'],
  ['shoes', 'clothes', 'shoes', 'clothes'],
  ['crayons', 'brushes', 'brushes', 'crayons'],
  ['blocks','blocks','blocks'],
  ['fruit','fruit','fruit'],
  ['plates','cups','plates','cups','plates'],
  ['redHook','blueHook','blueHook','redHook'],
  ['leaves','tools','leaves','tools'],
  ['small','big','small','big'],
  ['stripes','dots'],
];

for (const [room, answersForRound] of answers.entries()) {
  test('Any order works and mix-ups keep the selected object in round ' + (room+1), () => {
    const homes = Object.keys(rooms[room].homes);
    assert.deepEqual(new Set(homes),new Set(answersForRound));
    for (const order of orderings([...answersForRound.keys()])) {
      const game = newGame(room);
      game.playing = false;
      assert.equal(putAway(game,homes[0]),false);
      for (const [turn,id] of order.entries()) {
        assert.equal(finished(game),false);
        choose(game,id);
        const right = answersForRound[id];
        const wrong = homes.find(name => name !== right);
        assert.equal(destination(game),right);
        const snapshot = structuredClone(game);
        assert.equal(putAway(game,wrong),false);
        assert.deepEqual(game,snapshot);
        assert.equal(putAway(game,right),true);
        choose(game,id);
        assert.equal(putAway(game,right),false);
        assert.deepEqual(game.away,order.slice(0,turn+1));
        assert.deepEqual(restore({version:2,rounds:{[room]:game}}).rounds[room],game);
      }
      assert.equal(finished(game),true);
    }
  });
}

test('Selecting a different piece changes the hint without losing progress', () => {
  const game = newGame(0,true);
  game.playing = false;
  choose(game,1);
  choose(game,0);
  assert.equal(destination(game),'books');
  assert.equal(putAway(game,'books'),true);
  assert.deepEqual(restore({version:1,...game}).rounds[0],game);
  choose(game,2);
  assert.equal(destination(game),'toys');
  assert.deepEqual(game.away,[0]);
});

test('Unexpected or duplicate saved objects start a fresh round', () => {
  for (const away of [[0,0], [-1], [4], ['1'], [null], [1,2,0,3], 'items', {}]) {
    assert.equal(restore({version:1,room:0,away}).rounds[0],null);
  }
  for (const room of [-1, rooms.length, '1', null]) {
    assert.deepEqual(restore({version:1,room,away:[]}),household());
  }
  assert.equal(restore({version:2,room:1,away:[1]}).active,tour[0]);
});

test('All cues have an offline recording', () => {
  const names = ['tap','show','yourturn','crash','ready','cheer','last','find','oops','matched',
    'pair','helped','choose','mission','together','song', ...numbers,...numbers.map((_,i)=>'note'+i),
    ...rooms.flatMap(r => [r.id, tasks[r.id][0], ...Object.keys(r.homes)])];
  for (const name of names) {
    assert.ok(statSync(new URL('../assets/'+name+'.mp3',import.meta.url)).size > 1000);
  }
});

test('Touchable pieces and homes fit and do not overlap at phone, tablet and TV sizes', () => {
  const sizes = [[1280,960],[1920,1080],[1024,768],[800,800],[810,1080],
    [390,800],[320,524],[720,326],[568,268],[844,342],[360,660]];
  for (const [w,h] of sizes) {
    for (const {pieces} of rooms) {
      const view = layout(w,h,pieces.length);
      const targets = [...view.homes,...view.pieces];
      for (const [i,a] of targets.entries()) {
        const label = w+'x'+h+' target '+i;
        assert.ok(a.w >= 48 && a.h >= 48,label);
        assert.ok(a.x >= a.w/2 && a.x+a.w/2 <= w,label);
        assert.ok(a.y >= a.h/2 && a.y+a.h/2 <= h,label);
        for (const b of targets.slice(i+1)) {
          assert.ok(Math.abs(a.x-b.x) >= (a.w+b.w)/2 || Math.abs(a.y-b.y) >= (a.h+b.h)/2,label);
        }
      }
    }
  }
});

test('The suggested tour visits every job, keeps room rewards, then offers replays',()=>{
  const house=household();
  assert.equal(places.length,7);
  assert.equal(tour.length,10);
  for (const i of tour) {
    assert.equal(house.active,i);
    const game=visit(house,i);
    game.playing=false;
    for (let j=0;j<game.count;j++) {
      choose(game,j);
      putAway(game,destination(game));
    }
    praise(house,game);
    house.active=advance(house);
  }
  assert.equal(house.active,undefined);
  assert.ok(house.wins.every(n=>n===1));
  const replay=visit(house,forPlace(house,'Playroom'));
  assert.equal(replay.room,3);
  assert.equal(replay.replay,true);
  assert.equal(replay.playing,true);
  assert.equal(house.wins[0],1);
});

test('A drawing and a half-tidy room each survive a visit to another place',()=>{
  const h=household();
  const art=visit(h,2);
  art.lines=[[1,0,1,10,10]];
  art.steps=[1];
  const clothing=visit(h,1);
  clothing.playing=false;
  choose(clothing,2);
  putAway(clothing,'shoes');
  const saved=restore(JSON.parse(JSON.stringify(h)));
  assert.deepEqual(visit(saved,forPlace(saved,'Laundry')),clothing);
  assert.deepEqual(visit(saved,forPlace(saved,'Art room')),art);
  art.lines=[null,[4,1,2],[0,-2,3],['0',100,250],[0,0,0,0]];
  assert.deepEqual(restore(h).rounds[2].lines,[]);
});

test('Help is counted once per try and shorter rounds still cover every category',()=>{
  const h=household();
  const game=visit(h,3);
  h.skill=3;
  helpNeeded(h,game);
  helpNeeded(h,game);
  assert.equal(h.skill,1);
  h.skill=0;
  for(const i of tour) {
    const g=visit(h,i);
    const scene=rooms[i];
    assert.equal(g.count,scene.pieces.length-(scene.pieces.length>3?1:0));
    assert.deepEqual(new Set(scene.pieces.slice(0,g.count).map(p=>p[2])),new Set(Object.keys(scene.homes)));
  }
});

test('A legacy save resumes the correct tidy-up without repeating playtime',()=>{
  const h=restore({version:1,muted:true,room:2,away:[0,2]});
  assert.equal(h.active,2);
  assert.deepEqual(h.wins.slice(0,3),[1,1,0]);
  assert.equal(h.muted,true);
  assert.equal(h.rounds[2].playing,false);
  assert.deepEqual(h.rounds[2].away,[0,2]);
});

test('Both shoes stay in the shorter activity and old clothing saves retain the same objects',()=>{
  const shortened=newGame(1,false,true);
  const ids=rooms[1].pieces.map(p=>p[0]);
  assert.deepEqual(ids.slice(0,shortened.count),['left','shirt','right']);
  const h=restore({version:1,room:1,away:[0,3]});
  assert.deepEqual(h.rounds[1].away.map(i=>ids[i]),['sock','right']);
});
