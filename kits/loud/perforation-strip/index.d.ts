export type StripAction = 'tear' | 'undo' | 'restore';
export type StripChange = { action: StripAction; id: string | null; remaining: string[]; torn: string[] };
export class RumblePerforationStrip extends HTMLElement {
  value: string[];
  readonly torn: string[];
  prefix: string;
  count: number;
  disabled: boolean;
  name: string;
  readonly form: HTMLFormElement | null;
  tear(id: string): boolean;
  undo(): boolean;
  restore(): boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'rumble-perforation-strip': RumblePerforationStrip;
  }
}
