export type Stock='A4'|'A3'|'SRA3'|'A2'|'B2';
export interface StockValue{stock:Stock;orientation:'portrait'|'landscape';bedW:number;bedH:number}
export interface StockResult extends StockValue{sheet:{w:number;h:number};spareW:number;spareH:number;fits:boolean}
export interface SheetStock extends HTMLElement{value:StockValue;readonly result:StockResult}
export interface StockChange extends StockResult{source:'stock'|'orientation'|'bedW'|'bedH'}
declare global{interface HTMLElementTagNameMap{'rumble-sheet-stock':SheetStock}}
