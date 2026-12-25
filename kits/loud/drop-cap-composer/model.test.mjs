import test from 'node:test';import assert from 'node:assert/strict';import {normalize,geometry} from './model.mjs';
test('cap height follows true integer line-height multiples',()=>assert.deepEqual(geometry({letter:'a',lines:4,gap:10,style:'outline'}),{letter:'A',lines:4,gap:10,style:'outline',lineHeight:16,height:64,gutter:10,boxWidth:44}));
test('invalid input permits one Latin letter only',()=>assert.equal(normalize({letter:'<script>'}).letter,'R'));
test('line count and gap bounded and style independently normalized',()=>assert.deepEqual(normalize({letter:'Z',lines:100,gap:-1,style:'reverse'}),{letter:'Z',lines:4,gap:0,style:'reverse'}));
