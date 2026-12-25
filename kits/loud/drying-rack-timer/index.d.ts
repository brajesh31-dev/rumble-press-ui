export interface RackSlot{name:string;duration:number;remaining:number;status:'running'|'paused'|'done'}
export interface RackValue{slots:[RackSlot,RackSlot,RackSlot];selected:number}
export interface DryingRack extends HTMLElement{value:RackValue}
export interface RackChange extends RackValue{source:'select'|'start'|'pause'|'reset'|'duration'|'complete'}
declare global{interface HTMLElementTagNameMap{'rumble-drying-rack':DryingRack}}
