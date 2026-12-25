export interface WrapValue{text:string;width:number;size:number}
export interface WrapResult extends WrapValue{lines:string[];widths:number[];overflow:boolean;widow:boolean}
export interface TextWrapRuler extends HTMLElement{value:WrapValue;readonly result:WrapResult}
export interface WrapChange extends WrapResult{source:'text'|'width'|'size'}
declare global{interface HTMLElementTagNameMap{'rumble-text-wrap':TextWrapRuler}}
