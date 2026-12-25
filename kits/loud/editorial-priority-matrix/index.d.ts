export interface Story{id:string;title:string;impact:number;effort:number}
export interface PriorityValue{items:Story[];selected:string}
export type Quadrant='quick'|'major'|'minor'|'review';
export interface ClassifiedStory extends Story{quadrant:Quadrant}
export interface PriorityResult extends PriorityValue{classified:ClassifiedStory[];current:ClassifiedStory}
export interface EditorialMatrix extends HTMLElement{value:PriorityValue;readonly result:PriorityResult}
export interface PriorityChange extends PriorityResult{source:'select'|'keyboard'|'pointer'|'impact'|'effort'}
declare global{interface HTMLElementTagNameMap{'rumble-editorial-matrix':EditorialMatrix}}
