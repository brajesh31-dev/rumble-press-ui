const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,n)):f};
export const STEPS=[-1,0,1,2,3];
export function normalize(raw={}){return {base:Math.round(cap(raw?.base,10,20,14)*10)/10,ratio:Math.round(cap(raw?.ratio,1.1,1.6,1.25)*100)/100,selected:Math.max(0,Math.min(4,Math.round(cap(raw?.selected,0,4,2))))}}
export function hierarchy(raw){const v=normalize(raw),sizes=STEPS.map(n=>Math.round(v.base*v.ratio**n*10)/10);return {...v,sizes,current:sizes[v.selected]}}
