export interface Sticker{id:'star'|'seal'|'tag';x:number;y:number}
export interface StickerValue{stickers:Sticker[];selected:Sticker['id']}
export interface StickerResult extends StickerValue{current:Sticker;collisions:string[][]}
export interface StickerPlacement extends HTMLElement{value:StickerValue;readonly result:StickerResult}
export interface StickerChange extends StickerResult{source:'selected'|'x'|'y'|'keyboard'|'drag'|'reset'}
declare global{interface HTMLElementTagNameMap{'rumble-sticker-placement':StickerPlacement}}
