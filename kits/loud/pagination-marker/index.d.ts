export interface PaginationValue{count:number;page:number;siblings:number}
export interface PaginationResult extends PaginationValue{markers:(number|string)[];hasPrevious:boolean;hasNext:boolean}
export interface PaginationMarker extends HTMLElement{value:PaginationValue;readonly result:PaginationResult}
export interface PaginationChange extends PaginationResult{source:'marker'|'previous'|'next'|'count'|'page'|'siblings'}
declare global{interface HTMLElementTagNameMap{'rumble-pagination-marker':PaginationMarker}}
