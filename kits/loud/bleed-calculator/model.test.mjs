import {test} from 'node:test';import assert from 'node:assert/strict';import {toMM,fromMM,normalize,compute} from './model.mjs';
test('units preserve exact physical dimensions',()=>{assert.equal(toMM(1,'in'),25.4);assert.equal(toMM(72,'pt'),25.4);assert.equal(fromMM(25.4,'in'),1)});
test('bleed is additive and safe margin subtracts both sides',()=>{const r=compute({trimWidth:210,trimHeight:297,bleed:3,safe:5});assert.equal(r.artWidth,216);assert.equal(r.artHeight,303);assert.equal(r.safeWidth,200);assert.equal(r.safeHeight,287)});
test('invalid values and impossible safe boundaries are constrained',()=>{const v=normalize({trimWidth:30,trimHeight:30,bleed:-10,safe:50});assert.equal(v.bleed,0);assert.equal(v.safe,14);assert.equal(compute(v).safeWidth,2)});
