export interface LabelValue{title:string;code:string;format:'short'|'wide'|'tall'}
export interface LabelResult extends LabelValue{limit:{title:number;code:number};issues:string[];valid:boolean}
export interface PrintLabel extends HTMLElement{value:LabelValue;readonly result:LabelResult}
export interface LabelChange extends LabelResult{source:'title'|'code'|'format'}
declare global{interface HTMLElementTagNameMap{'rumble-print-label':PrintLabel}}
