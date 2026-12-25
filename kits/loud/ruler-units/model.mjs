export const UNITS={mm:1,in:25.4,pt:25.4/72};
export function normalize(raw={}){const unit=Object.hasOwn(UNITS,raw.unit)?raw.unit:'mm',max=10000/UNITS[unit];const value=raw.value!=null&&raw.value!==''&&Number.isFinite(Number(raw.value))?Math.max(0,Math.min(max,Number(raw.value))):25.4/UNITS[unit];return {value,unit}}
const round=x=>Math.round(x*10000)/10000;
export function convert(raw){const v=normalize(raw),mm=v.value*UNITS[v.unit];return {...v,mm:round(mm),in:round(mm/UNITS.in),pt:round(mm/UNITS.pt)}}
export function switchUnit(raw,unit){const v=normalize(raw);if(!Object.hasOwn(UNITS,unit))return v;return normalize({unit,value:v.value*UNITS[v.unit]/UNITS[unit]})}
