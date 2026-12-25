export interface ScreenValue{angle:number;frequency:number;tone:number;shape:'circle'|'square'}
export interface ScreenResult extends ScreenValue{cell:number;area:number;radius:number;side:number}
export interface HalftoneScreen extends HTMLElement{value:ScreenValue;readonly result:ScreenResult}
export interface ScreenChange extends ScreenResult{source:'angle'|'frequency'|'tone'|'shape'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-halftone-screen':HalftoneScreen}}
