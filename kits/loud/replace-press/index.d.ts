export type ReplaceChange = { action:'edit'|'next'|'all'; count:number; value:string; remaining:number };
export class RumbleReplacePress extends HTMLElement {
  value:string; find:string; replacement:string; caseSensitive:boolean;
  readonly matchCount:number; disabled:boolean; name:string; readonly form:HTMLFormElement|null;
  replaceNext():boolean; replaceAll():boolean;
}
declare global { interface HTMLElementTagNameMap { 'rumble-replace-press':RumbleReplacePress } }
