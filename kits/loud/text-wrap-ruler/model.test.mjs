import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,wrap} from './model.mjs';
const measure=(s,size)=>s.length*size;
test('greedy wrapping retains actual words and exact line widths',()=>{const r=wrap({text:'AA BB CC DD',width:80,size:20},measure);assert.deepEqual(r.lines,['AA','BB','CC','DD']);assert.deepEqual(r.widths,[40,40,40,40]);assert(r.widow)});
test('unbreakable token remains explicit overflow without losing text',()=>{const r=wrap({text:'abcdefghijk x',width:80,size:10},measure);assert.deepEqual(r.lines,['abcdefghijk','x']);assert.equal(r.overflow,true)});
test('whitespace and input size normalize while empty input is empty',()=>{assert.deepEqual(wrap({text:'   '},measure).lines,[]);assert.equal(normalize({text:'x'.repeat(500),width:0,size:99}).text.length,160);assert.equal(normalize({width:0}).width,80)});
