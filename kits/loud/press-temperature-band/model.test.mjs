import test from 'node:test';import assert from 'node:assert/strict';import {normalize,evaluateBand} from './model.mjs';
test('inclusive reference bands and exact deviation',()=>{assert.equal(evaluateBand({low:35,high:65,reading:35}).within,true);assert.equal(evaluateBand({reading:75}).distance,10);assert.equal(evaluateBand({reading:15}).status,'LOW')});
test('band limits cannot cross',()=>assert.deepEqual(normalize({low:95,high:10,reading:500}),{low:95,high:100,reading:100}));
test('invalid reading and missing values preserve safe local defaults',()=>assert.deepEqual(normalize({reading:'?',low:null}),{reading:50,low:35,high:65}));
