export const CHANNELS=['cyan','magenta','yellow','black'];
export const DEFAULT_LIMIT=280;
export function clamp(value,min=0,max=100){const n=Number(value);return Number.isFinite(n)?Math.max(min,Math.min(max,Math.round(n))):min}
export function normalize(value){return Object.fromEntries(CHANNELS.map(k=>[k,clamp(value?.[k])]))}
export function sum(value){return CHANNELS.reduce((a,k)=>a+value[k],0)}
export function evaluate(value,limit=DEFAULT_LIMIT){const total=sum(normalize(value)),max=clamp(limit,100,400);return {total,limit:max,excess:Math.max(0,total-max),status:total>max?'over-limit':total>max-20?'near-limit':'ready'}}
export function fit(value,limit=DEFAULT_LIMIT){const v=normalize(value),total=sum(v),max=clamp(limit,100,400);if(total<=max)return v;const output=Object.fromEntries(CHANNELS.map(k=>[k,Math.floor(v[k]*max/total)]));let remain=max-sum(output);for(const k of CHANNELS){if(remain&&output[k]<v[k]){output[k]++;remain--}}return output}
