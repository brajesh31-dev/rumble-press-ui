const factors={mm:1,in:25.4,pt:25.4/72};
export const UNITS=Object.keys(factors);
const finite=(v,n)=>Number.isFinite(Number(v))?Number(v):n;
const clamp=(v,min,max,n)=>Math.min(max,Math.max(min,finite(v,n)));
export function toMM(v,unit){return finite(v,0)*(factors[unit]||1)}
export function fromMM(v,unit){return finite(v,0)/(factors[unit]||1)}
export function normalize(v){return {trimWidth:clamp(v.trimWidth,30,1200,210),trimHeight:clamp(v.trimHeight,30,1200,297),bleed:clamp(v.bleed,0,25,3),safe:clamp(v.safe,0,Math.max(0,Math.min(clamp(v.trimWidth,30,1200,210),clamp(v.trimHeight,30,1200,297))/2-1),5)}}
export function compute(v){const n=normalize(v);return {...n,artWidth:n.trimWidth+2*n.bleed,artHeight:n.trimHeight+2*n.bleed,safeWidth:n.trimWidth-2*n.safe,safeHeight:n.trimHeight-2*n.safe}}
