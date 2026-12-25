import test from 'node:test';import assert from 'node:assert/strict';import {normalize,deck} from './model.mjs';
test('sort modes apply independent order and do not mutate source',()=>{assert.deepEqual(deck({sort:'words'}).items.map(x=>x.id),['s4','s2','s1','s3']);assert.deepEqual(deck({}).items.map(x=>x.id),['s1','s2','s3','s4'])});
test('filter and descending sort maintain selection identity',()=>{const r=deck({sort:'words',descending:true,section:'Design',selected:'s2'});assert.deepEqual(r.items.map(x=>x.id),['s3','s1']);assert.equal(r.current,null);assert.equal(r.totalWords,1970)});
test('invalid settings normalize and restored selected source remains stable',()=>{assert.equal(normalize({section:'unknown'}).section,'all');assert.equal(deck({selected:'s2'}).current.id,'s2')});
