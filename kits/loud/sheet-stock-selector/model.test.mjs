import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,fit} from './model.mjs';
test('orientation can change fit independently of stock and bed',()=>{assert.equal(fit({stock:'A3',bedW:300,bedH:450}).fits,true);assert.equal(fit({stock:'A3',bedW:300,bedH:450,orientation:'landscape'}).fits,false)});
test('exact fit has zero spare and is valid',()=>{const s=fit({stock:'A4',bedW:210,bedH:297});assert.deepEqual([s.spareW,s.spareH,s.fits],[0,0,true])});
test('unknown stock and invalid dimensions normalize safely',()=>{assert.deepEqual(normalize({stock:'__proto__',bedW:10,bedH:9999,orientation:'bad'}),{stock:'SRA3',orientation:'portrait',bedW:200,bedH:1000})});
