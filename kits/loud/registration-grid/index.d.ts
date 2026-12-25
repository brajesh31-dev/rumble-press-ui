export interface GridPoint{x:number;y:number}
export interface RegistrationValue{points:[GridPoint,GridPoint,GridPoint,GridPoint];selected:number}
export interface RegistrationResult extends RegistrationValue{labels:string[];errors:number[];worst:number;mean:number;aligned:boolean}
export interface RegistrationGrid extends HTMLElement{value:RegistrationValue;readonly result:RegistrationResult}
export interface GridAlignChange extends RegistrationResult{source:'select'|'keyboard'|'x'|'y'|'one'|'all'}
declare global{interface HTMLElementTagNameMap{'rumble-registration-grid':RegistrationGrid}}
