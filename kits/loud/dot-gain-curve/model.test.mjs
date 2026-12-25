import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,setPoint,evaluate} from './model.mjs';
test('control points remain monotonic with fixed endpoints',()=>{const v=normalize({p25:80,p50:5,p75:1,sample:900});assert.deepEqual(v,{p25:80,p50:80,p75:80,sample:100});assert.deepEqual(evaluate(v).points,[0,80,80,80,100])});
test('point edits clamp to adjacent knots',()=>{const v=normalize({p25:25,p50:55,p75:80,sample:50});assert.equal(setPoint(v,'p50',90).p50,80);assert.equal(setPoint(v,'p50',0).p50,25)});
test('piecewise linear output and signed gain',()=>{const r=evaluate({p25:35,p50:65,p75:85,sample:40});assert.equal(r.output,53);assert.equal(r.gain,13);assert.equal(evaluate({p25:25,p50:50,p75:75,sample:100}).gain,0)});
