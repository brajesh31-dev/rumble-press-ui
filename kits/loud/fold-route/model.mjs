export const AXES=['right','bottom'];
export function normalize(steps){const used=new Set();return (Array.isArray(steps)?steps:[]).filter(s=>AXES.includes(s)&&!used.has(s)&&used.add(s))}
export function initial(){return [[[{panel:'A',face:'front'}],[{panel:'B',face:'front'}]],[[{panel:'C',face:'front'}],[{panel:'D',face:'front'}]]]}
const flip=stack=>stack.slice().reverse().map(({panel,face})=>({panel,face:face==='front'?'back':'front'}));
export function foldGrid(grid,axis){if(axis==='right'&&grid[0].length===2)return grid.map(row=>[[...row[0],...flip(row[1])]]);if(axis==='bottom'&&grid.length===2)return [grid[0].map((stack,i)=>[...stack,...flip(grid[1][i])])];return grid}
export function resolve(steps){const route=normalize(steps),grid=route.reduce(foldGrid,initial());return {route,grid,width:grid[0].length,height:grid.length,total:grid.flat().reduce((n,stack)=>n+stack.length,0),remaining:AXES.filter(k=>!route.includes(k))}}
