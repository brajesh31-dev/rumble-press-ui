export interface BaselineValue{step:number;leading:number;offset:number;snap:boolean}
export interface BaselineResult extends BaselineValue{positions:number[];actual:number[];errors:number[]}
export interface BaselineGrid extends HTMLElement{value:BaselineValue;readonly result:BaselineResult}
export interface BaselineChange extends BaselineResult{source:'step'|'leading'|'offset'|'snap'}
declare global{interface HTMLElementTagNameMap{'rumble-baseline-grid':BaselineGrid}}
