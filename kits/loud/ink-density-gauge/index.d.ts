export interface DensityValue{density:number;target:number;tolerance:number}
export interface DensityResult extends DensityValue{low:number;high:number;offset:number;status:'low'|'within'|'high'}
export interface InkDensityGauge extends HTMLElement{value:DensityValue;readonly result:DensityResult}
export interface DensityChange extends DensityResult{source:'density'|'target'|'tolerance'|'center'}
declare global{interface HTMLElementTagNameMap{'rumble-ink-density':InkDensityGauge}}
