export const CHANNELS=['C','M','Y','K'];
export const PLATES={A:{C:65,M:35,Y:10,K:5},B:{C:0,M:65,Y:75,K:5},C:{C:25,M:10,Y:0,K:65}};
export function normalize(raw={}){const visible=Array.isArray(raw?.visible)?CHANNELS.filter(id=>raw.visible.includes(id)):CHANNELS.slice(),region=Object.hasOwn(PLATES,raw?.region)?raw.region:'A';return {visible,region,mode:raw?.mode==='plates'?'plates':'composite'}}
export function toggle(raw,channel){const v=normalize(raw);if(!CHANNELS.includes(channel))return v;return normalize({...v,visible:v.visible.includes(channel)?v.visible.filter(c=>c!==channel):[...v.visible,channel]})}
export function inspect(raw){const v=normalize(raw),plate=PLATES[v.region],inks=Object.fromEntries(CHANNELS.map(c=>[c,v.visible.includes(c)?plate[c]:0])),total=Object.values(inks).reduce((a,b)=>a+b,0);return {...v,inks,total}}
