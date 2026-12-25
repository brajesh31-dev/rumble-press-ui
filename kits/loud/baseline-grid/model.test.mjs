import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,layout} from './model.mjs';
test('snap changes only actual baselines and aligns every position to grid',()=>{const a=layout(),b=layout({...a,snap:true});assert.deepEqual(a.positions,b.positions);assert(b.actual.every(x=>x%b.step===0));assert(b.errors.every(x=>x===0))});
test('raw baseline offsets report signed nearest-grid errors',()=>{const a=layout({step:10,leading:14,offset:3});assert.deepEqual(a.positions,[13,27,41,55]);assert.deepEqual(a.errors,[3,-3,1,-5])});
test('offset and lead clamp against chosen grid step',()=>{assert.deepEqual(normalize({step:6,offset:50,leading:90,snap:'true'}),{step:6,offset:5,leading:30,snap:true})});
