export interface WasteValue{good:number;reject:number;limit:number}
export interface WasteResult extends WasteValue{total:number;ratio:number;status:'empty'|'over'|'within';allowedAtTotal:number}
export interface JobWaste extends HTMLElement{value:WasteValue;readonly result:WasteResult}
export interface WasteChange extends WasteResult{source:'good'|'reject'|'limit'}
declare global{interface HTMLElementTagNameMap{'rumble-job-waste':JobWaste}}
