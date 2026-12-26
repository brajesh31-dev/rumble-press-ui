export type CompositionChange = { value: string; cursor: number };
export class RumbleComposingStick extends HTMLElement {
  value: string;
  cursor: number;
  readonly proof: string;
  disabled: boolean;
  name: string;
  readonly form: HTMLFormElement | null;
  insert(text: string): boolean;
  backspace(): boolean;
  imprint(): boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'rumble-composing-stick': RumbleComposingStick;
  }
}
