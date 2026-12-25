export interface CropBounds{x:number;y:number;width:number;height:number}
export interface CropWindow extends HTMLElement{value:CropBounds;reset():void}
export interface CropChange extends CropBounds{area:number;source:'pointer'|'keyboard'|'number'|'reset'}
declare global {interface HTMLElementTagNameMap {'rumble-crop-window':CropWindow}}
