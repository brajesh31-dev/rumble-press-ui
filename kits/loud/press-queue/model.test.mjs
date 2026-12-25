import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,move,reorder,start,complete,reset} from './model.mjs';
const jobs=[{id:'a',label:'A'},{id:'b',label:'B'},{id:'c',label:'C'}];
test('normalization enforces unique identities and one printing job',()=>{const s=normalize([{id:'a',status:'printing'},{id:'a'},{id:'b',status:'printing'}]);assert.equal(s.length,2);assert.equal(s.filter(j=>j.status==='printing').length,1)});
test('queued tickets reorder by adjacent button or target drag; active ticket stable',()=>{let s=move(jobs,'b',-1);assert.deepEqual(s.map(x=>x.id),['b','a','c']);s=start(s);assert.deepEqual(move(s,'b',1),s);assert.deepEqual(reorder(s,'c','a').map(x=>x.id),['b','c','a'])});
test('start/complete lifecycle and reset maintain at most one active ticket',()=>{let s=start(jobs);assert.equal(s[0].status,'printing');assert.deepEqual(start(s),s);s=complete(s);assert.equal(s[0].status,'done');s=start(s);assert.equal(s[1].status,'printing');assert(reset(s).every(x=>x.status==='queued'))});

test('truncated caller IDs remain unique',()=>{const prefix='a'.repeat(120);assert.equal(normalize([{id:prefix+'b'},{id:prefix+'c'}]).length,1)});
