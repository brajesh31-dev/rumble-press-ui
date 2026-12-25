export interface Glyph{glyph:string;name:string;code:string}
export interface GlyphValue{query:string;selected:string}
export interface GlyphResult extends GlyphValue{matches:Glyph[];current:Glyph}
export interface GlyphSpecimen extends HTMLElement{value:GlyphValue;readonly result:GlyphResult}
export interface GlyphChange extends GlyphResult{source:'query'|'clear'|'select'|'keyboard'}
declare global{interface HTMLElementTagNameMap{'rumble-glyph-specimen':GlyphSpecimen}}
