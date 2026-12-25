const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {angle:cap(raw?.angle,0,90,45),frequency:cap(raw?.frequency,4,20,9),tone:cap(raw?.tone,0,100,45),shape:raw?.shape==='square'?'square':'circle'}}
export function geometry(raw){const v=normalize(raw),cell=120/v.frequency,area=cell*cell*v.tone/100,radius=Math.sqrt(area/Math.PI),side=Math.sqrt(area);return {...v,cell,area,radius,side}}
