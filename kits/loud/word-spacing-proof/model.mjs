const cap=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
export function normalize(raw={}){return {phrase:typeof raw.phrase==='string'?raw.phrase.trim().replace(/\s+/g,' ').slice(0,72):'PRINT THE NEXT EDITION',word:cap(raw.word,-2,16,4),letter:cap(raw.letter,-2,8,0)}}
export function proof(raw){const v=normalize(raw),words=v.phrase?v.phrase.split(' '):[],spaces=Math.max(0,words.length-1),glyphs=[...v.phrase].length;return {...v,spaces,glyphs,extraWord:spaces?spaces*v.word:0,extraLetter:glyphs>1?(glyphs-1)*v.letter:0}}
