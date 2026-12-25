const fixed=[{x:16,y:20},{x:78,y:13},{x:91,y:65},{x:49,y:90},{x:9,y:66}];
const cap=(n,f)=>Number.isFinite(Number(n))&&n!==null&&n!==''?Math.max(4,Math.min(96,Math.round(Number(n)))):f;
export function normalize(raw={}){const pts=Array.isArray(raw?.points)&&raw.points.length===5?raw.points:fixed;return {points:fixed.map((p,i)=>({x:cap(pts[i]?.x,p.x),y:cap(pts[i]?.y,p.y)})),selected:Math.max(0,Math.min(4,Number.isInteger(raw?.selected)?raw.selected:0))}}
const orient=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
const on=(a,b,c)=>c.x>=Math.min(a.x,b.x)&&c.x<=Math.max(a.x,b.x)&&c.y>=Math.min(a.y,b.y)&&c.y<=Math.max(a.y,b.y);
const hit=(a,b,c,d)=>{const o=[orient(a,b,c),orient(a,b,d),orient(c,d,a),orient(c,d,b)];return (Math.sign(o[0])*Math.sign(o[1])<0&&Math.sign(o[2])*Math.sign(o[3])<0)||(o[0]===0&&on(a,b,c))||(o[1]===0&&on(a,b,d))||(o[2]===0&&on(c,d,a))||(o[3]===0&&on(c,d,b))};
export function inspect(raw){const v=normalize(raw),p=v.points,n=p.length;let area=0,crossings=0;for(let i=0;i<n;i++){const j=(i+1)%n;area+=p[i].x*p[j].y-p[j].x*p[i].y;for(let k=i+1;k<n;k++){const l=(k+1)%n;if(i===k||j===k||i===l)continue;if(hit(p[i],p[j],p[k],p[l]))crossings++}}const duplicates=new Set(p.map(x=>x.x+','+x.y)).size!==n;area=Math.abs(area)/2;return {...v,area,crossings,valid:!duplicates&&crossings===0&&area>0}}
export function move(raw,index,x,y){const v=normalize(raw);if(Number.isInteger(index)&&index>=0&&index<5){v.selected=index;v.points[index]={x:cap(x,v.points[index].x),y:cap(y,v.points[index].y)}}return v}
