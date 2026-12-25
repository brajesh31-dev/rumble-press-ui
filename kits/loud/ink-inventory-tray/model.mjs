export const INKS=[{id:'c',name:'Cyan',color:'#00A2D2'},{id:'m',name:'Magenta',color:'#EB2246'},{id:'y',name:'Yellow',color:'#FFD900'},{id:'k',name:'Black',color:'#141B23'}];
const defaults=[72,45,30,88];
const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {quantities:defaults.map((n,i)=>cap(raw?.quantities?.[i],0,100,n)),threshold:cap(raw?.threshold,0,100,25),selected:INKS.some(i=>i.id===raw?.selected)?raw.selected:'c',batch:cap(raw?.batch,1,25,5)}}
export function adjust(raw,direction){const v=normalize(raw),i=INKS.findIndex(n=>n.id===v.selected);if(direction===1||direction===-1)v.quantities[i]=cap(v.quantities[i]+direction*v.batch,0,100,v.quantities[i]);return v}
export function inspect(raw){const v=normalize(raw),records=INKS.map((i,n)=>({...i,quantity:v.quantities[n],low:v.quantities[n]<=v.threshold}));return {...v,records,total:v.quantities.reduce((a,b)=>a+b,0),low:records.filter(r=>r.low).map(r=>r.id),current:records.find(i=>i.id===v.selected)}}
