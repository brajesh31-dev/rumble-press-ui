export interface TabStopValue{stops:[number,number,number];selected:number;snap:boolean}
export interface TabStopResult extends TabStopValue{widths:[number,number,number,number]}
export interface TabStopRuler extends HTMLElement{value:TabStopValue;readonly result:TabStopResult}
export interface TabStopChange extends TabStopResult{source:'select'|'keyboard'|'pointer'|'numeric'|'snap'}
declare global{interface HTMLElementTagNameMap{'rumble-tab-stop-ruler':TabStopRuler}}
