export interface HeadlineValue{text:string;width:number;max:number;auto:boolean}
export interface HeadlineResult extends HeadlineValue{size:number;measured:number;fits:boolean;overflow:number}
export interface HeadlineFit extends HTMLElement{value:HeadlineValue;readonly result:HeadlineResult}
export interface HeadlineChange extends HeadlineResult{source:'text'|'width'|'max'|'auto'}
declare global{interface HTMLElementTagNameMap{'rumble-headline-fit':HeadlineFit}}
