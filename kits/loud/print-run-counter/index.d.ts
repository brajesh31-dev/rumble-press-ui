export interface PrintBatch{kind:'good'|'rejected';count:number}
export interface RunValue{target:number;batch:number;history:PrintBatch[]}
export interface RunResult extends RunValue{good:number;rejected:number;remaining:number;over:number;progress:number}
export interface PrintRunCounter extends HTMLElement{value:RunValue;readonly result:RunResult}
export interface RunChange extends RunResult{source:'target'|'batch'|'good'|'rejected'|'undo'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-print-run-counter':PrintRunCounter}}
