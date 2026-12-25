import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,proof} from './model.mjs';
test('knockout subtracts exactly the intersection, overprint preserves the underlay',()=>{const a=proof({x:55,y:30,mode:'knockout'}),b=proof({x:55,y:30,mode:'overprint'});assert.equal(a.overlap,544);assert.equal(b.backInkArea-a.backInkArea,a.overlap);assert.equal(a.frontInkArea,b.frontInkArea)});
test('no area interaction if the two rectangles do not overlap',()=>{assert.equal(proof({x:100,y:20}).overlap,0);assert.equal(proof({x:100,y:20}).backInkArea,54*44)});
test('geometry and mode are sanitized',()=>{assert.deepEqual(normalize({x:-10,y:200,mode:'invalid'}),{x:0,y:60,mode:'knockout'});assert(proof({x:18,y:18}).overlapPercent<=100)});
