const hex=(v,f)=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v.toUpperCase():f;
export function normalize(raw={}){return {fg:hex(raw?.fg,'#141B23'),bg:hex(raw?.bg,'#FFD900'),large:raw?.large===true||raw?.large==='true'}}
export function luminance(h){const rgb=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),linear=rgb.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return linear[0]*.2126+linear[1]*.7152+linear[2]*.0722}
export function contrast(raw){const v=normalize(raw),a=luminance(v.fg),b=luminance(v.bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05),threshold=v.large?3:4.5;return {...v,ratio,threshold,passes:ratio>=threshold}}
