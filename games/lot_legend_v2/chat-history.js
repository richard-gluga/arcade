// Presentation-only history, scoped to one conversation and kept in memory.
// Choices from old turns are never actionable. No dialogue goes into storage.
export class ChatHistory{
 constructor(){this.clear();}
 clear(){this.id=null;this.turns=[];this.pending=null;this.version=(this.version||0)+1;}
 begin(playerLine=''){if(!playerLine)this.clear();this.pending=playerLine||null;this.version++;}
 accept(result){if(this.id&&this.id!==result.conversationId)this.clear();this.id=result.conversationId;
   const previous=this.turns.find(t=>t.operationId===result.operationId);
   const turn={operationId:result.operationId,playerLine:previous?.playerLine||this.pending,lines:result.lines};
   if(!previous)this.turns.push(turn);else Object.assign(previous,turn);
   this.pending=null;this.version++;
 }
 restore(id,turns){if(this.id!==id)return;const local=new Map(this.turns.map(t=>[t.operationId,t]));
   const merged=turns.map(t=>({operationId:t.operationId,playerLine:t.playerLine,lines:t.lines||[]}));
   for(const turn of merged){const current=local.get(turn.operationId);if(current){turn.lines=current.lines;local.delete(turn.operationId);}}
   this.turns=[...merged,...local.values()];this.version++;
 }
 messages(operationId,visible=()=>true){return this.turns.flatMap(turn=>[
   ...(turn.playerLine?[{id:turn.operationId+':player',speaker:'You',text:turn.playerLine,player:true}]:[]),
   ...turn.lines.flatMap((line,i)=>turn.operationId!==operationId||visible('npc'+i)?[{...line,id:turn.operationId+':npc'+i}]:[])
 ]).concat(this.pending?[{id:'pending',speaker:'You',text:this.pending,player:true}]:[]);}
}
