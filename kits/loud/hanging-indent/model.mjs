const cap=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
export function normalize(raw={}){return {margin:cap(raw.margin,0,56,24),hang:cap(raw.hang,0,32,18),align:['left','right'].includes(raw.align)?raw.align:'left'}}
export function geometry(raw){const v=normalize(raw);return {...v,first:v.margin-v.hang,continuation:v.margin,outside:v.hang>v.margin,edge:v.align==='left'?'start':'end'}}
