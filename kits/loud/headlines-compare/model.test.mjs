import test from 'node:test';import assert from 'node:assert/strict';import {normalize,compare} from './model.mjs';
const measure=(s,size)=>s.length*size*.5;
test('two headlines use the same measurement basis and actual difference',()=>{const r=compare({a:'AAA',b:'BBBB',size:20},measure);assert.equal(r.widthA,30);assert.equal(r.widthB,40);assert.equal(r.difference,10);assert.equal(r.longer,'b')});
test('selected proof identity and equal width are independent',()=>{const r=compare({a:'AB',b:'CD',selected:'b'},measure);assert.equal(r.longer,'tie');assert.equal(r.selected,'b')});
test('bounds, local strings and invalid measurements are sanitized',()=>{assert.equal(normalize({a:'x'.repeat(100),size:100}).a.length,48);assert.equal(compare({},()=>NaN).widthA,0)});
