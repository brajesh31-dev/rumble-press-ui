export interface BalanceValue{heights:number[];split:number}
export interface BalanceResult extends BalanceValue{left:number;right:number;difference:number;bestSplit:number;bestDifference:number}
export interface ColumnBalance extends HTMLElement{value:BalanceValue;readonly result:BalanceResult}
export interface BalanceChange extends BalanceResult{source:'split'|'balance'}
declare global{interface HTMLElementTagNameMap{'rumble-column-balance':ColumnBalance}}
