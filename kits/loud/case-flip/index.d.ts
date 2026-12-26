export type CaseMode = 'upper' | 'lower' | 'title' | 'sentence';
export type CaseChange = { source: string; mode: CaseMode; value: string };
export class RumbleCaseFlip extends HTMLElement {
  source: string;
  mode: CaseMode;
  readonly value: string;
  disabled: boolean;
  name: string;
  readonly form: HTMLFormElement | null;
}
declare global {
  interface HTMLElementTagNameMap {
    'rumble-case-flip': RumbleCaseFlip;
  }
}
