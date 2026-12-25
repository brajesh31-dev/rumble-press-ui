export const PAPERS={cream:{name:'Cream',color:'#F8EAD8'},news:{name:'Newsprint',color:'#E2D6BE'},bright:{name:'Bright stock',color:'#FFF9E8'},rose:{name:'Rose stock',color:'#F3C7C6'}};
const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export function normalize(raw={}){return {paper:Object.hasOwn(PAPERS,raw?.paper)?raw.paper:'cream',texture:['fiber','speckle','laid'].includes(raw?.texture)?raw.texture:'fiber',density:cap(raw?.density,0,100,45),angle:cap(raw?.angle,0,180,35)}}
export function material(raw){const v=normalize(raw);return {...v,color:PAPERS[v.paper].color,spacing:Math.round((12-v.density*.09)*10)/10,opacity:Math.round(v.density*.006*100)/100}}
