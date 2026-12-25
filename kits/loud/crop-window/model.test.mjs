import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,move,resize,area} from './model.mjs';
test('crop remains within source paper and minimum size',()=>assert.deepEqual(normalize({x:99,y:99,width:2,height:4}),{x:88,y:60,width:12,height:12}));
test('move preserves size and clamps position',()=>assert.deepEqual(move({x:16,y:10,width:68,height:52},120,-40),{x:32,y:0,width:68,height:52}));
test('opposite corners stay fixed while resizing',()=>{let v={x:16,y:10,width:68,height:52};assert.deepEqual(resize(v,4,5,'nw'),{x:20,y:15,width:64,height:47});assert.deepEqual(resize(v,100,100,'se'),{x:16,y:10,width:84,height:62});assert.equal(area({x:0,y:0,width:100,height:72}),1)});
