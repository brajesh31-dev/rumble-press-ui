export interface DeckValue{sort:'editorial'|'title'|'words';section:'all'|'Design'|'Studio'|'Culture';descending:boolean;selected:string}
export interface Story{id:string;title:string;section:string;words:number;order:number}
export interface DeckResult extends DeckValue{items:Story[];current:Story|null;totalWords:number}
export interface StoryDeck extends HTMLElement{value:DeckValue;readonly result:DeckResult}
export interface DeckChange extends DeckResult{source:'sort'|'section'|'descending'|'selected'}
declare global{interface HTMLElementTagNameMap{'rumble-story-deck':StoryDeck}}
