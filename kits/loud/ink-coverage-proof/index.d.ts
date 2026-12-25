export interface CoverageValue {cyan:number;magenta:number;yellow:number;black:number}
export interface CoverageEvent extends CoverageValue {total:number;limit:number;excess:number;status:'ready'|'near-limit'|'over-limit';source:'channel'|'limit'|'fit'}
export interface InkCoverage extends HTMLElement {value:CoverageValue;limit:number;fit():void}
declare global {interface HTMLElementTagNameMap {'rumble-ink-coverage':InkCoverage}}
