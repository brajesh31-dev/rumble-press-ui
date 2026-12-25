import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,geometry} from './model.mjs';
test('shapes derive exact nominal fill area',()=>{for(const shape of ['circle','square']){const a=geometry({shape,tone:75,frequency:12});assert(Math.abs(Math.PI*a.radius*a.radius-a.area)<1e-9);assert(Math.abs(a.side*a.side-a.area)<1e-9);assert.equal(a.area,75)}});
test('frequency changes cell spacing while tone zero has no pattern ink',()=>{assert.equal(geometry({frequency:4}).cell,30);assert.equal(geometry({frequency:20,tone:0}).radius,0)});
test('angle, tone, frequency and shape are bounded',()=>assert.deepEqual(normalize({tone:300,frequency:0,angle:-3,shape:'bad'}),{tone:100,frequency:4,angle:0,shape:'circle'}));
