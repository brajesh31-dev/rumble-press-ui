import test from 'node:test';import assert from 'node:assert/strict';import {normalize,geometry} from './model.mjs';
test('first and continuation edges are independent',()=>assert.deepEqual(geometry({margin:24,hang:18,align:'left'}),{margin:24,hang:18,align:'left',first:6,continuation:24,outside:false,edge:'start'}));
test('outside margin warning and right alignment',()=>{const r=geometry({margin:4,hang:20,align:'right'});assert.equal(r.first,-16);assert.equal(r.outside,true);assert.equal(r.edge,'end')});
test('bounds and invalid alignment normalize',()=>assert.deepEqual(normalize({margin:100,hang:-8,align:'bad'}),{margin:56,hang:0,align:'left'}));
