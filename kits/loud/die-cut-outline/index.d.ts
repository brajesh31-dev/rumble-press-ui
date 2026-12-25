export interface Point{x:number;y:number}
export interface OutlineValue{points:[Point,Point,Point,Point,Point];selected:number}
export interface OutlineResult extends OutlineValue{area:number;crossings:number;valid:boolean}
export interface DieCutOutline extends HTMLElement{value:OutlineValue;readonly result:OutlineResult}
export interface OutlineChange extends OutlineResult{source:'keyboard'|'pointer'|'numeric'|'select'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-die-cut-outline':DieCutOutline}}
