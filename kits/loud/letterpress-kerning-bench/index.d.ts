export interface KerningValue{pairs:[number,number,number,number];selected:number;size:number}
export interface KerningResult extends KerningValue{total:number;pair:string}
export interface KerningBench extends HTMLElement{value:KerningValue;readonly result:KerningResult}
export interface KerningChange extends KerningResult{source:'select'|'gap'|'size'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-kerning-bench':KerningBench}}
