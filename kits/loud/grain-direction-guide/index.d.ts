export type GrainAxis=0|90;
export interface GrainValue{grain:GrainAxis;fold:GrainAxis;aligned:boolean;relation:'parallel'|'cross-grain'}
export interface GrainGuide extends HTMLElement{value:GrainValue;rotate():void;turnFold():void}
export interface GrainChange extends GrainValue{source:'rotate-paper'|'turn-fold'}
declare global {interface HTMLElementTagNameMap {'rumble-grain-guide':GrainGuide}}
