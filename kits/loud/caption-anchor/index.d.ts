export interface CaptionValue{anchor:'top'|'bottom'|'left'|'right';align:'start'|'center'|'end';gap:number;text:string}
export interface Rectangle{x:number;y:number;w:number;h:number}
export interface CaptionResult extends CaptionValue{picture:Rectangle;caption:Rectangle;overflow:boolean}
export interface CaptionAnchor extends HTMLElement{value:CaptionValue;readonly result:CaptionResult}
export interface CaptionChange extends CaptionResult{source:'anchor'|'align'|'gap'|'text'}
declare global{interface HTMLElementTagNameMap{'rumble-caption-anchor':CaptionAnchor}}
