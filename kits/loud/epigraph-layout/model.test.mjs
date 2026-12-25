import test from 'node:test';import assert from 'node:assert/strict';import {normalize,layout} from './model.mjs';
test('center distributes actual remaining inline space equally',()=>assert.deepEqual(layout({align:'center',width:76}),{align:'center',width:76,attribution:true,quote:'The next impression is never quite the same.',inset:12,endInset:12}));
test('left/right alignment uses one edge while preserving width',()=>{assert.equal(layout({align:'right',width:80}).inset,20);assert.equal(layout({align:'left',width:80}).endInset,20)});
test('quote length, width and attribution normalize independently',()=>{const a=normalize({width:1,quote:'x'.repeat(200),attribution:false});assert.equal(a.width,48);assert.equal(a.quote.length,160);assert.equal(a.attribution,false)});
