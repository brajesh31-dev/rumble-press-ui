export interface DateValue{year:number;month:number;day:number}
export interface CalendarResult extends DateValue{start:number;count:number;iso:string}
export interface PublicationCalendar extends HTMLElement{value:DateValue;readonly result:CalendarResult}
export interface DateChange extends CalendarResult{source:'select'|'keyboard'|'month'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-publication-calendar':PublicationCalendar}}
