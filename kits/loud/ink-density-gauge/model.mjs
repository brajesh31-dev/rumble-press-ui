const number=(v,f)=>typeof v==='number'||(typeof v==='string'&&v.trim()!=='')?Number(v):f;
const clamp=(v,min,max,f)=>{const n=number(v,f);return Number.isFinite(n)?Math.round(Math.max(min,Math.min(max,n))*100)/100:f};
export function normalize(raw={}){return {density:clamp(raw?.density,0,2.5,1.21),target:clamp(raw?.target,0,2.5,1.4),tolerance:clamp(raw?.tolerance,.02,.5,.12)}}
export function assess(raw){const v=normalize(raw),low=Math.max(0,Math.round((v.target-v.tolerance)*100)/100),high=Math.min(2.5,Math.round((v.target+v.tolerance)*100)/100);return {...v,low,high,offset:Math.round((v.density-v.target)*100)/100,status:v.density<low?'low':v.density>high?'high':'within'}}
