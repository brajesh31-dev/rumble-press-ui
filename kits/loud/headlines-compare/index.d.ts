export interface HeadlineValue{a:string;b:string;size:number;selected:'a'|'b'}
export interface HeadlineResult extends HeadlineValue{widthA:number;widthB:number;difference:number;longer:'a'|'b'|'tie'}
export interface HeadlinesCompare extends HTMLElement{value:HeadlineValue;readonly result:HeadlineResult}
export interface HeadlineChange extends HeadlineResult{source:'a'|'b'|'size'|'selected'}
declare global{interface HTMLElementTagNameMap{'rumble-headlines-compare':HeadlinesCompare}}
