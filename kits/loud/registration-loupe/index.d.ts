export interface RegistrationOffset { x:number; y:number }
export interface RegistrationChangeDetail extends RegistrationOffset { aligned:boolean; distance:number; source:'input'|'align'|'keyboard'|'pointer'|'reset' }
export interface RumbleRegistrationLoupe extends HTMLElement { value:RegistrationOffset; reset():void }
declare global { interface HTMLElementTagNameMap { 'rumble-registration-loupe':RumbleRegistrationLoupe } }
