import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,place,inspect} from './model.mjs';
test('snap and free placement use independent bounded coordinates',()=>{const a=place({step:10,snap:true},33,41);assert.deepEqual([a.x,a.y],[30,40]);assert.equal(inspect(a).aligned,true);const b=place({step:10,snap:false},33,41);assert.deepEqual([b.x,b.y],[33,41]);assert.equal(inspect(b).aligned,false)});
test('tile geometry remains within 100-unit frame and boundary can be unsnapped explicitly',()=>{const a=place({step:25,snap:true},100,-20);assert.deepEqual([a.x,a.y],[84,0]);assert.equal(inspect(a).aligned,false)});
test('grid step and imported geometry are bounded',()=>assert.deepEqual(normalize({x:-99,y:999,step:100,snap:'true'}),{x:0,y:84,step:25,snap:true}));
