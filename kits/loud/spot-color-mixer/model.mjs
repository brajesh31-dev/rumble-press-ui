const cap=(x,min,max,f)=>{const n=Number(x);return x!=null&&x!==''&&Number.isFinite(n)?Math.max(min,Math.min(max,Math.round(n))):f};
export const INKS={cyan:[0,122,155],magenta:[224,34,76],yellow:[255,210,0],black:[20,27,35],paper:[248,234,216],blue:[42,62,166]};
export function normalize(raw={}){const valid=k=>Object.hasOwn(INKS,k);return {a:valid(raw?.a)?raw.a:'magenta',b:valid(raw?.b)?raw.b:'yellow',ratio:cap(raw?.ratio,0,100,60),total:cap(raw?.total,1,1000,100)}}
const hex=rgb=>'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
export function mix(raw){const v=normalize(raw),a=INKS[v.a],b=INKS[v.b],rgb=a.map((n,i)=>Math.round((n*v.ratio+b[i]*(100-v.ratio))/100)),massA=Math.round(v.total*v.ratio)/100,massB=Math.round((v.total-massA)*100)/100;return {...v,rgb,hex:hex(rgb),hexA:hex(a),hexB:hex(b),massA,massB}}
