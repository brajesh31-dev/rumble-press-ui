const MARKS=['bold','italic','strike'];
const initial='MAKE NOISE IN INK';
export function normalize(raw={}){const tokens=(typeof raw?.text==='string'?raw.text:initial).trim().split(/\s+/).filter(Boolean).slice(0,12).map(t=>t.slice(0,20)),marks=tokens.map((_,i)=>MARKS.filter(k=>Array.isArray(raw?.marks?.[i])&&raw.marks[i].includes(k))),selected=tokens.length?Math.max(0,Math.min(tokens.length-1,Number.isInteger(raw?.selected)?raw.selected:0)):0;return {text:tokens.join(' '),marks,selected}}
export function mark(raw,key){const v=normalize(raw);if(!MARKS.includes(key)||!v.marks.length)return v;const m=v.marks[v.selected];v.marks[v.selected]=m.includes(key)?m.filter(k=>k!==key):[...m,key];return normalize(v)}
export function inspect(raw){const v=normalize(raw);return {...v,tokens:v.text?v.text.split(' '):[],current:v.marks[v.selected]??[]}}
