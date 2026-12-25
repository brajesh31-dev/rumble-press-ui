import {test} from 'node:test';import assert from 'node:assert/strict';import {axis,compare,rotatePaper} from './model.mjs';
test('normalize supported orientation axes',()=>{assert.equal(axis('90'),90);assert.equal(axis(45),0);assert.equal(axis(Infinity),0)});
test('parallel and cross-grain relationships across all four combinations',()=>{for(const g of [0,90])for(const f of [0,90]){assert.equal(compare(g,f).aligned,g===f);assert.equal(compare(g,f).relation,g===f?'parallel':'cross-grain')}});
test('rotation changes orientation and is reversible',()=>{assert.equal(rotatePaper(0),90);assert.equal(rotatePaper(rotatePaper(90)),90)});
