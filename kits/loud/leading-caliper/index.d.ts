export interface LeadingValue{size:number;leading:number;lines:number}
export interface LeadingResult extends LeadingValue{ratio:number;gap:number;height:number;overlap:boolean}
export interface LeadingCaliper extends HTMLElement{value:LeadingValue;readonly result:LeadingResult}
export interface LeadingChange extends LeadingResult{source:'size'|'leading'|'lines'}
declare global{interface HTMLElementTagNameMap{'rumble-leading-caliper':LeadingCaliper}}
