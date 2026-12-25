import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,sum,evaluate,fit} from './model.mjs';
test('clamps independent bounded CMYK input',()=>assert.deepEqual(normalize({cyan:500,magenta:-6,yellow:56.8,black:Infinity}),{cyan:100,magenta:0,yellow:57,black:0}));
test('total and near-limit warning are accurate',()=>{assert.equal(evaluate({cyan:70,magenta:70,yellow:70,black:70},280).status,'near-limit');assert.equal(evaluate({cyan:80,magenta:80,yellow:80,black:80},280).excess,40)});
test('fit proportions and never increases channels',()=>{const v={cyan:78,magenta:70,yellow:82,black:74},result=fit(v,280);assert.equal(sum(result),280);for(const k of Object.keys(v))assert(result[k]<=v[k]);assert.deepEqual(fit(result,280),result)})
