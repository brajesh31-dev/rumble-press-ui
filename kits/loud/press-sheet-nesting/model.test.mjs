import {test} from 'node:test';import assert from 'node:assert/strict';import {layout,choose} from './model.mjs';
test('uniform grid counts physical margin and gap',()=>{let v=layout({sheetW:100,sheetH:100,artW:30,artH:30,margin:5,gap:0});assert.equal(v.cols,3);assert.equal(v.rows,3);assert.equal(v.n,9);v=layout({...v,gap:3});assert.equal(v.n,4)});
test('best uniform fit evaluates both orientations',()=>{const v={sheetW:80,sheetH:55,artW:25,artH:15,margin:0,gap:0};assert.equal(layout(v).n,9);assert.equal(layout(v,true).n,10);assert.equal(choose(v).rotate,true);assert.equal(choose(v,'normal').n,9)});
test('non-fitting artwork yields zero not negative counts',()=>{let v=layout({sheetW:100,sheetH:100,artW:120,artH:40,margin:20,gap:4});assert.equal(v.n,0);assert.equal(v.utilization,0)});
