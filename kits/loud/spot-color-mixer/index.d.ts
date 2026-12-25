export type Ink='cyan'|'magenta'|'yellow'|'black'|'paper'|'blue';
export interface MixValue{a:Ink;b:Ink;ratio:number;total:number}
export interface MixResult extends MixValue{rgb:[number,number,number];hex:string;hexA:string;hexB:string;massA:number;massB:number}
export interface SpotMixer extends HTMLElement{value:MixValue;readonly result:MixResult}
export interface MixChange extends MixResult{source:'a'|'b'|'ratio'|'total'|'swap'}
declare global{interface HTMLElementTagNameMap{'rumble-spot-mixer':SpotMixer}}
