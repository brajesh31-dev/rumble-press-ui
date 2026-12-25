export interface ContrastValue{fg:string;bg:string;large:boolean}
export interface ContrastResult extends ContrastValue{ratio:number;threshold:number;passes:boolean}
export interface ColorContrast extends HTMLElement{value:ContrastValue;readonly result:ContrastResult}
export interface ContrastChange extends ContrastResult{source:'fg'|'bg'|'swap'|'large'}
declare global{interface HTMLElementTagNameMap{'rumble-color-contrast':ColorContrast}}
