export interface SignatureValue {pages:number;index:number;side:'front'|'back';total:number;front:[number,number];back:[number,number]}
export interface SignatureImposition extends HTMLElement {value:SignatureValue;flip():void}
export interface ImpositionChange extends SignatureValue {source:'pages'|'previous'|'next'|'flip'}
declare global {interface HTMLElementTagNameMap {'rumble-signature-imposition':SignatureImposition}}
