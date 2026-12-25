export interface GridValue{count:number;weights:number[];gap:number;selected:number;width:number}
export interface GridResult extends GridValue{usable:number;widths:number[]}
export interface ColumnGrid extends HTMLElement{value:GridValue;readonly result:GridResult}
export interface GridChange extends GridResult{source:'select'|'count'|'gap'|'width'|'weight'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-column-grid':ColumnGrid}}
