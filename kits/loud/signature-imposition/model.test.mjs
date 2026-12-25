import {test} from 'node:test';import assert from 'node:assert/strict';import {pageCount,sheet,allSheets} from './model.mjs';
test('folded booklet pages round to multiples of four',()=>{assert.equal(pageCount(5),8);assert.equal(pageCount(100),64);assert.equal(pageCount(null),4)});
test('16-page saddle-stitch physical sheet arrangement',()=>{const s=sheet(16,0);assert.deepEqual(s.front,[16,1]);assert.deepEqual(s.back,[2,15]);assert.deepEqual(sheet(16,3).front,[10,7]);assert.deepEqual(sheet(16,3).back,[8,9])});
test('every page occurs exactly once across each signature',()=>{for(let n=4;n<=64;n+=4){const actual=allSheets(n).flatMap(s=>[...s.front,...s.back]).sort((a,b)=>a-b);assert.deepEqual(actual,Array.from({length:n},(_,i)=>i+1))}});
