import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,effective,step} from './model.mjs';
test('locked rotation snaps to nearest quadrant, preserves raw angle',()=>{const a=effective({angle:47,locked:true});assert.equal(a.display,90);assert.equal(a.angle,47);assert.equal(effective({...a,locked:false}).display,47)});
test('locked stepping advances actual displayed quadrants and wraps',()=>{let s=step({angle:355,locked:true},1);assert.equal(effective(s).display,90);s=step(s,-1);assert.equal(effective(s).display,0);assert.equal(step(s,-1).angle,270)});
test('unlocked values wrap and step in 15 degrees',()=>{assert.equal(normalize({angle:-1}).angle,359);assert.equal(step({angle:350},1).angle,5);assert.equal(effective({angle:33}).orientation,'FREE')});
