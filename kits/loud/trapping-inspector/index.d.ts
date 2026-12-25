export interface TrapValue{shift:number;trap:number;direction:'left'|'right'}
export interface TrapResult extends TrapValue{leftEdge:number;rightEdge:number;gap:number;overlap:number;status:'gap'|'overlap'|'meet'}
export interface TrappingInspector extends HTMLElement{value:TrapValue;readonly result:TrapResult}
export interface TrapChange extends TrapResult{source:'shift'|'trap'|'direction'}
declare global{interface HTMLElementTagNameMap{'rumble-trapping-inspector':TrappingInspector}}
