/* Neon Strike's small adapter: campaign + private records, never live combat. */
(() => {
  'use strict';
  const P=StrikeProgression,S=StrikeScoring,keys=[P.KEY,S.KEY,'neonstrike-best'];
  const fresh=()=>({version:1,profile:P.sanitize(P.fresh()),best:0,records:{version:1,records:{}}});
  const hasProgress=s=>!!s&&(s.best>0||Object.keys(s.records.records).length>0||s.profile.lifetime>0||s.profile.flights>0||s.profile.highest>1||s.profile.credits>0||s.profile.ships.some(ship=>Object.values(ship).some(Boolean))||Object.values(s.profile.drones).some(Boolean));
  function readLegacy(storage){
    const state=fresh(),profile=storage?.getItem(P.KEY),records=storage?.getItem(S.KEY),best=storage?.getItem('neonstrike-best');
    if(profile){const parsed=JSON.parse(profile);if(![1,2].includes(parsed.version))throw new Error('Unsupported workshop save.');state.profile=P.sanitize(parsed);}
    if(records){const parsed=JSON.parse(records);if(parsed.version!==1)throw new Error('Unsupported score records.');state.records=S.sanitize(parsed);}
    if(best!==null&&best!==undefined){const value=Number(best);if(!Number.isSafeInteger(value)||value<0||value>S.metric.max)throw new Error('Invalid saved best score.');state.best=value;}
    return state;
  }
  function summary(state){return state?`${state.profile.credits.toLocaleString()} credits · ${state.profile.flights.toLocaleString()} flights · incursion ${state.profile.highest} · best ${state.best.toLocaleString()}`:'Fresh campaign · no credits, upgrades or records yet.';}
  function bridge(legacy){
    let values=new Map(),client,enabled=false,suspended=false,applying=false,scheduled=false,dirty=false,stagePromise=Promise.resolve(),generation=0;
    function apply(state){
      applying=true;generation++;dirty=false;const s=state??fresh();
      values=new Map([[P.KEY,JSON.stringify(s.profile)],[S.KEY,JSON.stringify(s.records)],['neonstrike-best',String(s.best)]]);
      applying=false;
    }
    apply(fresh());
    const serialize=()=>({version:1,profile:P.sanitize(JSON.parse(values.get(P.KEY))),records:S.sanitize(JSON.parse(values.get(S.KEY))),best:Number(values.get('neonstrike-best'))||0});
    const stage=()=>{
      scheduled=false;
      if(!dirty||!enabled||suspended||!client?.ready||client.blocked)return stagePromise;
      dirty=false;const epoch=generation;
      stagePromise=client.stage(serialize()).catch(()=>{if(epoch===generation)dirty=true;return false;});return stagePromise;
    };
    return{
      getItem(key){if(!keys.includes(key))throw new Error('Unknown progress key.');if(!client?.uid)legacy?.getItem(key);return values.get(key)??null;},
      setItem(key,value){
        if(!keys.includes(key)||suspended||client?.blocked)throw new Error('Save namespace is not writable.');
        if(!client?.uid)legacy?.setItem(key,value);
        if(values.get(key)===String(value))return;
        values.set(key,String(value));
        if(enabled&&!applying){dirty=true;if(!scheduled){scheduled=true;queueMicrotask(stage);}}
      },
      apply,serialize,
      attach(value){client=value;},
      enable(){enabled=true;suspended=false;},
      suspend(){suspended=true;},
      resume(){suspended=false;},
      async flush(){await stage();await stagePromise;await client?.flush();},
      async reset(){
        const epoch=client?.epoch;
        const current=()=>{if(client?.epoch!==epoch)throw new Error('Account changed during reset.');};
        await stage();await stagePromise;current();suspended=true;
        try{await client?.reset();current();if(!client?.uid)await legacy?.reset();apply(fresh());}
        finally{if(client?.epoch===epoch)suspended=false;}
      },
    };
  }
  globalThis.StrikeCloud={fresh,hasProgress,readLegacy,summary,bridge};
})();
