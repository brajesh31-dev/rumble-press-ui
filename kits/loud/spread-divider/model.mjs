const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {ratio:cap(raw?.ratio,20,80,56),direction:raw?.direction==='vertical'?'vertical':'horizontal'}}
export function step(raw,delta){const v=normalize(raw);return normalize({...v,ratio:v.ratio+delta})}
export function inspect(raw){const v=normalize(raw);return {...v,first:v.ratio,second:100-v.ratio}}
