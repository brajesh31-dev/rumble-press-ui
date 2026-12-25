export interface Swatch{id:string;name:string;hex:string}
export interface SwatchValue{swatches:Swatch[];selected:string|null}
export interface SwatchResult extends SwatchValue{current:Swatch|null;position:number}
export interface SwatchLedger extends HTMLElement{value:SwatchValue;readonly result:SwatchResult}
export interface SwatchChange extends SwatchResult{source:'select'|'up'|'down'|'remove'|'insert'}
declare global{interface HTMLElementTagNameMap{'rumble-swatch-ledger':SwatchLedger}}
