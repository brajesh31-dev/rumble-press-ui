import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,alignment} from './model.mjs';
test('hanging offset only applies while enabled and original text preserved',()=>{const a=alignment({sample:0,amount:8,hang:true});assert.equal(a.shift,8);assert.equal(alignment({...a,hang:false}).shift,0);assert.equal(a.punctuation+a.body,a.text)});
test('all four local samples begin with defined punctuation',()=>{for(let sample=0;sample<4;sample++){const a=alignment({sample,hang:true,amount:4});assert.equal(a.shift,4);assert.equal(a.punctuation.length,1)}});
test('amount and sample bounds are independent',()=>assert.deepEqual(normalize({sample:999,amount:-6,hang:'true'}),{sample:3,amount:0,hang:true}));
