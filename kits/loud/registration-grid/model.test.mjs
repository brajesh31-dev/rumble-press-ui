import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,edit,result} from './model.mjs';
test('independent control updates only selected point and calculates radial errors',()=>{const a=normalize(),b=edit(a,2,3,4),r=result(b);assert.equal(r.errors[2],5);assert.deepEqual(b.points[0],a.points[0]);assert.equal(r.selected,2);assert.equal(r.worst,5)});
test('all-zero points align, one nonzero point fails exact alignment',()=>{const a={points:[{x:0,y:0},{x:0,y:0},{x:0,y:0},{x:0,y:0}]};assert.equal(result(a).aligned,true);assert.equal(result(edit(a,3,1,0)).aligned,false)});
test('values clamp and returned point arrays are isolated',()=>{const a=normalize(),b=edit(a,0,999,-999);assert.deepEqual(b.points[0],{x:5,y:-5});assert.deepEqual(a.points[0],{x:2,y:-1})});
