import test from 'node:test';import assert from 'node:assert/strict';import {normalize,convert,switchUnit} from './model.mjs';
test('one inch equals exact standard millimeters and points',()=>{const r=convert({value:1,unit:'in'});assert.equal(r.mm,25.4);assert.equal(r.pt,72)});
test('switching unit preserves physical quantity within display rounding',()=>{const before=convert({value:72,unit:'pt'}),after=convert(switchUnit({value:72,unit:'pt'},'mm'));assert.equal(before.mm,after.mm);assert.equal(before.in,after.in);assert.equal(convert(switchUnit({value:10000,unit:'mm'},'in')).mm,10000)});
test('unsupported values normalize without NaN',()=>assert.deepEqual(normalize({value:-5,unit:'px'}),{value:0,unit:'mm'}));
