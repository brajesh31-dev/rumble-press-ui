export interface IndentValue{margin:number;hang:number;align:'left'|'right'}
export interface IndentResult extends IndentValue{first:number;continuation:number;outside:boolean;edge:'start'|'end'}
export interface HangingIndent extends HTMLElement{value:IndentValue;readonly result:IndentResult}
export interface IndentChange extends IndentResult{source:'margin'|'hang'|'align'}
declare global{interface HTMLElementTagNameMap{'rumble-hanging-indent':HangingIndent}}
