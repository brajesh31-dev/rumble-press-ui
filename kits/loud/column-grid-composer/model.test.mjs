import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,assign,layout} from './model.mjs';
test('weighted tracks conserve remaining width and gap budget',()=>{const s=layout({count:3,width:300,gap:10,weights:[1,2,3]});assert.equal(s.usable,280);assert(Math.abs(s.widths.reduce((a,b)=>a+b,0)+20-300)<1e-9);assert.equal(s.widths[2],140)});
test('selection and weight persist only for surviving tracks when count changes',()=>{const a=assign({count:4,weights:[1,2,3,4]},3,5),b=normalize({...a,count:2});assert.deepEqual(b.weights,[1,2]);assert.equal(b.selected,1)});
test('bounded small width and max gap preserve positive tracks',()=>{const s=layout({width:120,count:6,gap:100});assert.equal(s.usable,20);assert(s.widths.every(w=>w>0))});
