export interface SnapValue{x:number;y:number;step:number;snap:boolean}
export interface SnapResult extends SnapValue{column:number;row:number;aligned:boolean}
export interface GridSnap extends HTMLElement{value:SnapValue;readonly result:SnapResult}
export interface SnapChange extends SnapResult{source:'keyboard'|'pointer'|'step'|'numeric'|'snap'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-grid-snap':GridSnap}}
