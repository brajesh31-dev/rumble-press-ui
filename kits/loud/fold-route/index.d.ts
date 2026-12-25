export type FoldAxis='right'|'bottom';export interface FoldPanel{panel:'A'|'B'|'C'|'D';face:'front'|'back'}
export interface FoldState{route:FoldAxis[];grid:FoldPanel[][][];width:number;height:number;total:number;remaining:FoldAxis[]}
export interface FoldRoute extends HTMLElement{sequence:FoldAxis[];readonly state:FoldState;fold(axis:FoldAxis):void;undo():void;reset():void}
export interface FoldChange extends FoldState{source:'fold-right'|'fold-bottom'|'undo'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-fold-route':FoldRoute}}
