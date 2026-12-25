import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,inspect} from './model.mjs';
test('ratio and limit classification are exact with explicit inclusive equality',()=>{const r=inspect({good:90,reject:10,limit:10});assert.equal(r.ratio,10);assert.equal(r.status,'within');assert.equal(inspect({...r,limit:9}).status,'over')});
test('zero total has explicit empty state, no division by zero',()=>{const r=inspect({good:0,reject:0,limit:0});assert.equal(r.ratio,0);assert.equal(r.status,'empty');assert.equal(r.allowedAtTotal,0)});
test('invalid inputs bounded and allowable count rounded down',()=>{assert.deepEqual(normalize({good:-9,reject:999999,limit:'x'}),{good:0,reject:100000,limit:3});assert.equal(inspect({good:98,reject:3,limit:3}).allowedAtTotal,3)});
