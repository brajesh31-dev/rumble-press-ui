export interface ScaleValue{base:number;ratio:number;selected:number}
export interface ScaleResult extends ScaleValue{sizes:number[];current:number}
export interface TypeScale extends HTMLElement{value:ScaleValue;readonly result:ScaleResult}
export interface ScaleChange extends ScaleResult{source:'select'|'base'|'ratio'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-type-scale':TypeScale}}
