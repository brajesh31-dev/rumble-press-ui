const cap=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
export function normalize(raw={}){return {x:cap(raw.x,0,64,32),y:cap(raw.y,0,52,12),snap:raw.snap!==false&&raw.snap!=='false'}}
export function align(raw){const v=normalize(raw),step=4;return {...v,actualX:v.snap?Math.round(v.x/step)*step:v.x,actualY:v.snap&&v.y!==26?Math.round(v.y/step)*step:v.y,width:36,height:48}}
export function anchor(raw,name){const v=normalize(raw);const a={left:{x:0},center:{x:32},right:{x:64},top:{y:0},middle:{y:26},bottom:{y:52}}[name]||{};return {...v,...a}}
