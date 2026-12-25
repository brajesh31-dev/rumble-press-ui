export interface LineBreakValue{text:string;breaks:number[]}
export interface LineBreakResult extends LineBreakValue{words:string[];lines:string[];widow:boolean}
export interface LineBreakEditor extends HTMLElement{value:LineBreakValue;readonly result:LineBreakResult}
export interface LineBreakChange extends LineBreakResult{source:'toggle'|'text'|'clear'}
declare global{interface HTMLElementTagNameMap{'rumble-line-break-editor':LineBreakEditor}}
