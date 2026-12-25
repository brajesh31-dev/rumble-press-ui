const clamp=(v,a=0,b=100,f=a)=>Number.isFinite(Number(v))?Math.max(a,Math.min(b,Math.round(Number(v)))):f;
export const INPUTS=[0,25,50,75,100];
export function normalize(v){const p25=clamp(v?.p25,0,100,35),p50=clamp(v?.p50,p25,100,65),p75=clamp(v?.p75,p50,100,85);return {p25,p50,p75,sample:clamp(v?.sample,0,100,50)}}
export function setPoint(raw,key,value){const v=normalize(raw),bounds={p25:[0,v.p50],p50:[v.p25,v.p75],p75:[v.p50,100]};return bounds[key]?{...v,[key]:clamp(value,...bounds[key])}:v}
export function evaluate(raw){const v=normalize(raw),points=[0,v.p25,v.p50,v.p75,100],i=Math.min(3,Math.floor(v.sample/25)),t=(v.sample-INPUTS[i])/25,output=points[i]+(points[i+1]-points[i])*t;return {...v,points,output,gain:output-v.sample}}
