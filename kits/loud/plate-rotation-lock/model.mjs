const cap=v=>{const n=Number(v);return v!==null&&v!==''&&Number.isFinite(n)?((Math.round(n)%360)+360)%360:0};
export function normalize(raw={}){return {angle:cap(raw?.angle),locked:raw?.locked===true||raw?.locked==='true'}}
export function effective(raw){const v=normalize(raw),display=v.locked?(Math.round(v.angle/90)*90)%360:v.angle;return {...v,display,orientation:display===0?'UP':display===90?'RIGHT':display===180?'DOWN':display===270?'LEFT':'FREE'}}
export function step(raw,direction){const v=normalize(raw);return normalize({...v,angle:(v.locked?effective(v).display:v.angle)+(v.locked?90:15)*direction})}
