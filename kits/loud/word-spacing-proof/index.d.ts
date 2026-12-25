export interface SpacingValue{phrase:string;word:number;letter:number}
export interface SpacingResult extends SpacingValue{spaces:number;glyphs:number;extraWord:number;extraLetter:number}
export interface WordSpacing extends HTMLElement{value:SpacingValue;readonly result:SpacingResult}
export interface SpacingChange extends SpacingResult{source:'phrase'|'word'|'letter'}
declare global{interface HTMLElementTagNameMap{'rumble-word-spacing':WordSpacing}}
