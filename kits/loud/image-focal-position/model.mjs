const cap=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
export function normalize(raw={}){return {x:cap(raw.x,0,100,50),y:cap(raw.y,0,100,50),frame:['square','wide','tall'].includes(raw.frame)?raw.frame:'wide'}}
export function focal(raw){const v=normalize(raw),dims={square:[100,100],wide:[160,90],tall:[90,130]}[v.frame];return {...v,frameWidth:dims[0],frameHeight:dims[1],position:`${v.x}% ${v.y}%`}}
