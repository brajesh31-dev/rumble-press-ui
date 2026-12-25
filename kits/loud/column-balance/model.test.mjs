import test from 'node:test';import assert from 'node:assert/strict';import {normalize,balance} from './model.mjs';
test('block order is preserved and every height belongs to exactly one column',()=>{const r=balance({heights:[2,6,3,7],split:2});assert.equal(r.left,8);assert.equal(r.right,10);assert.equal(r.difference,2);assert.deepEqual(r.heights,[2,6,3,7])});
test('best legal split is a real minimizer of ordered block height difference',()=>{const r=balance({heights:[7,1,4,2],split:1});assert.equal(r.bestSplit,1);assert.equal(r.bestDifference,0)});
test('all edits normalize bounded blocks and no empty column',()=>{assert.equal(normalize({heights:[1,2,3]}).split,2);assert.deepEqual(normalize({heights:[0,50,2],split:55}),{heights:[1,12,2],split:2})});
