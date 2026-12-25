import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,mark,inspect} from './model.mjs';
test('multiple independent emphasis marks combine on selected token only',()=>{let s=mark({...normalize(),selected:1},'bold');s=mark(s,'italic');assert.deepEqual(s.marks,[[],['bold','italic'],[],[]]);assert.deepEqual(mark(s,'bold').marks[1],['italic'])});
test('unknown marks and malformed inputs sanitize safely',()=>{const a=normalize({text:' a  b',marks:[['bold','evil','bold'],['strike']],selected:99});assert.deepEqual(a,{text:'a b',marks:[['bold'],['strike']],selected:1})});
test('empty content and bounded text preserve valid empty selected mark',()=>{assert.deepEqual(inspect({text:' '}).current,[]);assert.equal(inspect({text:'a '.repeat(20)}).tokens.length,12)});
