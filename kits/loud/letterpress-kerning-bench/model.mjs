export const GLYPHS=['P','R','E','S','S'];
const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {pairs:[0,0,0,0].map((v,i)=>cap(raw?.pairs?.[i],-12,18,v)),selected:cap(raw?.selected,0,3,0),size:cap(raw?.size,28,54,44)}}
export function edit(raw,index,amount){const v=normalize(raw);if(Number.isInteger(index)&&index>=0&&index<4){v.selected=index;v.pairs[index]=cap(amount,-12,18,v.pairs[index])}return v}
export function layout(raw){const v=normalize(raw),total=v.pairs.reduce((a,b)=>a+b,0);return {...v,total,pair:GLYPHS[v.selected]+GLYPHS[v.selected+1]}}
