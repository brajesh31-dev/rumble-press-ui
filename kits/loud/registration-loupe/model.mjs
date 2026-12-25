export const LIMIT=20;
export function clampOffset(value) {const n=Number(value);return Number.isFinite(n)?Math.max(-LIMIT,Math.min(LIMIT,Math.round(n))):0}
export function normalize(x,y){return {x:clampOffset(x),y:clampOffset(y)}}
export function registration(state){return {aligned:Math.hypot(state.x,state.y)<=1, distance:Math.hypot(state.x,state.y)}}
export function move(state,dx,dy){return normalize(state.x+dx,state.y+dy)}
