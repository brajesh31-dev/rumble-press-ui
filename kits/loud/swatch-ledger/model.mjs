const initial=[{id:'s1',name:'Ink black',hex:'#141B23'},{id:'s2',name:'Rumble red',hex:'#EB2246'},{id:'s3',name:'Poster yellow',hex:'#FFD900'}];
const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v.toUpperCase():null;
const name=v=>typeof v==='string'?v.trim().slice(0,30):'';
export function normalize(raw={}){const swatches=[],seen=new Set;for(const s of (Array.isArray(raw?.swatches)?raw.swatches:initial).slice(0,8)){if(!s||typeof s.id!=='string'||!/^s[1-9][0-9]{0,3}$/.test(s.id)||seen.has(s.id)||!hex(s.hex)||!name(s.name))continue;swatches.push({id:s.id,hex:hex(s.hex),name:name(s.name)});seen.add(s.id)}return {swatches,selected:swatches.some(s=>s.id===raw?.selected)?raw.selected:swatches[0]?.id??null}}
export function insert(raw,label,color){const v=normalize(raw),h=hex(color),n=name(label);if(!h||!n||v.swatches.length>=8)return v;let i=1;while(v.swatches.some(s=>s.id==='s'+i))i++;const id='s'+i;v.swatches.push({id,hex:h,name:n});v.selected=id;return v}
export function shift(raw,d){const v=normalize(raw),i=v.swatches.findIndex(s=>s.id===v.selected),j=i+d;if(i>=0&&j>=0&&j<v.swatches.length&&Math.abs(d)===1)[v.swatches[i],v.swatches[j]]=[v.swatches[j],v.swatches[i]];return v}
export function remove(raw){const v=normalize(raw),i=v.swatches.findIndex(s=>s.id===v.selected);if(i>=0){v.swatches.splice(i,1);v.selected=v.swatches[Math.min(i,v.swatches.length-1)]?.id??null}return v}
export function inspect(raw){const v=normalize(raw);return {...v,current:v.swatches.find(s=>s.id===v.selected)??null,position:v.swatches.findIndex(s=>s.id===v.selected)+1}}
