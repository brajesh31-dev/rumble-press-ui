import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,fit} from './model.mjs';
const measure=(text,size)=>text.length*size*.5;
test('auto finds largest allowed integer size while manual preserves requested max',()=>{const m=fit({text:'ABCDEFGHIJ',width:100,max:44},measure),a=fit({...m,auto:true},measure);assert.equal(m.size,44);assert.equal(m.fits,false);assert.equal(a.size,20);assert.equal(a.fits,true)});
test('too long headline remains explicit overflow even at min font',()=>{const a=fit({text:'x'.repeat(48),width:100,auto:true},measure);assert.equal(a.size,12);assert.equal(a.fits,false);assert.equal(a.overflow,188)});
test('input text and geometry bounded, invalid measurements fail safe',()=>{assert.equal(normalize({text:'x'.repeat(100),width:900,max:1}).text.length,48);assert.equal(fit({text:'X',auto:true},()=>NaN).fits,false)});
