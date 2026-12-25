import test from 'node:test';import assert from 'node:assert/strict';import {position,normalize} from './model.mjs';
test('outside anchors swap on even and odd pages',()=>{assert.equal(position({page:2}).side,'left');assert.equal(position({page:3}).side,'right')});
test('inside and center placements resolve exact positions',()=>{const a=position({page:3,align:'inside',edge:'top',inset:6});assert.equal(a.x,6);assert.equal(a.y,6);assert.equal(position({align:'center'}).x,50)});
test('page and inset bounded independently',()=>assert.deepEqual(normalize({page:0,inset:90,edge:'bad',align:'bad'}),{page:1,edge:'bottom',align:'outside',inset:16}));
