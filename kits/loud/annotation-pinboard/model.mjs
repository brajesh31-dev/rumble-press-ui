const initial=[{id:'p1',x:25,y:30,text:'Headline alignment'},{id:'p2',x:72,y:63,text:'Check margin'}];
const cap=(v,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(5,Math.min(95,Math.round(n))):f};
const text=v=>typeof v==='string'?v.trim().slice(0,70):'';
export function normalize(raw={}){const pins=[],seen=new Set;for(const p of (Array.isArray(raw?.pins)?raw.pins:initial).slice(0,8)){if(!p||typeof p.id!=='string'||!/^p[1-9][0-9]{0,3}$/.test(p.id)||seen.has(p.id)||!text(p.text))continue;pins.push({id:p.id,x:cap(p.x,50),y:cap(p.y,50),text:text(p.text)});seen.add(p.id)}return {pins,selected:pins.some(p=>p.id===raw?.selected)?raw.selected:pins[0]?.id??null}}
export function insert(raw,label){const v=normalize(raw),s=text(label);if(!s||v.pins.length>=8)return v;let n=1;while(v.pins.some(p=>p.id==='p'+n))n++;const id='p'+n;v.pins.push({id,x:50,y:50,text:s});v.selected=id;return v}
export function move(raw,id,x,y){const v=normalize(raw),p=v.pins.find(p=>p.id===id);if(p){p.x=cap(x,p.x);p.y=cap(y,p.y);v.selected=id}return v}
export function remove(raw){const v=normalize(raw),i=v.pins.findIndex(p=>p.id===v.selected);if(i>=0){v.pins.splice(i,1);v.selected=v.pins[Math.min(i,v.pins.length-1)]?.id??null}return v}
export function inspect(raw){const v=normalize(raw);return {...v,current:v.pins.find(p=>p.id===v.selected)??null}}
