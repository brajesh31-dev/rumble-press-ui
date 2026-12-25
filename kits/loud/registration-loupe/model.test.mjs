import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalize,registration,move} from './model.mjs';
test('offset is finite, bounded and integer',()=>{assert.deepEqual(normalize(-100,87.6),{x:-20,y:20});assert.deepEqual(normalize(NaN,Infinity),{x:0,y:0})})
test('target tolerance is radial',()=>{assert.equal(registration({x:0,y:1}).aligned,true);assert.equal(registration({x:1,y:1}).aligned,false)})
test('keyboard/pointer moves compose and clamp',()=>{assert.deepEqual(move({x:19,y:-19},6,-6),{x:20,y:-20});assert.deepEqual(move({x:7,y:-5},-7,5),{x:0,y:0})})
