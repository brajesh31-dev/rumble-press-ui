const cap=(v,l,h,f)=>v!=null&&v!==''&&Number.isFinite(Number(v))?Math.max(l,Math.min(h,Math.round(Number(v)))):f;
const seasons=['Spring','Summer','Autumn','Winter'];
export function normalize(raw={}){return {year:cap(raw.year,2000,2099,2026),season:seasons.includes(raw.season)?raw.season:'Winter',issue:cap(raw.issue,1,99,12),format:raw.format==='short'?'short':'full'}}
export function edition(raw){const v=normalize(raw),pad=String(v.issue).padStart(2,'0'),seasonCode=v.season.slice(0,2).toUpperCase(),identifier=v.format==='short'?`${String(v.year).slice(-2)}-${seasonCode}-${pad}`:`${v.year} / ${v.season.toUpperCase()} / NO. ${pad}`;return {...v,identifier,pad}}
export function shift(raw,delta){const v=normalize(raw),s=seasons.indexOf(v.season)+Math.sign(delta);if(s>3)return v.year===2099?v:normalize({...v,season:seasons[0],year:v.year+1});if(s<0)return v.year===2000?v:normalize({...v,season:seasons[3],year:v.year-1});return normalize({...v,season:seasons[s]})}
