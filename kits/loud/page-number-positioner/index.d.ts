export interface FolioValue{page:number;edge:'top'|'bottom';align:'left'|'center'|'right'|'outside'|'inside';inset:number}
export interface FolioResult extends FolioValue{odd:boolean;side:'left'|'center'|'right';x:number;y:number}
export interface PageNumberPositioner extends HTMLElement{value:FolioValue;readonly result:FolioResult}
export interface FolioChange extends FolioResult{source:'page'|'edge'|'align'|'inset'}
declare global{interface HTMLElementTagNameMap{'rumble-page-number':PageNumberPositioner}}
