export interface SafeValue{margin:number;x:number;y:number;guides:boolean}
export interface SafeResult extends SafeValue{width:number;height:number;edges:{left:number;right:number;top:number;bottom:number};violations:string[];inside:boolean}
export interface SafeArea extends HTMLElement{value:SafeValue;readonly result:SafeResult}
export interface SafeChange extends SafeResult{source:'margin'|'x'|'y'|'guides'}
declare global{interface HTMLElementTagNameMap{'rumble-safe-area':SafeArea}}
