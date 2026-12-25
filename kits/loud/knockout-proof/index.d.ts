export interface ProofValue{x:number;y:number;mode:'knockout'|'overprint'}
export interface Plate{x:number;y:number;w:number;h:number}
export interface ProofResult extends ProofValue{a:Plate;b:Plate;overlap:number;backInkArea:number;frontInkArea:number;overlapPercent:number}
export interface KnockoutProof extends HTMLElement{value:ProofValue;readonly result:ProofResult}
export interface ProofChange extends ProofResult{source:'x'|'y'|'mode'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-knockout-proof':KnockoutProof}}
