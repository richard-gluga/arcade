/* Neon Strike's personal, device-local score rules. Points never buy upgrades. */
(() => {
  'use strict';
  const KEY='neonstrike-records-v1',WINDOW=4.5,MAX=1_000_000_000;
  const metric=Object.freeze({id:'neon-strike/style-score',rules:1,direction:'max',unit:'points',max:MAX});
  const categories=Object.freeze({kills:'Takedowns',chain:'Chain bonus',grazes:'Close calls',precision:'Precision breaks',supplies:'Supplies',nova:'Nova bullet clears',clear:'Mission & reserves',clean:'Untouched clear'});
  const create=()=>({ledger:Object.fromEntries(Object.keys(categories).map(k=>[k,0])),hullHits:0,shieldHits:0,bombsUsed:0,chainBreaks:0,grazeFlash:0,nextGrazeSound:0,settled:false});
  function award(g,category,amount){
    if(g.scoring.settled||!Object.hasOwn(categories,category)||!Number.isFinite(amount)||amount<=0)return 0;
    const points=Math.min(MAX-g.score,Math.floor(amount));g.score+=points;g.scoring.ledger[category]+=points;return points;
  }
  function breakChain(g){if(g.chain)g.scoring.chainBreaks++;g.chain=0;g.chainTimer=0;g.multiplier=1;}
  function tick(g,dt){
    if(g.scoring.settled)return;
    g.scoring.grazeFlash=Math.max(0,g.scoring.grazeFlash-dt);g.chainTimer=Math.max(0,g.chainTimer-dt);
    if(!g.chainTimer)breakChain(g);
  }
  function kill(g,base){
    g.kills++;g.chain++;g.chainTimer=WINDOW;g.bestChain=Math.max(g.bestChain,g.chain);g.multiplier=Math.min(5,1+Math.floor(g.chain/8));
    return award(g,'kills',base)+award(g,'chain',base*(g.multiplier-1));
  }
  function graze(g,bullet){
    if(bullet.grazed||bullet.life<=0||g.player.invuln>0||g.victoryAt||g.scoring.settled)return 0;
    bullet.grazed=true;g.grazes++;g.scoring.grazeFlash=.32;
    // A near miss sustains an existing chain; it cannot manufacture takedowns or tiers.
    if(g.chain)g.chainTimer=Math.min(WINDOW,g.chainTimer+.7);
    return award(g,'grazes',25*g.multiplier);
  }
  function hit(g,shielded){if(shielded)g.scoring.shieldHits++;else{g.scoring.hullHits++;breakChain(g);}}
  function finish(g,won){
    const s=g.scoring;if(s.settled)return s.result;
    const untouched=won&&s.hullHits+s.shieldHits===0;
    if(won){award(g,'clear',5000+g.player.hp*500+g.bombs*500);if(untouched)award(g,'clean',5000);}
    const rank=!won?'D':untouched?'S':s.hullHits<=2&&(g.bestChain>=16||g.grazes>=25)?'A':'B';
    const reason=!won?'Flight ended. Clear the boss to earn a mission rank.':rank==='S'?'Untouched clear — no hull or shield impacts.':rank==='A'?'Clear with at most 2 hull hits and a 16 chain or 25 grazes.':'Mission cleared. Aim for a 16 chain or 25 grazes with at most 2 hull hits.';
    const medals=[];
    if(untouched)medals.push({name:'UNTOUCHED',icon:'◇',detail:'No impacts · +5,000 points'});
    if(g.bestChain>=24)medals.push({name:'CHAIN ACE',icon:'≋',detail:'24 or more linked takedowns'});
    if(g.grazes>=25)medals.push({name:'NEEDLEWORK',icon:'◎',detail:'25 or more close calls'});
    if((g.foundry?.precisionKills||0)>=2)medals.push({name:'COLD OPERATOR',icon:'◷',detail:'2 bullet-time relay breaks'});
    if(won&&!s.bombsUsed)medals.push({name:'NO NOVA',icon:'✧',detail:'Clear without detonating a nova'});
    s.settled=true;return s.result={rank,reason,medals,untouched};
  }
  const mode=(ship,difficulty,depth)=>`${ship}:${difficulty}:${depth}`;
  const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
  function valid(r){return !!r&&r.rules===metric.rules&&integer(r.ship,0,5)&&['easy','normal','hard'].includes(r.difficulty)&&integer(r.depth,1,8)&&integer(r.score,1,MAX)&&['S','A','B','D'].includes(r.rank)&&typeof r.won==='boolean'&&r.won===(r.rank!=='D')&&integer(r.chain,0,100000)&&integer(r.grazes,0,1000000)&&integer(r.hits,0,100000)&&integer(r.novas,0,100000)&&integer(r.timeMs,1,86400000);}
  const fields=['rules','ship','difficulty','depth','score','rank','won','chain','grazes','hits','novas','timeMs'];
  const copy=r=>Object.fromEntries(fields.map(k=>[k,r[k]]));
  function better(a,b){
    if(!valid(a))return valid(b)?copy(b):null;
    if(!valid(b))return copy(a);
    if(mode(a.ship,a.difficulty,a.depth)!==mode(b.ship,b.difficulty,b.depth))throw Error('Incompatible record modes');
    const ranks={S:4,A:3,B:2,D:1};
    const order=r=>[r.score,ranks[r.rank],-r.hits,-r.novas,r.chain,r.grazes,-r.timeMs];
    const x=order(a),y=order(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return copy(x[i]>y[i]?a:b);
    return copy(a);
  }
  function sanitize(data){
    const records={};if(data?.version===1&&data.records&&typeof data.records==='object')for(const [key,r]of Object.entries(data.records))if(valid(r)&&key===mode(r.ship,r.difficulty,r.depth))records[key]=copy(r);
    return{version:1,records};
  }
  class Records {
    constructor(storage){this.storage=storage;this.persistent=true;this.data={version:1,records:{}};this.load();}
    load(){if(!this.persistent)return this.data;try{this.data=sanitize(JSON.parse(this.storage.getItem(KEY)));}catch(error){if(error instanceof SyntaxError)this.data={version:1,records:{}};else this.persistent=false;}return this.data;}
    get(ship,difficulty,depth){return this.load().records[mode(ship,difficulty,depth)]||null;}
    submit(candidate){
      if(!valid(candidate))return null;
      const data=this.load(),key=mode(candidate.ship,candidate.difficulty,candidate.depth),previous=data.records[key]||null,record=better(previous,candidate);
      data.records[key]=record;
      try{this.storage.setItem(KEY,JSON.stringify(data));}catch{this.persistent=false;}
      return{previous,record,isBest:!previous||candidate.score>previous.score,delta:previous?candidate.score-previous.score:null};
    }
  }
  function candidate(g,won,result){return{rules:metric.rules,ship:g.shipIndex,difficulty:g.difficulty,depth:g.depth,score:g.score,rank:result.rank,won,chain:g.bestChain,grazes:g.grazes,hits:g.scoring.hullHits+g.scoring.shieldHits,novas:g.scoring.bombsUsed,timeMs:Math.max(1,Math.round(g.time*1000))};}
  globalThis.StrikeScoring={KEY,WINDOW,metric,categories,create,award,kill,graze,hit,tick,finish,Records,mode,valid,better,sanitize,candidate};
})();
