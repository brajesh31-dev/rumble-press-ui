export interface FocalValue{x:number;y:number;frame:'square'|'wide'|'tall'}
export interface FocalResult extends FocalValue{frameWidth:number;frameHeight:number;position:string}
export interface ImageFocal extends HTMLElement{value:FocalValue;readonly result:FocalResult}
export interface FocalChange extends FocalResult{source:'x'|'y'|'frame'|'center'}
declare global{interface HTMLElementTagNameMap{'rumble-image-focal':ImageFocal}}
