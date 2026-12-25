const cap=(v,l,h,f)=>{const n=Number(v);return v!=null&&v!==''&&Number.isFinite(n)?Math.max(l,Math.min(h,Math.round(n))):f};
export const days=(year,month)=>new Date(Date.UTC(year,month,0)).getUTCDate();
export function normalize(raw={}){const year=cap(raw?.year,2000,2100,2026),month=cap(raw?.month,1,12,12),day=cap(raw?.day,1,days(year,month),25);return {year,month,day}}
export function move(raw,amount){const v=normalize(raw),d=new Date(Date.UTC(v.year,v.month-1,v.day+amount)),year=d.getUTCFullYear();return year<2000?{year:2000,month:1,day:1}:year>2100?{year:2100,month:12,day:31}:normalize({year,month:d.getUTCMonth()+1,day:d.getUTCDate()})}
export function monthShift(raw,amount){const v=normalize(raw),d=new Date(Date.UTC(v.year,v.month-1+amount,1)),year=d.getUTCFullYear();return year<2000||year>2100?v:normalize({year,month:d.getUTCMonth()+1,day:v.day})}
export function calendar(raw){const v=normalize(raw),start=(new Date(Date.UTC(v.year,v.month-1,1)).getUTCDay()+6)%7,count=days(v.year,v.month);return {...v,start,count,iso:[v.year,String(v.month).padStart(2,'0'),String(v.day).padStart(2,'0')].join('-')}}
