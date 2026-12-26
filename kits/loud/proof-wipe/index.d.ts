export type WipeChange = { percentage: number };
export class RumbleProofWipe extends HTMLElement {
  value: number;
  before: string;
  after: string;
  disabled: boolean;
  name: string;
  readonly form: HTMLFormElement | null;
}
declare global {
  interface HTMLElementTagNameMap {
    'rumble-proof-wipe': RumbleProofWipe;
  }
}
