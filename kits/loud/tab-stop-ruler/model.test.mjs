import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,move,layout} from './model.mjs';
test('individual stops cannot cross and retain at least five units',()=>{const a=move(normalize(),1,99);assert.deepEqual(a.stops,[24,73,78]);const b=move(a,1,-99);assert.deepEqual(b.stops,[24,29,78])});
test('snap rounds to five units and widths sum to full measure',()=>{const a=move({...normalize(),snap:true},0,33);assert.equal(a.stops[0],35);assert.equal(layout(a).widths.reduce((a,b)=>a+b,0),100)});
test('imported stops are normalized monotonically',()=>{assert.deepEqual(normalize({stops:[100,0,-9],selected:20}).stops,[75,80,85]);assert.equal(normalize({selected:20}).selected,2)});
