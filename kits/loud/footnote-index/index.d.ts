export interface Footnote{id:string;text:string}
export interface FootnoteValue{notes:Footnote[];selected:string|null}
export interface FootnoteResult extends FootnoteValue{entries:Array<Footnote & {number:number}>;active:number}
export interface FootnoteIndex extends HTMLElement{value:FootnoteValue;readonly result:FootnoteResult}
export interface FootnoteChange extends FootnoteResult{source:'select'|'up'|'down'|'remove'|'insert'}
declare global{interface HTMLElementTagNameMap{'rumble-footnote-index':FootnoteIndex}}
