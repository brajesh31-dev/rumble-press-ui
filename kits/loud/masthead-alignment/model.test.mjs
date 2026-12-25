import test from 'node:test';import assert from 'node:assert/strict';import {align,anchor,normalize} from './model.mjs';
test('optional snap maps raw positions onto grid',()=>{assert.equal(align({x:7,y:11}).actualX,8);assert.equal(align({x:7,y:11,snap:false}).actualY,11);assert.equal(align(anchor({},'middle')).actualY,26)});
test('anchor alignment changes only chosen axis',()=>assert.deepEqual(anchor({x:10,y:20,snap:false},'center'),{x:32,y:20,snap:false}));
test('bounds keep full rectangle inside page',()=>{const r=align({x:100,y:100});assert.equal(r.actualX+r.width,100);assert.equal(r.actualY+r.height,100)});
