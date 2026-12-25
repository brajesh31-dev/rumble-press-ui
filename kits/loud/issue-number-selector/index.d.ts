export interface IssueValue{year:number;season:'Spring'|'Summer'|'Autumn'|'Winter';issue:number;format:'full'|'short'}
export interface IssueResult extends IssueValue{identifier:string;pad:string}
export interface IssueNumber extends HTMLElement{value:IssueValue;readonly result:IssueResult}
export interface IssueChange extends IssueResult{source:'year'|'season'|'issue'|'season-step'|'format'}
declare global{interface HTMLElementTagNameMap{'rumble-issue-number':IssueNumber}}
