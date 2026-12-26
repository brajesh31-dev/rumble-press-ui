export type WipeChange = { percentage: number };
export class RumbleProofWipe extends HTMLElement {
  value: number;
  beforeText: string;
  afterText: string;
  disabled: boolean;
  name: string;
  readonly form: HTMLFormElement | null;
}
declare global {
  interface HTMLElementTagNameMap {
    'rumble-proof-wipe': RumbleProofWipe;
  }
}
