export type Paper='cream'|'news'|'bright'|'rose'
export type Texture='fiber'|'speckle'|'laid'
export interface TextureValue{paper:Paper;texture:Texture;density:number;angle:number}
export interface TextureResult extends TextureValue{color:string;spacing:number;opacity:number}
export interface PaperTexture extends HTMLElement{value:TextureValue;readonly result:TextureResult}
export interface TextureChange extends TextureResult{source:'paper'|'texture'|'density'|'angle'}
declare global{interface HTMLElementTagNameMap{'rumble-paper-texture':PaperTexture}}
