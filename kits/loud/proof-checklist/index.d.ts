export type ChecklistGroup='all'|'art'|'press';
export type ChecklistItem='bleed'|'fonts'|'images'|'stock'|'inks'|'trim';
export interface ChecklistValue{checked:ChecklistItem[];group:ChecklistGroup}
export interface ChecklistResult extends ChecklistValue{groups:Array<{id:string;title:string;items:Array<{id:string;label:string}>;done:number;total:number}>;done:number;total:number;complete:boolean}
export interface ProofChecklist extends HTMLElement{value:ChecklistValue;readonly result:ChecklistResult}
export interface ChecklistChange extends ChecklistResult{source:'filter'|'item'|'set'|'clear'}
declare global{interface HTMLElementTagNameMap{'rumble-proof-checklist':ProofChecklist}}
