export type Plate='C'|'M'|'Y'|'K';
export type Region='A'|'B'|'C';
export interface SeparationValue{visible:Plate[];region:Region;mode:'composite'|'plates'}
export interface SeparationResult extends SeparationValue{inks:Record<Plate,number>;total:number}
export interface ColorSeparation extends HTMLElement{value:SeparationValue;readonly result:SeparationResult}
export interface SeparationChange extends SeparationResult{source:'region'|'channel'|'mode'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-color-separation':ColorSeparation}}
