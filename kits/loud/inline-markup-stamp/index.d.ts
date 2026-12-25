export type Mark='bold'|'italic'|'strike';
export interface MarkupValue{text:string;marks:Mark[][];selected:number}
export interface MarkupResult extends MarkupValue{tokens:string[];current:Mark[]}
export interface InlineMarkup extends HTMLElement{value:MarkupValue;readonly result:MarkupResult}
export interface MarkupChange extends MarkupResult{source:'select'|'mark'|'text'|'clear'}
declare global{interface HTMLElementTagNameMap{'rumble-inline-markup':InlineMarkup}}
