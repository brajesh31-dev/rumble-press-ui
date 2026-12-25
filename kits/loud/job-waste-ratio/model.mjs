const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {good:cap(raw?.good,0,100000,480),reject:cap(raw?.reject,0,100000,20),limit:cap(raw?.limit,0,100,3)}}
export function inspect(raw){const v=normalize(raw),total=v.good+v.reject,ratio=total?v.reject/total*100:0,status=total===0?'empty':ratio>v.limit?'over':'within';return {...v,total,ratio,status,allowedAtTotal:Math.floor(total*v.limit/100)}}
