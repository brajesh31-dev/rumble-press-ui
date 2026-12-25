const cap=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
export function normalize(raw={}){return {margin:cap(raw.margin,5,30,12),x:cap(raw.x,0,72,36),y:cap(raw.y,0,78,39),guides:raw.guides!==false&&raw.guides!=='false'}}
export function safe(raw){const v=normalize(raw),width=28,height=22,edges={left:v.x-v.margin,right:100-v.margin-(v.x+width),top:v.y-v.margin,bottom:100-v.margin-(v.y+height)};const violations=Object.keys(edges).filter(k=>edges[k]<0);return {...v,width,height,edges,violations,inside:violations.length===0}}
