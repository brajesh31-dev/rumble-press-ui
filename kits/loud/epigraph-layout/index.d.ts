export interface EpigraphValue{align:'left'|'center'|'right';width:number;attribution:boolean;quote:string}
export interface EpigraphResult extends EpigraphValue{inset:number;endInset:number}
export interface EpigraphLayout extends HTMLElement{value:EpigraphValue;readonly result:EpigraphResult}
export interface EpigraphChange extends EpigraphResult{source:'align'|'width'|'attribution'|'quote'}
declare global{interface HTMLElementTagNameMap{'rumble-epigraph-layout':EpigraphLayout}}
