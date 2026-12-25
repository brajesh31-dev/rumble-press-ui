export interface CitationValue{selected:'a'|'b'|'c';style:'letter'|'number'}
export interface CitationResult extends CitationValue{index:number;marker:string;source:{id:string;label:string;detail:string}}
export interface CitationMarker extends HTMLElement{value:CitationValue;readonly result:CitationResult}
export interface CitationChange extends Omit<CitationResult,'source'>{source:'selected'|'style'|'navigate'}
declare global{interface HTMLElementTagNameMap{'rumble-citation-marker':CitationMarker}}
