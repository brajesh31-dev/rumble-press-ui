export interface RotationValue{angle:number;locked:boolean}
export interface RotationResult extends RotationValue{display:number;orientation:'UP'|'RIGHT'|'DOWN'|'LEFT'|'FREE'}
export interface PlateRotation extends HTMLElement{value:RotationValue;readonly result:RotationResult}
export interface RotationChange extends RotationResult{source:'angle'|'lock'|'step'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-plate-rotation':PlateRotation}}
