const bound=(v,lo,hi,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(lo,Math.min(hi,Math.round(Number(v)))):f;
export function normalize(raw={}){const low=bound(raw.low,0,95,35),high=bound(raw.high,low+5,100,65);return {reading:bound(raw.reading,0,100,50),low,high}}
export function evaluateBand(raw){const v=normalize(raw);return {...v,within:v.reading>=v.low&&v.reading<=v.high,status:v.reading<v.low?'LOW':v.reading>v.high?'HIGH':'IN BAND',distance:v.reading<v.low?v.low-v.reading:v.reading>v.high?v.reading-v.high:0}}
