export type MatrixChange = { action:'toggle'|'rotate'|'invert'|'clear'; index:number; value:string; inked:number };
export class RumbleInkMatrix extends HTMLElement {
  value:string; readonly inked:number; disabled:boolean; name:string;
  readonly form:HTMLFormElement|null;
  toggle(index:number):boolean; rotate():boolean; invert():boolean; clear():boolean;
}
declare global { interface HTMLElementTagNameMap { 'rumble-ink-matrix':RumbleInkMatrix } }
