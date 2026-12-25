export interface OpticalValue{sample:number;amount:number;hang:boolean}
export interface OpticalResult extends OpticalValue{text:string;punctuation:string;body:string;shift:number}
export interface OpticalMargin extends HTMLElement{value:OpticalValue;readonly result:OpticalResult}
export interface OpticalChange extends OpticalResult{source:'sample'|'amount'|'hang'}
declare global{interface HTMLElementTagNameMap{'rumble-optical-margin':OpticalMargin}}
