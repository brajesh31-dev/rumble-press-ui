export interface Pin{id:string;x:number;y:number;text:string}
export interface PinValue{pins:Pin[];selected:string|null}
export interface PinResult extends PinValue{current:Pin|null}
export interface AnnotationPinboard extends HTMLElement{value:PinValue;readonly result:PinResult}
export interface AnnotationChange extends PinResult{source:'select'|'keyboard'|'pointer'|'numeric'|'remove'|'insert'}
declare global{interface HTMLElementTagNameMap{'rumble-annotation-pinboard':AnnotationPinboard}}
