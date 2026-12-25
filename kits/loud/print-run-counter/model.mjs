const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {target:cap(raw?.target,1,10000,500),batch:cap(raw?.batch,1,500,25),history:Array.isArray(raw?.history)?raw.history.slice(0,2000).filter(r=>r&&['good','rejected'].includes(r.kind)).map(r=>({kind:r.kind,count:cap(r.count,1,500,1)})):[]}}
export function summary(raw){const v=normalize(raw),good=v.history.filter(r=>r.kind==='good').reduce((a,r)=>a+r.count,0),rejected=v.history.filter(r=>r.kind==='rejected').reduce((a,r)=>a+r.count,0);return {...v,good,rejected,remaining:Math.max(0,v.target-good),over:Math.max(0,good-v.target),progress:Math.min(100,good/v.target*100)}}
export function record(raw,kind){const v=normalize(raw);if(!['good','rejected'].includes(kind)||v.history.length>=2000)return v;v.history.push({kind,count:v.batch});return v}
export function undo(raw){const v=normalize(raw);v.history.pop();return v}
