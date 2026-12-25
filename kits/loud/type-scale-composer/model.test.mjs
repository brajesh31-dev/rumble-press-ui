import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,hierarchy} from './model.mjs';
test('scale uses actual exponential ratio and base at semantic level zero',()=>{const a=hierarchy({base:16,ratio:1.25});assert.deepEqual(a.sizes,[12.8,16,20,25,31.3]);assert.equal(a.current,20)});
test('ratio always yields a monotonic positive scale across bounds',()=>{for(const ratio of [1.1,1.6]){const s=hierarchy({base:10,ratio});assert(s.sizes.every((n,i)=>!i||n>s.sizes[i-1]))}});
test('size, ratio and selection are constrained',()=>{assert.deepEqual(normalize({base:0,ratio:10,selected:90}),{base:10,ratio:1.6,selected:4})});
