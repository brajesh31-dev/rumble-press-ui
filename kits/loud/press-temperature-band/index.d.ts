export interface BandValue{reading:number;low:number;high:number}
export interface BandResult extends BandValue{within:boolean;status:'LOW'|'HIGH'|'IN BAND';distance:number}
export interface PressTemperature extends HTMLElement{value:BandValue;readonly result:BandResult}
export interface BandChange extends BandResult{source:'reading'|'low'|'high'}
declare global{interface HTMLElementTagNameMap{'rumble-press-temperature':PressTemperature}}
