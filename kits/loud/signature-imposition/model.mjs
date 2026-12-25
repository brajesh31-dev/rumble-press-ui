export function pageCount(value){const n=Number(value);return Number.isFinite(n)?Math.min(64,Math.max(4,Math.ceil(n/4)*4)):4}
export function sheetCount(pages){return pageCount(pages)/4}
export function sheet(value,index){const pages=pageCount(value),max=sheetCount(pages)-1,n=Number(index),i=Number.isFinite(n)?Math.max(0,Math.min(max,Math.floor(n))):0;const low=1+i*2,high=pages-i*2;return {index:i,total:sheetCount(pages),front:[high,low],back:[low+1,high-1]}}
export function allSheets(pages){return Array.from({length:sheetCount(pages)},(_,i)=>sheet(pages,i))}
