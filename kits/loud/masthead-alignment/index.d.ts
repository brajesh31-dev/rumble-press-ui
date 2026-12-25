export interface MastheadValue{x:number;y:number;snap:boolean}
export interface MastheadResult extends MastheadValue{actualX:number;actualY:number;width:number;height:number}
export interface MastheadAlignment extends HTMLElement{value:MastheadValue;readonly result:MastheadResult}
export interface MastheadChange extends MastheadResult{source:'x'|'y'|'anchor'|'snap'|'keyboard'|'drag'}
declare global{interface HTMLElementTagNameMap{'rumble-masthead-alignment':MastheadAlignment}}
