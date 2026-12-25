const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){const count=cap(raw?.count,2,6,3),weights=Array.from({length:count},(_,i)=>cap(raw?.weights?.[i],1,5,1));return {count,weights,gap:cap(raw?.gap,0,20,8),selected:cap(raw?.selected,0,count-1,0),width:cap(raw?.width,120,600,300)}}
export function assign(raw,index,value){const v=normalize(raw);if(Number.isInteger(index)&&index>=0&&index<v.count){v.selected=index;v.weights[index]=cap(value,1,5,1)}return v}
export function layout(raw){const v=normalize(raw),usable=v.width-(v.count-1)*v.gap,total=v.weights.reduce((a,b)=>a+b,0),widths=v.weights.map(w=>usable*w/total);return {...v,usable,widths}}
