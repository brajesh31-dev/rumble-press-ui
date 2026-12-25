import test from 'node:test';import assert from 'node:assert/strict';import {safe,normalize} from './model.mjs';
test('all four actual edges are checked',()=>{const r=safe({margin:10,x:0,y:78});assert.deepEqual(r.violations,['left','bottom']);assert.equal(r.inside,false)});
test('boundary contact is inclusive',()=>{const r=safe({margin:12,x:12,y:12});assert.equal(r.edges.left,0);assert.equal(r.inside,true)});
test('guides visibility does not change geometry and bounds normalize',()=>{assert.deepEqual(safe({guides:false}).edges,safe({guides:true}).edges);assert.deepEqual(normalize({margin:90,x:200,y:-1}),{margin:30,x:72,y:0,guides:true})});
