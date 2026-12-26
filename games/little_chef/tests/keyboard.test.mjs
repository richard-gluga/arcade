import test from 'node:test';
import assert from 'node:assert/strict';
import {SHORTCUTS,keyName} from '../keyboard.js';
test('direct controls have no conflicting chords and reserve native browser modifiers',()=>{
 assert.equal(new Set(SHORTCUTS.map(b=>b.key)).size,SHORTCUTS.length);
 for(const modifier of ['ctrlKey','altKey','metaKey','isComposing'])assert.equal(keyName({key:'g',code:'KeyG',[modifier]:true}),'');
 assert.equal(keyName({key:'!',code:'Digit1',shiftKey:true}),'shift+1');
 assert.equal(keyName({key:'?',code:'Slash',shiftKey:true}),'?');
 assert.equal(keyName({key:'+',code:'Equal',shiftKey:true}),'+');
 assert.equal(keyName({key:'V',code:'KeyV',shiftKey:true}),'shift+v');
 assert.equal(keyName({key:'1',code:'Numpad1'}),'1');
});
