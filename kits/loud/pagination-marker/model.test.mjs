import test from 'node:test';import assert from 'node:assert/strict';import {normalize,pagination} from './model.mjs';
test('current neighborhood, endpoints and true gaps are stable',()=>assert.deepEqual(pagination({count:25,page:12,siblings:1}).markers,[1,'gap-1-11',11,12,13,'gap-13-25',25]));
test('single missing pages remain real buttons and endpoint state disables navigation',()=>{assert.deepEqual(pagination({count:5,page:3,siblings:0}).markers,[1,2,3,4,5]);assert.equal(pagination({count:1,page:4}).hasNext,false)});
test('bounded count and page clamp preserve valid navigation',()=>assert.deepEqual(normalize({count:3,page:100,siblings:9}),{count:3,page:3,siblings:2}));
