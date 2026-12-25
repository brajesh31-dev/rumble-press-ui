import test from 'node:test';import assert from 'node:assert/strict';import {normalize,proof} from './model.mjs';
test('word spacing counts actual normalized word boundaries',()=>{const r=proof({phrase:'  INK  AND PAPER ',word:5,letter:0});assert.equal(r.spaces,2);assert.equal(r.extraWord,10)});
test('word and letter contributions remain independent signed estimates',()=>{const r=proof({phrase:'A B',word:-2,letter:3});assert.equal(r.extraWord,-2);assert.equal(r.extraLetter,6);assert.equal(r.glyphs,3)});
test('empty text and extreme spacing remain bounded and valid',()=>{const r=proof({phrase:'',word:500,letter:-80});assert.equal(r.extraWord,0);assert.equal(r.extraLetter,0);assert.equal(r.word,16);assert.equal(r.letter,-2)});
