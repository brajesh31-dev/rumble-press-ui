const bound=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
export function normalize(raw={}){return {size:bound(raw.size,8,28,16),leading:bound(raw.leading,8,48,24),lines:bound(raw.lines,2,5,4)}}
export function measure(raw){const v=normalize(raw);return {...v,ratio:Math.round(v.leading/v.size*100)/100,gap:v.leading-v.size,height:v.leading*v.lines,overlap:v.leading<v.size}}
