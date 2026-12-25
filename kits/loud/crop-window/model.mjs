export const PAPER={width:100,height:72};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Math.round(Number(v)):a));
export function normalize(value){const w=clamp(value.width,12,PAPER.width),h=clamp(value.height,12,PAPER.height);return{x:clamp(value.x,0,PAPER.width-w),y:clamp(value.y,0,PAPER.height-h),width:w,height:h}}
export function move(v,dx,dy){return normalize({...v,x:v.x+dx,y:v.y+dy})}
export function resize(v,dx,dy,edge){const n=normalize(v);let l=n.x,t=n.y,r=l+n.width,b=t+n.height;if(edge.includes('e'))r=clamp(r+dx,l+12,PAPER.width);if(edge.includes('w'))l=clamp(l+dx,0,r-12);if(edge.includes('s'))b=clamp(b+dy,t+12,PAPER.height);if(edge.includes('n'))t=clamp(t+dy,0,b-12);return{x:l,y:t,width:r-l,height:b-t}}
export function area(v){const n=normalize(v);return n.width*n.height/(PAPER.width*PAPER.height)}
