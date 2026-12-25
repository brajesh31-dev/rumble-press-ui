const labels=['TL','TR','BL','BR'];
const defaults=[{x:2,y:-1},{x:-1,y:2},{x:0,y:1},{x:3,y:-2}];
const cap=(v,f)=>Number.isFinite(Number(v))&&v!==null&&v!==''?Math.max(-5,Math.min(5,Math.round(Number(v)))):f;
export function normalize(raw={}){return {points:defaults.map((p,i)=>({x:cap(raw?.points?.[i]?.x,p.x),y:cap(raw?.points?.[i]?.y,p.y)})),selected:Number.isInteger(raw?.selected)?Math.max(0,Math.min(3,raw.selected)):0}}
export function edit(raw,index,x,y){const v=normalize(raw);if(Number.isInteger(index)&&index>=0&&index<4){v.selected=index;v.points[index]={x:cap(x,v.points[index].x),y:cap(y,v.points[index].y)}}return v}
export function result(raw){const v=normalize(raw),errors=v.points.map(p=>Math.sqrt(p.x*p.x+p.y*p.y)),worst=Math.max(...errors),mean=errors.reduce((a,b)=>a+b,0)/4;return {...v,labels,errors,worst,mean,aligned:errors.every(e=>e===0)}}
