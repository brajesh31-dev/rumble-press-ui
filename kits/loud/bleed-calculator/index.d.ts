export type PrintUnit='mm'|'in'|'pt';
export interface BleedValue{trimWidth:number;trimHeight:number;bleed:number;safe:number}
export interface BleedDimensions extends BleedValue{artWidth:number;artHeight:number;safeWidth:number;safeHeight:number}
export interface BleedCalculator extends HTMLElement{value:BleedValue;units:PrintUnit;readonly dimensions:BleedDimensions}
export interface BleedChange extends BleedDimensions{units:PrintUnit;source:'unit'|'dimension'}
declare global {interface HTMLElementTagNameMap {'rumble-bleed-calculator':BleedCalculator}}
