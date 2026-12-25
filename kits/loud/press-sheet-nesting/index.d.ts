export interface NestingInput{sheetW:number;sheetH:number;artW:number;artH:number;margin:number;gap:number}
export interface NestingLayout extends NestingInput{w:number;h:number;cols:number;rows:number;n:number;rotate:boolean;utilization:number}
export type Orientation='normal'|'rotate'|'best';
export interface SheetNesting extends HTMLElement{value:NestingInput;orientation:Orientation;readonly layout:NestingLayout}
export interface NestingChange extends NestingLayout{orientation:Orientation;source:'dimension'|'orientation'}
declare global{interface HTMLElementTagNameMap{'rumble-sheet-nesting':SheetNesting}}
