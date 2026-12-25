export interface DropCapValue{letter:string;lines:number;gap:number;style:'ink'|'reverse'|'outline'}
export interface DropCapResult extends DropCapValue{lineHeight:number;height:number;gutter:number;boxWidth:number}
export interface DropCap extends HTMLElement{value:DropCapValue;readonly result:DropCapResult}
export interface DropCapChange extends DropCapResult{source:'letter'|'lines'|'gap'|'style'}
declare global{interface HTMLElementTagNameMap{'rumble-drop-cap':DropCap}}
