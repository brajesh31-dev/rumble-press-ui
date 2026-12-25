export interface PageValue{count:number;page:number;mode:'single'|'spread'}
export interface SpreadResult extends PageValue{left:number|null;right:number|null}
export interface PageMap extends HTMLElement{value:PageValue;readonly result:SpreadResult}
export interface PageChange extends SpreadResult{source:'select'|'keyboard'|'count'|'mode'|'nav'}
declare global{interface HTMLElementTagNameMap{'rumble-page-map':PageMap}}
