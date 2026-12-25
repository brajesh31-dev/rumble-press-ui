export interface ToneValue{p25:number;p50:number;p75:number;sample:number}
export interface ToneResult extends ToneValue{points:[number,number,number,number,number];output:number;gain:number}
export interface DotGain extends HTMLElement{value:ToneValue;readonly result:ToneResult}
export interface CurveChange extends ToneResult{source:'p25'|'p50'|'p75'|'sample'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-dot-gain':DotGain}}
