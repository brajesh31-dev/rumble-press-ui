const cap=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
export function normalize(raw={}){return {letter:typeof raw.letter==='string'&&/^[A-Z]$/i.test(raw.letter)?raw.letter.toUpperCase():'R',lines:cap(raw.lines,2,4,3),gap:cap(raw.gap,0,14,6),style:['ink','reverse','outline'].includes(raw.style)?raw.style:'ink'}}
export function geometry(raw){const v=normalize(raw),lineHeight=16;return {...v,lineHeight,height:v.lines*lineHeight,gutter:v.gap,boxWidth:Math.round(v.lines*lineHeight*.68)}}
