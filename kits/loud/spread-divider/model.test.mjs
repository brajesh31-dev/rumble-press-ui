import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,step,inspect} from './model.mjs';
test('split proportions are complementary independent of direction',()=>{const r=inspect({ratio:61,direction:'vertical'});assert.equal(r.first,61);assert.equal(r.second,39);assert.equal(r.first+r.second,100)});
test('keyboard step clamps minimum and maximum panel ratios',()=>{assert.equal(step({ratio:21},-5).ratio,20);assert.equal(step({ratio:79},5).ratio,80)});
test('invalid direction and values normalize safely',()=>assert.deepEqual(normalize({ratio:'bad',direction:'diagonal'}),{ratio:56,direction:'horizontal'}));
