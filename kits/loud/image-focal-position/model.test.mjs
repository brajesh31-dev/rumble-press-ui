import test from 'node:test';import assert from 'node:assert/strict';import {normalize,focal} from './model.mjs';
test('position is mapped independently to actual CSS focal percentages',()=>assert.equal(focal({x:25,y:75}).position,'25% 75%'));
test('frame changes intrinsic aspect without changing focal identity',()=>{const a=focal({x:20,frame:'wide'}),b=focal({x:20,frame:'tall'});assert.equal(a.x,b.x);assert.equal(b.frameHeight,130);assert.equal(a.frameWidth,160)});
test('extreme inputs and unsupported frame normalize',()=>assert.deepEqual(normalize({x:999,y:-3,frame:'bad'}),{x:100,y:0,frame:'wide'}));
