export interface MarginValue{width:number;height:number;gutter:number;outer:number;top:number;bottom:number;binding:'left'|'right'}
export interface PageMargins{left:number;right:number}
export interface MarginResult extends MarginValue{contentW:number;contentH:number;left:PageMargins;right:PageMargins}
export interface BindingPlanner extends HTMLElement{value:MarginValue;readonly result:MarginResult}
export interface MarginChange extends MarginResult{source:'width'|'height'|'gutter'|'outer'|'top'|'bottom'|'binding'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-binding-margin':BindingPlanner}}
