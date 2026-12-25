export const STOCK={A4:{w:210,h:297},A3:{w:297,h:420},SRA3:{w:320,h:450},A2:{w:420,h:594},B2:{w:500,h:707}};
const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {stock:Object.hasOwn(STOCK,raw?.stock)?raw.stock:'SRA3',orientation:raw?.orientation==='landscape'?'landscape':'portrait',bedW:cap(raw?.bedW,200,1000,450),bedH:cap(raw?.bedH,200,1000,600)}}
export function fit(raw){const v=normalize(raw),s=STOCK[v.stock],sheet=v.orientation==='landscape'?{w:s.h,h:s.w}:{...s},spareW=v.bedW-sheet.w,spareH=v.bedH-sheet.h;return {...v,sheet,spareW,spareH,fits:spareW>=0&&spareH>=0}}
