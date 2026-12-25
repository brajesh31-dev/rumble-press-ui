export interface CreepValue{sheets:number;sheet:number;caliper:number;view:'raw'|'compensated'}
export interface CreepResult extends CreepValue{displacement:number;maximum:number;displayShift:number}
export interface PageCreep extends HTMLElement{value:CreepValue;readonly result:CreepResult}
export interface CreepChange extends CreepResult{source:'sheets'|'sheet'|'caliper'|'view'}
declare global{interface HTMLElementTagNameMap{'rumble-page-creep':PageCreep}}
