export type ReelAction = 'commit' | 'select' | 'undo' | 'redo';
export type ReelChange = { action:ReelAction; value:string; history:string[]; index:number };
export class RumbleProofReel extends HTMLElement {
  value: string;
  draft: string;
  readonly history: string[];
  readonly index: number;
  disabled: boolean;
  name: string;
  readonly form: HTMLFormElement | null;
  commit(text?: string): boolean;
  select(index: number): boolean;
  undo(): boolean;
  redo(): boolean;
  discard(): boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'rumble-proof-reel': RumbleProofReel;
  }
}
