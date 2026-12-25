export type MeasureUnit='mm'|'in'|'pt'
export interface RulerValue{value:number;unit:MeasureUnit}
export interface RulerResult extends RulerValue{mm:number;in:number;pt:number}
export interface RulerUnits extends HTMLElement{value:RulerValue;readonly result:RulerResult}
export interface RulerChange extends RulerResult{source:'value'|'unit'}
declare global{interface HTMLElementTagNameMap{'rumble-ruler-units':RulerUnits}}
