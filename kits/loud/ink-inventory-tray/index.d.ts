export type InkId='c'|'m'|'y'|'k';
export interface InventoryValue{quantities:[number,number,number,number];threshold:number;selected:InkId;batch:number}
export interface InventoryRecord{id:InkId;name:string;color:string;quantity:number;low:boolean}
export interface InventoryResult extends InventoryValue{records:InventoryRecord[];total:number;low:InkId[];current:InventoryRecord}
export interface InkInventory extends HTMLElement{value:InventoryValue;readonly result:InventoryResult}
export interface InventoryChange extends InventoryResult{source:'select'|'threshold'|'batch'|'use'|'add'}
declare global{interface HTMLElementTagNameMap{'rumble-ink-inventory':InkInventory}}
