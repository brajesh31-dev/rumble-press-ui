const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {x:cap(raw?.x,0,84,33),y:cap(raw?.y,0,84,41),step:cap(raw?.step,5,25,10),snap:raw?.snap===true||raw?.snap==='true'}}
export function place(raw,x,y){const v=normalize(raw),round=n=>{const q=Number(n);return v.snap&&Number.isFinite(q)?Math.round(q/v.step)*v.step:q};return {...v,x:cap(round(x),0,84,v.x),y:cap(round(y),0,84,v.y)}}
export function inspect(raw){const v=normalize(raw);return {...v,column:Math.round(v.x/v.step),row:Math.round(v.y/v.step),aligned:v.x%v.step===0&&v.y%v.step===0}}
