export type CheckChange = { body:string; claimed:string; expected:string|null; valid:boolean; value:string };
export class RumbleCheckDigitStamp extends HTMLElement {
  body: string;
  claimed: string;
  readonly expected: string | null;
  readonly valid: boolean;
  value: string;
  disabled: boolean;
  name: string;
  readonly form: HTMLFormElement | null;
  readonly validity: ValidityState;
  readonly validationMessage: string;
  readonly willValidate: boolean;
  checkValidity(): boolean;
  reportValidity(): boolean;
  stamp(): boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'rumble-check-digit-stamp': RumbleCheckDigitStamp;
  }
}
