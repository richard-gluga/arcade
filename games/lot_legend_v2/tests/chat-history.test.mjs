import test from 'node:test';
import assert from 'node:assert/strict';
import {ChatHistory} from '../chat-history.js';
const reply=(operationId,conversationId='customer')=>({operationId,conversationId,lines:[{speaker:'Customer',text:'Reply '+operationId},{speaker:'Companion',text:'Another view'}]});
test('chat retains every exchange and reveals only the permitted lines of the latest reply',()=>{
 const chat=new ChatHistory();chat.accept(reply('first'));chat.begin('My choice');
 assert.equal(chat.messages().length,3);chat.accept(reply('second'));
 assert.deepEqual(chat.messages('second',()=>false).map(m=>m.text),['Reply first','Another view','My choice']);
 assert.equal(chat.messages('second',part=>part==='npc0').length,4);assert.equal(chat.messages().length,5);
 chat.accept(reply('second'));assert.equal(chat.messages().length,5);
});
test('restored history merges racing new turns, retains the saved player line and clears across conversations',()=>{
 const chat=new ChatHistory();chat.accept(reply('second'));chat.begin('Next choice');chat.accept(reply('third'));
 chat.restore('customer',[{...reply('first'),playerLine:null},{...reply('second'),playerLine:'Earlier choice'}]);
 assert.deepEqual(chat.messages().filter(m=>m.player).map(m=>m.text),['Earlier choice','Next choice']);assert.equal(chat.turns.length,3);
 chat.begin();chat.accept(reply('new','staff'));chat.restore('customer',[reply('first')]);assert.equal(chat.turns.length,1);assert.equal(chat.id,'staff');
 chat.clear();assert.deepEqual(chat.messages(),[]);
});
