import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,edit,layout} from './model.mjs';
test('pair edits remain independent and total is signed',()=>{let s=edit(normalize(),1,-5);s=edit(s,3,8);assert.deepEqual(s.pairs,[0,-5,0,8]);assert.equal(layout(s).total,3);assert.equal(layout(s).pair,'SS')});
test('extreme positions and size are bounded',()=>{const s=normalize({pairs:[-100,100,'bad',2],selected:99,size:5});assert.deepEqual(s,{pairs:[-12,18,0,2],selected:3,size:28})});
test('returned state and pair arrays are defensive copies',()=>{const s=normalize(),a=edit(s,0,6);assert.equal(s.pairs[0],0);assert.notEqual(a.pairs,s.pairs)});
