export const VERSIONS=['A','B','C'];
const status=s=>['review','approved','changes'].includes(s)?s:'review';
export function normalize(raw={}){const selected=VERSIONS.includes(raw?.selected)?raw.selected:'B',records=Object.fromEntries(VERSIONS.map(id=>[id,status(raw?.records?.[id])])),approved=VERSIONS.filter(id=>records[id]==='approved');if(approved.length>1)for(const id of approved.slice(1))records[id]='review';return {selected,records}}
export function decide(raw,action){const v=normalize(raw),id=v.selected;if(action==='approve'){for(const k of VERSIONS)if(v.records[k]==='approved')v.records[k]='review';v.records[id]='approved'}else if(action==='changes')v.records[id]='changes';else if(action==='review')v.records[id]='review';return v}
export function compare(raw){const v=normalize(raw);return {...v,approved:VERSIONS.find(k=>v.records[k]==='approved')??null,current:v.records[v.selected]}}
