import test from 'node:test';import assert from 'node:assert/strict';import {normalize,reference,adjacent} from './model.mjs';
test('marker style changes displayed anchor while source identity remains fixed',()=>{const a=reference({selected:'b',style:'letter'}),b=reference({selected:'b',style:'number'});assert.equal(a.marker,'B');assert.equal(b.marker,'2');assert.deepEqual(a.source,b.source)});
test('navigation wraps through the ordered reference list',()=>assert.equal(adjacent({selected:'c'},1).selected,'a'));
test('invalid identifiers normalize to the local sample and return copies',()=>{const a=reference({selected:'evil',style:'???'});a.source.detail='changed';assert.equal(normalize({selected:'evil'}).selected,'a');assert.notEqual(reference({}).source.detail,'changed')});
