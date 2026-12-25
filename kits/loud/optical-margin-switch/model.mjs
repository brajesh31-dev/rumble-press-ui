export const SAMPLES=['“PRINT LOUD.”','— MADE OF INK','‘THE PROOF’','(PRESS NOTES)'];
const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {sample:cap(raw?.sample,0,3,0),amount:cap(raw?.amount,0,12,6),hang:raw?.hang===true||raw?.hang==='true'}}
export function alignment(raw){const v=normalize(raw),text=SAMPLES[v.sample],punctuation=text[0],shift=v.hang&&['“','—','‘','('].includes(punctuation)?v.amount:0;return {...v,text,punctuation,shift,body:text.slice(1)}}
