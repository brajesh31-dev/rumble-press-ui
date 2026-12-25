import test from 'node:test';import assert from 'node:assert/strict';import {normalize,measure} from './model.mjs';
test('leading has exact ratio, gap and block height',()=>assert.deepEqual(measure({size:16,leading:24,lines:4}),{size:16,leading:24,lines:4,ratio:1.5,gap:8,height:96,overlap:false}));
test('tight leading visibly reports negative gap and potential overlap',()=>{assert.equal(measure({size:28,leading:16}).gap,-12);assert.equal(measure({size:28,leading:16}).overlap,true)});
test('all fields are independent and bounded',()=>assert.deepEqual(normalize({size:90,leading:-20,lines:1}),{size:28,leading:8,lines:2}));
